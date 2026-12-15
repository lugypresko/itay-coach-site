/**
 * Server-side PostHog funnel capture.
 *
 * Events are emitted from API routes, never from the browser: an ad-blocker
 * cannot drop them and no project key ever reaches public JavaScript.
 *
 * PRIVACY RULE (strict): this module must never receive or forward personal
 * data. Allowed properties are coarse enums or route names (`language`,
 * `persona`, `role`, `company_size_band`, `route`, `reason_codes`,
 * `question_id`), campaign tokens (`utm_source`, `utm_medium`, `utm_campaign`,
 * `utm_content`), a series article ID, a referrer origin, a boolean `internal` flag, and an integer
 * `step_index` from 0 to 8. Email, name, company name, free-text notes, URL
 * paths, query strings, IP address and user agent are forbidden here, now and
 * in any later call site.
 *
 * IDENTITY RULE (security, PR #18): the diagnostic session ID grants API access
 * and MUST NOT leave our backend. Every event's distinct_id is an HMAC-SHA256
 * of the session ID keyed by POSTHOG_IDENTITY_SECRET, prefixed `anon_`, so the
 * value is stable per session but not reversible and not replayable. Without
 * the identity secret capture fails closed.
 *
 * FAILURE RULE: telemetry is best effort. When POSTHOG_KEY (and the identity
 * secret) are absent every call is a no-op, and any transport failure is
 * swallowed so a visitor request behaves exactly as it did before this module
 * existed.
 */

import { sanitizeAttribution } from "@/lib/analytics/visit-attribution";

/** PostHog ingestion host. Defaults to the EU cloud; configurable via env. */
export const POSTHOG_CAPTURE_HOST = process.env.POSTHOG_HOST?.trim() || "https://eu.i.posthog.com";

/** Hard ceiling for a capture round trip. */
export const POSTHOG_CAPTURE_TIMEOUT_MS = 2000;

export type FunnelEventName =
  | "diagnostic_opened"
  | "diagnostic_started"
  | "diagnostic_questions_completed"
  | "diagnostic_first_read_ready"
  | "diagnostic_first_read_viewed"
  | "diagnostic_identity_submitted"
  | "diagnostic_completed"
  | "diagnostic_result_viewed"
  | "diagnostic_qualification_submitted"
  | "diagnostic_qualification_skipped"
  | "diagnostic_step"
  | "booking_offered"
  | "booking_clicked"
  | "fit_call_submitted"
  | "fit_call_failed";

export type FunnelEventProperties = {
  language?: string;
  persona?: string;
  role?: string;
  company_size_band?: string;
  route?: string;
  reason_codes?: string[];
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  article_id?: string;
  referrer?: string;
  question_id?: string;
  internal?: boolean;
  step_index?: number;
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

const QUESTION_ID = /^[a-z_]{1,32}$/;

function safeProperties(
  input: FunnelEventProperties | undefined,
): Record<string, string | string[] | number | boolean> {
  const output: Record<string, string | string[] | number | boolean> = {};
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
  Object.assign(output, sanitizeAttribution(input));
  if (typeof input.question_id === "string" && QUESTION_ID.test(input.question_id)) {
    output.question_id = input.question_id;
  }
  if (
    typeof input.step_index === "number" &&
    Number.isInteger(input.step_index) &&
    input.step_index >= 0 &&
    input.step_index <= 8
  ) {
    output.step_index = input.step_index;
  }
  if (input.internal === true) output.internal = true;
  return output;
}

/**
 * Derive an analytics-only identifier with a secret HMAC key. The original
 * diagnostic session id grants access to diagnostic APIs and MUST NOT leave
 * our backend. Different deployment environments should use different secrets.
 */
export async function anonymousDistinctId(
  sessionId: string | null | undefined,
  secret: string,
): Promise<string> {
  const id = typeof sessionId === "string" ? sessionId.trim() : "";
  if (!id) return globalThis.crypto.randomUUID();
  const encoder = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = new Uint8Array(
    await globalThis.crypto.subtle.sign("HMAC", key, encoder.encode(`posthog:v1:${id}`)),
  );
  return `anon_${Array.from(signature, (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
}

/** True when both the project key and the identity secret are configured. */
export function telemetryConfigured(): boolean {
  return Boolean(process.env.POSTHOG_KEY?.trim() && process.env.POSTHOG_IDENTITY_SECRET?.trim());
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
  const identityKey = process.env.POSTHOG_IDENTITY_SECRET?.trim();
  // Fail closed: emitting raw diagnostic session IDs violates the analytics contract.
  if (!apiKey || !identityKey) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), POSTHOG_CAPTURE_TIMEOUT_MS);
  try {
    const distinctId = await anonymousDistinctId(input.distinctId, identityKey);
    await fetch(`${POSTHOG_CAPTURE_HOST}/capture/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        event: input.event,
        distinct_id: distinctId,
        properties: { ...safeProperties(input.properties), $process_person_profile: false },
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
