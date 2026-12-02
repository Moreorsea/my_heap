export default defineEventHandler(async () => {
  const [media, books, articles, notes] = await Promise.all([
    prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
      ...mediaWithTags,
    }),
    prisma.book.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.article.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.note.findMany({ orderBy: { updatedAt: 'desc' } }),
  ])

  return {
    media: media.map(serializeMedia),
    books: books.map(serializeBook),
    articles: articles.map(serializeArticle),
    notes: notes.map(serializeNote),
  }
})
