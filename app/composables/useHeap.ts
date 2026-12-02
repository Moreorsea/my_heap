import type { HeapState, MediaKind, MediaStatus, NoteItem } from '~/types/heap'
import * as heapDb from '~/utils/heap-db'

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
  } = useAsyncData(HEAP_KEY, async () => cloneHeap(await heapDb.fetchHeapState()), {
    default: emptyState,
    server: false,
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
    const item = await heapDb.createMedia(payload)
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
    const item = await heapDb.updateMedia(id, { status: statusValue })
    const state = current()
    setState({
      ...state,
      media: state.media.map((entry) => (entry.id === id ? item : entry)),
    })
  }

  async function removeMedia(id: string) {
    try {
      await heapDb.deleteMedia(id)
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
    const item = await heapDb.updateMedia(id, payload)
    const state = current()
    setState({
      ...state,
      media: state.media.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function addBook(payload: { title: string; author: string; note?: string }) {
    const item = await heapDb.createBook(payload)
    const state = current()
    setState({ ...state, books: [item, ...state.books] })
  }

  async function removeBook(id: string) {
    try {
      await heapDb.deleteBook(id)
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
    const item = await heapDb.updateBook(id, payload)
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
    const item = await heapDb.createArticle(payload)
    const state = current()
    setState({ ...state, articles: [item, ...state.articles] })
  }

  async function removeArticle(id: string) {
    try {
      await heapDb.deleteArticle(id)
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
    const item = await heapDb.updateArticle(id, payload)
    const state = current()
    setState({
      ...state,
      articles: state.articles.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function createNote(title = 'Новая заметка') {
    const item = await heapDb.createNote(title)
    const state = current()
    setState({ ...state, notes: [item, ...state.notes] })
    return item
  }

  async function updateNote(id: string, patch: Partial<Pick<NoteItem, 'title' | 'body'>>) {
    const item = await heapDb.updateNote(id, patch)
    const state = current()
    setState({
      ...state,
      notes: state.notes.map((entry) => (entry.id === id ? item : entry)),
    })
    return item
  }

  async function removeNote(id: string) {
    try {
      await heapDb.deleteNote(id)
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
    await heapDb.seedDemoForce()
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
