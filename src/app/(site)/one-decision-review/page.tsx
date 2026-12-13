import type { Metadata } from "next";
import Link from "next/link";
import { PromptCopy } from "./prompt-copy";

const path = "/one-decision-review";
const canonical = "https://itayfoyerstein.com" + path;

const prompt = [
  "Help me run the One Decision Review by Itay Foyerstein (The Push).",
  "Use the Review Rules on " + canonical + " as reference material. If you cannot open it, ask me to paste those rules and do not claim to have read them.",
  "My situation: [Describe the last time a routine engineering decision came back to you. Remove names and confidential information.]",
  "Ask up to three questions together: who can make the call today, what information is missing, and what risk still needs escalation. Don't guess about our policies or risk thresholds.",
  "Give me a short brief for the next team meeting: the decision, who should own it, what they can decide without me, when to escalate, and how we will count routine decisions that still come back to me over the next two releases. Mark assumptions explicitly.",
].join("\n\n");

export const metadata: Metadata = {
  title: "One Decision Review for Engineering Managers | The Push",
  description: "Turn one engineering decision that keeps escalating into a one-page team brief: who decides, when to escalate, and what to measure over two releases.",
  alternates: { canonical: path },
};

export default function OneDecisionReviewPage() {
  return (
    <main className="content-shell">
      <header className="content-hero">
        <p className="eyebrow">One Decision Review · Itay Foyerstein, The Push</p>
        <h1>Your team can do the work. Which decision are they still waiting for you to make?</h1>
        <p className="lede">
          Bring one recurring decision. Leave with a short brief for your next team meeting:
          who makes the call, what still needs your judgment, and what to check after two releases.
        </p>
        <div className="content-actions">
          <Link className="primary-link" href="#try-it">Get the prompt</Link>
        </div>
      </header>

      <div className="content-grid">
        <section id="try-it" className="content-panel content-panel-wide" aria-labelledby="try-it-title">
          <h2 id="try-it-title">Try it on your own case</h2>
          <p>Copy the prompt into your AI assistant and describe one incident. Leave out names and confidential details. The Push site does not ask you to submit your case to use this exercise.</p>
          <PromptCopy prompt={prompt} />
        </section>

        <section id="review-rules" className="content-panel" aria-labelledby="review-rules-title">
          <h2 id="review-rules-title">Review Rules</h2>
          <p>The One Decision Review is a practical exercise by Itay Foyerstein for engineering managers and directors. Start with an actual decision that came back to the manager, and check three explanations before proposing a handoff:</p>
          <ol className="content-list">
            <li><strong>Authority:</strong> Is it clear who may say yes or no without asking?</li>
            <li><strong>Information:</strong> Can that person see the evidence needed to make the call?</li>
            <li><strong>Risk:</strong> Which decisions must still escalate under the team&apos;s agreed limits?</li>
          </ol>
          <p>Pick one reversible change. Keep any required approvals. Count how often the same routine decision comes back to the manager over the next two releases.</p>
          <Link className="text-link" href="/method">How The Push works</Link>
        </section>

        <section className="content-panel" aria-labelledby="example-title">
          <p className="eyebrow">Illustrative example</p>
          <h2 id="example-title">A release waits for one more approval</h2>
          <p>A known display bug does not block the main user journey, but the team still waits for the manager to say whether to ship.</p>
          <dl>
            <dt><strong>Who decides?</strong></dt>
            <dd>The tech lead, within the team&apos;s existing release policy.</dd>
            <dt><strong>What escalates?</strong></dt>
            <dd>Anything outside the agreed limits, including suspected data loss. Keep mandatory approvals in place.</dd>
            <dt><strong>What do we measure?</strong></dt>
            <dd>How many routine release calls still come back to the manager over two releases?</dd>
          </dl>
        </section>

        <section className="content-panel content-panel-wide" aria-labelledby="fit-title">
          <h2 id="fit-title">Does the same pattern show up elsewhere?</h2>
          <p>If release approvals, escalations, and meetings all keep coming back to you, bring one real case to a fit conversation with Itay. We&apos;ll look at where the handoff breaks down and whether The Push is a useful next step.</p>
          <div className="content-actions">
            <Link className="primary-link" href="/book-a-fit-call?utm_source=the_push&utm_medium=site&utm_campaign=one_decision_review">Request a fit conversation</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
