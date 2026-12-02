import type {
  ArticleItem,
  BookItem,
  HeapState,
  MediaItem,
  MediaKind,
  MediaStatus,
  NoteItem,
} from '~/types/heap'
import { apiFetch } from '~/utils/api'

const HEAP_KEY = 'heap-state'

function emptyState(): HeapState {
  return {
    media: [],
    books: [],
    articles: [],
    notes: [],
  }
}

function byCreatedDesc<T extends { createdAt: string }>(a: T, b: T) {
  return b.createdAt.localeCompare(a.createdAt)
}

function cloneHeap(value: HeapState): HeapState {
  return structuredClone(toRaw(value))
}

function isNotFound(err: unknown) {
  return (
    typeof err === 'object' &&
    err !== null &&
    'statusCode' in err &&
    (err as { statusCode?: number }).statusCode === 404
  )
}

export function useHeap() {
  const {
    data,
    pending,
    error: asyncError,
    refresh,
    status,
  } = useAsyncData(HEAP_KEY, async () => cloneHeap(await apiFetch<HeapState>('/api/heap')), {
    default: emptyState,
    getCachedData(key, nuxtApp) {
      const cached = nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
      return cached ? cloneHeap(cached as HeapState) : undefined
    },
  })

  const ready = computed(() => status.value === 'success' || status.value === 'error')
  const loading = computed(() => pending.value)
  const error = computed(() => {
    if (!asyncError.value) return null
    return asyncError.value.message || 'Не удалось загрузить данные'
  })

  function current(): HeapState {
    return data.value ? cloneHeap(data.value) : emptyState()
  }

  function setState(next: HeapState) {
    data.value = next
  }

  const watchlist = computed(() =>
    (data.value?.media ?? []).filter((item) => item.status === 'want').sort(byCreatedDesc),
  )
  const watched = computed(() =>
    (data.value?.media ?? []).filter((item) => item.status === 'watched').sort(byCreatedDesc),
  )
  const books = computed(() => [...(data.value?.books ?? [])].sort(byCreatedDesc))
  const articles = computed(() => [...(data.value?.articles ?? [])].sort(byCreatedDesc))
  const notes = computed(() =>
    [...(data.value?.notes ?? [])].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
  )

  const counts = computed(() => ({
    watchlist: watchlist.value.length,
    watched: watched.value.length,
    books: books.value.length,
    articles: articles.value.length,
    notes: notes.value.length,
  }))

  async function addMedia(payload: {
    title: string
    kind: MediaKind
    year?: number
    note?: string
    tags?: string[] | string
  }) {
    const item = await apiFetch<MediaItem>('/api/media', {
      method: 'POST',
      body: {
        title: payload.title,
        kind: payload.kind,
        year: payload.year,
        note: payload.note,
        tags: payload.tags,
      },
    })
    const state = current()
    setState({ ...state, media: [item, ...state.media] })
  }

  async function markWatched(id: string) {
    await updateMediaStatus(id, 'watched')
  }

  async function markWant(id: string) {
    await updateMediaStatus(id, 'want')
  }

  async function updateMediaStatus(id: string, statusValue: MediaStatus) {
    const item = await apiFetch<MediaItem>(`/api/media/${id}`, {
      method: 'PATCH',
      body: { status: statusValue },
    })
    const state = current()
    setState({
      ...state,
      media: state.media.map((entry) => (entry.id === id ? item : entry)),
    })
  }

  async function removeMedia(id: string) {
    try {
      await apiFetch(`/api/media/${id}`, { method: 'DELETE' })
    } catch (err) {
      if (!isNotFound(err)) throw err
    }
    const state = current()
    setState({
      ...state,
      media: state.media.filter((item) => item.id !== id),
    })
  }

  async function updateMedia(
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
    const item = await apiFetch<MediaItem>(`/api/media/${id}`, {
      method: 'PATCH',
      body: payload,
    })
    const state = current()
    setState({
      ...state,
      media: state.media.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function addBook(payload: { title: string; author: string; note?: string }) {
    const item = await apiFetch<BookItem>('/api/books', {
      method: 'POST',
      body: payload,
    })
    const state = current()
    setState({ ...state, books: [item, ...state.books] })
  }

  async function removeBook(id: string) {
    try {
      await apiFetch(`/api/books/${id}`, { method: 'DELETE' })
    } catch (err) {
      if (!isNotFound(err)) throw err
    }
    const state = current()
    setState({
      ...state,
      books: state.books.filter((item) => item.id !== id),
    })
  }

  async function updateBook(
    id: string,
    payload: { title?: string; author?: string; note?: string | null },
  ) {
    const item = await apiFetch<BookItem>(`/api/books/${id}`, {
      method: 'PATCH',
      body: payload,
    })
    const state = current()
    setState({
      ...state,
      books: state.books.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function addArticle(payload: {
    title: string
    source?: string
    url?: string
    note?: string
  }) {
    const item = await apiFetch<ArticleItem>('/api/articles', {
      method: 'POST',
      body: payload,
    })
    const state = current()
    setState({ ...state, articles: [item, ...state.articles] })
  }

  async function removeArticle(id: string) {
    try {
      await apiFetch(`/api/articles/${id}`, { method: 'DELETE' })
    } catch (err) {
      if (!isNotFound(err)) throw err
    }
    const state = current()
    setState({
      ...state,
      articles: state.articles.filter((item) => item.id !== id),
    })
  }

  async function updateArticle(
    id: string,
    payload: {
      title?: string
      source?: string | null
      url?: string | null
      note?: string | null
    },
  ) {
    const item = await apiFetch<ArticleItem>(`/api/articles/${id}`, {
      method: 'PATCH',
      body: payload,
    })
    const state = current()
    setState({
      ...state,
      articles: state.articles.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function createNote(title = 'Новая заметка') {
    const item = await apiFetch<NoteItem>('/api/notes', {
      method: 'POST',
      body: { title },
    })
    const state = current()
    setState({ ...state, notes: [item, ...state.notes] })
    return item
  }

  async function updateNote(id: string, patch: Partial<Pick<NoteItem, 'title' | 'body'>>) {
    const item = await apiFetch<NoteItem>(`/api/notes/${id}`, {
      method: 'PATCH',
      body: patch,
    })
    const state = current()
    setState({
      ...state,
      notes: state.notes.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function removeNote(id: string) {
    try {
      await apiFetch(`/api/notes/${id}`, { method: 'DELETE' })
    } catch (err) {
      if (!isNotFound(err)) throw err
    }
    const state = current()
    setState({
      ...state,
      notes: state.notes.filter((item) => item.id !== id),
    })
  }

  function getNote(id: string) {
    return data.value?.notes.find((item) => item.id === id)
  }

  async function seedDemo() {
    await apiFetch('/api/seed?force=1', { method: 'POST' })
    await refresh()
  }

  return {
    ready,
    loading,
    error,
    watchlist,
    watched,
    books,
    articles,
    notes,
    counts,
    refresh,
    addMedia,
    updateMedia,
    markWatched,
    markWant,
    removeMedia,
    updateMediaStatus,
    addBook,
    updateBook,
    removeBook,
    addArticle,
    updateArticle,
    removeArticle,
    createNote,
    updateNote,
    removeNote,
    getNote,
    seedDemo,
  }
}
