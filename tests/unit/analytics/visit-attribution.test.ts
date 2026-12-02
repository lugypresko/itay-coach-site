import { describe, expect, it } from "vitest";
import {
  applyVisitCapture,
  attributionFromLanding,
  firstTouchAttribution,
  internalCookieAssignment,
  isInternalCookie,
  referrerOrigin,
  sanitizeAttribution,
  sessionEventRecorded,
} from "@/lib/analytics/visit-attribution";

describe("visit attribution", () => {
  it("keeps campaign tokens and reduces the referrer to its origin", () => {
    expect(attributionFromLanding(
      "?utm_source=linkedin&utm_medium=dm&utm_campaign=e1_dm&utm_content=note-1&utm_term=ignore",
      "https://www.linkedin.com/in/someone?trk=secret#fragment",
    )).toEqual({
      utm_source: "linkedin",
      utm_medium: "dm",
      utm_campaign: "e1_dm",
      utm_content: "note-1",
      referrer: "https://www.linkedin.com",
    });
    expect(referrerOrigin("https://user:pass@evil.test/private")).toBeUndefined();
    expect(referrerOrigin("javascript:alert(1)")).toBeUndefined();
  });

  it("drops values that can carry contact details", () => {
    expect(sanitizeAttribution({
      utm_source: "qa@example.com",
      utm_medium: "has space",
      utm_campaign: "https://evil.test/a",
      utm_content: "",
      referrer: "https://community.example/chat?phone=555",
      email: "qa@example.com",
      name: "Fictional",
    })).toEqual({ referrer: "https://community.example" });
  });

  it("keeps the first landing, including one without campaign parameters", () => {
    const first = firstTouchAttribution(null, "", "https://news.example/story");
    expect(first.persist).toBe(true);
    expect(first.attribution).toEqual({ referrer: "https://news.example" });

    const stored = JSON.stringify(first.attribution);
    const second = firstTouchAttribution(
      stored,
      "?utm_source=linkedin&utm_medium=post&utm_campaign=e2_post",
      "https://www.linkedin.com/feed",
    );
    expect(second.persist).toBe(false);
    expect(second.attribution).toEqual({ referrer: "https://news.example" });

    const empty = firstTouchAttribution(null, "", "");
    expect(empty).toEqual({ attribution: {}, persist: true });
    const keptEmpty = firstTouchAttribution("{}", "?utm_source=community&utm_medium=whatsapp&utm_campaign=e3_community", "");
    expect(keptEmpty).toEqual({ attribution: {}, persist: false });

    const corrupt = firstTouchAttribution(
      "{bad",
      "?utm_source=linkedin&utm_medium=post&utm_campaign=e2_post",
      "https://www.linkedin.com/feed",
    );
    expect(corrupt).toEqual({
      attribution: {
        utm_source: "linkedin",
        utm_medium: "post",
        utm_campaign: "e2_post",
        referrer: "https://www.linkedin.com",
      },
      persist: true,
    });
  });

  it("sets a long-lived internal flag from ?internal=1 and refreshes the cookie later", () => {
    const marked = applyVisitCapture({
      storedAttribution: null,
      search: "?internal=1&utm_source=linkedin&utm_medium=dm&utm_campaign=e1_dm",
      referrer: "",
      internalFlag: null,
      secure: true,
    });
    expect(marked.internalFlagToStore).toBe(true);
    expect(marked.cookie).toBe(internalCookieAssignment(true));
    expect(marked.cookie).toContain("push_internal=1");
    expect(marked.cookie).toContain("Secure");
    expect(marked.attribution.utm_campaign).toBe("e1_dm");

    const returning = applyVisitCapture({
      storedAttribution: JSON.stringify(marked.attribution),
      search: "",
      referrer: "https://itayfoyerstein.com/diagnostic",
      internalFlag: "1",
      secure: false,
    });
    expect(returning.internalFlagToStore).toBe(false);
    expect(returning.attributionToStore).toBeNull();
    expect(returning.cookie).toContain("push_internal=1");
    expect(returning.cookie).not.toContain("Secure");
    expect(isInternalCookie(returning.cookie)).toBe(true);
    expect(isInternalCookie("diagnostic_v3_session=abc")).toBe(false);
    expect(isInternalCookie("push_internal=%")).toBe(false);
    expect(isInternalCookie("push_internal=%; diagnostic_v3_session=abc")).toBe(false);
  });

  it("recognizes a completed question or booking click once", () => {
    const events = ["2:q1_complete", "4:book_call_click:top", "4:navigation_next:0_1:uuid"];
    expect(sessionEventRecorded(events, "q1_complete")).toBe(true);
    expect(sessionEventRecorded(events, "book_call_click")).toBe(true);
    expect(sessionEventRecorded(events, "q2_complete")).toBe(false);
    expect(sessionEventRecorded(events, "q12_complete")).toBe(false);
  });
});
