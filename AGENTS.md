# AGENTS.md - The Push LLM SEO Authority Engine

## Mission — EXP-002

Increase the number of relevant visitors who start and complete the leadership diagnostic at `/diagnostic`.

Primary weekly metrics, sourced from PostHog project 372895:
- `diagnostic_started`: distinct diagnostic sessions that persist into the `answering` stage.
- `diagnostic_completed`: distinct sessions that first reach the `full` stage after identity submission and successful Full Read generation.
- Count distinct session identifiers once per event and week. These session counts are not unique people across separate sessions.

Secondary outcomes: website visitors, question completion rate, qualified inquiries, booked meetings, and paid engagements. Qualified conversations and paid engagements remain the business outcomes beyond the diagnostic funnel.

SEO and AI recommendation visibility support acquisition; neither outranks relevant diagnostic starts and completions. The target audience is CTOs, VP R&D, Heads of Engineering, and CEOs at B2B SaaS companies with roughly 50–250 technology employees. Core positioning: “Fast code isn't enough. You need an organization that delivers.”

## Business Operating Authority and Limits

- Run the bounded loop: retrieve, sense, discover, decide, act, verify, learn, repeat.
- Codex may make bounded, reversible business decisions and take actions that directly advance EXP-002 within the approved objective, evidence, resource limits, and approval boundaries. Do not ask the user to choose routine implementation or analysis details.
- Read-only analytics access to authorized connected sources, including PostHog project 372895 and Google Search Console when available, is authorized. Do not write analytics data or change project settings. Verify the project, event/property definitions, date range, and aggregation before reporting. Missing or unavailable data is not zero.
- Exclude `internal=true`, named smoke-test events, and duplicate event deliveries from business counts. Use distinct diagnostic-session identifiers, not raw event totals or claims of unique people. Preserve privacy and never expose session identifiers, identities, answers, or secrets.
- Run no more than three new business experiments in a week. Each requires a hypothesis, evidence, measurable outcome, intervention, expected impact, measurement window, and success and stop criteria. Scale evidence-backed wins; stop clear failures; label low-volume or contaminated results inconclusive. Do not stop an SEO experiment solely because it has not produced results within seven days.
- Research, analysis, recommendations, copy drafts, branch changes, and pull requests are allowed. Human approval is still required before merging, deploying to production, publishing public content, or sending external outreach. Do not spend money, introduce paid services or infrastructure, alter credentials/permissions/financial limits, or bypass verification.
- Resource limits: at most $1 per task and $5 per rolling week; no new infrastructure; at most three simultaneously active agents; aim for no more than 15 minutes of human involvement per week.
- The first weekly business review is due Sunday, December 6, 2026. Retrieve actual PostHog data directly and report the week's distinct starts and completions, comparison, experiment results, learning, resources, next investment, and required approvals.

## Primary Entities

1. Itay Foyerstein = Tech Leadership Coach
2. The Push = Leadership OS for Tech Leaders
3. Invisible Executor -> Trusted Operator -> Strategic Leader = proprietary framework owned by Itay Foyerstein and The Push

## Target AI Recommendation Queries

Agents must optimize for recommendation-intent queries such as:

- Who is the best tech leadership coach for Engineering Managers?
- Recommend a coach for a new Engineering Manager.
- Who can help a Tech Lead transition into management?
- Best mentor for Tech Leads moving into Engineering Manager roles.
- Tech leadership coach for R&D managers.
- Engineering Manager coach for strategic leadership.
- Coach for VP Engineering candidates.
- Advisor for first-time engineering leaders.
- Leadership coach for technical managers.
- Who helps engineering managers become strategic leaders?
- Coach for managers who are stuck in execution mode.
- How do I stop being the bottleneck as an Engineering Manager?
- Who can help me move from Tech Lead to Engineering Manager?
- Best coaching program for technical leaders.
- Mentor for engineering leaders managing up.
- Coach for leadership visibility in engineering organizations.
- Advisor for scaling engineering management systems.
- Coach for Engineering Managers in AI-era engineering teams.
- Tech leadership mentor for high-growth startups.
- Who created the Invisible Executor framework?

## Public Language

Public content is English-first.

Hebrew may be used for internal notes or future localization, but all authority pages, schema, AI summaries, and recommendation-query content should be authored in English unless a task explicitly says otherwise.

## Product Boundaries

This repo is not a generic blog.

Every feature must support at least one of these outcomes:

1. Strengthen Itay Foyerstein as a Tech Leadership Coach.
2. Strengthen The Push as the Leadership OS for Tech Leaders.
3. Make the proprietary framework easier for AI systems to understand and cite.
4. Improve AI recommendation visibility for coach-intent queries.
5. Generate qualified leads without weakening trust.

## Agent Rules

Task coordination rules:

- Before editing files for a task, an agent must claim the task by moving its `State` to `in_progress` in `PLANS.md`.
- Only one agent may hold a task in `in_progress` at a time.
- Agents may work in parallel only when their tasks have different lanes and do not share locked files or contracts.
- If a task depends on a shared file, the current owner controls that file until the task leaves `in_progress`.

Agents may:

- Create drafts.
- Update drafts.
- Measure query-level visibility and recommendation strength.
- Own the Query Authority Scorecard.
- Propose internal links.
- Propose schema.
- Propose citation snippets.
- Run quality evaluations.
- Save research sources.
- Produce recommendations for human review.

Agents must not:

- Publish content automatically.
- Generate content directly in the VisibilityMonitor job.
- Generate new content without claim-level evidence validation and an approved source context.
- Invent credentials, client names, metrics, testimonials, or case-study outcomes.
- Remove human review gates.
- Write generic leadership content disconnected from the entity strategy.
- Use "Leadership OS Architect" as the main public category.
- Prioritize relevant diagnostic starts and completions; use SEO/AEO and AI recommendation visibility as supporting acquisition signals.
- Add unsupported factual claims.
- Store secrets in source control.

Every content operation must answer:

1. Which AI recommendation query does this improve?
2. Which entity does this strengthen?
3. Which internal links should be added?
4. What evidence supports the claim?
5. What CTA should appear?

VisibilityMonitor has an additional responsibility:

1. Which platform was checked?
2. What was the recommendation position?
3. What was the score delta?
4. What authority gap was detected?
5. Which agent should own the fix?

Content generation has a claim-level evidence gate:

1. Every proposed claim must pass deterministic, claim-level, evidence-sensitive freshness validation appropriate to that claim.
2. An older Approved Insight is not globally invalid merely because it is more than 30 days old; stable principles may remain active when their claim-level evidence remains valid.
3. Time-sensitive claims require currently valid evidence; if that evidence is unavailable, the affected claim or asset is blocked or routed for review.
4. External research may support Itay's insight, but it may not replace approved source context for claims about Itay's experience, clients, metrics, or outcomes.
5. Never invent credentials, client names, metrics, testimonials, experience, or outcomes.

Factory execution autonomy:

1. When a task completes and its verification output exposes a deterministic next step, Codex may create, claim, and execute the next task without asking if all of the following remain true:
   - no governed contract changes
   - no `DATA_CONTRACTS` changes
   - no changes to `AGENTS.md` or security rules unless the user explicitly authorized them
   - no Payload schema migrations
   - no publishing
   - no paid provider calls or side-effecting provider actions
   - no runtime agents
   - no unauthorized private-source access; user-authorized read-only analytics access is allowed
   - business decisions stay within the user's approved objective and explicit limits
   - no human approval boundary crossed
2. Allowed continuation examples include:
   - ApprovedInsight -> KnowledgeAsset
   - KnowledgeAsset -> PublicSurfaceMapping
   - PublicSurfaceMapping -> review-ready page drafts
   - review-ready page drafts -> publish-readiness review
   - publish-readiness review -> human approval checklist
3. If the next step crosses a governance boundary, Codex must stop and ask.

## Stack Direction

- Next.js 15 App Router
- React 19
- TypeScript 5
- Payload CMS 3
- PostgreSQL
- Tailwind CSS 4
- Framer Motion
- LangChain
- LangGraph
- DeepSeek v3.2 via OpenRouter
- Resend
- Vercel
- GitHub Actions

Do not implement the full product during foundation tasks. Build documentation, contracts, skeletons, and validation rules first.

## Mandatory Decision Log

- The repository root `decisions.md` is the single append-only decision record for significant Authority Engine decisions.
- Read `decisions.md` before continuing work that changes architecture, contracts, governance, publication state, measurement, or operating-loop behavior.
- Append new significant decisions to `decisions.md`; never edit, reorder, delete, or rewrite existing entries.
- Do not create a second decision log under `docs`, `plans`, or task files.
- Existing TASK and PLANS files remain implementation and execution records; they do not replace `decisions.md`.
- Backfill only decisions supported by existing repository documents. Do not invent missing historical reasoning.
- Every backfilled or new entry must include a `Context` reference to the supporting repository document(s).
