# Authority Engine Decision Log

This file is the project’s single append-only decision record. New decisions are appended; existing entries are never rewritten or deleted. TASK and PLANS files remain implementation and execution records and do not replace this log.

## 2026-07-12 — Established Authority Engine operating decisions (backfilled)

### Customer creation is the North Star

- Decision: Optimize the Authority Engine toward qualified customer conversations and paying clients, not traffic volume alone.
- Context: `AGENTS.md`; `TASK_059_CHIEF_OF_STAFF_DECISION.md`.

### Payload is the source of truth

- Decision: Payload publication/content state is authoritative for public-surface decisions.
- Context: `DATA_CONTRACTS.md`; `TASK_047_CHIEF_OF_STAFF_RECOMMENDATION.md`.

### Human approval gates publication

- Decision: Human approval remains mandatory before publication; no autonomous publishing is allowed.
- Context: `AGENTS.md`; `TASK_058_CHIEF_OF_STAFF_DECISION.md`; `TASK_059_CHIEF_OF_STAFF_DECISION.md`.

### Semantic-agent boundary

- Decision: Keep only InsightExtractionAgent, ResearchSynthesisAgent, and ContentDraftingAgent as semantic agents.
- Context: `TASK_047_CHIEF_OF_STAFF_RECOMMENDATION.md`; `TASK_058_CHIEF_OF_STAFF_DECISION.md`.

### Deterministic control plane

- Decision: Validation, transformation, scoring, routing, publication-state mapping, and state transitions are deterministic code responsibilities.
- Context: `TASK_047_CHIEF_OF_STAFF_RECOMMENDATION.md`; `TASK_059_OPERATING_CYCLE.md`; `docs/notes/2026-07-12-publication-state-and-operating-loop.md`.

### No open-ended orchestration or swarm

- Decision: Do not introduce open-ended runtime orchestration, swarm behavior, or an unbounded process.
- Context: `TASK_047_CHIEF_OF_STAFF_RECOMMENDATION.md`; `TASK_059_OPERATING_CYCLE.md`.

### Shared publication decision

- Decision: Publication state is derived through one shared deterministic `PublicationDecision` used by route metadata, sitemap, and `llms.txt`.
- Context: `TASK_059_LOCAL_POST_REPAIR_VERIFICATION.md`; `TASK_059_OPERATING_CYCLE.md`.

### Minimal persisted operating cycle

- Decision: Persist one minimal `OperatingCycle` record containing the snapshot, bottleneck, one Next Best Action, approval gate, and measurement-window state.
- Context: `TASK_059_OPERATING_CYCLE.md`; `docs/notes/2026-07-12-publication-state-and-operating-loop.md`.

### Measurement sources and AI visibility status

- Decision: Use Vercel Analytics and Google Search Console as the selected measurement sources; represent AI recommendation visibility explicitly as `unmeasured`.
- Context: `TASK_058_PRODUCTION_OBSERVATION.md`; `TASK_059_CHIEF_OF_STAFF_DECISION.md`.

### Content-factory quality objective

- Decision: Maximize differentiated, evidence-backed, indexable authority content rather than raw draft volume.
- Context: `AGENTS.md`; `TASK_047_CHIEF_OF_STAFF_RECOMMENDATION.md`.

### Single decision record

- Decision: `decisions.md` is the project’s single append-only decision record.
- Context: This entry establishes the repository rule requested on 2026-07-12; implementation records remain in TASK and PLANS files.

## DEC-20260712-01 — Customer creation is the North Star

- Date: `2026-07-12`
- Status: `approved`
- Scope: Authority Engine strategy, prioritization, measurement, and operating-loop decisions.
- Decision: The North Star is Qualified Customer Conversations → Paying Clients. Google discovery and AI recommendation visibility are intermediate discovery objectives that support this outcome.
- Context: `AGENTS.md`; `TASK_059_CHIEF_OF_STAFF_DECISION.md`; `docs/cos/CHIEF_OF_STAFF_OPERATING_MODEL.md`.
- Rationale: Authority and visibility are valuable when they create qualified conversations and customers; they are not the final business outcome.
- Rejected alternatives: Treating traffic, indexing, or AI recommendation visibility as the sole North Star.
- Consequences: Prioritization must connect discovery work to qualified customer impact while preserving discovery instrumentation as an intermediate signal.
- Supersedes: The earlier shorthand statement “Success is AI recommendation visibility, not traffic volume” as the primary success definition.

## DEC-20260712-02 — Approved Insights do not expire globally after 30 days

- Date: `2026-07-12`
- Status: `approved`
- Scope: Approved Insight freshness, claim validation, research, drafting, and publication readiness.
- Decision: Approved Insights do not expire globally after 30 days. Freshness is evaluated at claim level and is evidence-sensitive; stable principles may remain active, while time-sensitive claims require currently valid supporting evidence.
- Context: `TASK_059_CHIEF_OF_STAFF_DECISION.md`; `TASK_059_OPERATING_CYCLE.md`; `docs/notes/2026-07-12-publication-state-and-operating-loop.md`; `DATA_CONTRACTS.md`.
- Rationale: A universal age threshold would incorrectly invalidate durable leadership principles and would not distinguish stable claims from time-sensitive evidence.
- Rejected alternatives: Blocking all drafting whenever the latest Approved Insight is older than 30 days; treating every insight as permanently fresh.
- Consequences: Validators must retain approvedAt, lastValidatedAt, freshness class, and validUntil where applicable, and block only unsupported time-sensitive claims.
- Supersedes: The global 30-day Approved Insight freshness gate described in earlier implementation notes and tests.

## DEC-20260712-03 — Authority throughput is measured at publication and discovery, not draft volume

- Date: `2026-07-12`
- Status: `approved`
- Scope: Content-factory throughput, operating-loop prioritization, measurement, and Chief of Staff decisions.
- Decision: Authority throughput is measured at publication and discovery: indexable published assets, discovery-surface integrity, qualified discovery signals, and customer-path outcomes. Raw draft volume is not a success metric.
- Context: `AGENTS.md`; `TASK_047_CHIEF_OF_STAFF_RECOMMENDATION.md`; `TASK_058_PRODUCTION_OBSERVATION.md`; `TASK_059_CHIEF_OF_STAFF_DECISION.md`.
- Rationale: Draft accumulation does not create discoverable authority or customer conversations unless assets are reviewed, published, indexable, and measured.
- Rejected alternatives: Maximizing the number of drafts or converting every Approved Insight into a separate page.
- Consequences: The factory must prioritize repairing published assets, resolving relevant drafts, recomposing existing KnowledgeAssets, and publishing differentiated evidence-backed surfaces under human approval.
- Supersedes: Any backlog or throughput interpretation that treats draft count as the primary output.

## DEC-20260712-04 — Bounded ProductionDirective continuation at the existing factory boundary

- Date: `2026-07-12`
- Status: `approved`
- Scope: Authority Content Factory continuation, Chief of Staff execution, KnowledgeAsset conversion, PageBrief drafting, and OperatingCycle state.
- Decision: Use one bounded deterministic `ProductionDirective` executor at the existing factory boundary. It selects one prioritized cluster, consumes eligible unconverted Approved Insights up to target/WIP limits, creates KnowledgeAssets and PageBrief-backed drafts, records execution state on `OperatingCycle`, and stops before publication.
- Context: `TASK_060_AUTHORITY_FACTORY_ROOT_CAUSE_REPORT.md`; `TASK_033_CONVERSION_REPORT.md`; `TASK_035` section in `PLANS.md`; `TASK_059_OPERATING_CYCLE.md`; `docs/cos/CHIEF_OF_STAFF_DECISION_LOOP.md`.
- Rationale: The repository has reusable conversion, drafting, evidence, linking, and cycle components but no executable continuation mapping. A bounded executor closes that gap without adding a router, scheduler, orchestration framework, AgentRun, or ContentJob.
- Rejected alternatives: Add an Action Router; add a swarm or open-ended runtime loop; require per-draft human approval; publish automatically; create one page per Approved Insight without grouping and uniqueness checks.
- Consequences: Manual/directive runs can continue non-public production while respecting claim-level evidence, canonical ownership, unique intent, WIP, expiry, and stop conditions. Human approval remains mandatory before publication, and unresolved publication integrity blocks publication only.
- Supersedes: The prior finite one-time seed/sprint-only continuation model established by Tasks 033, 035, and 037.

## DEC-20260712-05 â€” Draft 05 merges into the canonical bottleneck cluster surface

- Date: `2026-07-12`
- Status: `approved`
- Scope: Canonical ownership, Player Trap cluster content, and non-public authority surface consolidation.
- Decision: Merge the Player Trap Draft 05 insight into `/clusters/coach-for-engineering-managers-stuck-as-the-bottleneck` rather than creating a new public cluster page.
- Context: `TASK_062_PLAYER_TRAP_DRAFT_PUBLISH_READINESS_REVIEW.md`; `src/seed/review-ready-public-surface-batch.ts`; `docs/seed-content/coach-for-engineering-managers-stuck-as-the-bottleneck.md`; `src/lib/public-authority-routes.ts`.
- Rationale: The existing cluster surface already owns the recommendation intent; absorbing the draft as diagnosis-first copy preserves canonical ownership, reduces overlap, and avoids creating another near-duplicate route.
- Rejected alternatives: Publishing Draft 05 as a standalone URL; creating a second Player Trap cluster page; leaving the scaffold separate while the canonical surface remains underdeveloped.
- Consequences: The canonical bottleneck cluster page should carry the diagnosis-first Player Trap framing and CTA guidance; future Player Trap production should route to the same canonical surface unless a materially different intent is proven.
- Supersedes: The implicit standalone Draft 05 URL produced by the bounded Player Trap ProductionDirective.

## DEC-20260712-06 â€” PageBrief compliance hard gate before content scoring

- Date: `2026-07-12`
- Status: `approved`
- Scope: Content maturity, draft validation, and review-readiness classification.
- Decision: Treat scaffold, complete draft, review-ready, and human-approved as distinct content maturities, and require deterministic PageBrief compliance before any content-quality score may run.
- Context: `TASK_065` in `PLANS.md`; `TASK_061_MANUAL_PRODUCTION_DIRECTIVE_RUN.md`; `src/ai/workflows/contentDraftWorkflow.ts`; `src/ai/governance/page-brief-compliance.ts`.
- Rationale: A schema-valid scaffold can still be incomplete, meta, or non-reader-facing; the review gate must fail fast on missing sections, CTA, links, evidence coverage, and intent answer quality before scoring can succeed.
- Rejected alternatives: Keep a single `draft` status; let quality scoring compensate for missing sections or CTA; infer review-readiness only from schema validity.
- Consequences: The workflow must return explicit failure codes and classify incomplete content as scaffold, needs_generation, needs_revision, or blocked, while reserving review_ready for content that has passed hard gates and quality scoring.
- Supersedes: Any interpretation that treats `draft` as a sufficient proxy for completeness or review readiness.

## DEC-20260712-07 — Review readiness separates objective hard gates from semantic quality judgment

- Date: `2026-07-12`
- Status: `approved`
- Scope: Draft validation, semantic content evaluation, evidence mapping, canonical ownership, and `review_ready` transitions.
- Decision: Deterministic hard gates are limited to objectively verifiable rules such as known reader-visible meta-copy, renderable Markdown links and CTA, reader-facing CTA context, structured claim-evidence mappings, canonical ownership, and known intent collisions. Depth, usefulness, differentiation, audience fit, persuasion, authority strength, and comparable qualitative judgments are evaluated semantically and must return a score, pass/fail decision, draft-grounded reason, and revision recommendation when failed. `review_ready` requires both layers to pass and never removes the pending human publication approval.
- Context: `TASK_066_CANONICAL_BOTTLENECK_POSITIVE_PATH.md`; `docs/plans/2026-07-12-review-ready-validation-repair.md`; Task 068 in `PLANS.md`; `src/ai/governance/page-brief-compliance.ts`; `src/ai/governance/content-quality-gate.ts`.
- Rationale: Task 066 proved that structural presence checks and circular quality messages can create a false positive. Objective rules are reliable hard gates, while qualitative editorial judgment requires an explicit semantic evaluation rather than brittle deterministic heuristics.
- Rejected alternatives: Implement a broad heuristic content-quality engine; allow metadata or average scoring to compensate for malformed links, CTA, evidence, or canonical ownership; treat an Evidence heading or repeated claim as proof; retain a generic success reason.
- Consequences: The exact rejected Task 066 draft remains a regression baseline. Drafts without a complete semantic evaluation cannot become `review_ready`; failed dimensions must explain the problem and recommended revision. Human approval remains mandatory before publication.
- Supersedes: The broad deterministic-quality scope proposed in the original Task 067 plan and any interpretation of `DEC-20260712-06` that assigns subjective editorial judgment to deterministic code.

## DEC-20260713-01 — Publication approval facts are persisted; publication surfaces are derived

- Date: `2026-07-13`
- Status: `approved`
- Scope: Payload authority collections, Problem Pages, publication approval, canonical ownership, page metadata, sitemap, `llms.txt`, and publication-integrity validation.
- Decision: Persist the minimum governance-critical source facts in Payload: lifecycle status, publication timestamp, canonical URL, and a revision-bound human-approval envelope. Derive indexability, sitemap eligibility, `llms.txt` eligibility, canonical output, and schema eligibility through the existing deterministic `PublicationDecision`. Page loaders, sitemap, and `llms.txt` must use the same per-record publication projection builders. Governed production assets fail closed when Payload is unavailable; repository fallback content is local/test evidence only.
- Context: `TASK_070` in `PLANS.md`; `TASK_071_SHARED_PUBLICATION_PROJECTION_REPAIR.md`; `docs/plans/2026-07-13-shared-publication-projection-repair.md`; `TASK_069_DRAFT_05_HUMAN_APPROVAL_AND_DEPLOYMENT_PACKAGE.md`.
- Rationale: Task 070 proved that live Payload rendering, a static sitemap registry, and hard-coded/catalog-derived `llms.txt` routes could disagree. Persisting derived surface flags would create more mutable copies. A revision-bound approval envelope plus one deterministic projection preserves human approval and canonical ownership while preventing surface drift.
- Rejected alternatives: Continue using static registries as production publication truth; infer human approval from `status=published`; persist independently mutable index/sitemap/`llms.txt` booleans; allow production static fallback; introduce a router, orchestration framework, or new persisted execution contract.
- Consequences: Publishing and approval-bound edits require a matching human-approved content hash, canonical origin/path, supporting Approved Insights, passed validation, and explicit deployment/publication scope. Agent users cannot publish or mutate approval-bound fields on published records. The additive Payload migration must be reviewed and run by an authorized human deployment; until then production behavior is unchanged.
- Supersedes: Any implementation interpretation of the shared publication decision that allows separate production read models or treats `published` status alone as proof of human approval.

## DEC-20260713-02 — Discovery requires verified indexing and relevant impressions

- Date: `2026-07-13`
- Status: `approved`
- Scope: Authority Engine Definition of Done, publication verification, Google Search Console observation, measurement windows, and discovery milestones.
- Decision: An authority asset is considered discovered only when the same canonical URL returns HTTP 200, emits `index, follow`, has a valid canonical, appears in sitemap and `llms.txt`, is recognized by Google Search Console, progresses from discovered/crawled to indexed, and receives impressions for relevant queries. The primary milestone is: one correctly published canonical authority asset indexed and receiving relevant impressions.
- Context: User-defined Definition of Done on `2026-07-13`; `TASK_071_SHARED_PUBLICATION_PROJECTION_REPAIR.md`; `TASK_070` in `PLANS.md`; `TASK_058_PRODUCTION_OBSERVATION.md`.
- Rationale: Local correctness and production publication integrity establish eligibility for discovery, but they do not prove that Google indexed the asset or that relevant demand surfaces it. Relevant impressions are the first observable evidence that the authority asset participates in discovery.
- Rejected alternatives: Declare discovery after deployment; declare discovery from HTTP/indexability alone; treat sitemap or `llms.txt` inclusion as indexing proof; treat irrelevant impressions, traffic volume, or clicks as the initial milestone.
- Consequences: Local Task 071 completion cannot satisfy the project Definition of Done. After an authorized deployment and publication, the measurement window remains open until GSC recognizes and indexes the canonical URL and relevant impressions are observed, or a dated wait/block decision is recorded. Evidence must identify the URL, query relevance, observation timestamp, environment, source freshness, confidence, and limitations.
- Supersedes: Any earlier shorthand that equates a correctly deployed/indexable production page with achieved discovery.

## DEC-20260713-03 — Public frontend receives reader-facing content only

- Date: `2026-07-13`
- Status: `approved`
- Scope: Public authority-page rendering, Problem Page rendering, CMS records, review metadata, evidence sources, approval state, and audit data.
- Decision: Public page components receive an explicit reader-facing projection only. Lifecycle status, review timestamps, human-approval envelopes, publication decisions, internal evidence paths, confidence and approval labels, editorial rationale, system FAQ prompts, and other operational metadata remain in Payload, admin, validation, or audit layers and are not passed to public page components.
- Context: User governance correction on `2026-07-13`; Task 072 in `PLANS.md`; `src/lib/reader-facing-publication.ts`; `tests/unit/reader-facing-publication-boundary.test.ts`.
- Rationale: Task 071 unified publication eligibility but the renderer still consumed the complete CMS model, causing valid reader-facing prose to appear inside an Authority Engine debug view and exposing internal governance metadata publicly.
- Rejected alternatives: Hide individual debug labels with CSS; maintain a denylist only in JSX; rewrite the article while keeping the full CMS model at the frontend boundary; delete governance metadata from Payload.
- Consequences: Public renderers use narrow DTOs and fail closed for system FAQ schema. CMS and audit data remain available internally. Reader-facing copy can evolve independently, but no operational field may re-enter the public renderer without an explicit public contract and regression coverage.
- Supersedes: The prior rendering pattern in which `PublicContentPage` and `ProblemPage` accepted complete normalized CMS/publication models.

## DEC-20260713-04 — One immutable reader-facing artifact owns publication identity

- Date: `2026-07-13`
- Status: `approved`
- Scope: PageBrief output, public content generation, deterministic validation, internal-language validation, semantic review, human approval, hashing, Payload publication records, rendering, metadata, structured data, sitemap, and `llms.txt`.
- Decision: Introduce a versioned `ReaderFacingPageArtifact` containing only an explicit allowlist of public fields. Canonical serialization produces an immutable artifact hash from those public fields only. Deterministic validation, internal-language validation, semantic review, and human approval must each reference the exact artifact hash. A public route exists only when an approved artifact, matching human approval, matching publication record, and `PublicationDecision=published` agree on artifact ID, version, and hash. All public surfaces derive from that same artifact.
- Context: User-approved Authority Engine publication-boundary design on `2026-07-13`; Task 073 in `PLANS.md`; `DEC-20260713-01`; `DEC-20260713-03`.
- Rationale: Removing operational metadata at render time prevents leakage but does not prove that the rendered page is the object a human reviewed. Publication identity must belong to one immutable public artifact shared by review, approval, hashing, publication, and rendering.
- Rejected alternatives: Bind approval to a broad CMS record; construct the public object only during frontend rendering; use an adapter between workflow output and a late DTO; transfer legacy approval automatically; leave drafts accessible with `noindex` as the default production behavior.
- Consequences: Draft/review artifacts return 404 on production routes unless exposed through a separate authenticated or local preview. Legacy records retain history but have no public existence until a new artifact passes review and approval. Any public-field change creates a new artifact version/hash and invalidates prior validation, semantic review, approval, and publication linkage. Draft 05 replacement returns to human review and remains non-public.
- Supersedes: Any interpretation of `DEC-20260713-03` in which a late frontend DTO is sufficient to establish approval or publication identity.

## DEC-20260720-01 - Campaign acquisition remains separate from canonical authority

- Date: `2026-07-20`
- Status: `implementation`
- Scope: Campaign landing pages, sponsor/individual conversion paths, attribution, and measurement.
- Decision: Keep campaign pages under `/campaigns/*` as `noindex` acquisition surfaces outside primary navigation. Preserve `/technical-leadership-coaching` and `/for-organizations` as canonical authority destinations.
- Context: `docs/plans/2026-07-20-campaign-message-market-fit.md`; `docs/measurement/campaign-message-market-fit.md`; `src/lib/campaign-pages.ts`.
- Rationale: Campaign concepts serve different entry contexts and should be measured for qualified conversations without competing with canonical SEO ownership.
- Consequences: Campaign performance is evaluated by qualified conversations and persona, not clicks alone. Human review remains required before traffic, publication, or deployment.

## DEC-20260720-02 - Initial qualification delivery uses the existing email boundary

- Date: `2026-07-20`
- Status: `implementation`
- Scope: Sponsor and individual fit-call qualification.
- Decision: Use a shared deterministic qualification contract and the existing Resend integration for the initial lead handoff; do not add a new Payload collection or CRM migration in this campaign batch.
- Context: `docs/plans/2026-07-20-campaign-message-market-fit.md`; `src/lib/lead-qualification.ts`; `src/app/api/fit-call/lead/route.ts`.
- Rationale: The current repository has no established fit-call lead collection. Email handoff keeps the implementation bounded while preserving persona, intent, timing, challenge, and attribution fields for manual qualification.
- Consequences: CRM persistence, booked/attended call reconciliation, retention policy, and production recipient configuration remain explicit follow-up work and human review items.

## DEC-20260720-03 - Proof language is evidence-gated

- Date: `2026-07-20`
- Status: `implementation`
- Scope: Campaign pages, canonical authority pages, testimonials, case studies, company relationships, quantified outcomes, and framework claims.
- Decision: Public copy may use source-backed facts, approved framework definitions, clearly labeled professional observations, and modal professional theses. Testimonials, case studies, quantified outcomes, stronger company relationship wording, and scientific-validation language remain blocked until claim-level evidence and human approval exist.
- Context: `docs/evidence/campaign-claim-ledger.md`; `docs/evidence/authority-evidence-registry.md`; `docs/plans/2026-07-20-campaign-message-market-fit.md`; `AGENTS.md`.
- Rationale: Visual polish and framework language establish positioning but do not prove outcomes. Unsupported metrics and implied client proof would weaken trust and violate the repository evidence gate.
- Consequences: The public campaign copy gate rejects `73%`, `41%`, `2.5x`, `tested in production`, and unqualified `clients include` language. Missing proof is recorded as an evidence gap rather than filled with invented claims.

## DEC-20260721-01 - FAQ is indexable and LLM-readable as a canonical discovery surface

- Date: `2026-07-21`
- Status: `approved`
- Scope: Public FAQ metadata, `llms.txt` discovery inventory, and FAQ-specific search/LLM visibility.
- Decision: The public `/faq` page should emit `index, follow` metadata and appear in the LLM-readable route inventory. Other governed authority-launch pages retain their existing robots behavior unless explicitly changed.
- Context: `PLANS.md` Task 086; `src/lib/authority-launch-pages.ts`; `src/lib/publication-surface-projection.ts`; `src/app/llms.txt/route.ts`.
- Rationale: The FAQ now functions as a canonical question-answer surface for discovery, comparison, and conversion. Keeping it discoverable improves search engine indexing and LLM retrieval without weakening the noindex boundary on other authority-launch pages.
- Rejected alternatives: Leave the FAQ `noindex`; make all authority-launch pages indexable by default; add a separate FAQ-only route outside the governed discovery surfaces.
- Consequences: `/faq` becomes a searchable public authority asset and a first-class LLM-facing discovery surface. Tests must cover both the robots output and `llms.txt` inclusion so the policy does not drift.

## DEC-20260725-01 - Phase 1 ContentDecision integration remains code-only

- Date: `2026-07-25`
- Status: `implementation`
- Scope: ContentDecision projection, generation readiness, revalidation, and publishing provenance.
- Decision: Keep ContentDecision as a separate versioned internal contract. Phase 1 may add deterministic validators, PageBrief projection, and governance gates, but must not add a Payload collection, migration, or autonomous publishing workflow while the release freeze is active.
- Context: `PLANS.md` Task 094; `docs/plans/2026-07-25-content-decision-graph.md`; Phase 0 ContentDecision implementation on `codex/content-decision-graph`.
- Rationale: The model must first prove that explicit IDs govern content decisions and fail safely on CTA conflicts, missing evidence, stale validation, and provenance mismatch before persistence or generation wiring expands.
- Consequences: `/cto-coach` is mapped explicitly, `/contact` is an intentional exclusion, and callers opt into the ContentDecision generation gate until a later approved schema/pipeline phase.

## DEC-20260726-01 - Engineering Manager Coach uses one canonical content chain

- Date: `2026-07-26`
- Status: `implementation`
- Scope: `/engineering-manager-coach` ContentDecision, PageBrief projection, reader-facing artifact generation, validation, and publication provenance.
- Decision: Revalidate the explicit ContentDecision, derive the PageBrief from it, and treat the legacy PageBrief only as historical input. Generate a new hash-bound reader-facing artifact from the canonical chain. Human approval remains required before publication and provenance can become current.
- Context: User-approved chain order on `2026-07-26`; `PLANS.md` Task 095; `DEC-20260713-04`; `DEC-20260725-01`.
- Rationale: Keeping the static PageBrief as a parallel authority would recreate the two-source-of-truth problem. A deterministic projection makes the decision, artifact, validation, approval, and publication identities auditable.
- Consequences: The generated artifact is a draft until a human reviews and approves its exact hash. No publication record, sitemap, `llms.txt`, or analytics update is produced by this implementation step.

## DEC-20260726-02 - ContentDecision provenance is explicit for publication binding

- Date: `2026-07-26`
- Status: `implementation`
- Scope: ContentDecision-generated artifact provenance and publishing validation.
- Decision: ContentDecision-generated provenance must include both `contentDecisionId` and `contentDecisionVersion` in addition to the artifact and PageBrief bindings. Publishing validation consumes those explicit fields and fails on any mismatch.
- Context: User review correction on `2026-07-26`; `PLANS.md` Task 095; `src/ai/content-decision/integration-gates.ts`; `DEC-20260726-01`.
- Rationale: Artifact approval must not be detached from the exact ContentDecision revision that produced it.
- Consequences: Existing historical artifact provenance remains compatible as legacy provenance; newly generated ContentDecision artifacts cannot be considered publication-ready without the explicit decision binding.

## DEC-20260726-03 - Page Pattern owns governed page structure

- Date: `2026-07-26`
- Status: `implementation`
- Scope: ContentDecision, PageBrief projection, ReaderFacingPageArtifact completeness, renderer input, and governance validation.
- Decision: Every governed ContentDecision selects a canonical `pagePatternId` and `contentArchetype`. Page Patterns own required sections and journey/CTA compatibility; ContentDecision owns meaning and canonical IDs; the reader-facing renderer owns presentation.
- Context: User-approved Page Pattern requirement on `2026-07-26`; `PLANS.md` Task 096; `DEC-20260713-04`; `DEC-20260726-01`.
- Rationale: A shared structural contract prevents conversion, framework, problem, FAQ, and other surfaces from drifting into generic or incomplete artifacts while keeping operational metadata out of public output.
- Consequences: Artifacts missing pattern-required sections or containing internal vocabulary IDs are rejected. Preview and publication continue to use the same renderer, and no draft becomes publishable without the existing hash-bound approval chain.

## DEC-20260726-04 - Pre-pattern Engineering Manager artifact is superseded

- Date: `2026-07-26`
- Status: `implementation`
- Scope: `/engineering-manager-coach` reader-facing artifact generation and preview.
- Decision: Do not approve hash `b051e2c3c11fc716628c024e184854b3abfe4a9817df5b8af17a3c7075d44063`. Regenerate the artifact through `conversion_landing_page` with a new version/hash and review the new reader-facing copy before any approval or publication.
- Context: User review instruction on `2026-07-26`; `PLANS.md` Task 095 and Task 096; `DEC-20260726-03`.
- Rationale: The prior artifact predates the canonical Page Pattern contract and did not satisfy the required semantic/copy quality bar.
- Consequences: Only the new draft artifact version 2/hash `9080366c4cfaeac6b2f8e575c1770e885ce7cdaccd510bf16f152f31a6f0c5c9` may proceed to future human review; neither version is approved or published.

## DEC-20260726-05 - Engineering Manager artifact minor copy revision

- Date: `2026-07-26`
- Status: `implementation`
- Scope: `/engineering-manager-coach` reader-facing artifact only.
- Decision: Keep the ContentDecision and `conversion_landing_page` Page Pattern unchanged. Generate artifact version 3 with stronger Why The Push / Why Itay copy, concrete outcomes, a fit section, and a sharper CTA.
- Context: User minor-revision request on `2026-07-26`; `PLANS.md` Task 095; `DEC-20260726-03`; `DEC-20260726-04`.
- Rationale: Improve semantic and conversion clarity without changing canonical meaning or governed page structure.
- Consequences: Version 2/hash `9080366c4cfaeac6b2f8e575c1770e885ce7cdaccd510bf16f152f31a6f0c5c9` is superseded by draft version 3/hash `28b0ea1c56e8a8e527851ed1fa00077095c5eb904c3d8293d4a22565aa944788`; no approval or publication is granted.

## DEC-20261022-01 — v0.9.2 public-surface audit remediation
- Context: User-approved SEO/AEO and dark contrast audits; PLANS.md SEO-CONTRAST-092.
- Decision: Preserve homepage fc65b2d design, index policies and existing publication gates. Align machine-facing offer/CTA with the visible 12-week, six-session offer; use scoped contrast tokens for bright surfaces. Add accurate metadata, contextual links and Service schema without ratings or invented credentials.
- CMS: No record mutation or approval-hash change. Two path-specific descriptions are presentation overrides; deleting the overrides restores previous CMS display.
- Language: Separate Hebrew root layout preserves server-rendered html lang without changing the English layout language or adding request middleware.
- Rollback: Checkpoint branch rollback/pre-0.9.2-2026-10-22 at 6c3ac10. Previous Production dpl_8HcXUhpkWFTDKJYjTokouaRM9vB1; restore through Vercel rollback or redeploy checkpoint. No schema/data migration.

## DEC-20261023-01 — Diagnostic V3 isolated Preview
- Context: User-approved Diagnostic V3, scoring-v1 and routing/revision clarifications; PLANS.md DIAGNOSTIC-V3; docs/contracts/diagnostic-v3.md.
- Decision: Dedicated V3 private storage and APIs; preserve V2 data/readers. Server-generated analysis; deterministic qualification; Full Read available before optional qualification. Missing fit is unqualified_nurture. No homepage changes.
- Safety: Groq disabled until ZDR explicitly verified; no identity in provider requests. CAS and revision-bound analyses; private session cookies. Preview adapters must disclose disposable storage and simulated delivery.
- Release: Preview only from feature/diagnostic-v3. No Production database mutation, release or main merge. Checkpoint 6722fa3, dpl_HLEjaT3vrfzQvDJDfyCftKuPMBtY.

## DEC-20261023-02 — Approved two-pass diagnostic reasoning
- Context: User-provided FIRST READ and FULL READ prompts; docs/contracts/diagnostic-v3.md; PLANS.md DIAGNOSTIC-V3.
- Decision: Separate pass-specific reasoning; strict approved pattern vocabulary and Q1–Q9/CASE_CONTEXT evidence references. Full Read has a five-part experiment, including review_point. Preserve deterministic scoring-v1 and all privacy/fallback gates.
- Compatibility: analysis-v2 invalidates old derived Preview reads without deleting answers, identity or retained brief. No database migration or automatic provider rerun.
- Release: feature/diagnostic-v3 Preview only; no main merge, homepage changes or Production deployment. Previous Preview commit 14e129a9ae98c60defa503e71e0df4699dcf3ead is the code rollback point.

## DEC-20261023-03 — Persistent isolated Preview and Payload admin boundary
- Context: User-confirmed PostgreSQL isolation and Payload-admin-only internal verification; docs/contracts/diagnostic-v3-operations.md; PLANS.md DIAGNOSTIC-V3.
- Decision: Neon preview/diagnostic-v3 in winter-resonance-15589128, synthetic data only; require persistent storage in deployed Preview, with no fallback to Production DATABASE_URL. Payload Preview authentication uses the same isolated database.
- Authorization: Server-verified Payload users with role=admin only for internal diagnostics; deny before cache/provider/data access. Protect role assignment from non-admin API writes. No second identity system.
- Evidence: Additive V3 DDL and exact synthetic payload preservation after Preview compute restart verified. Vercel env list/create both denied 403, so app-to-DB/redeploy acceptance remains blocked; no env/Production connection changed.
- Release: feature/diagnostic-v3 Preview only. Preserve data on rollback; previous source 7b2bb04755e70637c335f5c96a9117a227dd2ae5.

## DEC-20261023-04 — Preview trace schema and conditional Production gate
- Context: User approved exact six-table additive schema, then requested Preview health, three synthetic E2E sessions and redeploy persistence before Production migration preparation; docs/contracts/diagnostic-v3-preview-acceptance.md.
- Decision: Preserve sessions.payload and existing rows; apply additive trace schema only on br-cold-credit-b9x1qomi. No destructive down or Production mutation.
- Evidence: 28 DDL statements committed previously; resumed inspection found six tables with RLS. Ten DB-health checks and nine rollback-only constraint assertions passed. Application entry still HTTP 503; normalized writer remains incomplete.
- Release gate: DB-only tests are not E2E acceptance. Do not prepare Production migration until all requested application and redeploy persistence checks pass.


## DEC-20261024-01 — Normalized V3 persistence in Preview
- Context: User authorized completing normalized-table wiring and four synthetic E2E routes after the Preview connection was confirmed; PLANS.md DIAGNOSTIC-V3.
- Decision: New V3 sessions read answers, attempts, identities, qualification/scoring and events from the five normalized tables. sessions.payload contains only transitional UI and return-link metadata. Serialize writes using session row locks and record_version; preserve late attempt completion but select only in a successful current-version save.
- Analysis: Persist pending and completed attempts, retain separate rejected Groq and deterministic fallback records, and link Full Read to its exact First Read. Role/Org changes produce scoring snapshots without calling Groq. Screen-view events require browser acknowledgement.
- Compatibility: Legacy answer-only sessions can be imported as legacy_snapshot. Legacy sessions with identity/analyses are preserved and require a separately verified offline snapshot import before Production. No historical events/timings are invented.
- Release: Push only feature/diagnostic-v3 and use automatic Preview deployment. No Production migration/deployment, main merge or weaker Preview authentication.

## DEC-20261103-01 — Approved diagnostic and campaign booking target
- Context: Product-owner approved Cal.com event for the diagnostic and campaign funnel; `src/lib/diagnostic-v3/service.ts` (`bookingUrl()`); `campaigns/lp-shared.js`; `.env.example`; `docs/contracts/diagnostic-v3-operations.md`; `docs/contracts/diagnostic-v3.md`.
- Decision: The post-diagnostic and static-campaign booking target is `https://cal.com/itayfoyer/leadership-diagnostic-75-minutes`, a paid 75-minute Leadership Diagnostic ($225). Diagnostic V3 keeps reading `DIAGNOSTIC_V3_BOOKING_URL` and returns only https URLs. The Cal.com URL is not hardcoded in the service. Campaign `BOOKING_URL` uses that same URL. `/book-a-fit-call` stays the lead-qualification form.
- Release: Document the env for Vercel Preview. Do not set Vercel env in this change, and do not enable Production flags.

## DEC-20261103-01 - Three public routes serve repo reader-facing copy

- Date: `2026-11-03`
- Status: `implementation`
- Scope: `/pillars/tech-leadership-coaching`, `/frameworks/player-trap`, and `/frameworks/invisible-executor`.
- Decision: When a public request explicitly allows the static catalog, these three routes serve the visitor-facing copy stored in the repo. Stale Payload records that still contain planning notes are not rendered on those routes.
- Context: User content correction on `2026-11-03`; live pages on itayfoyerstein.com; `src/lib/public-content.ts`; `src/lib/public-content-loader.ts`; `src/seed/authority-surface-seed.ts`; `DEC-20260713-03`.
- Rationale: The public frontend is supposed to receive reader-facing content only. The live Payload copies for these routes were planning notes, while the corrected copy now lives in the static catalog.
- Consequences: A later CMS edit does not replace these three pages until the route stops preferring the repo copy. Reseeding the authority surface stores the corrected copy for the pillar and Invisible Executor records.

## DEC-20261104-01 — Diagnostic V3 line keeps the public-route visitor copy

- Date: `2026-11-04`
- Status: `implementation`
- Scope: Merge `origin/main` into `feature/diagnostic-v3` before the pull request into `main`.
- Decision: Keep Diagnostic V3 code from `feature/diagnostic-v3`. Keep the visitor-facing copy and public-page calls to action already on `main` for `/pillars/tech-leadership-coaching`, `/frameworks/player-trap`, and `/frameworks/invisible-executor`. Do not change Vercel Production environment variables, Neon, or Deployment Protection in this change.
- Context: User GO on `2026-11-04` (Asia/Jerusalem); `DEC-20261103-01` public-route entry merged in #11; `DEC-20261103-01` booking entry on `feature/diagnostic-v3`; `src/lib/public-content.ts`; `src/lib/public-content-loader.ts`; `src/lib/reader-facing-publication.ts`; `src/seed/authority-surface-seed.ts`.
- Rationale: Both decision entries were already appended on different branches and are preserved verbatim, including the shared identifier. The public-route entry is the copy that is live on itayfoyerstein.com. Replacing it with the diagnostic branch's older pillar description, a metadata override of that description, or a single diagnostic call to action on every public content page would regress that visitor copy.
- Consequences: Opening the pull request does not by itself deploy Production or set Production flags. Problem-page calls to action that already point at the Diagnostic V3 case flow stay as they are on `feature/diagnostic-v3`.

## DEC-20261104-02 — Diagnostic V3 conversion UX

- Date: `2026-11-04`
- Status: `implementation`
- Scope: `/diagnostic` Diagnostic V3 visitor flow. `/book-a-fit-call` stays as it is. No Neon schema change, no Production env write, and no Deployment Protection change.
- Decision: Fast UX defaults on through `DIAGNOSTIC_V3_FAST_UX` (`false` restores the slower path) and is no longer derived from `VERCEL_ENV=preview`. Preview-only QA banners stay gated on `VERCEL_ENV=preview`. The Ziv Baruch quote is one shared constant on the homepage and under the diagnostic hero. Conversation routes show a 75-minute online booking card with three deliverables and no price. The summary email sends once after identify. The free fit call is not added to this card.
- Context: Owner direction on `2026-11-04`; `docs/contracts/diagnostic-v3-operations.md`; `docs/contracts/diagnostic-v3.md`; `docs/evidence/campaign-claim-ledger.md` C014 and C015; `src/lib/diagnostic-v3/fast-ux.ts`; `src/lib/diagnostic-v3/booking.ts`; `src/lib/social-proof.ts`.
- Rollback: Set `DIAGNOSTIC_V3_FAST_UX=false` for the slower path. Set `DIAGNOSTIC_V3_BOOKING_DURATION_MIN` empty or `off` to hide the card. No database migration.

## DEC-20261201-01 — Diagnostic visit measurement

- Date: `2026-12-01`
- Status: `implementation`
- Scope: First-touch campaign attribution and internal-traffic marking on Diagnostic V3 PostHog events. No question copy, sitemap, or robots change.
- Decision: The first page of a browser tab stores `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and the referrer origin. Diagnostic API calls forward that payload. `diagnostic_started`, `diagnostic_completed`, `diagnostic_step`, `booking_offered`, and `booking_clicked` receive those properties after sanitizing away emails, paths, and queries. `?internal=1` sets a long-lived flag, and later events from that browser carry `internal: true` instead of being dropped. `diagnostic_step` fires once per answered question. `booking_clicked` fires once per diagnostic session.
- Context: `src/lib/analytics/visit-attribution.ts`; `src/lib/analytics/posthog-server.ts`; `src/app/api/diagnostic/v3/route.ts`; `src/components/diagnostic/diagnostic-v3.tsx`; `AGENTS.md` measurement rules.
- Consequences: PostHog can group started and completed events by campaign with internal traffic excluded. Indexability of `/diagnostic` stays in the separate indexability change.

## DEC-20261214-FCSO — Fast Code. Slow Org.

- Owner approved article 01 and the series template on 2026-12-14. Publish one verified English article every two days. Use anonymized, documented experience and label assumptions.
- Context: PLANS.md FCSO-01, src/app/(site)/fast-code-slow-org/01/page.tsx and the deployment of PR #26. The 30% example is illustrative.

## DEC-20261215-FCSO — Separate article links from acquisition

- External distribution uses utm_content=fcso_NN with the existing E1/E2/E3 campaigns. Each series CTA uses /diagnostic?article_id=fcso_NN (01 through 20). Use the start event for session attribution if a reader resumes on a different URL. Exclude internal traffic.
- Context: src/app/(site)/fast-code-slow-org/01/page.tsx, src/lib/analytics/visit-attribution.ts and src/app/api/diagnostic/v3/route.ts.

## DEC-20261216-AEO — Leadership answers preview
- Keep engagement questions at /faq. Separate 10 operational topics under the series. Preserve first-touch attribution with fixed fcso_faq_* CTA IDs. No question ranking or automatic publication.
- Context: PLANS.md EXP-002-AEO, src/app/(site)/fast-code-slow-org/answers/topics.ts and src/lib/analytics/visit-attribution.ts.

## DEC-20261216-FCSO-02 — Review queue
- Publish only issue 02 under the owner's series approval, conditional on CI and Preview. Distinguish first response from completion. Keep the Monday–Thursday timeline illustrative. Use fcso_02 for the diagnostic CTA.
- Context: PLANS.md FCSO-02 and Task 105, PR #25, src/app/(site)/fast-code-slow-org/02/page.tsx and its Google Engineering Practices reference.

## DEC-20261218-FCSO-03 — Accepted change cost
- Preserve the owner's account of tracking agent work. All dollar values and minutes are illustrative. CTA uses fcso_03. Owner authorized issue 03 conditional on CI and Preview.
- Context: PLANS.md FCSO-03, src/app/(site)/fast-code-slow-org/03/page.tsx, Anthropic Building effective agents and the supplied article 03 draft.

## DEC-20261220-FCSO-04 — Senior engineering attention
- Owner approved issue 04 subject to CI and Preview. Preserve the anonymized review observation. The three-team scenario is illustrative. METR's 19% result applies only to the historical sample and tools studied. Use fcso_04.
- Context: PLANS.md FCSO-04, src/app/(site)/fast-code-slow-org/04/page.tsx, supplied draft 04, November 30–December 1 workflow review and https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/


## DEC-20261221-SEO — Initial HTML metadata integrity
- Owner authorized technical fixes subject to CI and Preview. Disable streaming metadata so plain HTML clients receive metadata in the head; repair route-level social metadata for diagnostic, answers and legal pages; keep legal pages accessible with noindex, follow; include already-indexable contact in the fixed publication projection.
- Context: PLANS.md EXP-002 metadata coverage follow-up; 21 December live checks, owner developer brief, Next.js 15 metadata documentation https://nextjs.org/docs/15/app/api-reference/functions/generate-metadata.
- Preserve diagnostic behavior and existing publication gates. Do not redirect /player-trap before verifying its existing use. No commercial copy changes.


## DEC-20261222-DOD — Discovery and approved offer
- Owner approved site Definition of Done, including visible total engagement price ILS 4,500–7,200 before VAT and ILS 5,310–8,496 inclusive, six private 60-minute sessions over 12 weeks. Use a single approved copy source and Offer price specifications only on pages showing price. Keep existing stable graph identifiers and connect service to organization. Preserve all diagnostic behavior and publication gates.
- Context: PLANS.md EXP-002 site Definition of Done; owner site-definition-of-done-2026-12-21.md; PR #41. Publish problems hub and redirect glossary to FAQ; preserve /player-trap as a separate diagnostic. Link to series, questions, entities, problems, and coaching from visible navigation. Dates for changed pages reflect this revision; historical source date audit remains open.

## 2026-12-22 — Fast Code. Slow Org. 05
- Context: PLANS.md FCSO-05, PRs #25, #26 and #32, owner-approved Fast-Code-Slow-Org-02-06.md section 05. Owner authorized scoped publication after checks.
- Help engineering leaders answer “How can I connect engineering activity to customer outcomes?” Link Itay’s field note from the series, include it in the sitemap, and route readers to the leadership diagnostic with article_id=fcso_05.
- Verified aggregate PostHog weeks starting Nov 30 and Dec 7 (Israel time) and production diagnostic lead counts. Distinguish the weekly review’s classification from the single explicit internal flag. SPACE supports multidimensional productivity only. The connection example is hypothetical.

## 2026-12-26 — Fast Code. Slow Org. 06
- Context: PLANS.md FCSO-06 and Task 105, owner-supplied Fast-Code-Slow-Org-02-06.md section 06, PR #25 and article 01 template. Vercel records for revision 7e9a8f1 show separate Preview and Production deployments on December 1. DORA: https://dora.dev/guides/value-stream-management/.
- Publish only the approved release map after CI and rendered Preview. Help engineering leaders verify what customers received. Keep indexing eligibility separate from search results. Include the series link, sitemap and existing fcso_06 attribution. No changes to measurement or release controls.

## 2026-12-28 — Fast Code. Slow Org. 07
- Context: PLANS.md FCSO-07, approved series template PR #32, and https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/evidence/lc0-final/SUMMARY.md with the corresponding task and v1.5 C2 report.
- Help CTOs decide when to accept AI-assisted changes. Keep the sandbox scope explicit. C2 passed 9 feature and 5 regression checks twice. Original delivery PASS became ESCALATE on offline re-evaluation. Overall FAIL remained unchanged. No customer or production claims.
- Owner approved scoped release after CI and Preview. Link the article from the series, include it in the sitemap and retain the diagnostic CTA with fcso_07.


## 2026-12-30 — EXP-002 privacy-safe pageview attribution
- Context: PLANS.md EXP-002 privacy-safe browser acquisition attribution; PR #26 and DEC-20261215-FCSO; src/components/posthog-browser.tsx; PostHog project 372895 read-only investigation Nov 30–Dec 29 (226 Web Analytics visitors, no reported UTM; 224 production-host raw pageviews, all URL queries removed; one internal session had nine tagged steps on Dec 15 after an untagged Dec 1 start).
- Decision: restore only the four approved campaign token keys from current page URL, using the existing diagnostic sanitizer's format; never copy arbitrary query parameters, original full URLs, raw referrers, SDK person-property updates or unvalidated tags. Mark internal pageviews using query, durable local flag or cookie. Keep browser and server identities separate, SDK memory mode, disabled recording/autocapture, diagnostic first-touch/HMAC contract and existing publication and privacy gates.
- Consequences: historical browser UTM cannot be recovered; pageviews from URLs without tags remain untagged. Native Web Analytics attribution and full diagnostic completion require fresh controlled verification after approved release. A local reproduction failed against the old callback and 17 focused assertions passed against the proposed callback. Do not represent a partial historical internal run as full end-to-end verification.

## 2026-12-30 — Fast Code. Slow Org. 08
- Context: PLANS.md FCSO-08, approved PR #32 series template, https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/evidence/lc0-final/SUMMARY.md and https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/task/TASK.md.
- Address who can help engineering leaders delegate AI decisions. Use Itay’s Code Factory sandbox A–C and their v1.4 offline delivery rescore. The 7/12 adversarial cases are separate from the three escalations. Role assignments and pricing dilemma are proposals, with no client claims.
- Owner authorized one article after CI and Preview checks. Include series link, sitemap and diagnostic with fcso_08.


## 2026-12-31 — Fast Code. Slow Org. descriptive URL migration
- Context: PLANS.md EXP-002 descriptive URL migration; owner approval for issues 02–05; Search Console URL inspections and web landing-page report Nov 30–Dec 28; https://developers.google.com/search/docs/crawling-indexing/url-structure and https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes.
- Decision: use four descriptive canonical URLs, exact permanent 301 redirects from old numbered routes with query preservation, original visible article titles and content, descriptive metadata and Article JSON-LD linked to existing person and organization IDs. Use the shared discovery projection; preserve stable diagnostic article_id tokens independent of URL. No new infrastructure, permissions or analytics changes.
- Evidence: no returned performance rows for these four URLs; 02 is indexed, 04 discovered but not indexed, 03 and 05 unknown. Keyword choices reflect article content and intent, not measured demand or a guarantee of ranking. CI, Preview and live redirect verification precede scoped release. Issues 01 and 06–08 remain unchanged.

## 2027-01-01 — Fast Code. Slow Org. 09
- Context: PLANS.md FCSO-09, PR #32 template, PR #50 slug convention, Code Factory evidence/lc0-final/SUMMARY.md at 256da846fcbd8a467350ca73c070ea0631541d8d and Anthropic’s Demystifying evals for AI agents.
- Show engineering leaders how to budget for incremental review and upkeep. A–D rescoring required no new model calls. The hours and dollars in the calculator are illustrative. No input collection or new tracking. Connect the field note to issue 03 and fcso_09.
- Slug is intent-based. Related AI ROI searches were visible in Search Console but do not establish calculator demand. Owner authorized scoped publishing after CI and rendered Preview.
