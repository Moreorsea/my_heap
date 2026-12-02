import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  body: z.string().optional(),
})

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  const body = parseBody(bodySchema, await readBody(event))

  try {
    const item = await prisma.note.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.body !== undefined ? { body: body.body } : {}),
      },
    })
    return serializeNote(item)
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Note not found' })
  }
})
