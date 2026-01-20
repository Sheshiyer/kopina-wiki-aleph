import { defineCollection, z } from 'astro:content';

const docs = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        category: z.enum([
            'Foundation Phase',
            'Positioning & Strategy',
            'Campaign Content',
            'Email Marketing',
            'Creative & Experience',
            'Creative Marketing',
            'Partnership & Outreach',
            'Reference Materials'
        ]),
        order: z.number(),
        icon: z.string(),
        tags: z.array(z.string()),
        generated: z.string(),
        word_count: z.number(),
        read_time: z.number(),
        related_docs: z.array(z.string()),
    }),
});

export const collections = { docs };
