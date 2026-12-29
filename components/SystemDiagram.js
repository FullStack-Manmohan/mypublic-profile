export default function SystemDiagram({
  title = "System Architecture",
  domain = "UH / RCUH",
  metric = "",
  nodes = [],
  compact = false,
}) {
  const items = nodes.slice(0, 4);

  return (
    <div
      className={`flex w-full flex-col justify-between bg-[var(--bg-ink)] text-white ${
        compact ? "min-h-[12.5rem] p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-300">{domain}</span>
        {metric && (
          <span className="tabular-nums rounded-md bg-[var(--accent-brand)] px-2.5 py-1 text-xs font-semibold text-white">
            {metric}
          </span>
        )}
      </div>

      <ol
        aria-label={`${title} architecture flow`}
        className={`my-5 grid gap-3 ${
          compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {items.map((label, idx) => {
          const isHighlighted = idx >= 2;

          return (
            <li
              key={label}
              className={`flex flex-col justify-between rounded-lg border p-3.5 ${
                isHighlighted
                  ? "border-[var(--accent-brand-bright)]/50 bg-[#111C31]"
                  : "border-white/15 bg-[#0F172A]"
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    isHighlighted ? "bg-[var(--accent-brand-soft)]" : "bg-slate-400"
                  }`}
                />
                <span className="tabular-nums text-[0.65rem] font-semibold text-slate-400">
                  {`Step ${idx + 1}`}
                </span>
              </div>
              <p className="text-xs font-semibold leading-snug text-slate-100">
                {label}
              </p>
            </li>
          );
        })}
      </ol>

      <p className="text-xs text-slate-400">
        End-to-end production topology · least-privilege access &amp; audit logging
      </p>
    </div>
  );
}
