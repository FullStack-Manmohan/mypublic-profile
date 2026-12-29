import Link from "next/link";
import { FaExternalLinkAlt, FaGraduationCap, FaShieldAlt } from "react-icons/fa";
import {
  aboutSummary,
  education,
  executiveLinks,
  keyAchievements,
  resumeProfile,
} from "../../lib/profile-data";
import ResumeDownloadButton from "../../components/ResumeDownloadButton";
import ResumeExperienceList from "../../components/ResumeExperienceList";

export const metadata = {
  title: "About | Manmohan Yadav — Engineering Manager & Technical Lead",
  description:
    "Leadership background, NOAA Fisheries & UH/RCUH engineering tenure, Pearl Harbor base security clearance, education, and full career timeline.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-16 sm:py-20">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <section className="lg:col-span-8">
            <h1 className="section-heading">
              Hands-on engineering leader built for reliable delivery and team growth.
            </h1>
            <p className="mt-5 max-w-[66ch] text-base leading-relaxed text-[var(--fg-primary)] sm:text-lg">
              {aboutSummary.lead}
            </p>
            <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[var(--fg-secondary)]">
              {aboutSummary.currentRole}
            </p>
            <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[var(--fg-secondary)]">
              {aboutSummary.leadership}
            </p>

            <div className="mt-7 rounded-[var(--radius-panel)] border border-teal-200 bg-teal-50/70 p-5 text-sm leading-relaxed text-[var(--fg-primary)]">
              <span className="font-semibold">Next role focus: </span>
              {aboutSummary.target}
            </div>

            <div className="mt-9 border-t border-[var(--border-hairline)] pt-7">
              <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                Key Highlights
              </h2>
              <ul className="mt-4 space-y-2.5">
                {keyAchievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brand)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 border-t border-[var(--border-hairline)] pt-7">
              <h2 className="font-display text-sm font-bold text-[var(--fg-primary)]">
                Verified Platforms &amp; Profiles
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {executiveLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)]"
                    >
                      {link.label}
                      <FaExternalLinkAlt className="text-[0.65rem]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-[var(--radius-panel)] bg-[var(--bg-ink)] p-6 text-white">
              <h2 className="font-display text-lg font-bold text-white">
                {resumeProfile.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--accent-brand-bright)]">
                {resumeProfile.title}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-slate-300">
                <p className="flex items-start gap-2 text-slate-100">
                  <FaShieldAlt className="mt-1 shrink-0 text-[var(--accent-brand-bright)]" aria-hidden="true" />
                  <span>{resumeProfile.clearance}</span>
                </p>
                <p>{resumeProfile.location}</p>
                <p>
                  <a href={`mailto:${resumeProfile.email}`} className="hover:text-[var(--accent-brand-bright)]">
                    {resumeProfile.email}
                  </a>
                </p>
                <p>
                  <a href={resumeProfile.phoneHref} className="tabular-nums hover:text-[var(--accent-brand-bright)]">
                    {resumeProfile.phone}
                  </a>
                </p>
              </div>
              <ResumeDownloadButton variant="primary" className="mt-5 w-full" />
            </div>

            <div className="editorial-panel p-6">
              <div className="flex items-center gap-2 text-[var(--accent-brand)]">
                <FaGraduationCap aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-[var(--fg-primary)]">
                  Education
                </h2>
              </div>
              <p className="mt-2 font-display text-sm font-bold text-[var(--fg-primary)]">
                {education.degree}
              </p>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                {`${education.school} (${education.years})`}
              </p>
            </div>

            <div className="editorial-panel p-6">
              <h2 className="font-display text-sm font-bold text-[var(--fg-primary)]">
                Start a Conversation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                Hiring an Engineering Manager, Technical Lead, or Technical Project Manager? Reach out directly.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex w-full items-center justify-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)]"
              >
                Get in Touch
              </Link>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t border-[var(--border-hairline)] pt-12">
          <h2 className="section-heading">Career Progression</h2>
          <div className="mt-2">
            <ResumeExperienceList />
          </div>
        </section>
      </div>
    </div>
  );
}
