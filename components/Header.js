"use client";

import Link from "next/link";
import { useState } from "react";
import { FaDownload } from "react-icons/fa";
import BrandLogo from "./BrandLogo";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Capabilities", href: "/#capabilities" },
  { name: "Experience", href: "/#experience" },
  { name: "Case Studies", href: "/#projects" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-ink)] bg-[var(--header-bg)] backdrop-blur-md">
      <nav className="section-shell relative flex items-center justify-between gap-4 py-4">
        <Link
          href="/"
          aria-label="Manmohan Yadav — Home"
          className="inline-flex shrink-0 items-center"
          onClick={() => setOpen(false)}
        >
          <BrandLogo theme="dark" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li className="ml-3">
            <a
              href="/Manmohan-Yadav-Resume.pdf"
              download="Manmohan-Yadav-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--btn-primary-hover)]"
            >
              <FaDownload className="text-xs" aria-hidden="true" />
              Resume PDF
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-slate-100 transition-colors hover:border-white/30 md:hidden"
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 rounded-full bg-current" />
            <span className="block h-0.5 w-5 rounded-full bg-current" />
            <span className="block h-0.5 w-5 rounded-full bg-current" />
          </span>
        </button>

        {open && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full border-b border-[var(--border-ink)] bg-[var(--bg-ink-deep)] md:hidden"
          >
            <div className="section-shell py-4">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-slate-100 transition-colors hover:bg-white/[0.06]"
                    onClick={() => setOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <a
                  href="/Manmohan-Yadav-Resume.pdf"
                  download="Manmohan-Yadav-Resume.pdf"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--btn-primary-bg)] px-4 py-3 text-sm font-semibold text-white"
                >
                  <FaDownload className="text-xs" aria-hidden="true" />
                  Download Resume PDF
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
