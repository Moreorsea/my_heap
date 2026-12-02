import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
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
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  const body = parseBody(bodySchema, await readBody(event))

  try {
    const item = await prisma.article.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.source !== undefined ? { source: body.source || null } : {}),
        ...(body.url !== undefined ? { url: body.url } : {}),
        ...(body.note !== undefined ? { note: body.note || null } : {}),
      },
    })
    return serializeArticle(item)
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Article not found' })
  }
})
