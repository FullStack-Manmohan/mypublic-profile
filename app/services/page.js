import Link from "next/link";
import {
  leadershipCapabilities,
  resumeProfile,
  technicalSkills,
} from "../../lib/profile-data";
import ResumeDownloadButton from "../../components/ResumeDownloadButton";

export const metadata = {
  title: "Leadership & Technical Capabilities | Manmohan Yadav",
  description:
    "Engineering management, technical program delivery (TPM), federal NOAA & HIPAA governance, and hands-on full-stack architecture capabilities.",
};

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen py-16 sm:py-20">
      <div className="section-shell">
        <div className="border-b border-[var(--border-hairline)] pb-8">
          <h1 className="section-heading">
            Leadership &amp; Technical Capabilities
          </h1>
          <p className="section-lead">
            Built for 50–500 person engineering organizations needing an Engineering Manager, Technical Lead, or Technical Project Manager who leads people while staying credible in the architecture.
          </p>
        </div>

        <section className="divide-y divide-[var(--border-hairline)]">
          {leadershipCapabilities.map((pillar) => (
            <div key={pillar.title} className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h2 className="font-display text-lg font-bold text-[var(--fg-primary)]">
                  {pillar.title}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-[64ch] text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[0.95rem]">
                  {pillar.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[var(--fg-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brand)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-10 border-t border-[var(--border-hairline)] pt-12">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--fg-primary)]">
            Technical Competency Matrix
          </h2>
          <div className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {technicalSkills.map((row) => (
              <div
                key={row.category}
                className="grid gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <h3 className="font-display text-sm font-bold text-[var(--fg-primary)] sm:col-span-4 lg:col-span-3">
                  {row.category}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:col-span-8 lg:col-span-9">
                  {row.skills.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-[var(--radius-panel)] bg-[var(--bg-ink)] p-7 text-white sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-white">
                Hiring an Engineering Manager, Technical Lead, or TPM?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {`${resumeProfile.clearance}. Open to US Remote or Hybrid with mainland relocation.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ResumeDownloadButton variant="primary" />
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[var(--radius-control)] border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12]"
              >
                Start a Conversation
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
