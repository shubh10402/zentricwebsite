import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Name",
      type: "string",
      description: "Shown on the blog's filter buttons. Keep it to one or two words.",
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: "order",
      title: "Position",
      type: "number",
      description: "Lower numbers come first in the filter row.",
      initialValue: 10,
    }),
  ],
  orderings: [{ name: "position", title: "Position", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title" } },
});
