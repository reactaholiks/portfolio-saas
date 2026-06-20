import { defineType, defineField, defineArrayMember } from "sanity";
import { BlockElementIcon } from "@sanity/icons";
import { ctaFields } from "./ctaFields";

// DESIGN SECTION: "Card Nudge" — main title + desc + a numbers/label array + 2 buttons.
export const cardNudge = defineType({
  name: "cardNudge",
  title: "Card Nudge",
  type: "object",
  icon: BlockElementIcon,
  fields: [
    defineField({
      name: "title",
      title: "Main title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "stats",
      title: "Numbers",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "value", title: "Number", type: "string" }),
            defineField({ name: "label", type: "string" }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
    ...ctaFields,
  ],
  initialValue: {
    title: "Trusted by teams everywhere",
    description: "Sample description text for the card nudge.",
    stats: [
      { _key: "a", value: "12+", label: "Years" },
      { _key: "b", value: "80+", label: "Projects" },
      { _key: "c", value: "30+", label: "Awards" },
    ],
    primaryCtaLabel: "Get started",
    primaryCtaHref: "#",
    secondaryCtaLabel: "Learn more",
    secondaryCtaHref: "#",
  },
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({ title: title || "Card Nudge", subtitle: "Card Nudge" }),
  },
});
