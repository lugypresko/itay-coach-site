import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET, POST } from "@/app/api/diagnostic/v3/route";

const origin = "https://qa.example.test";
const attribution = {
  utm_source: "linkedin",
  utm_medium: "dm",
  utm_campaign: "e1_dm",
  utm_content: "note-1",
  referrer: "https://www.linkedin.com/in/someone?trk=secret",
  email: "qa@example.com",
};
const answers = {
  situation: "decision",
  absence: "wait",
  owner: "manager",
  authority: "checks",
  duration: "long",
  frequency: "several",
  attempts: ["owner", "decide"],
  impact: ["customer"],
  desired: "own",
  context: "A release decision returned after delegation.",
};

function request(body: unknown, cookie = "") {
  return new NextRequest(`${origin}/api/diagnostic/v3`, {
    method: "POST",
    headers: { origin, "content-type": "application/json", cookie },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("diagnostic measurement events", () => {
  it("keeps the diagnostic available when the internal cookie is malformed", async () => {
    vi.stubEnv("POSTHOG_KEY", "");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "");
    const opened = await GET(new NextRequest(`${origin}/api/diagnostic/v3`, {
      headers: { cookie: "push_internal=%" },
    }));
    expect(opened.status).toBe(200);
    expect(opened.headers.get("set-cookie")).toContain("diagnostic_v3_session=");
    const session = (await opened.json()).session;
    expect(session.stage).toBe("entry");
  });

  it("attaches attribution, marks internal traffic, and emits step and booking once", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    vi.stubEnv("DIAGNOSTIC_V3_BOOKING_URL", "https://cal.com/itayfoyer/leadership-diagnostic-75-minutes");
    const calls: Array<{ event: string; properties: Record<string, unknown> }> = [];
    vi.stubGlobal("fetch", vi.fn(async (_url: string, init: { body: string }) => {
      calls.push(JSON.parse(init.body));
      return { ok: true, status: 200 } as Response;
    }));

    const opened = await GET(new NextRequest(`${origin}/api/diagnostic/v3`, {
      headers: { cookie: "push_internal=1" },
    }));
    const sessionCookie = opened.headers.get("set-cookie")!.split(";")[0];
    const cookie = `${sessionCookie}; push_internal=1`;
    const started = await POST(request({ action: "start", attribution }, cookie));
    let session = (await started.json()).session;

    const step = await POST(request({
      action: "answers",
      expected_version: session.record_version,
      step: 1,
      completed_step: 1,
      answers: { situation: "decision" },
      attribution,
    }, cookie));
    session = (await step.json()).session;
    const repeated = await POST(request({
      action: "answers",
      expected_version: session.record_version,
      step: 1,
      completed_step: 1,
      answers: { situation: "decision" },
      attribution,
    }, cookie));
    expect(repeated.status).toBe(200);
    session = (await repeated.json()).session;

    const saved = await POST(request({
      action: "answers",
      expected_version: session.record_version,
      step: 8,
      completed_step: 9,
      answers,
      attribution,
    }, cookie));
    session = (await saved.json()).session;
    const partial = await POST(request({
      action: "partial",
      expected_version: session.record_version,
      attribution,
    }, cookie));
    session = (await partial.json()).session;
    const identified = await POST(request({
      action: "identify",
      expected_version: session.record_version,
      identity: { first_name: "Fictional", email: "qa@example.com", company: "QA" },
      attribution,
    }, cookie));
    session = (await identified.json()).session;
    const qualified = await POST(request({
      action: "qualification",
      expected_version: session.record_version,
      qualification: { role: "cto", org_size: "51_100" },
      attribution,
    }, cookie));
    session = (await qualified.json()).session;
    expect(session.route).toBe("conversation");

    await POST(request({
      action: "view",
      stage: session.stage,
      answer_revision: session.answer_revision,
      step: 8,
      attribution,
    }, cookie));
    const firstClick = await POST(request({
      action: "booking_click",
      expected_version: session.record_version,
      booking_card_position: "top",
      attribution,
    }, cookie));
    session = (await firstClick.json()).session;
    const secondClick = await POST(request({
      action: "booking_click",
      expected_version: session.record_version,
      booking_card_position: "bottom",
      attribution,
    }, cookie));
    expect(secondClick.status).toBe(200);

    const byName = (name: string) => calls.filter((call) => call.event === name);
    const touch = {
      utm_source: "linkedin",
      utm_medium: "dm",
      utm_campaign: "e1_dm",
      utm_content: "note-1",
      referrer: "https://www.linkedin.com",
      internal: true,
      route: "/api/diagnostic/v3",
    };
    expect(byName("diagnostic_opened")).toHaveLength(1);
    expect(byName("diagnostic_opened")[0].properties).toMatchObject({
      route: "/api/diagnostic/v3",
      internal: true,
    });
    expect(byName("diagnostic_opened")[0].properties.utm_source).toBeUndefined();
    expect(byName("diagnostic_started")).toHaveLength(1);
    expect(byName("diagnostic_started")[0].properties).toMatchObject(touch);
    expect(byName("diagnostic_step")).toHaveLength(2);
    expect(byName("diagnostic_step")[0].properties).toMatchObject({ ...touch, step_index: 0, question_id: "situation" });
    expect(byName("diagnostic_step")[1].properties).toMatchObject({ ...touch, step_index: 8, question_id: "context" });
    expect(byName("diagnostic_completed")).toHaveLength(1);
    expect(byName("diagnostic_completed")[0].properties).toMatchObject(touch);
    expect(byName("booking_offered")).toHaveLength(1);
    expect(byName("booking_offered")[0].properties).toMatchObject(touch);
    expect(byName("booking_clicked")).toHaveLength(1);
    expect(byName("booking_clicked")[0].properties).toMatchObject({ ...touch, persona: "conversation" });
    expect(JSON.stringify(calls)).not.toContain("qa@example.com");
    expect(JSON.stringify(calls)).not.toContain("trk");
    expect(JSON.stringify(calls)).not.toContain("raw-session");
  });
});
