import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fast Code. Slow Org.",
  description: "Itay Foyerstein on AI, delivery, and the decisions that shape engineering work.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org" },
  robots: { index: true, follow: true },
  openGraph: { title: "Fast Code. Slow Org.", description: "Itay Foyerstein on AI, delivery, and the decisions that shape engineering work.", url: "https://itayfoyerstein.com/fast-code-slow-org", type: "website", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Series() {
  return (
    <section style={{ maxWidth: 780, margin: "auto", padding: "5rem 6% 8rem" }}>
      <p>THE PUSH / ITAY FOYERSTEIN</p>
      <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.05, margin: "1rem 0" }}>Fast Code. Slow Org.</h1>
      <p>Field notes for leaders bringing AI into engineering teams.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/hidden-ai-cost-calculator">09 · The hidden AI tax nobody put in the budget.</Link>
      </h2>
      <p>Calculate the extra review time and upkeep behind your team’s AI budget.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/08">08 · Who owns a decision made by an AI agent?</Link>
      </h2>
      <p>Decide who can approve one exception and who can change the rule for every future request.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/07">07 · All tests passed. So why don’t you trust the agent?</Link>
      </h2>
      <p>Review a shopping cart change that passed 14 checks twice and added a feature nobody requested.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/06">06 · AI didn’t fix your release process. It exposed it.</Link>
      </h2>
      <p>Map the handoffs between a green build and the first customer who can use the change.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/engineering-productivity-vs-business-outcomes">05 · More commits. Same business results.</Link>
      </h2>
      <p>Trace five production changes to one customer outcome in a 25-minute review.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/ai-agent-supervision-cost">04 · Your best engineer just became an AI babysitter.</Link>
      </h2>
      <p>Use your next one-on-one to find which AI review requests need a senior engineer’s judgment.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/ai-agent-vs-engineer-cost">03 · Your AI agent costs $1. Your engineer costs $150. Who’s doing the work?</Link>
      </h2>
      <p>Compare the cost of one accepted change, including each retry and every minute of review.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/code-review-bottleneck">02 · The fastest code in your company is waiting for review.</Link>
      </h2>
      <p>Use five pull requests to find out when a reviewer could first have acted.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/01">01 · Your developers are 30% faster. Why isn’t your roadmap?</Link>
      </h2>
      <p>Trace a release from code to customer in a 20-minute staff meeting exercise.</p>
      <h2 style={{ fontSize: 28, marginTop: 48, lineHeight: 1.25 }}>
        <Link href="/fast-code-slow-org/answers">100 questions for engineering and product leaders</Link>
      </h2>
      <p>Explore AI costs, delivery, ownership and the decisions behind them.</p>
    </section>
  );
}
