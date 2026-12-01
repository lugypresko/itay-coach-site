import { after, NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { complete } from "@/lib/diagnostic-v3/contracts";
import {
  getStore,
  newSession,
  token,
  Conflict,
  save,
} from "@/lib/diagnostic-v3/store";
import {
  act,
  event,
  bookingUrl,
  publicSession,
  deliverSummary,
  shouldAutoSendSummary,
} from "@/lib/diagnostic-v3/service";
import { bookingOffer } from "@/lib/diagnostic-v3/booking";
import { runTransitionCheck } from "@/lib/diagnostic-v3/watchdog";
import {
  captureFunnelEvent,
  type FunnelEventProperties,
} from "@/lib/analytics/posthog-server";
import { questions } from "@/lib/diagnostic-v3/questions";
import {
  isInternalCookie,
  sanitizeAttribution,
  sessionEventRecorded,
} from "@/lib/analytics/visit-attribution";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "diagnostic_v3_session";

/** Fire a V3 funnel event with an HMAC-derived anonymous ID (never the raw session id). HMAC is computed once inside captureFunnelEvent; this wrapper only validates prerequisites. */
async function funnel(
  event:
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
    | "booking_clicked",
  sessionId: string | null | undefined,
  extra: FunnelEventProperties = {},
) {
  const secret = process.env.POSTHOG_IDENTITY_SECRET?.trim();
  if (!secret) return; // fail closed: no identity secret, no event
  await captureFunnelEvent({
    event,
    distinctId: sessionId,
    properties: { route: "/api/diagnostic/v3", ...extra },
  });
}
function visitProperties(
  req: NextRequest,
  input?: Record<string, unknown>,
  includeAttribution = false,
): FunnelEventProperties {
  const properties: FunnelEventProperties = {};
  if (isInternalCookie(req.headers.get("cookie"))) properties.internal = true;
  if (includeAttribution && input) Object.assign(properties, sanitizeAttribution(input.attribution));
  return properties;
}
const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 30 * 86400,
};
function json(value: unknown, status = 200) {
  return NextResponse.json(value, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
function enabled() {
  return (
    process.env.VERCEL_ENV !== "production" ||
    process.env.DIAGNOSTIC_V3_PRODUCTION_ENABLED === "true"
  );
}
function scheduleWatchdog(sessionId: string) {
  if (process.env.VERCEL_ENV !== "preview") return;
  try {
    after(() => runTransitionCheck(sessionId));
  } catch {
    // Scheduling failure must never change a successfully persisted user action.
    console.warn("diagnostic-v3-watchdog-schedule-unavailable");
  }
}

const healthCache = globalThis as typeof globalThis & {
  __v3Health?: { until: number; result: Promise<unknown> };
};
async function syntheticHealth() {
  const parsed = new URL(process.env.DIAGNOSTIC_V3_DATABASE_URL ?? "");
  if (!/^ep-icy-fire-b9b5tsic(?:-pooler)?\./.test(parsed.hostname) || parsed.pathname !== "/neondb")
    throw new Error("Preview database configuration mismatch");
  const store = getStore();
  const auth = token();
  const s = newSession();
  await store.create(s, auth);
  let read = false;
  try { read = (await store.read(auth))?.id === s.id; }
  finally { await store.remove(auth); }
  const removed = (await store.read(auth)) === null;
  if (!read || !removed) throw new Error("Synthetic application persistence check failed");
  return { database_variable_present: true, hostname: parsed.hostname,
    database: "neondb", synthetic_session_id: s.id, write: true, read, delete: removed };
}

export async function GET(req: NextRequest) {
  if (!enabled()) return json({ error: "Diagnostic V3 is not enabled." }, 404);
  try {
    if (process.env.VERCEL_ENV === "preview" && req.nextUrl.searchParams.get("health") === "synthetic") {
      if (!healthCache.__v3Health || healthCache.__v3Health.until < Date.now())
        healthCache.__v3Health = { until: Date.now() + 600000, result: syntheticHealth() };
      return json(await healthCache.__v3Health.result);
    }
    const store = getStore();
    const returnToken = req.nextUrl.searchParams.get("return");
    if (returnToken) {
      const auth = token();
      const ok = await store.consumeReturn(returnToken, auth);
      const response = NextResponse.redirect(
        new URL(ok ? "/diagnostic" : "/diagnostic?return_expired=1", req.url),
        303,
      );
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("Referrer-Policy", "no-referrer");
      if (ok) response.cookies.set(COOKIE, auth, options);
      return response;
    }
    const auth = req.cookies.get(COOKIE)?.value;
    const s = auth ? await store.read(auth) : null;
    if (s) return json({ session: publicSession(s) });
    const newAuth = token();
    const fresh = newSession();
    event(fresh, "view");
    await store.create(fresh, newAuth);
    await funnel("diagnostic_opened", fresh.id, visitProperties(req));
    const response = json({ session: publicSession(fresh) });
    response.cookies.set(COOKIE, newAuth, options);
    return response;
  } catch {
    return json(
      { error: "Your saved case is temporarily unavailable. Please retry." },
      503,
    );
  }
}
export async function POST(req: NextRequest) {
  if (!enabled()) return json({ error: "Diagnostic V3 is not enabled." }, 404);
  // Cookie-authenticated mutations accept same-origin browser requests only.
  if (req.headers.get("origin") !== req.nextUrl.origin)
    return json({ error: "Invalid request origin." }, 403);
  if (Number(req.headers.get("content-length") ?? 0) > 16000)
    return json({ error: "Request too large." }, 413);
  let actionName = "unknown";
  let requestEventId = "";
  try {
    const raw = await req.text();
    if (raw.length > 16000) return json({ error: "Request too large." }, 413);
    const input = JSON.parse(raw) as Record<string, unknown>;
    const actionAllowlist = ["start", "answers", "partial", "identify", "qualification", "booking_click", "summary"];
    actionName = typeof input.action === "string" && actionAllowlist.includes(input.action) ? input.action : "unknown";
    requestEventId = typeof input.event_id === "string" && /^[0-9a-f-]{36}$/i.test(input.event_id) ? input.event_id : "";
    const store = getStore();
    const auth = req.cookies.get(COOKIE)?.value;
    let s = auth ? await store.read(auth) : null;
    if (input.action === "start") {
      if (s) {
        if (s.stage === "entry") {
          const expected = s.record_version;
          s.stage = "answering";
          event(s, "start");
          await save(store, s, expected);
          await funnel("diagnostic_started", s.id, visitProperties(req, input, true));
        }
        scheduleWatchdog(s.id);
        return json({ session: publicSession(s) });
      }
      const newAuth = token();
      s = newSession();
      s.stage = "answering";
      event(s, "view");
      event(s, "start");
      await store.create(s, newAuth);
      await funnel("diagnostic_opened", s.id, visitProperties(req));
      await funnel("diagnostic_started", s.id, visitProperties(req, input, true));
      scheduleWatchdog(s.id);
      const r = json({ session: publicSession(s) });
      r.cookies.set(COOKIE, newAuth, options);
      return r;
    }
    if (!s)
      return json(
        { error: "This private session expired. Start a new case." },
        401,
      );
    if (input.action === "view") {
      if (input.stage !== s.stage || input.answer_revision !== s.answer_revision) return json({ ok: false });
      const bookingCard = Boolean(
        bookingUrl() &&
        bookingOffer() &&
        ["conversation", "conversation_override"].includes(s.scoring.route),
      );
      if (bookingCard && !s.events.some((key) => key.endsWith(":booking_cta_shown"))) {
        await funnel("booking_offered", s.id, visitProperties(req, input, true));
      }
      const names = s.stage === "full"
        ? ["full_result_view", ...(!s.qualification && !s.qualification_skipped ? ["qualification_shown"] : []), ...(bookingCard ? ["booking_cta_shown", "booking_card_position:top", "booking_card_position:bottom"] : []), ...(s.events.some((key) => key.includes(":return_link_opened")) ? ["restored_result_shown"] : [])]
        : s.stage === "partial"
          ? ["partial_result_view", "identity_gate_view"]
          : s.stage === "answering" && Number.isInteger(input.step) && Number(input.step) >= 0 && Number(input.step) <= 8
            ? [`question_shown:q${Number(input.step) + 1}`]
            : [];
      if (input.fast_ux === true || input.fast_ux === false) names.push(`fast_ux:${input.fast_ux}`);
      if (input.trust_variant === "ziv_baruch") names.push("trust_variant:ziv_baruch");
      const firstReadNew = s.stage === "partial" && !s.events.some((key) => key.endsWith(":partial_result_view"));
      const fullReadNew = s.stage === "full" && !s.events.some((key) => key.endsWith(":full_result_view"));
      await store.recordViews?.(s, names);
      if (firstReadNew) await funnel("diagnostic_first_read_viewed", s.id, visitProperties(req));
      if (fullReadNew) await funnel("diagnostic_result_viewed", s.id, { persona: s.scoring.route, ...visitProperties(req) });
      return json({ ok: true });
    }
    if (input.action === "telemetry") {
      const type = z.enum(["role_selected", "org_size_selected", "interaction_error"]).parse(input.event_type);
      const id = z.uuid().parse(input.event_id);
      const detail = type === "interaction_error"
        ? z.enum(["start", "answers", "partial", "identify", "qualification", "booking_click", "summary", "network"]).parse(input.action_code)
        : id;
      event(s, type, type === "interaction_error" ? `${detail}:${id}` : id);
      await store.recordViews?.(s, [`${s.answer_revision}:${type}:${type === "interaction_error" ? `${detail}:${id}` : id}`]);
      return json({ ok: true });
    }
    if (input.action === "delete") {
      await store.remove(auth!);
      const r = json({ session: null });
      r.cookies.delete(COOKIE);
      return r;
    }
    // The diagnostic is "completed" when the full read (stage "full") is first
    // reached. This is decoupled from email delivery: a failed or simulated
    // mail never changes whether the assessment itself was completed.
    const wasComplete = s.stage === "full";
    const hadCompleteAnswers = complete(s.answers);
    const hadPartialRead = s.partial?.answer_revision === s.answer_revision;
    const hadIdentity = Boolean(s.identity);
    const completedStep = Number(input.completed_step);
    const stepAlready =
      input.action === "answers" &&
      Number.isInteger(completedStep) &&
      completedStep >= 1 &&
      completedStep <= questions.length &&
      sessionEventRecorded(s.events, `q${completedStep}_complete`);
    const bookingAlready = input.action === "booking_click" && sessionEventRecorded(s.events, "book_call_click");
    s = await act(store, s, input);
    if (shouldAutoSendSummary(input.action, s)) {
      s = await act(store, s, {
        action: "summary",
        expected_version: s.record_version,
      });
      s = await deliverSummary(store, s, req.nextUrl.origin, auth!);
    } else if (input.action === "summary")
      s = await deliverSummary(store, s, req.nextUrl.origin, auth!);
    // Emit only after successfully persisted transitions. Never send answers,
    // identity fields, or raw diagnostic session IDs to PostHog.
    if (input.action === "answers" && !hadCompleteAnswers && complete(s.answers))
      await funnel("diagnostic_questions_completed", s.id, visitProperties(req));
    if (
      input.action === "answers" &&
      !stepAlready &&
      Number.isInteger(completedStep) &&
      completedStep >= 1 &&
      completedStep <= questions.length
    ) {
      await funnel("diagnostic_step", s.id, {
        ...visitProperties(req, input, true),
        step_index: completedStep - 1,
        question_id: questions[completedStep - 1].id,
      });
    }
    if (input.action === "partial" && !hadPartialRead && s.stage === "partial")
      await funnel("diagnostic_first_read_ready", s.id, visitProperties(req));
    if (input.action === "identify" && !hadIdentity && s.identity)
      await funnel("diagnostic_identity_submitted", s.id, visitProperties(req));
    if (input.action === "qualification" && (s.qualification || s.qualification_skipped))
      await funnel(s.qualification_skipped ? "diagnostic_qualification_skipped" : "diagnostic_qualification_submitted", s.id, { persona: s.scoring.route, ...visitProperties(req) });
    if (input.action === "booking_click" && !bookingAlready)
      await funnel("booking_clicked", s.id, { persona: s.scoring.route, ...visitProperties(req, input, true) });
    // Fire exactly once, on the incomplete -> full transition. A retry of the
    // same request sees stage already "full" (wasComplete true) and does not
    // fire again.
    if (!wasComplete && s.stage === "full") {
      await funnel("diagnostic_completed", s.id, visitProperties(req, input, true));
    }
    scheduleWatchdog(s.id);
    const r = json({ session: publicSession(s) });
    if (s.identity)
      r.cookies.set(COOKIE, auth!, {
        ...options,
        maxAge: Math.max(
          0,
          Math.floor((Date.parse(s.expires_at) - Date.now()) / 1000),
        ),
      });
    return r;
  } catch (e) {
    const authForError = req.cookies.get(COOKIE)?.value;
    if (authForError && actionName !== "unknown") {
      try {
        const latest = await getStore().read(authForError);
        if (latest) {
          const id = requestEventId || crypto.randomUUID();
          event(latest, "interaction_error", `${actionName}:request_failed:${id}`);
          await getStore().recordViews?.(latest, [`${latest.answer_revision}:interaction_error:${actionName}:request_failed:${id}`]);
        }
      } catch {
        // Audit persistence is best-effort when the primary store is unavailable.
      }
    }
    if (e instanceof Conflict) return json({ error: e.message }, 409);
    if (e instanceof z.ZodError || e instanceof SyntaxError)
      return json({ error: "Please check your answers and try again." }, 400);
    return json(
      {
        error:
          "We could not save this step. Your previous answers are safe; please retry.",
      },
      503,
    );
  }
}
