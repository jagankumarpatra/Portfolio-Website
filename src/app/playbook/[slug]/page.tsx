import { permanentRedirect } from "next/navigation";
import { getCaseStudies } from "@/lib/content";

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export default function PlaybookNotePage() {
  permanentRedirect("/projects");
}
