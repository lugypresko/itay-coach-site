# EXP-002 Learnings

Updated: 2026-12-01

- Separate page opens, starts, completion of all nine answers, and production of the Full Read. They are different funnel milestones.
- `diagnostic_completed` is a full-read milestone after identity submission. Use `diagnostic_questions_completed` to measure finishing the nine questions.
- The HMAC PostHog `distinct_id` represents a diagnostic session, not a human across multiple sessions. Use distinct-session counts and label them accurately.
- Server-captured events can be labeled `Automation` by PostHog's traffic classifier. Validate the classification against server-side capture before excluding it.
- Until PR #26 is live, historical events have no reliable `internal` marker or campaign attribution. A `?internal=1` URL alone cannot mark events until its code is deployed; some of our production verification opens may therefore be unmarked. Do not treat unmarked events as external, and do not report preliminary events as a validated human baseline.
- Keep the existing saved diagnostic insights; use the corrected distinct-session query in PR #26's description instead of creating a duplicate analytics asset.
- A growth experiment that requires public publishing or external outreach remains a draft until the user approves that action.
