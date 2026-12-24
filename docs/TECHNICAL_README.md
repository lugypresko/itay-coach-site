# Technical notes (archived from the portfolio README)

This document preserves the previous README content for implementation details and reproducibility. For the project in plain English, see [the one-page README](../README.md).

---

# Fast Code. Slow Organization. — AI-Native Growth & Authority Platform

**Engineering can ship faster than an organization can change. This project explores how to turn technical expertise into discoverable knowledge, trusted decisions, and qualified business conversations.**

The public-facing site for [Itay Foyerstein](https://itayfoyerstein.com/) combines a content-management platform with an experimental AI-assisted authority workflow. The objective is **qualified conversations with technology leaders**, not publishing volume for its own sake.

## What the system is designed to do

- **Represent expertise as structured information:** canonical person, methodology, topical entities, and machine-readable pages.
- **Link evidence to claims:** make source grounding, entity consistency, and editorial context part of the workflow.
- **Assist rather than auto-publish:** agents can research, draft, evaluate, and recommend; publication is reserved for human approval.
- **Make quality measurable:** tests, evaluation contracts, release checklists, and diagnosis reports.
- **Connect content to a business outcome:** surface relevant expertise and help technology leaders reach a meaningful next conversation.

## Technology and operating model

- **Application:** Next.js, TypeScript, Payload CMS.
- **Data and integrations:** database-backed content, email and deployment integrations configured through environment variables.
- **Governance:** source-grounded claims, approved human insights, editorial review, agent permission boundaries.
- **Evidence:** [architecture](ARCHITECTURE.md), [product goal](PRODUCT_GOAL.md), [agent rules](AGENTS.md), [evaluation approach](EVALS.md), [security rules](SECURITY_RULES.md), [tests](tests).

## Human-in-the-loop by design

AI-generated content is a **draft**, not an automatically authorized publication. The documented architecture requires approval, clear provenance, and checks against invented credentials, clients, or results.

## Run locally

Use the project's existing scripts and environment template:

```bash
npm install
cp .env.example .env
npm run dev
```

Configure only the providers required by your environment; never commit secrets. Consult [package.json](package.json) and the project documentation for setup and test commands.

## Maturity and evidence

This is an evolving personal product and engineering case study. The presence of architecture documents, tests, or CI does **not** establish a measured uplift in leads, AI citations, or revenue. Any outcome claims should be supported by analytics and attributable experiments.

## Why this project belongs in a technology leadership portfolio

It connects **product strategy, agent-assisted delivery, AI governance, technical implementation, publishing control, and measurement** within one business-facing system.

Website: [itayfoyerstein.com](https://itayfoyerstein.com/)
