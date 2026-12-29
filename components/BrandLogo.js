export default function BrandLogo({ theme = "dark", className = "" }) {
  const isDark = theme === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="26"
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left outer prism bevel (cool slate-silver) */}
        <path
          d="M0 26L5.5 2H11L6.2 26H0Z"
          fill={isDark ? "#94A3B8" : "#64748B"}
        />
        {/* Left diagonal highlight facet (crisp white on dark, deep ink on light) */}
        <path
          d="M5.5 2H11L18.5 16.2L15.4 21.8L5.5 2Z"
          fill={isDark ? "#F8FAFC" : "#0B1220"}
        />
        {/* Right diagonal ocean-teal facet */}
        <path
          d="M25 2H30.5L18.5 23.2L15.4 17.6L25 2Z"
          fill={isDark ? "#14B8A6" : "#0F766E"}
        />
        {/* Right outer pillar (deep maritime teal) */}
        <path
          d="M29.8 2H36L31.5 26H25.8L29.8 2Z"
          fill={isDark ? "#0D9488" : "#115E59"}
        />
      </svg>

      <span className="font-display text-[1.18rem] font-extrabold leading-none tracking-[-0.03em]">
        <span className={isDark ? "text-white" : "text-[var(--fg-primary)]"}>
          Manmohan
        </span>{" "}
        <span className={isDark ? "text-[var(--accent-brand-bright)]" : "text-[var(--accent-brand)]"}>
          Yadav
        </span>
      </span>
    </span>
  );
}
