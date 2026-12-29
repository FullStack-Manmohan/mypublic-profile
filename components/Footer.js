"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import BrandLogo from "./BrandLogo";
import ResumeDownloadButton from "./ResumeDownloadButton";
import { resumeProfile } from "../lib/profile-data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-ink)] bg-[var(--bg-ink-deep)] py-16 text-slate-200">
      <div className="section-shell">
        <div className="flex flex-col gap-6 border-b border-[var(--border-ink)] pb-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="balanced-title font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Hiring an Engineering Manager, Technical Lead, or Technical Project Manager?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {`${resumeProfile.clearance}. Open to US Remote or Hybrid with mainland relocation (Dallas, Seattle, California, Oregon, Midwest).`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ResumeDownloadButton variant="primary" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[var(--radius-control)] border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12]"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.35fr_1fr_0.75fr]">
          <div>
            <Link href="/" aria-label="Manmohan Yadav — Home" className="inline-flex items-center">
              <BrandLogo theme="dark" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {`${resumeProfile.title}. Leading NOAA Fisheries database & web engineering teams under UH / RCUH alongside five HIPAA-aligned public-health production systems.`}
            </p>
            <p className="mt-3 text-xs text-slate-400">
              {resumeProfile.authorization}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              Direct Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>{resumeProfile.location}</li>
              <li>
                <a
                  href={`mailto:${resumeProfile.email}`}
                  className="transition-colors hover:text-[var(--accent-brand-bright)]"
                >
                  {resumeProfile.email}
                </a>
              </li>
              <li>
                <a
                  href={resumeProfile.phoneHref}
                  className="tabular-nums transition-colors hover:text-[var(--accent-brand-bright)]"
                >
                  {resumeProfile.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/about" className="transition-colors hover:text-[var(--accent-brand-bright)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-[var(--accent-brand-bright)]">
                  Projects &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[var(--accent-brand-bright)]">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[var(--accent-brand-bright)]">
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mt-5 flex gap-4 text-lg">
              <a
                href={resumeProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 transition-colors hover:text-[var(--accent-brand-bright)]"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href={resumeProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 transition-colors hover:text-[var(--accent-brand-bright)]"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={resumeProfile.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 transition-colors hover:text-[var(--accent-brand-bright)]"
                aria-label="Upwork"
              >
                <SiUpwork />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--border-ink)] pt-6 text-center text-xs text-slate-400">
          {`© ${new Date().getFullYear()} ${resumeProfile.name}. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
}
