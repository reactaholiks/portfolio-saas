import Reveal from "@/components/common/Reveal";

// DESIGN: "Feature Grid" — a heading plus a grid of feature cards.
export interface FeatureGridItem {
  title: string;
  description: string;
}

export interface FeatureGridProps {
  title?: string;
  subtitle?: string;
  items: FeatureGridItem[];
}

export default function FeatureGrid({
  title,
  subtitle,
  items,
}: FeatureGridProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
      {(title || subtitle) && (
        <Reveal>
          {title && (
            <h2 className="max-w-2xl font-display text-3xl leading-tight tracking-tight text-bone sm:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              {subtitle}
            </p>
          )}
        </Reveal>
      )}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal
            key={i}
            delay={i * 70}
            className="rounded-2xl border border-line bg-surface/50 p-6 transition-colors hover:border-bronze/40"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bronze/15 font-display text-sm text-bronze">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 font-display text-lg text-bone">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
