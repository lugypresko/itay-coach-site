import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Hidden Cost of AI Agent Supervision for Engineering Teams",
  description: "Identify repetitive AI review requests in 20 minutes, protect senior engineering time and keep high-risk decisions with qualified owners.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-supervision-cost" },
  robots: { index: true, follow: true },
  openGraph: { title: "The Hidden Cost of AI Agent Supervision for Engineering Teams", description: "Identify repetitive AI review requests in 20 minutes, protect senior engineering time and keep high-risk decisions with qualified owners.", url: "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-supervision-cost", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-supervision-cost#article",
        "headline": "Your best engineer just became an AI babysitter.",
        "description": "Identify repetitive AI review requests in 20 minutes, protect senior engineering time and keep high-risk decisions with qualified owners.",
        "url": "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-supervision-cost",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-supervision-cost"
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
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 04 OF 20</div>
      <h1>Your best engineer just became an AI babysitter.</h1>
      <p>By Itay Foyerstein</p>
      <p>When I started building my own coding workflow, I wanted to give an agent a business problem and let it work out what to do. Then I found myself asking the same questions over and over.</p>
      <p>Which version did it check? Did the evidence belong to this change? Could I trust the result enough to let the work move forward?</p>
      <p>One review of my setup turned up a detail that bothered me. The verification queue appeared to be pointing at a fixed revision. Until I could tie the check to the change in front of me, I had to establish that connection myself.</p>
      <p>That’s the kind of work I worry about handing to the best engineer on a team. They can spot the mismatch quickly. So everyone starts sending them the next one.</p>
      <h2>Why a capable person can make the problem hard to see</h2>
      <p>Imagine a staff engineer helping three teams use coding agents. One team needs a quick check on a proposed migration. Another needs help interpreting a failed test. A third wants reassurance that the agent respected a customer-specific rule.</p>
      <p>Each request makes sense. By Friday, the staff engineer has spent the week supplying context in small pieces. The architectural decision that would have removed half those questions is still waiting.</p>
      <p>In a 2025 randomized study, METR found that experienced open-source developers working in familiar repositories took 19% longer with the early-2025 AI tools tested, even though they believed they had gained time. The study measured a specific group and tool generation. What I take from it is a reason to compare how the week felt with what actually happened. <a href="https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/">METR study and methodology</a></p>
      <h2>What deserves senior attention?</h2>
      <p>I’d sit down with that engineer and open the last ten requests. For each one, I’d ask what they contributed that nobody else could supply.</p>
      <table>
        <thead><tr><th scope="col">What the engineer supplied</th><th scope="col">What to try next</th></tr></thead>
        <tbody>
          <tr><th scope="row">Found the right revision or test run</th><td>Have the author include both in the handoff</td></tr>
          <tr><th scope="row">Repeated a known product rule</th><td>Put a worked example in the task brief</td></tr>
          <tr><th scope="row">Chose between two legitimate risks</th><td>Keep the decision with a qualified owner</td></tr>
          <tr><th scope="row">Reassured someone who already had authority</th><td>Agree when that person can proceed independently</td></tr>
        </tbody>
      </table>
      <p>One distinction matters here. A repeated safety-critical decision can still deserve expert review every time. Frequency alone tells you very little about the risk of a mistake.</p>
      <h2>A 20-minute conversation for your next one-on-one</h2>
      <p>Spend ten minutes sorting the requests. Use five minutes to pick one recurring, low-risk interruption. Spend the last five agreeing on an example of a good handoff and the condition that should still bring the engineer back in.</p>
      <p>For the next week, count how often that request returns, whether anyone has to redo the work and whether the engineer gets a block of time back for the decision they’ve been putting off.</p>
      <p>I’d be happy to keep asking a senior engineer whether a migration is safe. I’d be embarrassed to ask them for the fifth time to find the evidence that somebody else ran the right check.</p>
      <aside><strong>What keeps pulling your most experienced person back into routine work?</strong><br />Take one recurring request to the <Link href="/diagnostic?article_id=fcso_04">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
