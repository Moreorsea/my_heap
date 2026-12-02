import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  body: z.string().optional(),
})

export default defineEventHandler(async (event) => {
  const payload = parseBody(bodySchema, await readBody(event))

  const item = await prisma.note.create({
    data: {
      title: payload.title || 'Новая заметка',
      body: payload.body || '',
    },
  })

  setResponseStatus(event, 201)
  return serializeNote(item)
})
