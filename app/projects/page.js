import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";
import { allProjects, githubUrl } from "../../lib/projects";
import { ProjectVisualHeader } from "../../components/Projects";

export const metadata = {
  title: "Projects & Systems | Manmohan Yadav",
  description:
    "Selected production systems across public-health HIPAA platforms, distributed consumer scale, and full-stack SaaS marketplaces.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen py-16 sm:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="section-heading">
              Production Systems &amp; Platforms
            </h1>
            <p className="section-lead">
              Verified systems owned or led in production — focused on architecture, HIPAA/compliance governance, cross-functional execution, and business outcomes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)]"
            >
              Executive Case Studies
            </Link>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
            >
              GitHub
              <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
            </a>
          </div>
        </div>

        <section className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project) => (
            <article
              key={project.name}
              className="interactive-panel group flex flex-col overflow-hidden"
            >
              <ProjectVisualHeader project={project} compact />

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--fg-primary)]">
                  {project.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-[var(--accent-brand)]">
                  {project.tagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-xs font-medium text-[var(--fg-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-4">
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
        </section>
      </div>
    </div>
  );
}
