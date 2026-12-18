import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/** Posts are Markdown files; the file name is the address (/posts/<file name>/). */
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.date(),
      summary: z.string(),
      image: image(),
      imageAlt: z.string(),
      imageCaption: z.string()
    })
})

export const collections = { posts }
