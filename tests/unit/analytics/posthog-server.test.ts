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
  const calls: Array<{ url: string; body: any }> = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init: any) => {
    calls.push({ url, body: JSON.parse(init.body) });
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

  it("drops forbidden properties (email/name) via the allowlist", async () => {
    vi.stubEnv("POSTHOG_KEY", "phc_test");
    vi.stubEnv("POSTHOG_IDENTITY_SECRET", "identity-secret");
    const calls = captureFetch();
    await captureFunnelEvent({
      event: "fit_call_submitted",
      distinctId: "x",
      // @ts-expect-error deliberately passing forbidden fields
      properties: { route: "/api/fit-call/lead", email: "a@b.com", name: "Bob" },
    });
    const sent = calls[0].body;
    expect(sent.properties.email).toBeUndefined();
    expect(sent.properties.name).toBeUndefined();
    expect(sent.properties.route).toBe("/api/fit-call/lead");
  });
});