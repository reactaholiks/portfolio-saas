import { defineType, defineField, defineArrayMember } from "sanity";
import { StarIcon } from "@sanity/icons";

// DESIGN SECTION: "Content on Media". Matches components/designs/ContentOnMedia.tsx.
export const contentOnMedia = defineType({
  name: "contentOnMedia",
  title: "Content on Media",
  type: "object",
  icon: StarIcon,
  fields: [
    defineField({ name: "eyebrow", title: "Badge label", type: "string" }),
    defineField({ name: "title", type: "string" }),
    defineField({
      name: "points",
      title: "Points",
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
  initialValue: {
    eyebrow: "Featured",
    title: "Full-Stack Masterclass",
    points: [
      "End-to-end MERN architecture",
      "AI-assisted development workflow",
      "Production deployment & scaling",
    ],
  },
  preview: {
    select: { title: "title", media: "image" },
    prepare: ({ title, media }) => ({
      title: title || "Content on Media",
      subtitle: "Content on Media",
      media,
    }),
  },
});
