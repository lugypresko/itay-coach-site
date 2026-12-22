import type { Metadata } from "next";
import { PushConversation } from "@/components/push-conversation";
import { getSiteUrl } from "@/lib/site-url";

const title = "The Player Trap Diagnostic";
const description = "Bring one real leadership situation. Examine the pattern and choose one small move to try.";
const canonical = "/player-trap";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: canonical,
    type: "website",
    siteName: "The Push",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Itay Foyerstein - Technical Leadership Coaching" }],
  },
};

export default function Page() {
  const url = new URL(canonical, getSiteUrl()).toString();
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    isPartOf: { "@type": "WebSite", name: "The Push", url: getSiteUrl() },
  };

  return <main id="main-content"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><PushConversation /></main>;
}
