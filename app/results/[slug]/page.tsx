import type { Metadata } from "next";
import { CaseStudyRoute } from "@/components/case-studies/CaseStudyRoute";
import { pageMetadata } from "@/lib/metadata";
import { caseStudySlugs, isCaseStudySlug } from "@/lib/routes";

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) {
    return pageMetadata("en", "results", "/results");
  }
  return pageMetadata("en", slug, `/results/${slug}`);
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <CaseStudyRoute locale="en" params={params} />;
}
