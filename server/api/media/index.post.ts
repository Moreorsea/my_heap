import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255),
  kind: z.enum(['movie', 'series']),
  year: z.number().int().min(1888).max(2100).optional().nullable(),
  note: z.string().trim().max(5000).optional().nullable(),
  status: z.enum(['want', 'watched']).optional(),
  tags: z.union([z.array(z.string()), z.string()]).optional(),
})

export default defineEventHandler(async (event) => {
  const body = parseBody(bodySchema, await readBody(event))
  const tags = normalizeTagNames(body.tags)

  const item = await prisma.media.create({
    data: {
      title: body.title,
      kind: body.kind,
      status: body.status ?? 'want',
      year: body.year ?? null,
      note: body.note || null,
      tags:
        tags.length > 0
          ? {
              create: tags.map((name) => ({
                tag: {
                  connectOrCreate: {
                    where: { name },
                    create: { name },
                  },
                },
              })),
            }
          : undefined,
    },
    ...mediaWithTags,
  })

  setResponseStatus(event, 201)
  return serializeMedia(item)
})
