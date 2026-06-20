import { defineType, defineField, defineArrayMember } from "sanity";
import { DocumentIcon } from "@sanity/icons";

// A page = title + slug (the URL) + a stack of sections (the components).
export const pageType = defineType({
  name: "page",
  title: "Page",
  type: "document",
  icon: DocumentIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sections",
      title: "Page sections",
      type: "array",
      of: [
        defineArrayMember({ type: "banner" }),
        defineArrayMember({ type: "cardNudge" }),
        defineArrayMember({ type: "heroSection" }),
        defineArrayMember({ type: "featureSection" }),
        defineArrayMember({ type: "featureGrid" }),
        defineArrayMember({ type: "twoColumnGrid" }),
        defineArrayMember({ type: "crossMedia" }),
        defineArrayMember({ type: "contentOnMedia" }),
        defineArrayMember({ type: "projectsGrid" }),
      ],
    }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
