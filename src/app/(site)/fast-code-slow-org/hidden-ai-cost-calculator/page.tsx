import type { Metadata } from "next";
import Link from "next/link";
import CostCalculator from "./cost-calculator";

const url = "https://itayfoyerstein.com/fast-code-slow-org/hidden-ai-cost-calculator";
const headline = "The hidden AI tax nobody put in the budget.";
const title = "Hidden AI Costs: Engineering Review Time Calculator";
const description = "Estimate the extra hours your team spends reviewing AI code and maintaining checks. Use a 20-minute exercise to find one recurring cost you can change.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url }, robots: { index: true, follow: true },
  openGraph: { title, description, url, type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

const schema = {
  "@context": "https://schema.org", "@type": "Article", "@id": url + "#article",
  headline, description, url, mainEntityOfPage: url, inLanguage: "en",
  author: { "@type": "Person", "@id": "https://itayfoyerstein.com/#itay", name: "Itay Foyerstein", url: "https://itayfoyerstein.com/about" },
  publisher: { "@type": "Organization", "@id": "https://itayfoyerstein.com/entities/the-push#organization", name: "The Push" },
};

export default function Article() {
  return (
    <article className="fcso" id="main-content">
      <style>{`.fcso{margin:0 auto;padding:5vw 6vw;max-width:720px;background:#faf9f3;color:#142e27;font:20px/1.55 Georgia,serif}.fcso .series-label,.fcso h1,.fcso h2,.fcso figure,.fcso .author-line{font-family:Arial,sans-serif}.fcso .series-label,.fcso .author-line{font-size:15px}.fcso .series-label{border-bottom:2px solid;padding-bottom:16px;letter-spacing:1px}.fcso h1{font-size:clamp(38px,6vw,64px);line-height:1.03;letter-spacing:-.045em}.fcso h2{line-height:1.14;margin-top:1.6em;font-size:29px}.fcso figure{margin:32px 0;background:#153b32;color:white;padding:24px;font-size:16px;border-radius:12px}.fcso .row{display:flex;margin:8px 0 17px;font-weight:bold}.fcso .row span{background:#d2fa74;color:#153b32;text-align:center;padding:10px 0}.fcso .row b{background:#b7d7ce;color:#153b32;text-align:center;padding:10px 0}.fcso figcaption{font-size:14px}.fcso a{color:#126452}.fcso .author-line{border-top:1px solid;padding-top:14px}.fcso li{margin-bottom:12px}.fcso aside{background:#e9f2d7;padding:22px;margin:30px 0}@media print{.fcso figure,.fcso aside{break-inside:avoid;print-color-adjust:exact}.fcso h2{break-after:avoid}}`}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 09 OF 20</div>
      <h1>{headline}</h1>
      <p>By Itay Foyerstein</p>
      <p>The line I’d put on a budget slide from my coding agent experiment is the one that says $0.</p>
      <p>I ran a small shopping cart experiment in a sandbox. After reviewing the results, I changed the rules for evaluating the work. I could score the first four runs again without making a single new model call.</p>
      <p>That’s what the zero means. It tells me exactly what the model provider charged for that second look. It tells me nothing about the time it took to work out what the evaluator had missed.</p>
      <p>Take one detail from the <a href="https://github.com/lugypresko/codefactory/blob/256da846fcbd8a467350ca73c070ea0631541d8d/evidence/lc0-final/SUMMARY.md">experiment record</a>. In three runs the agent changed an existing test file. Under the revised rules, all three needed review. I hadn’t measured the human minutes involved, so I can’t put a dollar figure on them.</p>
      <h2>Who maintains the check?</h2>
      <p>In <Link href="/fast-code-slow-org/ai-agent-vs-engineer-cost">my calculation for one accepted change</Link>, I counted each attempt and every minute of review. There’s a cost that’s easy to miss even when you do that carefully. Someone has to decide what the next hundred changes should be allowed to pass.</p>
      <p>Open your team’s last change to an automated check. Who found the gap? Who worked through the exceptions? If the same person does that every week, where does the work appear in their plan?</p>
      <p>I’d put that work in a separate monthly line. I’d also subtract the review time the team would have spent anyway. Charging AI for every minute of code review makes the comparison unfair.</p>
      <h2>Calculate the monthly difference</h2>
      <p>Here’s an illustrative example. A team reviews 60 AI-assisted changes a month. Each takes 18 minutes to review. Comparable manual changes take 10. The extra eight minutes add up to eight hours. Another four hours go into maintaining the checks. At $100 an hour, that’s <strong>12 hours, or $1,200 of engineering capacity</strong>.</p>
      <CostCalculator />
      <p>Multiply the change count by the difference in review minutes, divide by 60 and add monthly upkeep. Multiply those hours by the hourly rate. A negative result means the review time saved exceeds the upkeep.</p>
      <p>Count each hour once. If a reviewer spent half an hour fixing a check, put that time under upkeep and take it out of the review estimate. Use a blended hourly rate or calculate each role separately.</p>
      <p>This is one part of the budget. Payroll may stay exactly the same. You still need to account for subscriptions, model usage, time saved writing code and the value of defects caught before release.</p>
      <h2>A 20-minute check before your next budget review</h2>
      <ol>
        <li><strong>Five minutes.</strong> Pick one common change, such as adding a validation rule. Find a recent AI-assisted example and a manual one with similar risk and scope.</li>
        <li><strong>Ten minutes.</strong> Ask the reviewers how long they actively worked on each. Leave out time waiting in a queue. Check the last month of changes to your evaluation rules and estimate the extra upkeep separately. Mark guesses and try a low and a high estimate.</li>
        <li><strong>Five minutes.</strong> Pick one repeated question and name the person who can resolve it for the team. Agree which cases still need expert judgment. Check review time and reopened changes next week.</li>
      </ol>
      <p>If both estimates point to the same senior engineer, I’d ask what work moved off their calendar. The answer might be that four hours of careful checking prevented a costly mistake. In that case, I’d give those hours a permanent place in the plan.</p>
      <p>For a closer look at where human judgment fits, see <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents">Anthropic’s guide to evaluating AI agents</a>.</p>
      <aside><strong>Which AI review still needs your personal approval?</strong><br />Bring one recurring decision to the <Link href="/diagnostic?article_id=fcso_09">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
