import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.string().url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

const projectCollection = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: 'src/content/placeholders/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string().optional(),
    image: z.string().optional(),
    featured: z.boolean().optional(),
    placeholder: z.boolean().optional(),
  }),
});

const podCollection = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: 'src/content/placeholders/pods' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    focus: z.string().optional(),
    members: z.number().optional(),
    image: z.string().optional(),
    active: z.boolean().optional(),
    placeholder: z.boolean().optional(),
  }),
});

// Future: Real pods collection (when ready to switch)
const podDraftsCollection = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx', '!README.md'], base: 'src/content/pod-drafts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    focus: z.string(), // Primary category
    status: z.enum(['active', 'forming', 'dormant', 'completed']),
    founded: z.string(), // YYYY-MM format
    members: z.number(),
    location: z.string(),
    image: z.string().optional(),
    contact: z.enum(['discord', 'email', 'website']),
    tags: z.array(z.string()),
    placeholder: z.boolean().optional(),
    draft: z.boolean().optional(),
    
    // Optional enhancement fields
    leads: z.array(z.string()).optional(),
    established: z.coerce.string().optional(), // YYYY-MM-DD format
    meeting_schedule: z.string().optional(),
    tools: z.array(z.string()).optional(),
    lab_access: z.string().optional(),
    funding: z.array(z.string()).optional(),
    partner_orgs: z.array(z.string()).optional(),
    current_projects: z.array(z.string()).optional(),
    publications: z.number().optional(),
    community_reach: z.number().optional(),
    seeking: z.array(z.string()).optional(),
    skill_level: z.enum(['beginner-friendly', 'intermediate', 'advanced', 'all-welcome']).optional(),
    time_commitment: z.string().optional(),
    onboarding: z.string().optional(),
    status_updated: z.coerce.string().optional(), // YYYY-MM-DD format
  }),
});

const researchCollection = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: 'src/content/placeholders/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string().optional(),
    publishDate: z.string().optional(),
    author: z.string().optional(),
    category: z.string().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
    placeholder: z.boolean().optional(),
    draft: z.boolean().optional(), // Support for draft content
  }),
});

// Future: Real research content collection (when ready to switch)
const researchDraftsCollection = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx', '!README.md'], base: 'src/content/research-drafts' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string().optional(),
    publishDate: z.string().optional(),
    author: z.string().optional(),
    category: z.string().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
    placeholder: z.boolean().optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = {
  post: postCollection,
  projects: projectCollection,
  pods: podCollection,
  podDrafts: podDraftsCollection, // Draft pods for review
  research: researchCollection,
  researchDrafts: researchDraftsCollection, // Draft content for review
};
