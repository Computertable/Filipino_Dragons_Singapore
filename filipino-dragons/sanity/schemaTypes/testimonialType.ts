import { defineField, defineType } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Member Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "author",
      title: "Member Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "joined",
      title: "Joined Label",
      type: "string",
      description: 'e.g., "Joined 2015"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 10,
    }),
  ],
  preview: {
    select: {
      title: "author",
      subtitle: "joined",
    },
  },
});
