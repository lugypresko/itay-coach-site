import type { Metadata } from "next";
import Link from "next/link";

const title = "Engineering Leadership Problems";
const description = "Explore decision bottlenecks, loss of execution control, firefighting and product-engineering misalignment. Start with the situation you recognize.";
const path = "/problems";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, robots: { index: true, follow: true }, openGraph: { title, description, url: path, type: "website", siteName: "The Push", images: ["/og-default.png"] } };
const problems = [
  { href: "/problems/cto-becomes-the-bottleneck", name: "When the CTO becomes the bottleneck", summary: "Decisions return to one person even when the team has the capability to act. Examine where authority and risk are unclear." },
  { href: "/problems/vp-rnd-losing-execution-control", name: "When VP R&D loses execution control", summary: "Delivery commitments become hard to trust as work crosses teams and unresolved dependencies accumulate." },
  { href: "/problems/engineering-managers-stuck-in-firefighting", name: "Engineering managers stuck in firefighting", summary: "Urgent issues repeatedly displace leadership work. Look at the conditions that cause the escalation to recur." },
  { href: "/problems/product-engineering-misalignment", name: "Product and engineering misalignment", summary: "Teams agree on activity but disagree on priorities, trade-offs or the decisions that define progress." },
] as const;
export default function Problems() {
  return <main id="main-content" className="content-shell">
    <header className="content-hero"><h1>Which leadership problem keeps returning?</h1><p className="lede">{description}</p><Link className="primary-link" href="/diagnostic">Bring one real situation</Link></header>
    <section className="content-grid">{problems.map(problem => <article className="content-panel" key={problem.href}><h2><Link href={problem.href}>{problem.name}</Link></h2><p>{problem.summary}</p></article>)}</section>
    <nav aria-label="Related resources" className="link-list">
      <Link href="/pillars/tech-leadership-coaching">Technical leadership coaching</Link>
      <Link href="/he/problems/product-engineering-misalignment" lang="he">חוסר תיאום בין מוצר לפיתוח</Link>
      <Link href="/artifacts/minimum-viable-decision-brief">Minimum viable decision brief</Link>
      <Link href="/player-trap">The Player Trap Diagnostic</Link>
    </nav>
  </main>;
}
