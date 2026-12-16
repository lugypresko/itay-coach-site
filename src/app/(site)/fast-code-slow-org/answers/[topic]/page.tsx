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
  return {title:t.title+" | Engineering leadership FAQ", description:t.prompt+" "+t.items[0].q+" Practical guidance by Itay Foyerstein.", alternates:{canonical:origin+base+"/"+t.slug}};
}
export default async function Topic(props:Props) {
  const t = await resolveTopic(props);
  const url = origin+base+"/"+t.slug;
  const next = topics[(topics.indexOf(t)+1)%topics.length];
  const schema = {
    "@context":"https://schema.org", "@type":"FAQPage", name:t.title, url,
    author:{"@type":"Person",name:"Itay Foyerstein",url:origin+"/about"},
    mainEntity:t.items.map(({q,a},i)=>({"@type":"Question",name:q,url:url+"#q"+(i+1),acceptedAnswer:{"@type":"Answer",text:a}})),
  };
  return <main id="main-content" className={styles.wrap}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <Link className={styles.kicker} href={base}>← All 100 questions</Link>
    <h1>{t.title}</h1>
    <p className={styles.lead}>{t.prompt}</p>
    <p>By <Link href="/about">Itay Foyerstein</Link> · Fast Code. Slow Org.</p>
    <nav aria-label="Jump to an answer"><ol>{t.items.map(({q},i)=><li key={q}><a href={"#q"+(i+1)}>{q}</a></li>)}</ol></nav>
    {t.items.map(({q,a},i)=><section key={q} id={"q"+(i+1)}>
      <h2>{q}</h2><p>{a}</p>
    </section>)}
    <aside><strong>Which decision keeps coming back to you?</strong>
      <p>Bring one recent example. You’ll see a first read before entering contact details.</p>
      <Link href={"/diagnostic?article_id=fcso_faq_"+t.slug}>Start the leadership diagnostic →</Link>
    </aside>
    <p>Further reading for this topic · <a href={t.source}>{t.label}</a></p>
    <p>Field note · <Link href="/fast-code-slow-org/01">Why a faster team can still miss the roadmap</Link></p>
    <p><Link href={base+"/"+next.slug}>Next topic · {next.title} →</Link></p>
  </main>;
}
