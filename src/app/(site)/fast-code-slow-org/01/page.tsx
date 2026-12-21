import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Your developers are 30% faster. Why isn’t your roadmap?",
  description: "See how faster coding affects customer delivery dates and run a 20-minute roadmap review with your engineering team.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/01" },
  robots: { index: true, follow: true },
  openGraph: { title: "Your developers are 30% faster. Why isn’t your roadmap?", description: "See how faster coding affects customer delivery dates and run a 20-minute roadmap review with your engineering team.", url: "https://itayfoyerstein.com/fast-code-slow-org/01", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <style>{`.fcso{margin:0 auto;padding:5vw 6vw;max-width:720px;background:#faf9f3;color:#142e27;font:20px/1.55 Georgia,serif}.fcso .series-label,.fcso h1,.fcso h2,.fcso figure,.fcso .author-line{font-family:Arial,sans-serif}.fcso .series-label,.fcso .author-line{font-size:15px}.fcso .series-label{border-bottom:2px solid;padding-bottom:16px;letter-spacing:1px}.fcso h1{font-size:clamp(38px,6vw,64px);line-height:1.03;letter-spacing:-.045em}.fcso h2{line-height:1.14;margin-top:1.6em;font-size:29px}.fcso figure{margin:32px 0;background:#153b32;color:white;padding:24px;font-size:16px;border-radius:12px}.fcso .row{display:flex;margin:8px 0 17px;font-weight:bold}.fcso .row span{background:#d2fa74;color:#153b32;text-align:center;padding:10px 0}.fcso .row b{background:#b7d7ce;color:#153b32;text-align:center;padding:10px 0}.fcso figcaption{font-size:14px}.fcso a{color:#126452}.fcso .author-line{border-top:1px solid;padding-top:14px}.fcso li{margin-bottom:12px}.fcso aside{background:#e9f2d7;padding:22px;margin:30px 0}@media print{.fcso figure,.fcso aside{break-inside:avoid;print-color-adjust:exact}.fcso h2{break-after:avoid}}`}</style>
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 01 OF 20</div>
      <h1>Your developers are 30% faster. Why isn’t your roadmap?</h1>
      <p>By Itay Foyerstein</p>
      <p>I had a green build, a merged change and a question I still couldn’t answer.</p>
      <p><em>When someone starts the assessment, can I tell where they came from?</em></p>
      <p>I was using an AI coding agent to improve measurement on a product I run. I wanted to know which channels brought people who actually finished the assessment. I also needed a way to keep my own test runs out of the numbers.</p>
      <p>The change had passed its checks. I opened the deployment. It was ready. Then I looked at the domains attached to it.</p>
      <p>My customers were still using the previous version.</p>
      <p>The build was live on a preview URL. Getting that same change onto the public domain took a separate release. When I checked the analytics afterward, I could see the difference. One test start had arrived without the internal marker. The next one carried it.</p>
      <p>That answered part of my question. I could spot my own test start. I still needed to follow a single session all the way through completion to verify the rest.</p>
      <p>As a program manager, I’ve spent a lot of time asking teams for a delivery date. Running this small release myself reminded me how much depends on the words at the top of the status column. I could have put three different dates there and defended every one of them.</p>
      <h2>Which date did you promise?</h2>
      <p>Think of the last feature you discussed with a customer. When you said “Friday,” did you mean the code would be merged, the feature would be available to their account, or their team would be able to complete the job they bought it for?</p>
      <p>Take a reporting feature. Engineering can ship the export on Friday. The customer may still need access to the right data, an account setting enabled and a successful first run before Monday’s finance meeting. If that meeting goes ahead with a spreadsheet someone built by hand, which date belongs on your roadmap?</p>
      <h2>What 30% faster buys you</h2>
      <p>Here’s a worked example. The 30% is an assumption you can replace with your own number. Suppose a change takes ten working days from commitment to customer use. Four days go into coding. Six go into everything else on the critical path.</p>
      <figure aria-label="At 30 percent higher coding speed, coding time falls from four days to 3.08 days. Six other days remain."><strong>Working days to customer use</strong><p>Before · 10 days</p><div className="row"><span style={{ width: "40%" }}>4</span><b style={{ width: "60%" }}>6</b></div>With faster coding · 9.08 days<div className="row"><span style={{ width: "30.77%" }}>3.08</span><b style={{ width: "60%" }}>6</b></div><figcaption>Green = coding &nbsp; · &nbsp; Blue = other work and waiting<br />Illustrative example. Sequential stages, same scope and quality.</figcaption></figure>
      <p>At 1.3 times the speed, four days become 4 ÷ 1.3, or about 3.08 days. You’ve saved just under a day across the whole delivery cycle. That’s roughly 9% less elapsed time.</p>
      <p>Now add a Tuesday release window. If both versions are ready by Monday afternoon, the customer gets the feature on the same Tuesday. If the faster version makes the cutoff and the slower one misses it, the same coding improvement can buy you a week.</p>
      <p><strong>The question I’d ask at the next roadmap review is simple. Which customer date moved because we finished coding earlier?</strong></p>
      <h2>Look at the work that arrived early</h2>
      <p>In a controlled experiment, developers using GitHub Copilot completed a specific JavaScript HTTP server task 55.8% faster. The experiment ended when the task was complete. Your delivery clock may run for days beyond that point. <a href="https://arxiv.org/abs/2302.06590">Read the study</a>.</p>
      <p>DORA’s 2025 research describes AI as an amplifier of the strengths and weaknesses already present in an organization. A practical place to look for that effect is the queue immediately after coding. <a href="https://dora.dev/research/2025/dora-report/">Read the DORA report</a>.</p>
      <p>If more changes reach review each morning and the same two people still review them on Thursday, those two people have a new problem. Before you hire another reviewer, find out why both of them are needed for every change.</p>
      <h2>A 20-minute exercise for your next staff meeting</h2>
      <ol><li><strong>Five minutes.</strong> Pick one roadmap item a customer recently used. Write down the date you committed to it, the date the code was ready, and the first date the customer could complete the intended task. If you don’t know that last date, mark it unknown.</li>
      <li><strong>Ten minutes.</strong> Open the release thread. Find the longest stretch when the item was ready for someone else to act. What were they waiting for? Find the message that finally let the work move.</li>
      <li><strong>Five minutes.</strong> Ask what would have happened if the code had arrived a day earlier. If the answer is “we’d still have waited until Thursday,” give one person responsibility for testing a change to that Thursday decision.</li></ol>
      <p>For the next two releases, record the wait, the customer date and any rework. Keep the quality checks in place. See whether making the decision earlier actually helped.</p>
      <aside><strong>Which decision is holding up your release?</strong><br />Bring one recent example to the <Link href="/diagnostic?article_id=fcso_01">leadership diagnostic</Link>. You’ll get a first read before you’re asked for contact details.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
