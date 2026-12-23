import { defineCollection } from 'astro:content'
import { file, glob } from 'astro/loaders'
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

/** The reading list, written by `npm run books:import`. */
const books = defineCollection({
  loader: file('src/content/books.json'),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      title: z.string(),
      author: z.string(),
      started: z.string().nullable(),
      finished: z.string().nullable(),
      status: z.enum(['finished', 'dnf', 'reading']),
      notes: z.string().nullable(),
      format: z.string().nullable(),
      tags: z.array(z.string()),
      cover: image()
    })
})

export const collections = { books, posts }
