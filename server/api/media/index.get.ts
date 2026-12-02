export default defineEventHandler(async () => {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: 'desc' },
    ...mediaWithTags,
  })
  return media.map(serializeMedia)
})
