import { defineType, defineField } from "sanity";
import { ImageIcon } from "@sanity/icons";

// DESIGN SECTION: "Cross Media". Matches components/designs/CrossMedia.tsx.
export const crossMedia = defineType({
  name: "crossMedia",
  title: "Cross Media",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({ name: "sectionTitle", title: "Section title", type: "string" }),
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alternative text", type: "string" }),
      ],
    }),
    defineField({ name: "ctaHref", title: "Button link", type: "string" }),
  ],
  initialValue: {
    sectionTitle: "Latest Project",
    eyebrow: "WordPress",
    title: "Website WordPress Core Coding.",
    ctaHref: "#",
  },
  preview: {
    select: { title: "title", media: "image" },
    prepare: ({ title, media }) => ({
      title: title || "Cross Media",
      subtitle: "Cross Media",
      media,
    }),
  },
});
