import Link from "next/link";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { featuredProjects, githubUrl } from "../lib/projects";
import SystemDiagram from "./SystemDiagram";

export function ProjectVisualHeader({ project, compact = false }) {
  if (project.visualType === "image" && project.image) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[var(--bg-ink)] ${
          compact ? "h-48" : "h-56"
        }`}
      >
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover object-top opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070d19]/90 via-[#070d19]/25 to-transparent" />
        <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-[#070d19]/80 px-2.5 py-1 text-xs font-medium text-slate-200">
            {project.domain}
          </span>
          {project.metric && (
            <span className="tabular-nums rounded-md bg-[var(--accent-brand)] px-2.5 py-1 text-xs font-semibold text-white">
              {project.metric}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <SystemDiagram
      title={project.name}
      domain={project.domain}
      metric={project.metric}
      nodes={project.architectureNodes}
      compact={compact}
    />
  );
}

export default function Projects() {
  const [flagship, ...restProjects] = featuredProjects;

  return (
    <section id="projects" className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="section-heading">Selected Systems &amp; Case Studies</h2>
            <p className="section-lead">
              HIPAA public-health research platforms, 40+ engineer consumer-scale programs, and full-stack SaaS marketplaces built and operated in production.
            </p>
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
          >
            GitHub repositories
            <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
          </a>
        </div>

        {/* Full-width Flagship Feature (asymmetric rhythm breaking card-grid uniformity) */}
        {flagship && (
          <article className="interactive-panel mt-10 grid overflow-hidden lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold text-[var(--accent-brand)]">
                  {flagship.domain} · {flagship.metric}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--fg-primary)] sm:text-[1.75rem]">
                  {flagship.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                  {flagship.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-[0.95rem]">
                  {flagship.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {flagship.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-xs font-medium text-[var(--fg-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-5">
                {flagship.caseStudySlug && (
                  <Link
                    href={`/case-studies/${flagship.caseStudySlug}`}
                    className="inline-flex items-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)]"
                  >
                    Read executive case study
                  </Link>
                )}
                <a
                  href={flagship.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
                >
                  Live platform
                  <FaExternalLinkAlt className="text-[0.7rem]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-stretch lg:col-span-6">
              <ProjectVisualHeader project={flagship} />
            </div>
          </article>
        )}

        {/* Supporting Systems Grid */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2">
          {restProjects.map((project) => (
            <article
              key={project.name}
              className="interactive-panel group flex flex-col overflow-hidden"
            >
              <ProjectVisualHeader project={project} compact />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--fg-primary)]">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent-brand)]">
                  {project.tagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 text-xs font-medium text-[var(--fg-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-4">
                  {project.caseStudySlug && (
                    <Link
                      href={`/case-studies/${project.caseStudySlug}`}
                      className="text-sm font-semibold text-[var(--fg-primary)] underline hover:text-[var(--accent-brand)]"
                    >
                      Read case study
                    </Link>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
                  >
                    Live reference
                    <FaExternalLinkAlt className="text-[0.7rem]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <Link
            href="/case-studies"
            className="inline-flex items-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)]"
          >
            All executive case studies
          </Link>
          <Link
            href="/projects"
            className="text-sm font-semibold text-[var(--fg-primary)] underline hover:text-[var(--accent-brand)]"
          >
            Full project directory
          </Link>
        </div>
      </div>
    </section>
  );
}
