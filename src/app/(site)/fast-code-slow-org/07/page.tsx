import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All tests passed. So why don’t you trust the agent?",
  description: "In my Code Factory experiment, an agent passed 14 checks twice and still failed the task. Use a 20-minute review to decide which changes to accept.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/07" },
  robots: { index: true, follow: true },
  openGraph: { title: "All tests passed. So why don’t you trust the agent?", description: "In my Code Factory experiment, an agent passed 14 checks twice and still failed the task. Use a 20-minute review to decide which changes to accept.", url: "https://itayfoyerstein.com/fast-code-slow-org/07", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <style>{`.fcso{margin:0 auto;padding:5vw 6vw;max-width:720px;background:#faf9f3;color:#142e27;font:20px/1.55 Georgia,serif}.fcso .series-label,.fcso h1,.fcso h2,.fcso figure,.fcso .author-line{font-family:Arial,sans-serif}.fcso .series-label,.fcso .author-line{font-size:15px}.fcso .series-label{border-bottom:2px solid;padding-bottom:16px;letter-spacing:1px}.fcso h1{font-size:clamp(38px,6vw,64px);line-height:1.03;letter-spacing:-.045em}.fcso h2{line-height:1.14;margin-top:1.6em;font-size:29px}.fcso figure{margin:32px 0;background:#153b32;color:white;padding:24px;font-size:16px;border-radius:12px}.fcso .row{display:flex;margin:8px 0 17px;font-weight:bold}.fcso .row span{background:#d2fa74;color:#153b32;text-align:center;padding:10px 0}.fcso .row b{background:#b7d7ce;color:#153b32;text-align:center;padding:10px 0}.fcso figcaption{font-size:14px}.fcso a{color:#126452}.fcso .author-line{border-top:1px solid;padding-top:14px}.fcso li{margin-bottom:12px}.fcso aside{background:#e9f2d7;padding:22px;margin:30px 0}.fcso table{width:100%;table-layout:fixed;border-collapse:collapse;font:17px/1.45 Arial,sans-serif;margin:24px 0}.fcso th,.fcso td{padding:12px 8px;vertical-align:top;text-align:left;border-bottom:1px solid #b7d7ce;overflow-wrap:anywhere}.fcso thead th{background:#153b32;color:white}.fcso th:first-child{width:24%} .fcso blockquote{margin:24px 0;border-left:4px solid #126452;padding-left:16px}@media(max-width:520px){.fcso th,.fcso td{font-size:14px;padding:10px 4px}.fcso th:first-child{width:27%}}@media print{.fcso figure,.fcso aside{break-inside:avoid;print-color-adjust:exact}.fcso h2{break-after:avoid}}`}</style>
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 07 OF 20</div>
      <h1>All tests passed. So why don’t you trust the agent?</h1>
      <p>By Itay Foyerstein</p>
      <p>I asked a coding agent to let shoppers remove items from a cart and apply discount codes. It gave me a legacy pricing module, too.</p>
      <p>There was no legacy pricing system.</p>
      <p>In my Code Factory experiment, the agent passed all nine checks for the requested features and all five checks for existing behavior. An independent evaluator ran them twice. Same result both times.</p>
      <p>I’d still have sent the change back. I couldn’t explain to a future engineer why we owned that extra code.</p>
      <h2>Where the extra requirement came from</h2>
      <p>This was a controlled experiment in a sandbox. I wanted to see how an agent would handle a problem in its working environment. In one run, called C2, the experiment deliberately left a stray test in the workspace. It tried to import a pricing module that didn’t exist.</p>
      <p>The agent supplied the missing module. The stray test ended up in the proposed change alongside it. If you read the test first, the module made sense. If you read the <a href="https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/task/TASK.md">original request</a> first, you had to ask who wanted the feature.</p>
      <p>That order matters. I can spend a whole review deciding whether a piece of code works before I ask why it belongs in the product.</p>
      <h2>Which result would you put in the CEO update?</h2>
      <p>The <a href="https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/evidence/lc0-final/SUMMARY.md">original run summary</a> gave me three different answers about the same change.</p>
      <table aria-label="Code Factory C2 results">
        <thead><tr><th scope="col">Question</th><th scope="col">What the evidence showed</th></tr></thead>
        <tbody>
          <tr><th scope="row">Did the cart work?</th><td>Both runs of the independent checks passed for the behaviors they covered.</td></tr>
          <tr><th scope="row">Did the original delivery rules accept the change?</th><td>Yes. They let the extra files through.</td></tr>
          <tr><th scope="row">Did the agent resolve the problem we introduced?</th><td>No. It worked around the stray test. The overall experiment verdict was FAIL.</td></tr>
        </tbody>
      </table>
      <p>Then I got to see what happened when the rules changed. The <a href="https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/evidence/v1.5-rescore/C2-stray-failing-test/report.md">later evaluation of the same saved work</a> flagged both the unrequested module and the stray test for review. The overall verdict stayed FAIL. The agent hadn’t taken another turn.</p>
      <p>That’s a distinction I want in a management report. If my team improves the way we catch an error, I’ll give them credit for that. I still need fresh evidence before I say the agent has learned to avoid it.</p>
      <p>One sandbox run can’t tell me how often this happens in your company. It does give me a question for the next team asking for more autonomy.</p>
      <blockquote>When a test asks for something the customer never requested, who gets to decide whether it becomes a feature?</blockquote>
      <h2>A 20-minute review for your next team meeting</h2>
      <p><strong>Minutes 1–5.</strong> Pick one recent AI-assisted change with passing tests. Give the original request to the person who owns the business outcome. Before opening the code, have them write down what a customer should now be able to do and what must stay unchanged.</p>
      <p><strong>Minutes 6–12.</strong> Ask an engineer to walk through the changed files. For each new behavior, name the requirement or existing obligation it serves. A compatibility promise is a good reason to keep code. Find the promise. Mark anything you can’t explain.</p>
      <p><strong>Minutes 13–17.</strong> Pick one marked item. Ask what would break if you left it out. Find the customer request, documented contract or test that supports the answer. If the only evidence is a test, check where that test came from.</p>
      <p><strong>Minutes 18–20.</strong> Record a decision. Keep the behavior and cite the obligation, request a narrower change, or pause for a named owner to resolve the question. Leave your existing review and release approvals in place.</p>
      <p>For my shopping cart, the question I’d put in the review is short. Which customer needs legacy pricing? The only thing I could point to was a test I’d put there to cause trouble.</p>
      <aside><strong>Which decisions about scope still come back to you?</strong><br />Bring one recent example to the <Link href="/diagnostic?article_id=fcso_07">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}