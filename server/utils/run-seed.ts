import type { PrismaClient } from '@prisma/client'
import { seedHeap } from './seed-data'
import { normalizeTagNames } from './tags'

export async function isDatabaseEmpty(client: PrismaClient) {
  const [media, books, articles, notes] = await Promise.all([
    client.media.count(),
    client.book.count(),
    client.article.count(),
    client.note.count(),
  ])
  return media + books + articles + notes === 0
}

export async function runSeed(client: PrismaClient, options: { force?: boolean } = {}) {
  const empty = await isDatabaseEmpty(client)

  if (!empty && !options.force) {
    return {
      seeded: false,
      reason: 'database_not_empty' as const,
    }
  }

  await client.$transaction([
    client.mediaTag.deleteMany(),
    client.media.deleteMany(),
    client.book.deleteMany(),
    client.article.deleteMany(),
    client.note.deleteMany(),
    client.tag.deleteMany(),
  ])

  for (const item of seedHeap.media) {
    const tags = normalizeTagNames(item.tags ?? [])
    await client.media.create({
      data: {
        id: item.id,
        title: item.title,
        kind: item.kind,
        status: item.status,
        year: item.year ?? null,
        note: item.note ?? null,
        createdAt: new Date(item.createdAt),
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
    })
  }

  await client.book.createMany({
    data: seedHeap.books.map((item) => ({
      id: item.id,
      title: item.title,
      author: item.author,
      note: item.note ?? null,
      createdAt: new Date(item.createdAt),
    })),
  })

  await client.article.createMany({
    data: seedHeap.articles.map((item) => ({
      id: item.id,
      title: item.title,
      source: item.source ?? null,
      url: item.url ?? null,
      note: item.note ?? null,
      createdAt: new Date(item.createdAt),
    })),
  })

  await client.note.createMany({
    data: seedHeap.notes.map((item) => ({
      id: item.id,
      title: item.title,
      body: item.body,
      createdAt: new Date(item.createdAt),
      updatedAt: new Date(item.updatedAt),
    })),
  })

  return {
    seeded: true,
    reason: empty ? ('was_empty' as const) : ('forced' as const),
  }
}
