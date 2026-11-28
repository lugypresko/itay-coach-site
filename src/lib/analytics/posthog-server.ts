/**
 * Server-side PostHog funnel capture.
 *
 * Events are emitted from API routes, never from the browser: an ad-blocker
 * cannot drop them and no project key ever reaches public JavaScript.
 *
 * PRIVACY RULE (strict): this module must never receive or forward personal
 * data. The only properties allowed through are `language`, `persona`, `role`,
 * `company_size_band`, `route` and `reason_codes`, and each must be a coarse
 * enum or a route name. Email, name, company name, free-text notes, IP address
 * and user agent are forbidden here, now and in any later call site.
 *
 * FAILURE RULE: telemetry is best effort. When POSTHOG_KEY is absent every
 * call is a no-op, and any transport failure is swallowed so a visitor request
 * behaves exactly as it did before this module existed.
 */

/** PostHog EU cloud for this project. */
export const POSTHOG_CAPTURE_HOST = "https://eu.i.posthog.com";

/** Hard ceiling for a capture round trip. */
export const POSTHOG_CAPTURE_TIMEOUT_MS = 2000;

export type FunnelEventName =
  | "diagnostic_started"
  | "diagnostic_completed"
  | "fit_call_submitted"
  | "fit_call_failed";

export type FunnelEventProperties = {
  language?: string;
  persona?: string;
  role?: string;
  company_size_band?: string;
  route?: string;
  reason_codes?: string[];
};

/** Property allowlist. Anything else a caller passes is dropped, not sent. */
const ALLOWED_STRING_PROPERTIES = [
  "language",
  "persona",
  "role",
  "company_size_band",
  "route",
] as const;

const ALLOWED_LIST_PROPERTIES = ["reason_codes"] as const;

function safeProperties(input: FunnelEventProperties | undefined): Record<string, string | string[]> {
  const output: Record<string, string | string[]> = {};
  if (!input) return output;
  for (const key of ALLOWED_STRING_PROPERTIES) {
    const value = input[key];
    if (typeof value === "string" && value.trim()) output[key] = value.trim().slice(0, 120);
  }
  for (const key of ALLOWED_LIST_PROPERTIES) {
    const value = input[key];
    if (Array.isArray(value)) {
      const codes = value.filter((code): code is string => typeof code === "string" && Boolean(code.trim()));
      if (codes.length) output[key] = codes.map((code) => code.trim().slice(0, 120));
    }
  }
  return output;
}

/**
 * The existing anonymous session id, or a random UUID when the visitor has no
 * session yet. Never an email, never a name.
 */
export function anonymousDistinctId(sessionId?: string | null): string {
  const value = typeof sessionId === "string" ? sessionId.trim() : "";
  if (value) return value;
  return globalThis.crypto.randomUUID();
}

/**
 * Fire one funnel event. Resolves after the request settles or times out;
 * never rejects and never throws.
 */
export async function captureFunnelEvent(input: {
  event: FunnelEventName;
  distinctId?: string | null;
  properties?: FunnelEventProperties;
}): Promise<void> {
  const apiKey = process.env.POSTHOG_KEY?.trim();
  if (!apiKey) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), POSTHOG_CAPTURE_TIMEOUT_MS);
  try {
    await fetch(`${POSTHOG_CAPTURE_HOST}/capture/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        event: input.event,
        distinct_id: anonymousDistinctId(input.distinctId),
        properties: safeProperties(input.properties),
        timestamp: new Date().toISOString(),
      }),
      signal: controller.signal,
      cache: "no-store",
    });
  } catch {
    // Telemetry must never change a visitor's response.
  } finally {
    clearTimeout(timer);
  }
}
