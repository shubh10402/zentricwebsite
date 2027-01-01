import { defineArrayMember, defineField, defineType } from "sanity";

/** Alt text is required as soon as an image is chosen. */
const altField = defineField({
  name: "alt",
  title: "Describe the image",
  type: "string",
  description: "One short sentence for people who can't see it, and for Google Images.",
  validation: (rule) =>
    rule.custom((alt, context) => {
      const parent = context.parent as { asset?: unknown } | undefined;
      return parent?.asset && !alt?.trim() ? "Please describe the image" : true;
    }),
});

export const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  groups: [
    { name: "write", title: "Write", default: true },
    { name: "google", title: "Google (optional)" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "write",
      validation: (rule) => [rule.required().max(120), rule.max(70).warning("Shorter titles are easier to read (70 characters or fewer).")],
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "write",
      description: "Click Generate. Don't change it after publishing, or old links will stop working.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) =>
        rule.required().custom((slug) =>
          !slug?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)
            ? true
            : "Use only small letters, numbers and hyphens, such as website-cost-in-india",
        ),
    }),
    defineField({
      name: "excerpt",
      title: "Summary",
      type: "text",
      rows: 3,
      group: "write",
      description: "One or two sentences. Shown on the blog page, and in Google unless you write a separate description.",
      validation: (rule) => [rule.required().max(240), rule.max(155).warning("Google cuts off text after about 155 characters.")],
    }),
    defineField({
      name: "cover",
      title: "Cover image",
      type: "image",
      group: "write",
      description: "Wide images work best: 1600 x 900 or larger.",
      options: { hotspot: true },
      fields: [altField],
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "write",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Date",
      type: "datetime",
      group: "write",
      description: "Choose a future date to keep a published post hidden until then.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      group: "write",
      validation: (rule) => rule.required(),
      of: [
        defineArrayMember({
          type: "block",
          // No Heading 1: the post title is the page's only H1.
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Small heading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbers", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Address",
                    type: "url",
                    description: "A full address (https://…), or a page on this site such as /services/seo.",
                    validation: (rule) => rule.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            altField,
            defineField({ name: "caption", title: "Caption", type: "string", description: "Optional. Shown under the image." }),
          ],
        }),
        defineArrayMember({ type: "codeBlock" }),
      ],
    }),
    defineField({
      name: "seoTitle",
      title: "Google title",
      type: "string",
      group: "google",
      description: "Leave empty to use the post title. “| Zentric” is added for you.",
      validation: (rule) => rule.max(50).warning("Google cuts off titles longer than about 50 characters here."),
    }),
    defineField({
      name: "seoDescription",
      title: "Google description",
      type: "text",
      rows: 3,
      group: "google",
      description: "Leave empty to use the summary.",
      validation: (rule) => rule.max(155).warning("Google cuts off text after about 155 characters."),
    }),
  ],
  orderings: [{ name: "newest", title: "Newest first", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", category: "category.title", date: "publishedAt", media: "cover" },
    prepare: ({ title, category, date, media }) => ({
      title,
      media,
      subtitle: [category, date && new Date(date).toLocaleDateString("en-IN", { dateStyle: "medium" })].filter(Boolean).join(" · "),
    }),
  },
});
