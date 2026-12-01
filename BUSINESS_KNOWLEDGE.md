# EXP-002 Business Knowledge

Updated: 2026-12-01

## Verified facts

- The active objective is to increase relevant visitors who start and complete the leadership diagnostic at `/diagnostic`. The first weekly review is due 2026-12-06.
- PostHog connection is project `372895`, EU host, project timezone UTC. Read-only project verification succeeded.
- PostHog already contains two saved diagnostic funnel insights on dashboard `1161057`: “Diagnostic V3 | Entry → Full Result” and “Diagnostic V3 | Result → Booking Intent.” The first uses person counts; the second had no data for its saved range. No PostHog A/B experiments were listed. Do not create a duplicate dashboard/funnel.
- For the saved funnel's UTC range 2026-11-28 23:09 through 2026-12-01 23:59: the saved insight reported 16 `diagnostic_opened`, 1 `diagnostic_started`, and zero `diagnostic_questions_completed`, `diagnostic_first_read_ready`, `diagnostic_first_read_viewed`, `diagnostic_identity_submitted`, or `diagnostic_completed`.
- A separate read-only event query for that same window found 16 distinct opened-session IDs and 1 distinct started-session ID. All those server-captured diagnostic events had PostHog `$virt_traffic_type=Automation`. Since events are captured server-side, that classifier may describe the capture context rather than the human visitor; do not treat it as proof of bot traffic or filter it without validation.
- Before PR #26 is merged and deployed, PostHog's event taxonomy does not include its `internal`, UTM, or referrer fields. Historical events are unmarked and cannot be reliably separated into internal QA versus external traffic.
- The separate 30-day query found 5 older `diagnostic_started` events and 1 `diagnostic_completed` event, plus separately named smoke events. They are not a validated unique-person baseline. Some `diagnostic_opened` traffic may also come from our manual production checks using `?internal=1` before PR #26 was deployed; that code was not live yet, so the flag did not reach PostHog. The number of such events is unknown.
- PR #26 is open, non-draft, mergeable, and its Vercel status is successful. Its head is `983fab5f657f08576cee2cb162111292ec477db0`. The user reports CI passed. Its description now documents event semantics and distinct-session weekly counting.
- The connected Windsor/Search Console route currently requires reauthentication, so Search Console was not refreshed on 2026-12-01. Previously reported (2026-11-23) baseline: 90 days, 358 impressions / 5 clicks / 1.4% CTR / average position 39.5; most recent 28 days then had 16 impressions and 0 clicks. Treat this as dated evidence, not current data.

- Direct reconciliation of 2026-11-28 through 2026-11-30: `$pageview` had 3 events / 3 distinct IDs classified `Regular`; `diagnostic_started` had 5 / 5 and `diagnostic_completed` 1 / 1, both classified `Automation`. Separate `smoke_*` events and `integration_smoke_test` were also present. This explains why the two reported totals cannot be treated as the same visitor population; because internal markers are absent and server-side capture can influence classification, it does not prove the five starts were smoke tests or real visitors.
- The OpenBot routine `de248577` could not be inspected through available integrations. A separate ChatGPT automation inventory contained no EXP-002 / PostHog weekly review. No competing scheduler was created.

## Measurement definitions

- `diagnostic_started`: successful persistence into stage `answering`; opening the page alone is not a start.
- `diagnostic_questions_completed`: all nine answers are complete.
- `diagnostic_completed`: first successful transition to stage `full`, after identity submission and Full Read generation. This is later than question completion and does not depend on qualification, booking, or email delivery.
- `distinct_id` is an HMAC of one diagnostic session ID. Count distinct sessions per event and week; do not describe these counts as unique people across multiple sessions.
- The repeatable weekly query is in PR #26's description. It buckets Monday-start UTC weeks, counts distinct `distinct_id` by event, excludes `internal=true`, and selects only the two production event names. Start the clean comparison after production deployment; use `?internal=1` before any human smoke test.

## Assumptions and open questions

- The current 16 opens / 1 start may include internal QA or automation, but existing properties cannot identify which. It is an observed event count, not a validated human conversion rate.
- Validate whether PostHog's Automation label is an artifact of server-side capture before using that label to filter visitors.
- Recheck Search Console access only when the authorized connector is available; do not infer zero demand from missing access.
