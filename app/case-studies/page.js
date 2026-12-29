import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";
import { caseStudies } from "../../lib/case-studies";

export const metadata = {
  title: "Executive Case Studies | Manmohan Yadav",
  description:
    "Deep-dive architecture and leadership case studies covering UH/RCUH HIPAA research platforms and leading 40+ distributed engineers for 2M+ users.",
};

export default function CaseStudiesIndexPage() {
  return (
    <div className="min-h-screen py-16 sm:py-20">
      <div className="section-shell">
        <div className="border-b border-[var(--border-hairline)] pb-8">
          <h1 className="section-heading">Executive Case Studies</h1>
          <p className="section-lead">
            Detailed breakdowns of scope, organizational constraints, technical architecture, compliance governance, and measurable outcomes.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {caseStudies.map((study) => (
            <article key={study.slug} className="py-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold text-[var(--accent-brand)]">
                    {study.client}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--fg-primary)]">
                    {study.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                    {study.subtitle}
                  </p>
                  <p className="mt-4 max-w-[66ch] text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-[0.95rem]">
                    {study.overview}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--fg-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="inline-flex items-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)]"
                    >
                      Read full case study
                    </Link>
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
                    >
                      View live reference
                      <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {study.metrics?.length > 0 && (
                  <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:col-span-4">
                    {study.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-baseline justify-between gap-4 py-3.5"
                      >
                        <dt className="text-xs text-[var(--fg-muted)]">{m.label}</dt>
                        <dd className="tabular-nums font-display text-lg font-bold text-[var(--fg-primary)]">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
