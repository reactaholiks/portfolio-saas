import Reveal from "@/components/common/Reveal";

// Static component — matches the "Tech Stack" reference. Uses theme tokens so it
// adapts to dark/light; badge brand colors stay fixed (white letters via --white).
const TECHS = [
  { abbr: "Re", name: "React", color: "#1f9fd0" },
  { abbr: "N", name: "Next.js", color: "#111111" },
  { abbr: "M", name: "MongoDB", color: "#3fa037" },
  { abbr: "No", name: "Node.js", color: "#3c873a" },
  { abbr: "C", name: "CMS", color: "#7c5cff" },
  { abbr: "Sa", name: "Sanity", color: "#f03e2f" },
  { abbr: "H", name: "HTML", color: "#e8501f" },
  { abbr: "Cs", name: "CSS", color: "#2196c9" },
  { abbr: "Mu", name: "MUI", color: "#1f7cf2" },
];

export default function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
      <Reveal className="rounded-[1.75rem] border border-line bg-surface p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          {/* Left — title + intro + count */}
          <div>
            <h2 className="font-display text-[40px] font-bold leading-tight tracking-tight text-bone">
              Tech Stack
            </h2>
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              The tools and technologies I work with day to day.
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {TECHS.length} Technologies
            </p>
          </div>

          {/* Right — grid of tech items */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECHS.map((t) => (
              <div
                key={t.name}
                className="flex items-center gap-3 rounded-xl border border-line bg-ink/30 px-4 py-3 transition-colors hover:border-bronze/40"
              >
                <span
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-lg text-sm font-bold text-white"
                  style={{ background: t.color }}
                >
                  {t.abbr}
                </span>
                <span className="text-sm font-medium text-bone">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
