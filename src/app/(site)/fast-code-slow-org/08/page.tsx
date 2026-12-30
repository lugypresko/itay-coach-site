import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Who owns a decision made by an AI agent?",
  description: "I changed one review rule and three passing changes came back for a human decision. Use this 20-minute exercise to assign ownership before the next exception.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/08" },
  robots: { index: true, follow: true },
  openGraph: { title: "Who owns a decision made by an AI agent?", description: "I changed one review rule and three passing changes came back for a human decision. Use this 20-minute exercise to assign ownership before the next exception.", url: "https://itayfoyerstein.com/fast-code-slow-org/08", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <style>{`.fcso{margin:0 auto;padding:5vw 6vw;max-width:720px;background:#faf9f3;color:#142e27;font:20px/1.55 Georgia,serif}.fcso .series-label,.fcso h1,.fcso h2,.fcso figure,.fcso .author-line{font-family:Arial,sans-serif}.fcso .series-label,.fcso .author-line{font-size:15px}.fcso .series-label{border-bottom:2px solid;padding-bottom:16px;letter-spacing:1px}.fcso h1{font-size:clamp(38px,6vw,64px);line-height:1.03;letter-spacing:-.045em}.fcso h2{line-height:1.14;margin-top:1.6em;font-size:29px}.fcso figure{margin:32px 0;background:#153b32;color:white;padding:24px;font-size:16px;border-radius:12px}.fcso .row{display:flex;margin:8px 0 17px;font-weight:bold}.fcso .row span{background:#d2fa74;color:#153b32;text-align:center;padding:10px 0}.fcso .row b{background:#b7d7ce;color:#153b32;text-align:center;padding:10px 0}.fcso figcaption{font-size:14px}.fcso a{color:#126452}.fcso .author-line{border-top:1px solid;padding-top:14px}.fcso li{margin-bottom:12px}.fcso aside{background:#e9f2d7;padding:22px;margin:30px 0}.fcso table{width:100%;table-layout:fixed;border-collapse:collapse;font:17px/1.45 Arial,sans-serif;margin:24px 0}.fcso th,.fcso td{padding:12px 8px;vertical-align:top;text-align:left;border-bottom:1px solid #b7d7ce;overflow-wrap:anywhere}.fcso thead th{background:#153b32;color:white}.fcso th:first-child{width:24%} .fcso blockquote{margin:24px 0;border-left:4px solid #126452;padding-left:16px}@media(max-width:520px){.fcso th,.fcso td{font-size:14px;padding:10px 4px}.fcso th:first-child{width:27%}}@media print{.fcso figure,.fcso aside{break-inside:avoid;print-color-adjust:exact}.fcso h2{break-after:avoid}}`}</style>
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 08 OF 20</div>
      <h1>Who owns a decision made by an AI agent?</h1>
      <p>By Itay Foyerstein</p>
      <p>I changed my mind about three pieces of code without changing a line in any of them.</p>
      <p>In my Code Factory sandbox, I asked a coding agent to add two features to a shopping cart. In three separate runs, it put new tests at the end of an existing test file. My original rules accepted all three changes.</p>
      <p>Would you have sent any of them back?</p>
      <p>I wouldn’t have flagged an engineer for putting another shopping cart test next to the ones already there. The instructions at the time allowed that choice. The problem was what I had authorized the evaluator to accept on my behalf.</p>
      <h2>The decision I didn’t know I’d made</h2>
      <p>My evaluator couldn’t reliably distinguish someone adding a useful test from someone weakening an existing one. In a separate set of deliberately difficult checks, <a href="https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/evidence/lc0-final/SUMMARY.md">seven of twelve cases got through the old rules</a>. Those were designed to expose a weakness. They tell me nothing about the percentage of ordinary changes that would slip through.</p>
      <p>I had effectively given the evaluator permission to accept a change it couldn’t explain. I own that decision.</p>
      <p>Under the revised rule, editing an existing test file required human review unless the edit had been explicitly allowed. When I applied the rule to the saved work from runs A, B and C, all three delivery decisions changed from PASS to ESCALATE. The agent did no new work. Nobody had established that those three edits were harmful.</p>
      <p>That last point matters if you run engineering. I’d just put three decisions on somebody’s desk. Whose?</p>
      <h2>Who can say yes?</h2>
      <p>I’d give the person accountable for the outcome authority over the decision, within limits they can explain. In this example I’d separate three decisions that could all look like a single approval in a pull request.</p>
      <table aria-label="Proposed decision owners for the shopping cart example">
        <thead><tr><th scope="col">Decision</th><th scope="col">Who I’d ask and what they can approve</th></tr></thead>
        <tbody>
          <tr><th scope="row">This edit</th><td>The engineer responsible for the test suite can verify that the old checks still run and the edit only adds coverage.</td></tr>
          <tr><th scope="row">A new promise</th><td>If the edit changes which discounts a shopper can combine, the product owner must confirm the pricing policy before engineering changes the expected result.</td></tr>
          <tr><th scope="row">Future edits</th><td>The engineering lead who owns the review policy can propose a standing exception. I’d ask for evidence that the evaluator catches a weakened check before expanding its authority.</td></tr>
        </tbody>
      </table>
      <p>These are the roles I’d assign. The experiment had no customer and no pricing dispute. The <a href="https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/task/TASK.md">revised task</a> gives a simpler way out for routine work. It tells the agent to put new tests in a new file and leave existing tests alone.</p>
      <p>If I were the CEO, I’d ask the CTO one question before approving wider use of agents.</p>
      <blockquote>When someone approves an exception today, what stops it from becoming tomorrow’s default?</blockquote>
      <h2>Spend 20 minutes on one exception</h2>
      <p><strong>Minutes 1–5.</strong> Open the last AI-assisted change that needed a manager’s judgment. Find the exact choice that held it up. Write it as a question someone could answer yes or no.</p>
      <p><strong>Minutes 6–10.</strong> Ask the engineer and their manager to name the person who can say yes. Have them write separately. If the names differ, ask what each person thinks is being approved.</p>
      <p><strong>Minutes 11–15.</strong> Ask the named owner to finish this sentence. “I can approve this one change if I see ___, but I need ___ to decide if it changes ___.” Keep existing security and release approvals in place.</p>
      <p><strong>Minutes 16–20.</strong> Record the decision beside the change. State when the permission expires and who can change the standing rule. Give the note to a second engineer and ask what they would do if the same request arrived tomorrow.</p>
      <p>I’d count the exercise as useful if that engineer could tell me both who decides and what evidence to bring them. If the answer is still “ask the CTO,” I’d want to know which decision the CTO actually needs to keep.</p>
      <aside><strong>Which decision keeps coming back to you?</strong><br />Take one recent exception into the <Link href="/diagnostic?article_id=fcso_08">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
