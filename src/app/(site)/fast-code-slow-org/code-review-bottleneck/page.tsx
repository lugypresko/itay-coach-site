import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Find and Fix a Code Review Bottleneck",
  description: "Use five merged pull requests to separate preparation, review and release delays in a 20-minute exercise.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/code-review-bottleneck" },
  robots: { index: true, follow: true },
  openGraph: { title: "How to Find and Fix a Code Review Bottleneck", description: "Use five merged pull requests to separate preparation, review and release delays in a 20-minute exercise.", url: "https://itayfoyerstein.com/fast-code-slow-org/code-review-bottleneck", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": "https://itayfoyerstein.com/fast-code-slow-org/code-review-bottleneck#article",
        "headline": "The fastest code in your company is waiting for review.",
        "description": "Use five merged pull requests to separate preparation, review and release delays in a 20-minute exercise.",
        "url": "https://itayfoyerstein.com/fast-code-slow-org/code-review-bottleneck",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://itayfoyerstein.com/fast-code-slow-org/code-review-bottleneck"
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
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 02 OF 20</div>
      <h1>The fastest code in your company is waiting for review.</h1>
      <p>By Itay Foyerstein</p>
      <p>I had a change that would let search engines index an important page on a product I run. Three lines. I wanted to know why the page still told Google to stay away.</p>
      <p>The pull request was still a draft. Checks hadn’t passed. Part of the work involved fixing lint errors that already existed.</p>
      <p>Imagine asking the developer to write those three lines twice as fast.</p>
      <p>What struck me was how easily I could have blamed the reviewer. The change was sitting in the pull request list, after all. But when was a reviewer actually expected to pick it up?</p>
      <h2>Where the clock starts</h2>
      <p>When I look at a delivery plan, I want to know the earliest moment the next person could have acted. In a review queue, that moment can be surprisingly hard to find.</p>
      <p>Take a pull request opened on Monday morning, marked ready on Wednesday afternoon, and reviewed on Thursday morning. Call that a three-day review and you’ll probably end up in a meeting about reviewer capacity. Start the clock on Wednesday and you’ll spend the meeting asking what happened on Monday and Tuesday.</p>
      <p>Both questions matter. They belong to different people.</p>
      <p>Google’s engineering guidance makes a useful distinction between responding to a review request and completing a review. It sets a one-business-day upper bound for the first response in its own context. A reviewer can respond quickly and still need time to investigate a risky change. <a href="https://google.github.io/eng-practices/review/reviewer/speed.html">Google Engineering Practices — Speed of Code Reviews</a></p>
      <h2>A 20-minute check on your last five changes</h2>
      <p>Open the last five merged pull requests from one team. Include the awkward one that sat around for days. Spend ten minutes collecting these timestamps.</p>
      <table><thead><tr><th scope="col">Interval</th><th scope="col">Question to ask</th></tr></thead><tbody><tr><th scope="row">Opened → ready for review</th><td>What still had to happen before someone could review it?</td></tr><tr><th scope="row">Ready → first substantive human response</th><td>Who knew they were next?</td></tr><tr><th scope="row">First response → approval</th><td>Which question took the longest to resolve?</td></tr><tr><th scope="row">Approval → merge</th><td>What was the final dependency?</td></tr></tbody></table>
      <p>Use the first comment that actually helped the author move forward. An automated acknowledgment tells you very little about when a human picked up the work. If a reviewer started while the change was still a draft, annotate the overlap. Don’t count the same hour twice.</p>
      <p>Spend the remaining ten minutes on the interval that appears repeatedly. If drafts sit waiting for unrelated checks, give someone ownership of restoring the build. If ready changes sit untouched, try a named reviewer and a backup for one week. If approvals sit waiting for a release decision, bring the release owner into the discussion.</p>
      <p>I’d keep one question on the agenda for the following week. Did the customer receive the change sooner, and did we have to reopen it?</p>
      <p>On my three-line change, the useful move was to clear the failing checks and get the change into a state where a reviewer could act. That’s a very different assignment from asking someone to review faster.</p>
      <aside><strong>Which review keeps coming back to you?</strong><br />Bring the last example to the <Link href="/diagnostic?article_id=fcso_02">leadership diagnostic</Link>. You’ll get a first read before being asked for contact details.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
