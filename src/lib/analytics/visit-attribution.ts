/**
 * First-touch visit attribution for diagnostic measurement.
 *
 * Stored values are campaign tokens and a referrer origin. Email addresses,
 * URL paths, query strings, and fragments are rejected so this payload cannot
 * carry contact details or return tokens.
 */

export const VISIT_ATTRIBUTION_STORAGE_KEY = "push_visit_attribution";
export const INTERNAL_TRAFFIC_STORAGE_KEY = "push_internal";
export const INTERNAL_TRAFFIC_COOKIE = "push_internal";

/** About 400 days, the long-lived browser cookie cap. */
export const INTERNAL_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 400;

export const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export type UtmField = (typeof UTM_FIELDS)[number];
export type VisitAttribution = Partial<Record<UtmField | "referrer" | "article_id", string>>;

const UTM_VALUE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

export function sanitizeUtmValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!UTM_VALUE.test(trimmed)) return undefined;
  return trimmed;
}

/** Keep scheme and host only. Paths and queries can hold private tokens. */
export function referrerOrigin(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500) return undefined;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    if (url.username || url.password) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export function sanitizeAttribution(input: unknown): VisitAttribution {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const record = input as Record<string, unknown>;
  const output: VisitAttribution = {};
  for (const key of UTM_FIELDS) {
    const value = sanitizeUtmValue(record[key]);
    if (value) output[key] = value;
  }
  const allowedArticle = /^fcso_(?:0[1-9]|1[0-9]|20|faq_(?:hub|ai-roi|delivery|ownership|agents|productivity|adoption|product|cost|board|advisory))$/;
  if (typeof record.article_id === "string" && allowedArticle.test(record.article_id)) {
    output.article_id = record.article_id;
  }
  const referrer = referrerOrigin(record.referrer);
  if (referrer) output.referrer = referrer;
  return output;
}

export function attributionFromLanding(search: string, referrer: string): VisitAttribution {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const raw: Record<string, string> = {};
  for (const key of UTM_FIELDS) {
    const value = params.get(key);
    if (value) raw[key] = value;
  }
  if (referrer) raw.referrer = referrer;
  return sanitizeAttribution(raw);
}

/**
 * First landing wins, including a landing with no campaign parameters.
 * A stored JSON object is kept; only a missing or corrupt value is replaced.
 */
export function firstTouchAttribution(
  stored: string | null,
  search: string,
  referrer: string,
): { attribution: VisitAttribution; persist: boolean } {
  if (stored !== null) {
    try {
      const parsed = JSON.parse(stored) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return { attribution: sanitizeAttribution(parsed), persist: false };
      }
    } catch {
      // Replace corrupt storage with this landing.
    }
  }
  return { attribution: attributionFromLanding(search, referrer), persist: true };
}

export function isInternalSearch(search: string): boolean {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  return params.get("internal") === "1";
}

export function isInternalCookie(cookieHeader: string | null | undefined): boolean {
  if (!cookieHeader) return false;
  return cookieHeader.split(";").some((part) => {
    const [name, ...rest] = part.trim().split("=");
    // Compare the raw value. decodeURIComponent throws on a malformed escape
    // such as "%", and this check must never fail a diagnostic request.
    return name === INTERNAL_TRAFFIC_COOKIE && rest.join("=") === "1";
  });
}

export function internalCookieAssignment(secure: boolean): string {
  const securePart = secure ? "; Secure" : "";
  return `${INTERNAL_TRAFFIC_COOKIE}=1; Path=/; Max-Age=${INTERNAL_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${securePart}`;
}

export function sessionEventRecorded(events: readonly string[], name: string): boolean {
  return events.some((key) => key.split(":")[1] === name);
}

export type VisitCaptureResult = {
  attribution: VisitAttribution;
  /** JSON to write, or null when session storage already holds the first touch. */
  attributionToStore: string | null;
  /** True only when this visit is the one that should set the long-lived flag. */
  internalFlagToStore: boolean;
  /** Cookie assignment, or null when the visitor is not internal. */
  cookie: string | null;
};

export function applyVisitCapture(input: {
  storedAttribution: string | null;
  search: string;
  referrer: string;
  internalFlag: string | null;
  secure: boolean;
}): VisitCaptureResult {
  const touch = firstTouchAttribution(input.storedAttribution, input.search, input.referrer);
  const alreadyInternal = input.internalFlag === "1";
  const internal = alreadyInternal || isInternalSearch(input.search);
  return {
    attribution: touch.attribution,
    attributionToStore: touch.persist ? JSON.stringify(touch.attribution) : null,
    internalFlagToStore: internal && !alreadyInternal,
    cookie: internal ? internalCookieAssignment(input.secure) : null,
  };
}

/** Browser entry point. Safe to call more than once; the first call wins. */
export function captureVisitInBrowser(): VisitAttribution {
  if (typeof window === "undefined") return {};
  try {
    const result = applyVisitCapture({
      storedAttribution: sessionStorage.getItem(VISIT_ATTRIBUTION_STORAGE_KEY),
      search: window.location.search,
      referrer: document.referrer,
      internalFlag: localStorage.getItem(INTERNAL_TRAFFIC_STORAGE_KEY),
      secure: window.location.protocol === "https:",
    });
    if (result.attributionToStore !== null) {
      sessionStorage.setItem(VISIT_ATTRIBUTION_STORAGE_KEY, result.attributionToStore);
    }
    if (result.internalFlagToStore) localStorage.setItem(INTERNAL_TRAFFIC_STORAGE_KEY, "1");
    if (result.cookie) document.cookie = result.cookie;
    // CTA context belongs to this diagnostic URL only, never to stored acquisition.
    return sanitizeAttribution({
      ...result.attribution,
      article_id: new URLSearchParams(window.location.search).get("article_id"),
    });
  } catch {
    return {};
  }
}
