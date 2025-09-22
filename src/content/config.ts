import { defineCollection, z } from "astro:content";

const phones = defineCollection({
  schema: z.object({
    title: z.string(),
    marca: z.string(),
    img: z.string(),
    vendidos: z.number(),
    description: z.string(),
    buy: z.object({
      bolivia: z.string().url(),
      usa: z.string().url(),
    }),
  })
})

export const collections = { phones }
