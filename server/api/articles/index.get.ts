export default defineEventHandler(async () => {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: 'desc' } })
  return articles.map(serializeArticle)
})
