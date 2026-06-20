import { defineType, defineField, defineArrayMember } from "sanity";
import { BlockElementIcon } from "@sanity/icons";

// DESIGN SECTION: "Projects Grid". Matches components/designs/ProjectsGrid.tsx.
export const projectsGrid = defineType({
  name: "projectsGrid",
  title: "Projects Grid",
  type: "object",
  icon: BlockElementIcon,
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "statValue", title: "Stat value", type: "string" }),
    defineField({ name: "statLabel", title: "Stat label", type: "string" }),
    defineField({
      name: "items",
      title: "Cards",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "badge", type: "string" }),
            defineField({ name: "title", type: "string" }),
            defineField({
              name: "points",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "image",
              type: "image",
              options: { hotspot: true },
              fields: [
                defineField({ name: "alt", title: "Alternative text", type: "string" }),
              ],
            }),
          ],
          preview: { select: { title: "title", subtitle: "badge", media: "image" } },
        }),
      ],
    }),
  ],
  initialValue: {
    title: "My Projects",
    statValue: "5+",
    statLabel: "Years of Experience",
    items: [
      { _key: "a", badge: "Development", title: "MERN & AI Studio", points: ["First key point goes here", "Second key point goes here", "Third key point goes here"] },
      { _key: "b", badge: "Design", title: "Web Design & UI", points: ["Component-driven layouts", "Responsive by default", "Accessible color contrast"] },
    ],
  },
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({ title: title || "Projects Grid", subtitle: "Projects Grid" }),
  },
});
