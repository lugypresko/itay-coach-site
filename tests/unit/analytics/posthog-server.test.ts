import { describe, it, expect, vi, afterEach } from "vitest";
import {
  captureFunnelEvent,
  anonymousDistinctId,
} from "@/lib/analytics/posthog-server";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function captureFetch() {
  const calls: Array<{ url: string; body: { event: string; distinct_id: string; properties: Record<string, unknown> } }> = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init: { body: string }) => {
    calls.push({ url, body: JSON.parse(init.body) as { event: string; distinct_id: string; properties: Record<string, unknown> } });
    return { ok: true, status: 200 } as Response;
  }));
  return calls;
}

describe("posthog-server privacy and fail-closed", () => {
  it("derives a stable anon_ id and never returns the raw session id", async () => {
    const id1 = await anonymousDistinctId("secret-session-123", "identity-secret");
    const id2 = await anonymousDistinctId("secret-session-123", "identity-secret");
    expect(id1).toBe(id2);           // stable per session
    expect(id1.startsWith("anon_")).toBe(true);
    expect(id1).not.toContain("secret-session-123");
  });

  it("fails closed: no POSTHOG_KEY -> zero network calls", async () => {
    vi.stubEnv("POSTHOG_KEY", "");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "s");
    const calls = captureFetch();
    await captureFunnelEvent({ event: "diagnostic_started", distinctId: "abc" });
    expect(calls.length).toBe(0);
  });

  it("fails closed: no POSTHOG_IDENTITY_SECRET -> zero network calls (raw id must not leak)", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "");
    const calls = captureFetch();
    await captureFunnelEvent({ event: "diagnostic_started", distinctId: "raw-session-id" });
    expect(calls.length).toBe(0);
  });

  it("sends only the HMAC-derived anon_ id, never the raw session id", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    const calls = captureFetch();
    await captureFunnelEvent({
      event: "diagnostic_completed",
      distinctId: "raw-session-id",
      properties: { route: "/api/diagnostic/v3" },
    });
    expect(calls.length).toBe(1);
    const sent = calls[0].body;
    expect(sent.event).toBe("diagnostic_completed");
    expect(sent.distinct_id.startsWith("anon_")).toBe(true);
    expect(sent.distinct_id).not.toContain("raw-session-id");
    expect(JSON.stringify(sent)).not.toContain("raw-session-id");
    // person profiles disabled
    expect(sent.properties.$process_person_profile).toBe(false);
    // only route passed through
    expect(sent.properties.route).toBe("/api/diagnostic/v3");
  });

  it("captures every canonical funnel step with one stable anonymous ID and no PII", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    const calls = captureFetch();
    const stages = [
      "diagnostic_opened",
      "diagnostic_started",
      "diagnostic_questions_completed",
      "diagnostic_first_read_ready",
      "diagnostic_first_read_viewed",
      "diagnostic_identity_submitted",
      "diagnostic_completed",
      "diagnostic_result_viewed",
      "diagnostic_qualification_submitted",
      "diagnostic_qualification_skipped",
      "diagnostic_step",
      "booking_offered",
      "booking_clicked",
    ] as const;
    for (const stage of stages) {
      await captureFunnelEvent({
        event: stage,
        distinctId: "private-session-value",
        // Deliberately supply forbidden properties; nothing personal can escape.
        properties: { route: "/api/diagnostic/v3", email: "qa@example.test" } as never,
      });
    }
    expect(calls.map((call) => call.body.event)).toEqual([...stages]);
    expect(new Set(calls.map((call) => call.body.distinct_id)).size).toBe(1);
    expect(calls[0].body.distinct_id).toMatch(/^anon_[0-9a-f]{64}$/);
    for (const call of calls) {
      expect(JSON.stringify(call.body)).not.toContain("private-session-value");
      expect(JSON.stringify(call.body)).not.toContain("qa@example.test");
      expect(call.body.properties.$process_person_profile).toBe(false);
    }
  });

  it("drops forbidden properties (email/name) via the allowlist", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    const calls = captureFetch();
    await captureFunnelEvent({
      event: "fit_call_submitted",
      distinctId: "x",
      properties: {
        route: "/api/fit-call/lead",
        email: "a@b.com",
        name: "Bob",
        answer: "free text",
        sessionId: "raw-session",
        path: "/private/path",
        query: "?token=secret",
        ip: "203.0.113.7",
        userAgent: "QA Browser",
        company: "Acme",
        notes: "private note",
      } as never,
    });
    const sent = calls[0].body;
    for (const key of ["email", "name", "answer", "sessionId", "path", "query", "ip", "userAgent", "company", "notes"]) {
      expect(sent.properties[key]).toBeUndefined();
    }
    expect(sent.properties.route).toBe("/api/fit-call/lead");
  });

  it("keeps campaign tokens, referrer origin, step, and the internal flag, and drops PII", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    const calls = captureFetch();
    await captureFunnelEvent({
      event: "diagnostic_started",
      distinctId: "raw-session-id",
      properties: {
        route: "/api/diagnostic/v3",
        utm_source: "linkedin",
        utm_medium: "dm",
        utm_campaign: "e1_dm",
        utm_content: "note-1",
        referrer: "https://www.linkedin.com/in/someone?trk=secret",
        internal: true,
        step_index: 0,
        question_id: "situation",
        email: "qa@example.com",
      } as never,
    });
    const sent = calls[0].body.properties;
    expect(sent).toMatchObject({
      route: "/api/diagnostic/v3",
      utm_source: "linkedin",
      utm_medium: "dm",
      utm_campaign: "e1_dm",
      utm_content: "note-1",
      referrer: "https://www.linkedin.com",
      internal: true,
      step_index: 0,
      question_id: "situation",
    });
    expect(JSON.stringify(calls[0].body)).not.toContain("qa@example.com");
    expect(JSON.stringify(calls[0].body)).not.toContain("trk");
    expect(JSON.stringify(calls[0].body)).not.toContain("/in/");

    await captureFunnelEvent({
      event: "diagnostic_step",
      distinctId: "raw-session-id",
      properties: {
        utm_source: "a@b.com",
        utm_medium: "has space",
        referrer: "javascript:alert(1)",
        internal: false,
        step_index: 9,
        question_id: "Situation",
      },
    });
    const dropped = calls[1].body.properties;
    expect(dropped.utm_source).toBeUndefined();
    expect(dropped.utm_medium).toBeUndefined();
    expect(dropped.referrer).toBeUndefined();
    expect(dropped.internal).toBeUndefined();
    expect(dropped.step_index).toBeUndefined();
    expect(dropped.question_id).toBeUndefined();

    await captureFunnelEvent({
      event: "diagnostic_step",
      distinctId: "raw-session-id",
      properties: {
        utm_source: "a".repeat(64),
        referrer: `https://example.test/${"a".repeat(479)}`,
        step_index: 0,
        question_id: "a".repeat(32),
      } as never,
    });
    const keptBoundary = calls[2].body.properties;
    expect(keptBoundary.utm_source).toBe("a".repeat(64));
    expect(keptBoundary.referrer).toBe("https://example.test");
    expect(keptBoundary.step_index).toBe(0);
    expect(keptBoundary.question_id).toBe("a".repeat(32));

    await captureFunnelEvent({
      event: "diagnostic_step",
      distinctId: "raw-session-id",
      properties: {
        utm_source: "a".repeat(65),
        referrer: `https://example.test/${"a".repeat(480)}`,
        step_index: -1,
        question_id: "a".repeat(33),
      } as never,
    });
    const droppedBoundary = calls[3].body.properties;
    expect(droppedBoundary.utm_source).toBeUndefined();
    expect(droppedBoundary.referrer).toBeUndefined();
    expect(droppedBoundary.step_index).toBeUndefined();
    expect(droppedBoundary.question_id).toBeUndefined();

    await captureFunnelEvent({
      event: "diagnostic_step",
      distinctId: "raw-session-id",
      properties: { step_index: 1.5 } as never,
    });
    expect(calls[4].body.properties.step_index).toBeUndefined();
  });

  it("swallows transport failures", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    const failing = vi.fn(async () => {
      throw new Error("network down");
    });
    vi.stubGlobal("fetch", failing);
    await expect(captureFunnelEvent({
      event: "diagnostic_started",
      distinctId: "raw-session-id",
    })).resolves.toBeUndefined();
    expect(failing).toHaveBeenCalledTimes(1);
  });
});