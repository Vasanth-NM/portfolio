import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      seoDescription: z.string().optional(),
      type: z.string(),
      category: z.enum(["cad-fea", "iiot", "industrial"]),
      categoryLabel: z.string(),
      year: z.string(),
      status: z.string(),
      featured: z.boolean().default(false),
      order: z.number(),
      role: z.string().optional(),
      duration: z.string().optional(),
      tools: z.array(z.string()),
      metrics: z.array(
        z.object({
          value: z.string(),
          label: z.string(),
        })
      ),
      hero: image(),
      heroAlt: z.string(),
    }),
});

export const collections = { projects };
