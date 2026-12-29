import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "../../../lib/case-studies";
import ResumeDownloadButton from "../../../components/ResumeDownloadButton";
import SystemDiagram from "../../../components/SystemDiagram";

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const resolved = typeof params.then === "function" ? await params : params;
  const study = getCaseStudyBySlug(resolved.slug);
  if (!study) return {};
  return {
    title: `${study.title} — Case Study | Manmohan Yadav`,
    description: study.tagline,
  };
}

export default async function CaseStudyPage({ params }) {
  const resolved = typeof params.then === "function" ? await params : params;
  const study = getCaseStudyBySlug(resolved.slug);
  if (!study) notFound();

  return (
    <div className="min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-brand)]"
        >
          <FaArrowLeft className="text-xs" aria-hidden="true" />
          All case studies
        </Link>

        <header className="mt-6">
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--fg-primary)] sm:text-4xl">
            {study.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-[var(--fg-muted)]">
            {study.subtitle}
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--accent-brand)]">
            {study.client}
          </p>
          <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)]">
            {study.tagline}
          </p>

          <div className="mt-5 rounded-[var(--radius-panel)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--fg-secondary)]">
            <span className="font-semibold text-[var(--fg-primary)]">Role &amp; Scope: </span>
            {study.role}
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {study.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--fg-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </header>

        {study.metrics?.length > 0 && (
          <dl className="mt-8 grid gap-y-4 border-y border-[var(--border-hairline)] py-5 sm:grid-cols-3 sm:divide-x sm:divide-[var(--border-hairline)]">
            {study.metrics.map((metric, idx) => (
              <div key={metric.label} className={idx === 0 ? "sm:pr-6" : "sm:px-6"}>
                <dt className="text-xs text-[var(--fg-muted)]">{metric.label}</dt>
                <dd className="tabular-nums mt-1 font-display text-2xl font-bold text-[var(--accent-brand)]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {study.image ? (
          <div className="relative mt-8 h-64 w-full overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-hairline)] bg-[var(--bg-ink)]">
            <Image
              src={study.image}
              alt={study.title}
              fill
              className="object-cover object-top"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>
        ) : (
          study.architectureNodes?.length > 0 && (
            <div className="mt-8 overflow-hidden rounded-[var(--radius-panel)]">
              <SystemDiagram
                title={study.title}
                domain={study.client}
                metric={study.metrics?.[0]?.value ?? ""}
                nodes={study.architectureNodes}
              />
            </div>
          )
        )}

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="font-display text-xl font-bold text-[var(--fg-primary)]">
              Context &amp; Overview
            </h2>
            <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)]">
              {study.overview}
            </p>
            <h3 className="mt-6 font-display text-base font-bold text-[var(--fg-primary)]">
              Core Challenge
            </h3>
            <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)]">
              {study.challenge}
            </p>
          </section>

          <section className="border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-xl font-bold text-[var(--fg-primary)]">
              Leadership &amp; Execution
            </h2>
            <ol className="mt-6 space-y-6">
              {study.phases.map((phase, i) => (
                <li key={phase.title} className="flex gap-4">
                  <span className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-[var(--accent-brand)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--fg-primary)]">
                      {phase.title}
                    </h3>
                    <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[var(--fg-secondary)]">
                      {phase.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-[var(--radius-panel)] border border-teal-200 bg-teal-50/70 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[var(--fg-primary)]">
              <FaCheckCircle className="text-[var(--accent-brand)]" aria-hidden="true" />
              Outcome
            </h2>
            <p className="mt-3 max-w-[66ch] text-base leading-relaxed text-[var(--fg-primary)]">
              {study.outcome}
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-6">
          <ResumeDownloadButton variant="primary" />
          <Link
            href="/contact"
            className="inline-flex items-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)]"
          >
            Start a Conversation
          </Link>
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
          >
            Live reference
            <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
