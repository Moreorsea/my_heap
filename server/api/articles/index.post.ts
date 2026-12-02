import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255),
  source: z.string().trim().max(255).optional().nullable(),
  url: z
    .string()
    .trim()
    .max(2048)
    .optional()
    .nullable()
    .transform((value) => value || null)
    .refine((value) => !value || /^https?:\/\//i.test(value), {
      message: 'URL must start with http:// or https://',
    }),
  note: z.string().trim().max(5000).optional().nullable(),
})

export default defineEventHandler(async (event) => {
  const body = parseBody(bodySchema, await readBody(event))

  const item = await prisma.article.create({
    data: {
      title: body.title,
      source: body.source || null,
      url: body.url || null,
      note: body.note || null,
    },
  })

  setResponseStatus(event, 201)
  return serializeArticle(item)
})
