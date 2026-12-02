export type MediaKind = 'movie' | 'series'
export type MediaStatus = 'want' | 'watched'

export interface MediaItem {
  id: string
  title: string
  kind: MediaKind
  status: MediaStatus
  year?: number
  note?: string
  tags: string[]
  createdAt: string
}

export interface TagItem {
  id: string
  name: string
}

export interface BookItem {
  id: string
  title: string
  author: string
  note?: string
  createdAt: string
}

export interface ArticleItem {
  id: string
  title: string
  source?: string
  url?: string
  note?: string
  createdAt: string
}

export interface NoteItem {
  id: string
  title: string
  body: string
  updatedAt: string
  createdAt: string
}

export interface HeapState {
  media: MediaItem[]
  books: BookItem[]
  articles: ArticleItem[]
  notes: NoteItem[]
}
