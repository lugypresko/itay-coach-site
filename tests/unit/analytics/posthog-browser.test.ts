import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { sanitizeUtmValue } from "../../../src/lib/analytics/visit-attribution";

const source = readFileSync(new URL("../../../src/components/posthog-browser.tsx", import.meta.url), "utf8");
const callback = source.match(/before_send:(function\(event\)\{[\s\S]*?\n  \})\n\}\);/)?.[1];

function capture(search: string, options: { stored?: string; cookie?: string; blocked?: boolean; event?: string } = {}, properties: Record<string, unknown> = {}) {
  if (!callback) throw new Error("PostHog before_send callback missing");
  const beforeSend = runInNewContext(`(${callback})`, {
    window: {
      location: new URL(`https://itayfoyerstein.com/diagnostic${search}`),
      localStorage: { getItem: () => {
        if (options.blocked) throw new Error("storage unavailable");
        return options.stored ?? null;
      } },
    },
    document: { cookie: options.cookie ?? "" },
    URLSearchParams,
  }) as (event: { event: string; properties: Record<string, unknown> }) => { properties: Record<string, unknown> } | null;
  return beforeSend({ event: options.event ?? "$pageview", properties })?.properties;
}

describe("PostHog browser pageview privacy and campaign attribution", () => {
  it("restores only approved URL campaign tokens, never the raw query or SDK values", () => {
    const result = capture("?utm_source=linkedin&utm_medium=dm&utm_campaign=e1_dm&utm_content=fcso_01&utm_term=private&return=secret-token&email=test%40example.com#private", {}, {
      $current_url: "https://itayfoyerstein.com/diagnostic?return=secret-token",
      $referrer: "https://example.com/private?secret=123",
      $initial_utm_source: "untrusted",
      utm_source: "wrong",
      $set: { $initial_current_url: "secret-token" },
      $set_once: { $initial_referrer: "private" },
      gclid: "secret",
      $session_id: "retained-session",
    });
    expect(result).toEqual({
      $current_url: "https://itayfoyerstein.com/diagnostic",
      $pathname: "/diagnostic",
      utm_source: "linkedin",
      utm_medium: "dm",
      utm_campaign: "e1_dm",
      utm_content: "fcso_01",
      $session_id: "retained-session",
    });
  });

  it.each(["user@example.com", "https://example.com/private", "a b", "x".repeat(65), "-invalid", "", "linkedin", "  e1_dm  ", "fcso_01.test-1"])("matches existing sanitizer for %s", (value) => {
    expect(capture(`?utm_source=${encodeURIComponent(value)}`)?.utm_source).toBe(sanitizeUtmValue(value));
  });

  it("does not fabricate source or internal classification from SDK properties", () => {
    expect(capture("", {}, { utm_source: "old", internal: true })).toEqual({
      $current_url: "https://itayfoyerstein.com/diagnostic", $pathname: "/diagnostic",
    });
  });

  it("marks internal traffic via URL, durable flag, or cookie", () => {
    expect(capture("?internal=1")?.internal).toBe(true);
    expect(capture("", { stored: "1" })?.internal).toBe(true);
    expect(capture("", { cookie: "other=1; push_internal=1" })?.internal).toBe(true);
    expect(capture("?internal=0", { cookie: "push_internal=10" })?.internal).toBeUndefined();
  });

  it("still captures safe tokens when storage is unavailable", () => {
    expect(capture("?utm_source=linkedin", { blocked: true, cookie: "push_internal=1" })).toMatchObject({ utm_source: "linkedin", internal: true });
  });

  it("rejects all events except pageview", () => {
    expect(capture("?utm_source=linkedin", { event: "$autocapture" })).toBeUndefined();
  });
});
