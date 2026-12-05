import { resumePath } from "@/lib/public-assets";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import SignalLab from "@/components/SignalLab";
import AICompact from "@/components/AICompact";
import PersonJsonLd from "@/components/JsonLd";
import RequestFlow from "@/components/RequestFlow";
import TrackedLink from "@/components/TrackedLink";
import { getCaseStudies, getMetrics, getQA, getSite } from "@/lib/content";
import { getSkills } from "@/lib/portfolio";

export default function Home() {
  const site = getSite();
  const metrics = getMetrics();
  const featured = getCaseStudies()[0];
  const skills = getSkills().slice(0, 6);
  const suggestions = getQA()
    .filter((entry) => ["q08", "q15", "q06"].includes(entry.id))
    .map((entry) => entry.question);

  return (
    <div className="editorial-page space-y-20 pb-8">
      <PersonJsonLd />

      <section className="signal-hero">
        <div>
          <p className="signal-kicker"><i /> Backend engineer · Runo</p>
          <h1>Jagan Kumar<br /><em>Patra.</em></h1>
          <p className="hero-intro">I build the systems behind call intelligence, public APIs and usage metering at Runo.</p>
          <div className="hero-actions">
            <Link className="hero-primary" href="/projects">Explore my work <ArrowRight size={17} /></Link>
            <TrackedLink href={resumePath} download event="resume_download" className="hero-secondary"><Download size={16} /> Résumé</TrackedLink>
          </div>
          <p className="hero-meta">{metrics.prs_merged} merged PRs <span> / </span> {metrics.repositories} backend repositories</p>
        </div>
        <SignalLab />
      </section>

      {featured && (
        <section aria-labelledby="featured-work" className="space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="eyebrow">Selected case study · production</p>
              <h2 id="featured-work" className="max-w-3xl text-3xl font-semibold tracking-tight text-fg md:text-4xl">{featured.title}</h2>
            </div>
            <p className="font-mono text-sm text-muted">{featured.timeline}</p>
          </div>
          <p className="prose-copy text-lg text-muted">{featured.impact}</p>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
            <div className="space-y-5">
              <div className="paper-surface p-5 md:p-7">
                <p className="eyebrow mb-5">Request flow · verified scope</p>
                <RequestFlow />
              </div>
              <p className="prose-copy text-sm leading-relaxed text-muted">{featured.role}</p>
              <Link href={`/projects/${featured.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">
                Read the decisions, trade-offs and release notes <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <aside className="decision-note rounded-r-md p-5">
              <p className="eyebrow">Scope decision</p>
              <p className="mt-2 text-sm leading-relaxed text-fg">
                The first release used secure recording links and a synchronous start flow. File upload and an asynchronous worker were deliberately left out of scope.
              </p>
            </aside>
          </div>
        </section>
      )}

      <section aria-labelledby="more-work" className="space-y-6">
        <div className="space-y-2">
          <p className="eyebrow">More work at Runo</p>
          <h2 id="more-work" className="text-3xl font-semibold tracking-tight text-fg">From permissions to production insights</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="paper-surface p-5">
            <p className="eyebrow">Usage analytics</p>
            <h3 className="mt-3 text-lg font-semibold text-fg">API metering</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Metered public API calls in DynamoDB so admins could track quota usage.</p>
            <details className="project-question"><summary>Which edge case mattered?</summary><p>Customers read hourly and daily totals in their own time zone. A half-hour offset could shift usage into the wrong reporting period.</p></details>
          </article>
          <article className="paper-surface p-5">
            <p className="eyebrow">Permissions</p>
            <h3 className="mt-3 text-lg font-semibold text-fg">Granular admin access</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Helped teams delegate specific data-management tasks to admins.</p>
            <details className="project-question"><summary>What changed for admins?</summary><p>Bulk import, export, deletion and integrations each gained their own permission. Companies could grant access to just the operation someone needed.</p></details>
          </article>
          <article className="paper-surface p-5">
            <p className="eyebrow">Data history</p>
            <h3 className="mt-3 text-lg font-semibold text-fg">Allocation transfer history</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Kept a lead’s ownership history across web, bulk and API transfers.</p>
            <details className="project-question"><summary>How did bulk transfers scale?</summary><p>The background archive received a query describing the allocation. This kept large batches of lead records out of the transfer request.</p></details>
          </article>
        </div>
      </section>

      <section aria-labelledby="working-stack" className="grid gap-5 border-y border-line py-7 md:grid-cols-[180px_1fr] md:items-start">
        <h2 id="working-stack" className="eyebrow pt-1">Tools in the work</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => <Link href={`/skills#${skill.id}`} key={skill.id} className="tag">{skill.name}</Link>)}
          <Link href="/skills" className="inline-flex min-h-9 items-center gap-1 px-2 text-sm font-medium text-accent hover:underline">
            Browse skills <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="portfolio-qa" className="grid gap-7 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] md:items-start">
        <div className="space-y-3">
          <p className="eyebrow">Grounded portfolio Q&amp;A</p>
          <h2 id="portfolio-qa" className="text-3xl font-semibold tracking-tight text-fg">Have a specific question?</h2>
          <p className="prose-copy text-muted">
            Answers are matched from published project and profile notes. If a detail is not documented, the tool says so rather than guessing.
          </p>
        </div>
        <AICompact suggestions={suggestions} welcome={site.aiWelcome} />
      </section>
    </div>
  );
}
