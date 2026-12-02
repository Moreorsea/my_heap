export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  const item = await prisma.note.findUnique({ where: { id } })
  if (!item) {
    throw createError({ statusCode: 404, statusMessage: 'Note not found' })
  }

  return serializeNote(item)
})
