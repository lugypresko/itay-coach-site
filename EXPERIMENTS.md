# EXP-002 Experiments

Updated: 2026-12-01

## E1 — Warm LinkedIn diagnostic invitation

**State:** Prepared; not launched. Awaiting explicit approval to send external outreach and production measurement readiness. No experiment slot is consumed until the first message is sent.

**Hypothesis:** A brief, personal invitation sent to warm CTOs, VP R&D, or Heads of Engineering at B2B SaaS companies with 50–250 technology employees will produce more relevant diagnostic starts in one week than passive organic discovery alone.

**Evidence:** The previously reported Search Console snapshot (2026-11-23) showed 5 clicks from 358 impressions over 90 days. The current PostHog window showed 16 opens and 1 start, but the API events are server-captured and PostHog classified them as Automation; the `internal` property is not live until PR #26 deploys. The current funnel is therefore not clean enough to establish a valid human baseline. Direct outreach is selected for speed and ICP precision, not because channel performance has already been proven.

**Intervention:** After PR #26 is in Production and one internal smoke check confirms the `internal=true` marker, send 10 individually relevant, warm LinkedIn messages with one consistent copy and the existing tracked link:
`https://itayfoyerstein.com/diagnostic?utm_source=linkedin&utm_medium=dm&utm_campaign=e1_dm`

Draft:
> היי {שם}, שאלה קצרה: כשצוות נתקע בהחלטה או בבעלות על delivery, זה נפתר ברמת הצוות — או שבסוף זה חוזר אליך? בניתי אבחון קצר שעוזר לזהות איפה זה קורה. אם זה רלוונטי, הנה הקישור: [אבחון קצר](https://itayfoyerstein.com/diagnostic?utm_source=linkedin&utm_medium=dm&utm_campaign=e1_dm). אשמח לשמוע אם הוא קולע — או לא.

**Expected impact:** At least 2 distinct diagnostic starts and 1 full-read completion from 10 well-matched contacts within seven days. This is a directional pilot, not a statistically powered comparison.

**Measurement window:** Seven calendar days from the first sent message. Count distinct session IDs by `diagnostic_started` and `diagnostic_completed`; exclude internal traffic and separately named smoke events. Record qualified replies as qualitative evidence, not as a substitute for the primary metrics.

**Success criteria:** At least 2 distinct starts and 1 distinct full-read completion, with no evidence that the visits are internal or test traffic.

**Stop / adapt criteria:** Stop after 10 sends if there are zero starts. If starts occur but none complete, inspect question-completion and Full Read drop-off before sending more. One start or contaminated data is inconclusive; do not scale it as a win.

**Approval boundary:** The copy and experiment are prepared only. Sending LinkedIn messages requires the user's explicit approval. No message has been sent.
