import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Agent vs Engineer Cost: What an Accepted Change Really Costs",
  description: "Compare AI coding agent costs with engineering time, human review and retries. Calculate the break-even point in 15 minutes.",
  alternates: { canonical: "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-vs-engineer-cost" },
  robots: { index: true, follow: true },
  openGraph: { title: "AI Agent vs Engineer Cost: What an Accepted Change Really Costs", description: "Compare AI coding agent costs with engineering time, human review and retries. Calculate the break-even point in 15 minutes.", url: "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-vs-engineer-cost", type: "article", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Article() {
  return (
    <article className="fcso">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-vs-engineer-cost#article",
        "headline": "Your AI agent costs $1. Your engineer costs $150. Who’s doing the work?",
        "description": "Compare AI coding agent costs with engineering time, human review and retries. Calculate the break-even point in 15 minutes.",
        "url": "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-vs-engineer-cost",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://itayfoyerstein.com/fast-code-slow-org/ai-agent-vs-engineer-cost"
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
      <div className="series-label"><Link href="/fast-code-slow-org">THE PUSH / FAST CODE. SLOW ORG.</Link> · 03 OF 20</div>
      <h1>Your AI agent costs $1. Your engineer costs $150. Who’s doing the work?</h1>
      <p>By Itay Foyerstein</p>
      <p>One dollar buys an agent run. A hundred and fifty dollars buys an hour of engineering time in this example. Put those two numbers on a slide and the investment looks obvious.</p>
      <p>Now let me change one line on the slide. How many minutes did the engineer spend getting that dollar’s worth of work accepted?</p>
      <p>When I started tracking the cost of my own coding agents, I could see what I spent on model calls. I could also count completed tasks. The missing piece was the time I spent deciding whether a result was good enough to use. I was both the person paying the bill and the person doing that work. Only one of those jobs came with an invoice.</p>
      <h2>What a dollar buys</h2>
      <p>Suppose an engineer usually needs 30 minutes to complete and verify a small change. At a fully loaded rate of $150 an hour, that’s $75. Assume the agent costs $1 per attempt. These are illustrative inputs. Use your own rates when you run the calculation.</p>
      <table>
        <thead><tr><th scope="col">Work on one accepted change</th><th scope="col">Minutes</th><th scope="col">Cost</th></tr></thead>
        <tbody>
          <tr><th scope="row">Define the task and acceptance criteria</th><td>6</td><td>$15.00</td></tr>
          <tr><th scope="row">Inspect the first result</th><td>8</td><td>$20.00</td></tr>
          <tr><th scope="row">Explain a missed condition</th><td>5</td><td>$12.50</td></tr>
          <tr><th scope="row">Verify the revised result</th><td>7</td><td>$17.50</td></tr>
          <tr><th scope="row">Two agent runs</th><td>—</td><td>$2.00</td></tr>
          <tr><th scope="row"><strong>Total</strong></th><td><strong>26</strong></td><td><strong>$67.00</strong></td></tr>
        </tbody>
      </table>
      <p>That leaves $8 of headroom. Four more minutes of human attention add $10. The same workflow now costs $77.</p>
      <p>Here’s the calculation I use for the break-even point. Subtract the agent spend from the cost of doing the work manually. Divide the balance by the cost of a human minute. In this example, ($75 − $2) ÷ $2.50 gives you <strong>29.2 minutes</strong>.</p>
      <p>If you can meet the same acceptance criteria in less time than that, the arithmetic works for this task. Whether those saved minutes turn into useful capacity is another question. Four minutes between interruptions can be difficult to spend.</p>
      <h2>The part I’d bring to a budget review</h2>
      <p>Anthropic’s guide to building agents describes the trade between performance, latency and cost. The business decision gets more interesting when you include the people who define the work, verify it and handle exceptions. <a href="https://www.anthropic.com/research/building-effective-agents">Building effective agents</a></p>
      <p>I’d also ask what the engineer could do while the agent ran. A ten-minute wait spent working on a design is different from ten minutes spent watching a terminal because the agent might need permission at any moment.</p>
      <h2>Try this in 15 minutes</h2>
      <p>Pick one repeatable task. Find a recent manual example and an agent-assisted one with comparable scope. Estimate the human minutes for both, including review. Add the cost of every attempt, including abandoned attempts. Mark anything you had to guess.</p>
      <p>Then ask the engineer where they would spend the time saved. If the answer is “checking the next agent,” you’ve found the next line to add to the budget.</p>
      <aside><strong>Which part of the work still requires your most expensive person?</strong><br />Use one recent task in the <Link href="/diagnostic?article_id=fcso_03">leadership diagnostic</Link>.</aside>
      <div className="author-line">Itay Foyerstein / The Push</div>
    </article>
  );
}
