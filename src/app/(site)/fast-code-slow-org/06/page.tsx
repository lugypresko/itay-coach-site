import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI didn’t fix your release process. It exposed it.",
  description: "Map one release from merge to customer use in 20 minutes. Find the handoff where your team lost sight of what went live.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/06" },
  robots: { index: true, follow: true },
  openGraph: { title: "AI didn’t fix your release process. It exposed it.", description: "Map one release from merge to customer use in 20 minutes. Find the handoff where your team lost sight of what went live.", url: "https://itayfoyerstein.com/fast-code-slow-org/06", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <style>{`.fcso{margin:0 auto;padding:5vw 6vw;max-width:720px;background:#faf9f3;color:#142e27;font:20px/1.55 Georgia,serif}.fcso .series-label,.fcso h1,.fcso h2,.fcso figure,.fcso .author-line{font-family:Arial,sans-serif}.fcso .series-label,.fcso .author-line{font-size:15px}.fcso .series-label{border-bottom:2px solid;padding-bottom:16px;letter-spacing:1px}.fcso h1{font-size:clamp(38px,6vw,64px);line-height:1.03;letter-spacing:-.045em}.fcso h2{line-height:1.14;margin-top:1.6em;font-size:29px}.fcso figure{margin:32px 0;background:#153b32;color:white;padding:24px;font-size:16px;border-radius:12px}.fcso .row{display:flex;margin:8px 0 17px;font-weight:bold}.fcso .row span{background:#d2fa74;color:#153b32;text-align:center;padding:10px 0}.fcso .row b{background:#b7d7ce;color:#153b32;text-align:center;padding:10px 0}.fcso figcaption{font-size:14px}.fcso a{color:#126452}.fcso .author-line{border-top:1px solid;padding-top:14px}.fcso li{margin-bottom:12px}.fcso aside{background:#e9f2d7;padding:22px;margin:30px 0}.fcso table{width:100%;table-layout:fixed;border-collapse:collapse;font:17px/1.45 Arial,sans-serif;margin:24px 0}.fcso th,.fcso td{padding:12px 8px;vertical-align:top;text-align:left;border-bottom:1px solid #b7d7ce;overflow-wrap:anywhere}.fcso thead th{background:#153b32;color:white}.fcso th:first-child{width:24%} .fcso blockquote{margin:24px 0;border-left:4px solid #126452;padding-left:16px}@media(max-width:520px){.fcso th,.fcso td{font-size:14px;padding:10px 4px}.fcso th:first-child{width:27%}}@media print{.fcso figure,.fcso aside{break-inside:avoid;print-color-adjust:exact}.fcso h2{break-after:avoid}}`}</style>
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 06 OF 20</div>
      <h1>AI didn’t fix your release process. It exposed it.</h1>
      <p>By Itay Foyerstein</p>
      <p>I was trying to get a page indexed. The change had been merged. The deployment showed up as ready. The public page still told search engines to stay away.</p>
      <p>For a moment, it looked like the fix had failed.</p>
      <p>Then I checked which address the deployment was serving. The new version had a preview address. The public domain was still pointing to the earlier version.</p>
      <p>I’d asked whether the deployment was ready. I should have asked which version a visitor received.</p>
      <h2>Draw the release you actually ran</h2>
      <p>In program reviews I like to start at the last place where two people agree about what happened. Here, anyone could look at the merged change and see the intended instruction. It was the journey from there to the public page that needed a closer look.</p>
      <p>Here’s a simplified map of that release. Use the same columns for a feature flag, an enterprise rollout or a mobile app release.</p>
      <table aria-label="Release steps, evidence and open questions">
        <thead><tr><th scope="col">Step</th><th scope="col">Evidence available</th><th scope="col">Question still open</th></tr></thead>
        <tbody>
          <tr><th scope="row">Change merged</th><td>A specific revision on the main branch</td><td>Which build contains it?</td></tr>
          <tr><th scope="row">Preview ready</th><td>A working address for the new build</td><td>Who can reach it?</td></tr>
          <tr><th scope="row">Production release</th><td>A deployment tied to the intended revision</td><td>Does the public domain serve it?</td></tr>
          <tr><th scope="row">Public page checked</th><td>The live page permits indexing and appears in the sitemap</td><td>Has the search engine indexed it?</td></tr>
          <tr><th scope="row">Search performance reviewed</th><td>Impressions and clicks, when available</td><td>Did the right visitors take the next step?</td></tr>
        </tbody>
      </table>
      <p>The last two rows deserve separate owners if necessary. The person releasing the page can verify what the site serves. The person responsible for acquisition can check what search engines and visitors do next. A successful deployment can close the first person’s task while the second person still has work to do.</p>
      <h2>Where I’d put the next hour</h2>
      <p>You can ask an agent to make another change to the page. You can also give the release owner the exact public address, the expected behavior and a clear decision about what to do if the old version is still there. In my case, the second move was enough to identify the next step.</p>
      <p>DORA’s guide to value stream mapping recommends bringing the people involved together to visualize how work moves through delivery. I’d start with one release while the details are still in the thread. <a href="https://dora.dev/guides/value-stream-management/">DORA — Value stream mapping for software delivery</a></p>
      <h2>A 20-minute release review</h2>
      <p><strong>Minutes 1–5.</strong> Ask someone from engineering and someone close to the customer to write down when the last release went live. Have them include the evidence they used. Compare the answers.</p>
      <p><strong>Minutes 6–15.</strong> Walk backward from the first confirmed customer use. Mark each handoff and the time spent waiting. If nobody can confirm customer use, start from the last point you can verify. Keep the gap visible.</p>
      <p><strong>Minutes 16–20.</strong> Choose one handoff. Agree who takes it, what evidence they need and when they should raise a concern. Keep the existing approval and rollback requirements.</p>
      <p>For the next release, I’d put this sentence in the handoff.</p>
      <blockquote>We’ll call this live when [owner] verifies [behavior] on [customer-facing surface] for [intended audience]. If the check fails, [person] decides the next step by [time].</blockquote>
      <p>The most useful word in my own version was “public.” It changed where I looked.</p>
      <aside><strong>Where does your team’s definition of “live” differ from your customer’s?</strong><br />Bring one release to the <Link href="/diagnostic?article_id=fcso_06">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
