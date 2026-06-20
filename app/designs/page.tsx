import type { Metadata } from "next";
import { designs } from "@/components/registry";
import FeatureSection from "@/components/designs/FeatureSection";
import ContentOnMedia from "@/components/designs/ContentOnMedia";
import TechStack from "@/components/designs/TechStack";
import ProjectsGrid from "@/components/designs/ProjectsGrid";

export const metadata: Metadata = {
  title: "Designs — Component Library",
  description: "The design sections you can add to any page.",
};

export default function DesignsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-bronze">
          Design Library
        </p>
        <h1 className="font-display text-4xl tracking-tight text-bone sm:text-5xl">
          Available designs
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
          Add any of these sections to a page in the Studio (using the name
          shown).
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((design) => (
            <div
              key={design.variant}
              className="rounded-2xl border border-line bg-surface/50 p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg text-bone">
                  {design.title}
                </h2>
                <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-bronze">
                  {design.variant}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {design.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live preview — Feature Section (media + content) */}
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 pt-12 font-mono text-xs uppercase tracking-[0.18em] text-bronze sm:px-6">
          Preview · featureSection
        </p>
        <FeatureSection
          title="Feature Section"
          description="Media on the left, content on the right"
          imageUrl="https://picsum.photos/seed/featurepreview/1200/900"
          mediaSide="left"
          primaryCtaLabel="Get started"
          primaryCtaHref="#"
          secondaryCtaLabel="Learn more"
          secondaryCtaHref="#"
        />
      </div>

      {/* Live preview — Content on Media */}
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 pt-12 font-mono text-xs uppercase tracking-[0.18em] text-bronze sm:px-6">
          Preview · contentOnMedia
        </p>
        <ContentOnMedia />
      </div>

      {/* Live preview — Tech Stack */}
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 pt-12 font-mono text-xs uppercase tracking-[0.18em] text-bronze sm:px-6">
          Preview · techStack
        </p>
        <TechStack />
      </div>

      {/* Live preview — Projects Grid */}
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 pt-12 font-mono text-xs uppercase tracking-[0.18em] text-bronze sm:px-6">
          Preview · projectsGrid
        </p>
        <ProjectsGrid />
      </div>
    </>
  );
}
