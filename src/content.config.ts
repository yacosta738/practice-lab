import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const study = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/study", deferRender: true }),
	schema: z.looseObject({
		title: z.string(),
		noteId: z.string().optional(),
		domain: z.string().optional(),
		dominio: z.string().optional(),
		domain_name: z.string().optional(),
		type: z.string().optional(),
		tipo: z.string().optional(),
		status: z.string().optional(),
		certification: z.string().optional(),
		learningDiagrams: z.array(z.string()).optional(),
		language: z.string().optional(),
		updated: z.union([z.string(), z.date()]).optional(),
		tags: z.unknown().optional(),
		aliases: z.array(z.string()).optional(),
	}),
});

export const collections = { study };
