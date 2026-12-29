import Link from "next/link";
import { leadershipCapabilities, resumeProfile } from "../lib/profile-data";

export default function Services() {
  return (
    <section id="capabilities" className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20">
      <div id="services" className="section-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="section-heading">
              Player-coach leadership built for 50–500 person teams.
            </h2>
            <p className="section-lead">
              Uniting engineering management, technical program delivery, regulated compliance, and hands-on TypeScript, Node.js, and SQL architecture.
            </p>

            <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
              <p className="text-xs font-semibold text-[var(--fg-primary)]">
                Target Locations &amp; Work Authorization
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                {resumeProfile.relocationHubs.join(" · ")}
              </p>
              <p className="mt-2 text-xs text-[var(--fg-muted)]">
                {resumeProfile.authorization}
              </p>
            </div>

            <Link
              href="/services"
              className="mt-6 inline-block text-sm font-semibold text-[var(--accent-brand)] underline hover:text-[var(--accent-brand-hover)]"
            >
              View full capability matrix
            </Link>
          </div>

          {/* Flush-left hairline-divided capability rows (zero icon-offset misalignment, zero repetitive card grids) */}
          <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:col-span-8 lg:border-t-0">
            {leadershipCapabilities.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={idx === 0 ? "pb-8 pt-8 lg:pt-0" : "py-8"}
              >
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--fg-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[0.95rem]">
                  {pillar.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {pillar.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
