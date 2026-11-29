import { defineField, defineType } from "sanity";

export const trainingSessionType = defineType({
  name: "trainingSession",
  title: "Training Session",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Session Title",
      type: "string",
      description: 'e.g., "Ground Protocol", "Water Combat"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "days",
      title: "Days",
      type: "string",
      description: 'e.g., "Tuesday & Thursday"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "type",
      title: "Training Type",
      type: "string",
      description: 'e.g., "Land Training", "Run Club", "Boat Training"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tag",
      title: "Badge Tag",
      type: "string",
      description: 'e.g., "Power", "Stamina", "Technical"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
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
      title: "title",
      subtitle: "days",
      media: "image",
    },
  },
});
