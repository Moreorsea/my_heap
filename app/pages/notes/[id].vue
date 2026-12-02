<template>
  <div>
    <template v-if="note">
      <PageHeader title="Редактор заметки">
        <template #actions>
          <NuxtLink class="back" to="/notes">← К списку</NuxtLink>
          <DeleteButton @click="onDelete" />
        </template>
      </PageHeader>

      <div class="editor">
        <input
          v-model="title"
          class="editor__title"
          type="text"
          placeholder="Название заметки"
          aria-label="Название заметки"
        >
        <p v-if="note.updatedAt" class="editor__meta">Обновлено {{ formatDate(note.updatedAt) }}</p>
        <textarea
          v-model="body"
          class="editor__body"
          placeholder="Текст заметки…"
          aria-label="Текст заметки"
        />
      </div>
    </template>

    <template v-else-if="ready">
      <PageHeader title="Заметка не найдена" description="Возможно, её уже удалили.">
        <template #actions>
          <NuxtLink class="back" to="/notes">← К заметкам</NuxtLink>
        </template>
      </PageHeader>
    </template>
  </div>
</template>

<script setup lang="ts">
  const route = useRoute()
  const router = useRouter()
  const { ready, getNote, updateNote, removeNote } = useHeap()

  const id = computed(() => String(route.params.id))
  const note = computed(() => getNote(id.value))

  const title = ref('')
  const body = ref('')
  let syncing = false
  let saveTimer: ReturnType<typeof setTimeout> | null = null

  watch(
    [ready, note],
    () => {
      if (!note.value) return
      syncing = true
      title.value = note.value.title
      body.value = note.value.body
      nextTick(() => {
        syncing = false
      })
    },
    { immediate: true },
  )

  watch([title, body], () => {
    if (!note.value || syncing) return
    if (saveTimer) clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      updateNote(id.value, {
        title: title.value,
        body: body.value,
      })
    }, 400)
  })

  onBeforeUnmount(() => {
    if (saveTimer) clearTimeout(saveTimer)
  })

  async function onDelete() {
    await removeNote(id.value)
    router.push('/notes')
  }

  function formatDate(value: string) {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  }
</script>

<style scoped>
  .back {
    display: inline-flex;
    align-items: center;
    min-height: 2.25rem;
    padding: 0.45rem 0.9rem;
    border-radius: 999px;
    background: var(--surface-raised);
    border: 1px solid var(--border);
    font-weight: 600;
    font-size: 0.88rem;
  }

  .editor {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1.35rem 1.4rem 1.5rem;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background:
      linear-gradient(180deg, rgb(255 255 255 / 90%), rgb(247 249 252 / 95%)), var(--surface-raised);
    box-shadow: var(--shadow);
    min-height: min(70vh, 640px);
    animation: editor-in 0.4s var(--ease) both;
  }

  .editor__title {
    width: 100%;
    border: 0;
    background: transparent;
    outline: none;
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.03em;
  }

  .editor__meta {
    margin: 0;
    color: var(--text-muted);
    font-size: 0.85rem;
  }

  .editor__body {
    flex: 1;
    width: 100%;
    min-height: 320px;
    border: 0;
    background: transparent;
    outline: none;
    resize: none;
    line-height: 1.65;
    font-size: 1.05rem;
  }

  @keyframes editor-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
