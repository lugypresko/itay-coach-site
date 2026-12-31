import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering Productivity vs Business Outcomes: More Commits, Same Results",
  description: "Trace five production changes to one customer outcome in 25 minutes and separate engineering activity from business value.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/engineering-productivity-vs-business-outcomes" },
  robots: { index: true, follow: true },
  openGraph: { title: "Engineering Productivity vs Business Outcomes: More Commits, Same Results", description: "Trace five production changes to one customer outcome in 25 minutes and separate engineering activity from business value.", url: "https://itayfoyerstein.com/fast-code-slow-org/engineering-productivity-vs-business-outcomes", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": "https://itayfoyerstein.com/fast-code-slow-org/engineering-productivity-vs-business-outcomes#article",
        "headline": "More commits. Same business results.",
        "description": "Trace five production changes to one customer outcome in 25 minutes and separate engineering activity from business value.",
        "url": "https://itayfoyerstein.com/fast-code-slow-org/engineering-productivity-vs-business-outcomes",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://itayfoyerstein.com/fast-code-slow-org/engineering-productivity-vs-business-outcomes"
        },
        "author": {
          "@type": "Person",
          "@id": "https://itayfoyerstein.com/#itay",
          "name": "Itay Foyerstein",
          "url": "https://itayfoyerstein.com/about"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://itayfoyerstein.com/entities/the-push#organization",
          "name": "The Push"
        },
        "inLanguage": "en"
      }) }} />
      <style>{`.fcso{margin:0 auto;padding:5vw 6vw;max-width:720px;background:#faf9f3;color:#142e27;font:20px/1.55 Georgia,serif}.fcso .series-label,.fcso h1,.fcso h2,.fcso figure,.fcso .author-line{font-family:Arial,sans-serif}.fcso .series-label,.fcso .author-line{font-size:15px}.fcso .series-label{border-bottom:2px solid;padding-bottom:16px;letter-spacing:1px}.fcso h1{font-size:clamp(38px,6vw,64px);line-height:1.03;letter-spacing:-.045em}.fcso h2{line-height:1.14;margin-top:1.6em;font-size:29px}.fcso figure{margin:32px 0;background:#153b32;color:white;padding:24px;font-size:16px;border-radius:12px}.fcso .row{display:flex;margin:8px 0 17px;font-weight:bold}.fcso .row span{background:#d2fa74;color:#153b32;text-align:center;padding:10px 0}.fcso .row b{background:#b7d7ce;color:#153b32;text-align:center;padding:10px 0}.fcso figcaption{font-size:14px}.fcso a{color:#126452}.fcso .author-line{border-top:1px solid;padding-top:14px}.fcso li{margin-bottom:12px}.fcso aside{background:#e9f2d7;padding:22px;margin:30px 0}.fcso table{width:100%;table-layout:fixed;border-collapse:collapse;font:17px/1.45 Arial,sans-serif;margin:24px 0}.fcso th,.fcso td{padding:12px 8px;vertical-align:top;text-align:left;border-bottom:1px solid #b7d7ce;overflow-wrap:anywhere}.fcso thead th{background:#153b32;color:white}.fcso th:first-child{width:43%}@media print{.fcso figure,.fcso aside{break-inside:avoid;print-color-adjust:exact}.fcso h2{break-after:avoid}}`}</style>
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 05 OF 20</div>
      <h1>More commits. Same business results.</h1>
      <p>By Itay Foyerstein</p>
      <p>One week, the dashboard for a product I run showed 22 page views. The following week it showed one.</p>
      <p>During that first week I’d shipped changes to make an important page discoverable and to measure what happened when someone used it. I had a release history, working software and two recorded starts of the assessment.</p>
      <p>In my weekly review, I counted both starts as internal tests. Only one carried the internal flag. I had no evidence that either came from a prospective customer.</p>
      <p>I also checked the production lead records. Nobody new had registered through the assessment during those two weeks.</p>
      <p>I couldn’t tell you from those numbers whether the page was persuasive. I could tell you exactly how misleading it would have been to walk into a review and report two prospective customers.</p>
      <h2>What would you put in the CEO update?</h2>
      <p>I’ve worked on both sides of the status meeting. As a program manager, I want to know what shipped, what slipped and where I need to intervene. As the person responsible for the business result, I want to know what somebody outside the company can do today that they couldn’t do last week.</p>
      <p>I need both views. Trouble starts when the first one is the only one we can produce.</p>
      <p>The SPACE framework makes a related point about developer productivity. Activity is one dimension among several, and a single measure can’t capture the whole picture. <a href="https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/">Microsoft Research — The SPACE of Developer Productivity</a></p>
      <h2>The myth behind a busy dashboard</h2>
      <p>If commits are up, the team may be making smaller changes, running more experiments or fixing more regressions. You can’t tell which from the count. And even if the team is delivering faster, the customer may still be waiting for access, a data import or a decision by their own administrator.</p>
      <p>Try this example at your next review. Say the goal is to help a new customer connect a data source without a support call.</p>
      <table>
        <thead><tr><th scope="col">What changed</th><th scope="col">What would convince me it helped?</th></tr></thead>
        <tbody>
          <tr><th scope="row">Clearer error instructions</th><td>More users recover after the same error</td></tr>
          <tr><th scope="row">Automatic retries</th><td>More connections succeed without manual intervention</td></tr>
          <tr><th scope="row">A redesigned setup screen</th><td>More eligible accounts complete their first connection unaided</td></tr>
        </tbody>
      </table>
      <p>There’s a fourth possibility. A change may help the team observe the problem. Count that as a measurement improvement and name the decision it enables. That’s how I’d describe my own release.</p>
      <h2>Trace one outcome in 25 minutes</h2>
      <p><strong>Five minutes.</strong> Write one sentence on the board. “We want more of these customers to complete this action within this time.” Agree on who qualifies and which test accounts to exclude.</p>
      <p><strong>Ten minutes.</strong> Pull up the last five production changes. For each one, ask which step in that sentence it was supposed to affect. Leave the cell empty if you can’t establish a connection.</p>
      <p><strong>Ten minutes.</strong> Find the evidence. How many eligible customers encountered the change? How many completed the action? Which number is missing? Agree on one decision the team can make with what you know.</p>
      <p>In my case, the first place to look was how people reached the page. With one recorded page view in a week, rewriting the last question of the assessment would have been a hard decision to defend.</p>
      <aside><strong>Which outcome is still waiting for all that activity to reach it?</strong><br />Bring the most recent example to the <Link href="/diagnostic?article_id=fcso_05">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
