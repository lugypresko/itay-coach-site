import Link from "next/link";
import { base, origin, topics } from "./topics";
import styles from "./answers.module.css";

export const metadata = {
  title: "AI and engineering leadership FAQ | 100 practical answers",
  description: "Questions for CTOs, product leaders and CEOs about AI costs, delivery, team ownership and board reporting. Practical answers by Itay Foyerstein.",
  alternates: { canonical: origin + base },
  robots: { index: true, follow: true },
  openGraph: { title: "AI and engineering leadership FAQ | 100 practical answers", description: "Questions for CTOs, product leaders and CEOs about AI costs, delivery, team ownership and board reporting. Practical answers by Itay Foyerstein.", url: origin + base, type: "website", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
};

export default function Answers() {
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage",
    name: "AI and engineering leadership questions", url: origin + base,
    mainEntity: { "@type": "ItemList", itemListElement: topics.map((t,i) => ({
      "@type": "ListItem", position: i+1, name: t.title, url: origin + base + "/" + t.slug,
    })) },
  };
  return <main id="main-content" className={styles.wrap}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, "\\u003c")}} />
    <Link className={styles.kicker} href="/fast-code-slow-org">← Fast Code. Slow Org.</Link>
    <h1>What changed for the customer?</h1>
    <p className={styles.lead}>Your team writes code faster. The board wants to know what shipped sooner, what it cost and who owns the next decision.</p>
    <p>100 questions for engineering and product leaders · By <Link href="/about">Itay Foyerstein</Link></p>
    <nav aria-label="Browse by topic" className={styles.grid}>
      {topics.map((t,i) => <Link href={base+"/"+t.slug} key={t.slug}>
        <span className={styles.kicker}>{String(i+1).padStart(2,"0")} / {t.title}</span>
        <strong>{t.prompt}</strong><span>Explore 10 answers →</span>
      </Link>)}
    </nav>
    <aside>Have a specific decision in mind? <Link href="/diagnostic?article_id=fcso_faq_hub">Start the leadership diagnostic →</Link></aside>
    <p>Looking for pricing or engagement details? <Link href="/faq">Working with Itay</Link></p>
  </main>;
}
