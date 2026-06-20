import { defineType, defineField, defineArrayMember } from "sanity";
import { BlockElementIcon } from "@sanity/icons";
import { ctaFields } from "./ctaFields";

// DESIGN SECTION: "Feature Grid". Matches components/designs/FeatureGrid.tsx.
export const featureGrid = defineType({
  name: "featureGrid",
  title: "Feature Grid",
  type: "object",
  icon: BlockElementIcon,
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "subtitle", type: "text", rows: 2 }),
    defineField({
      name: "items",
      title: "Cards",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "description", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
    ...ctaFields,
  ],
  initialValue: {
    title: "Everything you need",
    subtitle: "A few things this section is great at showing.",
    items: [
      { _key: "a", title: "Fast", description: "Sample description for the first feature." },
      { _key: "b", title: "Flexible", description: "Sample description for the second feature." },
      { _key: "c", title: "Reliable", description: "Sample description for the third feature." },
    ],
    primaryCtaLabel: "Get started",
    primaryCtaHref: "#",
    secondaryCtaLabel: "Learn more",
    secondaryCtaHref: "#",
  },
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Feature Grid",
      subtitle: "Feature Grid",
    }),
  },
});
