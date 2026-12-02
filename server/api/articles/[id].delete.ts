export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  }

  try {
    await prisma.article.delete({ where: { id } })
  } catch {
    // already gone
  }

  return { ok: true }
})
