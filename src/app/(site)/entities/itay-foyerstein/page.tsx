import Image from "next/image";
import Link from "next/link";
import { BrandPage } from "@/components/brand-page";
import { buildCoachingServiceJsonLd, buildItayPersonJsonLd, buildPushOrganizationJsonLd } from "@/lib/public-schema";

const page = {
  path: "/entities/itay-foyerstein",
  heading: "Itay Foyerstein",
  sections: [
    { heading: "Tech Leadership Coach", body: "I work with Engineering Managers, Group Managers and Directors in growing B2B SaaS companies. I’m based in Israel and work in Hebrew and English." },
    { heading: "Experience", body: "My background spans 25+ years across technology, product, delivery and organizational change, alongside 1,000+ coaching hours." },
    { heading: "The Push", body: "I provide 1:1 coaching and advisory over 12 weeks, with six private sessions focused on a real leadership challenge." }
  ],
};
export const metadata = {
  title: "Itay Foyerstein — Tech Leadership Coach",
  description: page.sections[0].body,
  alternates: { canonical: page.path },
  robots: { index: true, follow: true },
  openGraph: { title: "Itay Foyerstein — Tech Leadership Coach", type: "profile", url: page.path, images: ["/itay-home-photo.jpg"] },
};
export default function Profile() {
  return <BrandPage page={page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([buildItayPersonJsonLd(), buildCoachingServiceJsonLd(), buildPushOrganizationJsonLd()]) }} />
    <Image src="/itay-home-photo.jpg" alt="Itay Foyerstein" width={240} height={240} style={{height:"auto",maxWidth:"100%"}} />
    <p><Link href="/about">About my work</Link>{" · "}<Link href="/pillars/tech-leadership-coaching">Technical leadership coaching</Link>{" · "}<Link href="/">Home</Link></p>
  </BrandPage>;
}
