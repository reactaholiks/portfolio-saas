import { defineType, defineField, defineArrayMember } from "sanity";
import { BlockElementIcon } from "@sanity/icons";

// DESIGN SECTION: "Two Column Grid". Matches components/designs/TwoColumnGrid.tsx.
// Items render as MediaCards in a 2-column grid (4 items = 2 rows).
export const twoColumnGrid = defineType({
  name: "twoColumnGrid",
  title: "Two Column Grid",
  type: "object",
  icon: BlockElementIcon,
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "items",
      title: "Items",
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
            defineField({
              name: "points",
              title: "Points",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
          ],
          preview: { select: { title: "title", media: "image" } },
        }),
      ],
    }),
  ],
  initialValue: {
    title: "Two column grid",
    items: [
      { _key: "a", title: "Item one", points: ["Point one", "Point two", "Point three"] },
      { _key: "b", title: "Item two", points: ["Point one", "Point two", "Point three"] },
      { _key: "c", title: "Item three", points: ["Point one", "Point two", "Point three"] },
      { _key: "d", title: "Item four", points: ["Point one", "Point two", "Point three"] },
    ],
  },
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Two Column Grid",
      subtitle: "Two Column Grid",
    }),
  },
});
