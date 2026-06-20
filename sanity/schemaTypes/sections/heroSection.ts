import { defineType, defineField, defineArrayMember } from "sanity";
import { StarIcon } from "@sanity/icons";
import { ctaFields } from "./ctaFields";

// Hero section: a main title + description + two buttons, plus an array of
// items (each an image with its own title + description).
export const heroSection = defineType({
  name: "heroSection",
  title: "Hero",
  type: "object",
  icon: StarIcon,
  fields: [
    defineField({
      name: "title",
      title: "Main title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),

    defineField({
      name: "items",
      title: "Items (image + title + description)",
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
            defineField({ name: "title", type: "string" }),
            defineField({ name: "description", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "description", media: "image" } },
        }),
      ],
    }),

    ...ctaFields,
  ],
  initialValue: {
    title: "Your hero headline",
    description: "Sample description text for the hero section.",
    primaryCtaLabel: "Get started",
    primaryCtaHref: "#",
    secondaryCtaLabel: "Learn more",
    secondaryCtaHref: "#",
  },
  preview: {
    select: { title: "title", media: "items.0.image" },
    prepare: ({ title, media }) => ({
      title: title || "Hero",
      subtitle: "Hero section",
      media,
    }),
  },
});
