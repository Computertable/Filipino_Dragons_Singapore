import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings & IBM Event",
  type: "document",
  fields: [
    defineField({
      name: "heroImage",
      title: "Homepage Hero Background Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "youtubeVideoUrl",
      title: "Homepage Video URL (YouTube)",
      type: "url",
      initialValue: "https://www.youtube.com/watch?v=PMmG52TrrGA",
    }),
    defineField({
      name: "ibmEventDate",
      title: "IBM Event Date",
      type: "string",
      initialValue: "Sunday, 7 June 2026",
    }),
    defineField({
      name: "ibmEventLocation",
      title: "IBM Event Location",
      type: "string",
      initialValue: "PAssion WaVe @ Bedok Reservoir",
    }),
    defineField({
      name: "ibmPosterImage",
      title: "IBM Official Poster",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "ibmThemeTitle",
      title: "IBM Official Theme Title",
      type: "string",
      initialValue: "Panagbenga",
    }),
    defineField({
      name: "ibmThemeSubtitle",
      title: "IBM Theme Subtitle",
      type: "string",
      initialValue: "2026 Official Theme",
    }),
    defineField({
      name: "ibmThemeDescription",
      title: "IBM Theme Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "ibmShirtImage",
      title: "IBM Official Tee Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "ibmEntryDeadline",
      title: "IBM Entry Submission Deadline",
      type: "string",
      initialValue: "April 18, 2026",
    }),
    defineField({
      name: "ibmRegistrationUrl",
      title: "IBM Registration Form URL",
      type: "url",
      initialValue: "https://form.jotform.com/260247324845458",
    }),
    defineField({
      name: "ibmRulesPdf",
      title: "IBM Rules & Regulations PDF",
      type: "file",
      options: { accept: ".pdf" },
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Settings & IBM Event",
      };
    },
  },
});
