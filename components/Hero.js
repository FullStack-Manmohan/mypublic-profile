import Image from "next/image";
import Link from "next/link";
import { FaLinkedin, FaShieldAlt } from "react-icons/fa";
import ResumeDownloadButton from "./ResumeDownloadButton";
import { heroProof, resumeProfile } from "../lib/profile-data";

export default function Hero() {
  return (
    <section id="hero" className="hero-canvas relative overflow-hidden text-white">
      <div className="section-shell py-14 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-14">
          <div>
            <h1 className="balanced-title font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
              <span>Manmohan </span>
              <span className="text-[var(--accent-brand-bright)]">Yadav</span>
            </h1>

            <p className="mt-3 font-display text-lg font-semibold text-slate-200 sm:text-xl">
              {resumeProfile.title}
            </p>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-300 sm:text-[1.0625rem]">
              Managing frontend and backend engineers on federal database and data
              systems for <strong className="font-semibold text-white">NOAA Fisheries (PIFSC / CIMAR)</strong>{" "}
              at the University of Hawai&apos;i / RCUH, alongside technical ownership of
              five HIPAA-aligned public-health platforms (<strong className="font-semibold text-white">MauiRegistry.com</strong> &amp;{" "}
              <strong className="font-semibold text-white">HIA.LLC</strong>) and prior
              leadership of 40+ distributed engineers delivering apps for 2M+ users.
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-slate-300">
              <p className="flex items-center gap-2 font-medium text-slate-100">
                <FaShieldAlt className="shrink-0 text-[var(--accent-brand-bright)]" aria-hidden="true" />
                <span>{resumeProfile.clearance}</span>
              </p>
              <p className="text-slate-400">
                Open to US Remote &amp; Mainland Relocation · Dallas · Seattle · California · Oregon · Midwest · Standard US Mainland Hours
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ResumeDownloadButton variant="primary" />
              <a
                href={resumeProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/[0.12]"
              >
                <FaLinkedin className="text-base" aria-hidden="true" />
                LinkedIn
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-[var(--radius-control)] border border-white/20 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors duration-200 hover:border-white/35 hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[21.5rem] lg:ml-auto lg:mr-0">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[var(--radius-panel)] border border-white/15 bg-[var(--bg-ink-elevated)]">
              <Image
                src="/images/ceo.jpg"
                alt="Manmohan Yadav — Engineering Manager & Technical Lead"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 344px"
              />
            </div>
          </div>
        </div>

        {/* Single-row hairline-separated executive proof rail (fits cleanly inside 1440x900 above the fold) */}
        <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-[var(--border-ink)] pt-7 sm:grid-cols-4 sm:divide-x sm:divide-white/10">
          {heroProof.map((item, idx) => (
            <div
              key={item.label}
              className={idx === 0 ? "sm:pr-6" : "sm:px-6"}
            >
              <dt className="text-xs font-medium text-slate-400">{item.label}</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
