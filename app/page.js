import Hero from "../components/Hero";
import Services from "../components/Services";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Reviews from "../components/Reviews";
import { technicalSkills } from "../lib/profile-data";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <Hero />
      <Services />
      <Experience />
      <Projects />

      {/* Compact horizontal Competency Ledger (scannable specification table — no 6-card grid clutter) */}
      <section id="skills" className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20">
        <div className="section-shell">
          <div className="max-w-3xl">
            <h2 className="section-heading">Leadership &amp; Technical Competency Matrix</h2>
            <p className="section-lead">
              Hands-on across modern TypeScript, React/Next.js, Node.js, and SQL architectures alongside engineering management, TPM governance, and regulated federal/HIPAA domains.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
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
        </div>
      </section>

      <Reviews />
    </div>
  );
}
