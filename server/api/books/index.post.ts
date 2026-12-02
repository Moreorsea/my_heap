import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255),
  author: z.string().trim().min(1).max(255),
  note: z.string().trim().max(5000).optional().nullable(),
})

export default defineEventHandler(async (event) => {
  const body = parseBody(bodySchema, await readBody(event))

  const item = await prisma.book.create({
    data: {
      title: body.title,
      author: body.author,
      note: body.note || null,
    },
  })

  setResponseStatus(event, 201)
  return serializeBook(item)
})
