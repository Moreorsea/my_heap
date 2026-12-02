import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  author: z.string().trim().min(1).max(255).optional(),
  note: z.string().trim().max(5000).optional().nullable(),
})

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  const body = parseBody(bodySchema, await readBody(event))

  try {
    const item = await prisma.book.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.author !== undefined ? { author: body.author } : {}),
        ...(body.note !== undefined ? { note: body.note || null } : {}),
      },
    })
    return serializeBook(item)
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Book not found' })
  }
})
