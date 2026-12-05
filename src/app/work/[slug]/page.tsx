import { notFound, permanentRedirect } from "next/navigation";
import { getCaseStudies, getCaseStudy } from "@/lib/content";

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

type Params = Promise<{ slug: string }>;

export default async function LegacyCaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  if (!getCaseStudy(slug)) notFound();
  permanentRedirect(`/projects/${slug}`);
}
