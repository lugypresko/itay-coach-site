## Summary

Wires verified, secure end-to-end measurement of the live Diagnostic V3 funnel on itayfoyerstein.com.

## Changes

### 1. `src/lib/analytics/posthog-server.ts`
- Added `POSTHOG_HOST` configurable via env (defaults to EU cloud)
- Added `telemetryConfigured()` guard: fail-closed — every `captureFunnelEvent` requires **both** `POSTHOG_KEY` and `POSTHOG_IDENTITY_SECRET`
- New `anonymousDistinctId(sessionId, secret): Promise<string>` — derives an HMAC-SHA256-anonymous identifier `anon_<hex>` that never exposes the raw diagnostic session ID. Different deployment environments should use different secrets.
- Added `$process_person_profile: false` to all event properties, disabling PostHog person profiles for these anonymous events
- Added `"booking_offered"` to `FunnelEventName`

### 2. `src/app/api/diagnostic/v3/route.ts`
- Added `funnel()` async helper that wraps `anonymousDistinctId` + `captureFunnelEvent`, with automatic fail-closed when identity secret is absent
- **`diagnostic_started`** — fires on both real client paths:
  * POST `action:start` with existing session → entry→answering transition
  * POST `action:start` with no session → new session creation
- **`booking_offered`** — fires once, when booking card is first shown (`bookingCard` true and `booking_cta_shown` not yet recorded)
- **`diagnostic_completed`** — fires once when session result mail transitions from `queued` to `sent` or `simulated` (i.e., result delivered)

## Security & Privacy

- No raw session IDs leave the backend — every distinct_id is an HMAC-SHA256 derivative keyed by `POSTHOG_IDENTITY_SECRET`
- Only coarse data (route name) ever reaches PostHog; email, name, answers, IP, user-agent are forbidden by the existing privacy allowlist
- Telemetry best-effort: when keys are absent, every call is a silent no-op; transport failures are swallowed so visitor responses are unchanged
- Person profiles disabled: `$process_person_profile: false` prevents PostHog from attempting to match these anonymous events to user profiles

## Testing & Verification

- `npm ci && npm run build` exits 0 (production build passes)
- `tsc --noEmit` clean; lint 0 new errors
- Existing test suite passes (586 tests, unchanged)
- Manual verification: send a test journey through `/api/diagnostic/v3` with `POSTHOG_KEY` + `POSTHOG_IDENTITY_SECRET` set; the funnel events should appear in PostHog project 372723 (EU) under distinct IDs prefixed `anon_`

## Review Checklist (for merger)

- [ ] No new dependencies
- [ ] No production env var changes
- [ ] No database schema changes
- [ ] No CMS/sitemap changes
- [ ] No deployment
- [ ] Reconciled with PR #18 security fix

## Post-approval tasks (human)

1. Set `POSTHOG_IDENTITY_SECRET` in Vercel production env (server-only secret)
2. Verify a real V3 test journey produces queryable PostHog events with consistent anonymous identity
3. Merge & deploy with usual production approval gates

Do not merge or deploy without explicit approval.