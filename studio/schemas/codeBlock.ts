import { defineField, defineType } from "sanity";

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: "Optional. A file name or language, such as next.config.ts.",
    }),
    defineField({
      name: "code",
      title: "Code",
      type: "text",
      rows: 12,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { label: "label", code: "code" },
    prepare: ({ label, code }) => ({ title: label || "Code", subtitle: String(code ?? "").split("\n")[0] }),
  },
});
