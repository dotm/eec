import { file, glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
	}),
});

const jobListing = defineCollection({
	loader: file('./src/content/jobs.json'),
	// Type-check frontmatter using a schema
	schema: z.object({
		id: z.string(),
		title: z.string(),
		employerName: z.string(),
		pubDate: z.coerce.date(), // Transform string to Date object
		locationOfOrigin: z.string().optional().nullable(),
		employerImage: z.string().optional().nullable(),
		mandatoryQualifications: z.array(z.string()),
		bonusQualifications: z.array(z.string()),
		links: z.array(z.object({
			title: z.string(),
			href: z.string().url(),
		})).min(1),
		//to add for matching system (legal/visa requirements, skills/qualifications requirements)
		department: z.enum(["Sales/Marketing/BizDev", "Software Engineering", "Customer Service"])
	})
});

export const collections = { blog, jobListing };
