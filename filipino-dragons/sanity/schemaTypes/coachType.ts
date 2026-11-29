import { defineField, defineType } from "sanity";

export const coachType = defineType({
  name: "coach",
  title: "Coach Profile",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Coach Name",
      type: "string",
      description: 'e.g., "Coach Raphael"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Section Label",
      type: "string",
      initialValue: "Technical Leadership",
    }),
    defineField({
      name: "image",
      title: "Coach Photo",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "introQuote",
      title: "Introductory Highlight",
      type: "string",
    }),
    defineField({
      name: "bioParagraphs",
      title: "Biography Paragraphs",
      type: "array",
      of: [{ type: "text", rows: 3 }],
    }),
    defineField({
      name: "tagline",
      title: "Bottom Tagline / Handle",
      type: "string",
      description: 'e.g., "Welcome to FDS, Coach Raphael! @raphael_limwx"',
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "subtitle",
      media: "image",
    },
  },
});
