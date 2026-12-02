import type {
  ArticleItem,
  BookItem,
  HeapState,
  MediaItem,
  MediaKind,
  MediaStatus,
  NoteItem,
  TagItem,
} from '~/types/heap'
import { normalizeTagNames } from '~/utils/tags'
import { seedHeap } from '../../shared/seed-data'
import { supabaseErrorMessage, useSupabaseClient } from '~/utils/supabase'

type MediaRow = {
  id: string
  title: string
  kind: MediaKind
  status: MediaStatus
  year: number | null
  note: string | null
  created_at: string
  media_tags?: { tags: { name: string } | { name: string }[] | null }[] | null
}

function newId() {
  return crypto.randomUUID()
}

function throwOnError<T>(
  result: { data: T; error: { message: string } | null },
  fallback: string,
): T {
  if (result.error) {
    const err = new Error(supabaseErrorMessage(result.error, fallback)) as Error & {
      statusCode?: number
    }
    if (/not found|0 rows|PGRST116/i.test(result.error.message)) {
      err.statusCode = 404
    }
    throw err
  }
  return result.data
}

function tagNameFromJoin(
  tags: { name: string } | { name: string }[] | null | undefined,
): string | null {
  if (!tags) return null
  if (Array.isArray(tags)) return tags[0]?.name ?? null
  return tags.name ?? null
}

function mapMedia(row: MediaRow): MediaItem {
  return {
    id: row.id,
    title: row.title,
    kind: row.kind,
    status: row.status,
    year: row.year ?? undefined,
    note: row.note ?? undefined,
    tags: (row.media_tags ?? [])
      .map((entry) => tagNameFromJoin(entry.tags))
      .filter((name): name is string => Boolean(name))
      .sort((a, b) => a.localeCompare(b)),
    createdAt: row.created_at,
  }
}

function mapBook(row: {
  id: string
  title: string
  author: string
  note: string | null
  created_at: string
}): BookItem {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    note: row.note ?? undefined,
    createdAt: row.created_at,
  }
}

function mapArticle(row: {
  id: string
  title: string
  source: string | null
  url: string | null
  note: string | null
  created_at: string
}): ArticleItem {
  return {
    id: row.id,
    title: row.title,
    source: row.source ?? undefined,
    url: row.url ?? undefined,
    note: row.note ?? undefined,
    createdAt: row.created_at,
  }
}

function mapNote(row: {
  id: string
  title: string
  body: string
  created_at: string
  updated_at: string
}): NoteItem {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

const mediaSelect = 'id, title, kind, status, year, note, created_at, media_tags(tags(name))'

async function fetchMediaById(id: string): Promise<MediaItem> {
  const supabase = useSupabaseClient()
  const result = await supabase.from('media').select(mediaSelect).eq('id', id).single()
  return mapMedia(throwOnError(result, 'Медиа не найдено') as unknown as MediaRow)
}

async function syncMediaTags(mediaId: string, tagsInput: unknown) {
  const supabase = useSupabaseClient()
  const names = normalizeTagNames(tagsInput)

  throwOnError(
    await supabase.from('media_tags').delete().eq('media_id', mediaId),
    'Не удалось обновить теги',
  )

  if (!names.length) return

  const tagIds: string[] = []
  for (const name of names) {
    const existing = await supabase.from('tags').select('id').eq('name', name).maybeSingle()
    if (existing.error) throw new Error(supabaseErrorMessage(existing.error, 'Ошибка тегов'))
    if (existing.data?.id) {
      tagIds.push(existing.data.id)
      continue
    }
    const created = await supabase.from('tags').insert({ id: newId(), name }).select('id').single()
    const createdTag = throwOnError(created, 'Не удалось создать тег')
    if (!createdTag?.id) throw new Error('Не удалось создать тег')
    tagIds.push(createdTag.id)
  }

  throwOnError(
    await supabase
      .from('media_tags')
      .insert(tagIds.map((tagId) => ({ media_id: mediaId, tag_id: tagId }))),
    'Не удалось связать теги',
  )
}

export async function fetchHeapState(): Promise<HeapState> {
  const supabase = useSupabaseClient()
  const [media, books, articles, notes] = await Promise.all([
    supabase.from('media').select(mediaSelect).order('created_at', { ascending: false }),
    supabase.from('books').select('*').order('created_at', { ascending: false }),
    supabase.from('articles').select('*').order('created_at', { ascending: false }),
    supabase.from('notes').select('*').order('updated_at', { ascending: false }),
  ])

  return {
    media: (throwOnError(media, 'Не удалось загрузить медиа') as unknown as MediaRow[]).map(
      mapMedia,
    ),
    books: (
      throwOnError(books, 'Не удалось загрузить книги') as unknown as Parameters<
        typeof mapBook
      >[0][]
    ).map(mapBook),
    articles: (
      throwOnError(articles, 'Не удалось загрузить статьи') as unknown as Parameters<
        typeof mapArticle
      >[0][]
    ).map(mapArticle),
    notes: (
      throwOnError(notes, 'Не удалось загрузить заметки') as unknown as Parameters<
        typeof mapNote
      >[0][]
    ).map(mapNote),
  }
}

export async function fetchTags(): Promise<TagItem[]> {
  const supabase = useSupabaseClient()
  const result = await supabase.from('tags').select('id, name').order('name')
  return throwOnError(result, 'Не удалось загрузить теги') as TagItem[]
}

export async function createMedia(payload: {
  title: string
  kind: MediaKind
  year?: number
  note?: string
  tags?: string[] | string
  status?: MediaStatus
}) {
  const supabase = useSupabaseClient()
  const id = newId()
  throwOnError(
    await supabase.from('media').insert({
      id,
      title: payload.title,
      kind: payload.kind,
      status: payload.status ?? 'want',
      year: payload.year ?? null,
      note: payload.note || null,
    }),
    'Не удалось добавить медиа',
  )
  if (payload.tags !== undefined) {
    await syncMediaTags(id, payload.tags)
  }
  return fetchMediaById(id)
}

export async function updateMedia(
  id: string,
  payload: {
    title?: string
    kind?: MediaKind
    year?: number | null
    note?: string | null
    tags?: string[] | string
    status?: MediaStatus
  },
) {
  const supabase = useSupabaseClient()
  const patch: Record<string, unknown> = {}
  if (payload.title !== undefined) patch.title = payload.title
  if (payload.kind !== undefined) patch.kind = payload.kind
  if (payload.status !== undefined) patch.status = payload.status
  if (payload.year !== undefined) patch.year = payload.year
  if (payload.note !== undefined) patch.note = payload.note || null

  if (Object.keys(patch).length) {
    throwOnError(
      await supabase.from('media').update(patch).eq('id', id),
      'Не удалось обновить медиа',
    )
  }
  if (payload.tags !== undefined) {
    await syncMediaTags(id, payload.tags)
  }
  return fetchMediaById(id)
}

export async function deleteMedia(id: string) {
  const supabase = useSupabaseClient()
  throwOnError(await supabase.from('media').delete().eq('id', id), 'Не удалось удалить медиа')
}

export async function createBook(payload: { title: string; author: string; note?: string }) {
  const supabase = useSupabaseClient()
  const result = await supabase
    .from('books')
    .insert({
      id: newId(),
      title: payload.title,
      author: payload.author,
      note: payload.note || null,
    })
    .select('*')
    .single()
  return mapBook(throwOnError(result, 'Не удалось добавить книгу'))
}

export async function updateBook(
  id: string,
  payload: { title?: string; author?: string; note?: string | null },
) {
  const supabase = useSupabaseClient()
  const patch: Record<string, unknown> = {}
  if (payload.title !== undefined) patch.title = payload.title
  if (payload.author !== undefined) patch.author = payload.author
  if (payload.note !== undefined) patch.note = payload.note || null
  const result = await supabase.from('books').update(patch).eq('id', id).select('*').single()
  return mapBook(throwOnError(result, 'Не удалось обновить книгу'))
}

export async function deleteBook(id: string) {
  const supabase = useSupabaseClient()
  throwOnError(await supabase.from('books').delete().eq('id', id), 'Не удалось удалить книгу')
}

export async function createArticle(payload: {
  title: string
  source?: string
  url?: string
  note?: string
}) {
  const supabase = useSupabaseClient()
  const result = await supabase
    .from('articles')
    .insert({
      id: newId(),
      title: payload.title,
      source: payload.source || null,
      url: payload.url || null,
      note: payload.note || null,
    })
    .select('*')
    .single()
  return mapArticle(throwOnError(result, 'Не удалось добавить статью'))
}

export async function updateArticle(
  id: string,
  payload: {
    title?: string
    source?: string | null
    url?: string | null
    note?: string | null
  },
) {
  const supabase = useSupabaseClient()
  const patch: Record<string, unknown> = {}
  if (payload.title !== undefined) patch.title = payload.title
  if (payload.source !== undefined) patch.source = payload.source
  if (payload.url !== undefined) patch.url = payload.url
  if (payload.note !== undefined) patch.note = payload.note || null
  const result = await supabase.from('articles').update(patch).eq('id', id).select('*').single()
  return mapArticle(throwOnError(result, 'Не удалось обновить статью'))
}

export async function deleteArticle(id: string) {
  const supabase = useSupabaseClient()
  throwOnError(await supabase.from('articles').delete().eq('id', id), 'Не удалось удалить статью')
}

export async function createNote(title = 'Новая заметка') {
  const supabase = useSupabaseClient()
  const now = new Date().toISOString()
  const result = await supabase
    .from('notes')
    .insert({
      id: newId(),
      title,
      body: '',
      created_at: now,
      updated_at: now,
    })
    .select('*')
    .single()
  return mapNote(throwOnError(result, 'Не удалось создать заметку'))
}

export async function updateNote(id: string, patch: Partial<Pick<NoteItem, 'title' | 'body'>>) {
  const supabase = useSupabaseClient()
  const result = await supabase
    .from('notes')
    .update({
      ...patch,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single()
  return mapNote(throwOnError(result, 'Не удалось обновить заметку'))
}

export async function deleteNote(id: string) {
  const supabase = useSupabaseClient()
  throwOnError(await supabase.from('notes').delete().eq('id', id), 'Не удалось удалить заметку')
}

export async function seedDemoForce() {
  const supabase = useSupabaseClient()

  throwOnError(await supabase.from('media_tags').delete().neq('media_id', ''), 'Очистка тегов')
  throwOnError(await supabase.from('media').delete().neq('id', ''), 'Очистка медиа')
  throwOnError(await supabase.from('books').delete().neq('id', ''), 'Очистка книг')
  throwOnError(await supabase.from('articles').delete().neq('id', ''), 'Очистка статей')
  throwOnError(await supabase.from('notes').delete().neq('id', ''), 'Очистка заметок')
  throwOnError(await supabase.from('tags').delete().neq('id', ''), 'Очистка tags')

  for (const item of seedHeap.media) {
    throwOnError(
      await supabase.from('media').insert({
        id: item.id,
        title: item.title,
        kind: item.kind,
        status: item.status,
        year: item.year ?? null,
        note: item.note ?? null,
        created_at: item.createdAt,
      }),
      'Seed media',
    )
    await syncMediaTags(item.id, item.tags ?? [])
  }

  throwOnError(
    await supabase.from('books').insert(
      seedHeap.books.map((item) => ({
        id: item.id,
        title: item.title,
        author: item.author,
        note: item.note ?? null,
        created_at: item.createdAt,
      })),
    ),
    'Seed books',
  )

  throwOnError(
    await supabase.from('articles').insert(
      seedHeap.articles.map((item) => ({
        id: item.id,
        title: item.title,
        source: item.source ?? null,
        url: item.url ?? null,
        note: item.note ?? null,
        created_at: item.createdAt,
      })),
    ),
    'Seed articles',
  )

  throwOnError(
    await supabase.from('notes').insert(
      seedHeap.notes.map((item) => ({
        id: item.id,
        title: item.title,
        body: item.body,
        created_at: item.createdAt,
        updated_at: item.updatedAt,
      })),
    ),
    'Seed notes',
  )
}
