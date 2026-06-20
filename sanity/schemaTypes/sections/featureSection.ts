import { defineType, defineField, defineArrayMember } from "sanity";
import { BlockElementIcon } from "@sanity/icons";
import { ctaFields } from "./ctaFields";

// One page section: media + content (matches the <FeatureSection /> component).
export const featureSection = defineType({
  name: "featureSection",
  title: "Feature",
  type: "object",
  icon: BlockElementIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "bullets",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    ...ctaFields,
    defineField({
      name: "mediaSide",
      title: "Media side",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
        layout: "radio",
      },
      initialValue: "left",
    }),
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alternative text", type: "string" })],
    }),
  ],
  preview: {
    select: { title: "title", media: "image" },
    prepare: ({ title, media }) => ({
      title: title || "Feature",
      subtitle: "Feature section",
      media,
    }),
  },
});
