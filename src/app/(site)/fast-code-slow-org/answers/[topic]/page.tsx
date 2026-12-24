import Link from "next/link";
import { notFound } from "next/navigation";
import { base, origin, topics } from "../topics";
import styles from "../answers.module.css";

type Props = { params: Promise<{topic:string}> };
export const dynamicParams = false;
export function generateStaticParams() { return topics.map(t => ({topic:t.slug})); }
async function resolveTopic({params}:Props) {
  const {topic} = await params;
  return topics.find(t=>t.slug===topic) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const t = await resolveTopic(props);
  const title = t.title + " | Engineering leadership FAQ";
  const description = t.prompt + " " + t.items[0].q + " Practical guidance by Itay Foyerstein.";
  const url = origin + base + "/" + t.slug;
  return { title, description, alternates: { canonical: url }, robots: { index: true, follow: true }, openGraph: { title, description, url, type: "website" as const, siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] } };
}
type Answer = (typeof topics)[number]["items"][number];
function answerText(item: Answer) {
  return [item.a, item.why, ...item.points, "Illustration", item.example,
    ...item.table.map(row => row.join(" | ")), "Next step", item.next, "What to measure", item.measure].join("\n");
}

export default async function Topic(props:Props) {
  const t = await resolveTopic(props);
  const url = origin+base+"/"+t.slug;
  const next = topics[(topics.indexOf(t)+1)%topics.length];
  const schema = {
    "@context":"https://schema.org", "@type":"FAQPage", name:t.title, url,
    author:{"@type":"Person",name:"Itay Foyerstein",url:origin+"/about"},
    mainEntity:t.items.map((item,i)=>({"@type":"Question",name:item.q,url:url+"#q"+(i+1),acceptedAnswer:{"@type":"Answer",text:answerText(item)}})),
  };
  return <main id="main-content" className={styles.wrap}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <Link className={styles.kicker} href={base}>← All 100 questions</Link>
    <h1>{t.title}</h1>
    <p className={styles.lead}>{t.prompt}</p>
    <p>By <Link href="/about">Itay Foyerstein</Link> · Fast Code. Slow Org.</p>
    <nav aria-label="Jump to an answer"><ol>{t.items.map(({q},i)=><li key={q}><a href={"#q"+(i+1)}>{q}</a></li>)}</ol></nav>
    {t.items.map((item,i)=><section key={item.q} id={"q"+(i+1)}>
      <h2>{item.q}</h2>
      <p><strong>{item.a}</strong></p>
      <p>{item.why}</p>
      <ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul>
      <div className={styles.case}>
        <h3>Illustration</h3><p>{item.example}</p>
        {item.table.length > 0 && <table aria-label={item.q}>
          <thead><tr>{item.table[0].map(cell=><th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{item.table.slice(1).map(row=><tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td></tr>)}</tbody>
        </table>}
      </div>
      <h3>Next step</h3><p>{item.next}</p>
      <h3>What to measure</h3><p>{item.measure}</p>
      <a className={styles.back} href="#main-content">Back to questions ↑</a>
    </section>)}
    <aside><strong>Which decision keeps coming back to you?</strong>
      <p>Bring one recent example. You’ll see a first read before entering contact details.</p>
      <Link href={"/diagnostic?article_id=fcso_faq_"+t.slug}>Start the leadership diagnostic →</Link>
    </aside>
    <p>Further reading for this topic · <a href={t.source}>{t.label}</a></p>
    {t.slug === "cost" ? <>
      <p>Field note · <Link href="/fast-code-slow-org/03">Calculate the cost of one accepted change</Link></p>
      <p>Experiment evidence · <a href="https://github.com/lugypresko/codefactory/blob/main/evidence/lc0-final/SUMMARY.md">Code Factory LC-0 results and limitations</a>. A controlled toy-repository experiment, not a production cost benchmark.</p>
    </> : <p>Field note · <Link href="/fast-code-slow-org/01">Why a faster team can still miss the roadmap</Link></p>}
    <p><Link href={base+"/"+next.slug}>Next topic · {next.title} →</Link></p>
  </main>;
}
