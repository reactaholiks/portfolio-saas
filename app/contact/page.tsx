import type { Metadata } from "next";
import ContactForm from "@/components/designs/ContactForm";
import Reveal from "@/components/common/Reveal";

export const metadata: Metadata = {
  title: "Contact — Adrian Cole",
  description: "Start a project or just say hello.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Intro */}
        <Reveal direction="left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-bronze">
            Contact
          </p>
          <h1 className="font-display text-4xl leading-tight tracking-tight text-bone md:text-6xl">
            Let&apos;s build something bold.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Have a project in mind, or just want to talk shop? Drop a note below
            and it lands straight in my inbox.
          </p>
          <p className="mt-8 text-sm text-muted">
            Prefer email?{" "}
            <a
              href="mailto:hello@adriancole.studio"
              className="text-bronze underline-offset-4 hover:underline"
            >
              hello@adriancole.studio
            </a>
          </p>
        </Reveal>

        {/* Form */}
        <Reveal
          direction="right"
          className="rounded-[1.75rem] border border-line bg-surface/40 p-6 md:p-8"
        >
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
