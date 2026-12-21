import { publicDescription, languageAlternates } from "@/lib/public-offer";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProblemPage } from "@/components/problem-page";
import { loadProblemPage } from "@/lib/problem-pages";
import { toReaderFacingProblemPage } from "@/lib/reader-facing-publication";
import { getSiteUrl } from "@/lib/site-url";

type ProblemPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function getOrigin(): string {
  return getSiteUrl();
}

export async function generateMetadata({ params }: ProblemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await loadProblemPage(slug, getOrigin(), { allowStaticFallback: true });

  if (!page) {
    return {};
  }

  const title = page.record.seoTitle.replace(/\s*\|\s*The Push\s*$/i, "");

  const description = publicDescription(page.pathname, page.record.seoDescription);
  return {
    title,
    description,
    openGraph: { title, description, url: page.canonicalUrl, type: "website", siteName: "The Push", images: [{ url: "/og-default.png", width: 1200, height: 630 }] },
    alternates: { canonical: page.canonicalUrl, ...(slug === "product-engineering-misalignment" ? {languages: languageAlternates} : {}) },
    robots: page.publicationDecision.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function ProblemPageRoute({ params }: ProblemPageProps) {
  const { slug } = await params;
  const page = await loadProblemPage(slug, getOrigin(), { allowStaticFallback: true });

  if (!page) {
    notFound();
  }

  return <ProblemPage page={toReaderFacingProblemPage(page)} />;
}
