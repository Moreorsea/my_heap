export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  try {
    await prisma.media.delete({ where: { id } })
  } catch {
    // Уже удалено — для UI это успех
  }

  return { ok: true }
})
