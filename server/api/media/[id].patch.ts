import { z } from 'zod'

const bodySchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  kind: z.enum(['movie', 'series']).optional(),
  status: z.enum(['want', 'watched']).optional(),
  year: z.number().int().min(1888).max(2100).optional().nullable(),
  note: z.string().trim().max(5000).optional().nullable(),
  tags: z.union([z.array(z.string()), z.string()]).optional(),
})

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  const body = parseBody(bodySchema, await readBody(event))
  const hasTags = body.tags !== undefined
  const tags = hasTags ? normalizeTagNames(body.tags) : null

  try {
    if (hasTags && tags) {
      const upserted = await Promise.all(
        tags.map((name) =>
          prisma.tag.upsert({
            where: { name },
            create: { name },
            update: {},
          }),
        ),
      )

      const item = await prisma.media.update({
        where: { id },
        data: {
          ...(body.title !== undefined ? { title: body.title } : {}),
          ...(body.kind !== undefined ? { kind: body.kind } : {}),
          ...(body.status !== undefined ? { status: body.status } : {}),
          ...(body.year !== undefined ? { year: body.year } : {}),
          ...(body.note !== undefined ? { note: body.note || null } : {}),
          tags: {
            set: upserted.map((tag) => ({ id: tag.id })),
          },
        },
        ...mediaWithTags,
      })
      return serializeMedia(item)
    }

    const item = await prisma.media.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.kind !== undefined ? { kind: body.kind } : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        ...(body.year !== undefined ? { year: body.year } : {}),
        ...(body.note !== undefined ? { note: body.note || null } : {}),
      },
      ...mediaWithTags,
    })
    return serializeMedia(item)
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Media not found' })
  }
})
