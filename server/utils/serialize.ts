import type { Article, Book, Media, MediaTag, Note, Tag } from '@prisma/client'

type MediaWithTags = Media & { tags?: (MediaTag & { tag: Tag })[] }

export function serializeMedia(item: MediaWithTags) {
  return {
    id: item.id,
    title: item.title,
    kind: item.kind,
    status: item.status,
    year: item.year ?? undefined,
    note: item.note ?? undefined,
    tags: item.tags?.map((row) => row.tag.name) ?? [],
    createdAt: item.createdAt.toISOString(),
  }
}

export function serializeBook(item: Book) {
  return {
    id: item.id,
    title: item.title,
    author: item.author,
    note: item.note ?? undefined,
    createdAt: item.createdAt.toISOString(),
  }
}

export function serializeArticle(item: Article) {
  return {
    id: item.id,
    title: item.title,
    source: item.source ?? undefined,
    url: item.url ?? undefined,
    note: item.note ?? undefined,
    createdAt: item.createdAt.toISOString(),
  }
}

export function serializeNote(item: Note) {
  return {
    id: item.id,
    title: item.title,
    body: item.body,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  }
}

export function serializeTag(item: Tag) {
  return {
    id: item.id,
    name: item.name,
  }
}
