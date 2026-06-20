import { defineType, defineField, defineArrayMember } from "sanity";
import { ImageIcon } from "@sanity/icons";
import { ctaFields } from "./ctaFields";

// DESIGN SECTION: "Banner" — name (title), description, image + 2 buttons.
export const banner = defineType({
  name: "banner",
  title: "Banner",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "title",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "slides",
      title: "Slides (image + text)",
      description: "1 image = single banner. More than 1 = carousel.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "image",
              type: "image",
              options: { hotspot: true },
              fields: [
                defineField({ name: "alt", title: "Alternative text", type: "string" }),
              ],
            }),
            defineField({ name: "text", type: "string" }),
          ],
          preview: { select: { title: "text", media: "image" } },
        }),
      ],
    }),
    ...ctaFields,
  ],
  initialValue: {
    title: "Your banner headline",
    description: "Sample description text for the banner.",
    primaryCtaLabel: "Get started",
    primaryCtaHref: "#",
    secondaryCtaLabel: "Learn more",
    secondaryCtaHref: "#",
  },
  preview: {
    select: { title: "title", media: "slides.0.image" },
    prepare: ({ title, media }) => ({
      title: title || "Banner",
      subtitle: "Banner",
      media,
    }),
  },
});
