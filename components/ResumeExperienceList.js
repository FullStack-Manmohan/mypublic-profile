import { experience as defaultExperience } from "../lib/profile-data";

function formatDuration(startDate, endDate) {
  if (!startDate) return "";
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = endDate ? new Date(`${endDate}T00:00:00Z`) : new Date();
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return "";
  const months =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (end.getUTCMonth() - start.getUTCMonth()) +
    1;
  if (months < 1) return "";
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  if (yrs === 0) return `${mos} mo${mos === 1 ? "" : "s"}`;
  if (mos === 0) return `${yrs} yr${yrs === 1 ? "" : "s"}`;
  return `${yrs} yr${yrs === 1 ? "" : "s"} ${mos} mo${mos === 1 ? "" : "s"}`;
}

export default function ResumeExperienceList({
  items = defaultExperience,
  showSkills = true,
}) {
  return (
    <div className="divide-y divide-[var(--border-hairline)]">
      {items.map((job) => {
        const duration = formatDuration(job.startDate, job.endDate);

        return (
          <article
            key={job.id ?? `${job.company}-${job.role}`}
            className="grid gap-5 py-9 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left date & verification rail */}
            <div className="lg:col-span-4">
              <p className="tabular-nums text-sm font-semibold text-[var(--fg-primary)]">
                {job.period}
              </p>
              {duration && (
                <p className="tabular-nums mt-0.5 text-xs text-[var(--fg-muted)]">
                  {duration}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-1.5">
                {job.type && (
                  <span className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-semibold text-[var(--fg-primary)]">
                    {job.type}
                  </span>
                )}
                {job.badgeNote && (
                  <span className="rounded-md bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-brand)]">
                    {job.badgeNote}
                  </span>
                )}
              </div>

              {job.location && (
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {job.location}
                </p>
              )}
            </div>

            {/* Right role & impact rail */}
            <div className="lg:col-span-8">
              <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[var(--fg-primary)]">
                {job.role}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--accent-brand)]">
                {job.company}
              </p>

              <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-[0.95rem]">
                {job.description}
              </p>

              {/* Unified multi-program RCUH progression (NOAA Fisheries + UHERO) */}
              {job.programs?.length > 0 && (
                <div className="mt-5 space-y-5 border-t border-[var(--border-hairline)] pt-5">
                  {job.programs.map((program) => (
                    <div key={program.name}>
                      <h4 className="font-display text-sm font-bold text-[var(--fg-primary)] sm:text-[0.95rem]">
                        {program.name}
                      </h4>
                      <p className="mt-1 max-w-[66ch] text-sm text-[var(--fg-muted)]">
                        {program.summary}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {program.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brand)]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {job.highlights?.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {job.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brand)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {showSkills && job.skills?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--fg-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
