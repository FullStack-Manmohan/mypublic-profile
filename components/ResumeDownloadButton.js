"use client";

import { FaDownload } from "react-icons/fa";
import toast from "react-hot-toast";

export default function ResumeDownloadButton({
  className = "",
  label = "Download Resume PDF",
  variant = "light",
}) {
  const baseStyles =
    variant === "dark"
      ? "border-white/20 bg-white/[0.08] text-white hover:border-[var(--color-accent-light)] hover:bg-white/[0.14]"
      : variant === "primary"
        ? "border-transparent bg-[var(--color-accent)] text-white shadow-sm hover:bg-[var(--color-accent-hover)]"
        : "border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]";

  return (
    <a
      href="/Manmohan-Yadav-Resume.pdf"
      download="Manmohan-Yadav-Resume.pdf"
      onClick={() => toast.success("Downloading Manmohan Yadav — Executive Resume (PDF)")}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] border px-5 py-3 text-sm font-semibold transition-colors duration-200 ${baseStyles} ${className}`}
    >
      <FaDownload className="text-xs" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
