import { defineArrayMember, defineField, defineType } from "sanity";

export const pageType = defineType({
  name: "page",
  title: "Custom Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Path",
      type: "slug",
      description:
        'Type a root path like "merch" (becomes /merch) or a nested path like "news/race-recap" (becomes /news/race-recap). Avoid reserved paths: about, ibm, contact, studio, maintenance.',
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule.required().custom((val) => {
          const current = val?.current?.replace(/^\/+|\/+$/g, "") || "";
          const reserved = ["about", "ibm", "contact", "studio", "maintenance", "guide", "api"];
          if (reserved.includes(current.split("/")[0])) {
            return `Cannot use reserved path "${current.split("/")[0]}"`;
          }
          return true;
        }),
    }),
    defineField({
      name: "showInNavbar",
      title: "Show in Navbar?",
      type: "boolean",
      description:
        "Turn on for main/parent pages you want listed in the top navigation bar.",
      initialValue: false,
    }),
    defineField({
      name: "navLabel",
      title: "Navbar Label (optional)",
      type: "string",
      description: "Short label for the Navbar (defaults to Page Title).",
      hidden: ({ document }) => !document?.showInNavbar,
    }),
    defineField({
      name: "navOrder",
      title: "Navbar Order",
      type: "number",
      initialValue: 10,
      hidden: ({ document }) => !document?.showInNavbar,
    }),
    defineField({
      name: "heroEyebrow",
      title: "Header Eyebrow (optional)",
      type: "string",
      description: 'Small gold label above the title, e.g., "Official Merch"',
    }),
    defineField({
      name: "heroHighlight",
      title: "Highlighted Word in Title (optional)",
      type: "string",
      description:
        "Optional last word/phrase styled in gold outline below the main title.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Header Subtitle (optional)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "heroImage",
      title: "Header Background Image (optional)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "sections",
      title: "Page Sections",
      type: "array",
      description: "Add and reorder FDS-styled sections for this page.",
      of: [
        defineArrayMember({
          name: "richTextSection",
          title: "Rich Text / Article",
          type: "object",
          fields: [
            defineField({
              name: "heading",
              title: "Section Heading (optional)",
              type: "string",
            }),
            defineField({
              name: "body",
              title: "Content",
              type: "array",
              of: [
                {
                  type: "block",
                  styles: [
                    { title: "Normal", value: "normal" },
                    { title: "Heading 2", value: "h2" },
                    { title: "Heading 3", value: "h3" },
                    { title: "Quote", value: "blockquote" },
                  ],
                },
              ],
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "heading" },
            prepare({ title }) {
              return {
                title: title || "Rich Text Section",
                subtitle: "Article / Text Block",
              };
            },
          },
        }),
        defineArrayMember({
          name: "cardsSection",
          title: "Info / Feature Cards Grid",
          type: "object",
          fields: [
            defineField({
              name: "eyebrow",
              title: "Eyebrow Label (optional)",
              type: "string",
            }),
            defineField({
              name: "heading",
              title: "Section Heading (optional)",
              type: "string",
            }),
            defineField({
              name: "cards",
              title: "Cards",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "tag", title: "Tag / Badge (optional)", type: "string" }),
                    defineField({
                      name: "title",
                      title: "Card Title",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
                    defineField({
                      name: "image",
                      title: "Card Image (optional)",
                      type: "image",
                      options: { hotspot: true },
                    }),
                    defineField({ name: "linkLabel", title: "Button Label (optional)", type: "string" }),
                    defineField({ name: "linkUrl", title: "Button URL (optional)", type: "string" }),
                  ],
                },
              ],
            }),
          ],
          preview: {
            select: { title: "heading" },
            prepare({ title }) {
              return {
                title: title || "Cards Grid",
                subtitle: "2–3 Column Info Cards",
              };
            },
          },
        }),
        defineArrayMember({
          name: "gallerySection",
          title: "Photo Gallery",
          type: "object",
          fields: [
            defineField({
              name: "heading",
              title: "Gallery Heading (optional)",
              type: "string",
            }),
            defineField({
              name: "images",
              title: "Photos",
              type: "array",
              of: [
                {
                  type: "image",
                  options: { hotspot: true },
                  fields: [
                    defineField({ name: "caption", title: "Caption (optional)", type: "string" }),
                  ],
                },
              ],
            }),
          ],
          preview: {
            select: { title: "heading" },
            prepare({ title }) {
              return {
                title: title || "Photo Gallery",
                subtitle: "Responsive Photo Grid",
              };
            },
          },
        }),
        defineArrayMember({
          name: "ctaSection",
          title: "Gold CTA Banner",
          type: "object",
          fields: [
            defineField({
              name: "heading",
              title: "Banner Heading",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "primaryLabel",
              title: "Primary Button Label",
              type: "string",
            }),
            defineField({
              name: "primaryUrl",
              title: "Primary Button URL",
              type: "string",
            }),
            defineField({
              name: "secondaryLabel",
              title: "Secondary Button Label (optional)",
              type: "string",
            }),
            defineField({
              name: "secondaryUrl",
              title: "Secondary Button URL (optional)",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "heading" },
            prepare({ title }) {
              return {
                title: title || "Gold CTA Banner",
                subtitle: "Call-to-Action Banner",
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
      showInNavbar: "showInNavbar",
      media: "heroImage",
    },
    prepare({ title, slug, showInNavbar, media }) {
      return {
        title,
        subtitle: `/${slug || ""}${showInNavbar ? " • In Navbar" : ""}`,
        media,
      };
    },
  },
});
