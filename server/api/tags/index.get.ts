export default defineEventHandler(async () => {
  const tags = await prisma.tag.findMany({
    orderBy: { name: 'asc' },
  })
  return tags.map(serializeTag)
})
