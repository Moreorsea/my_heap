<template>
  <div>
    <PageHeader
      title="Заметки"
      description="Свободные мысли, черновики ревью и списки — всё в одном месте."
    >
      <template #actions>
        <AddButton mode="action" label="Новая заметка" @click="onCreate" />
      </template>
    </PageHeader>

    <EmptyState
      v-if="!loading && !notes.length"
      title="Заметок пока нет"
      text="Создайте первую — текст сохраняется автоматически."
    />

    <TransitionGroup v-else-if="notes.length" name="list" tag="div" class="notes">
      <article v-for="note in notes" :key="note.id" class="note-card">
        <NuxtLink :to="`/notes/${note.id}`" class="note-card__link">
          <h2>{{ note.title || 'Без названия' }}</h2>
          <p>{{ preview(note.body) }}</p>
          <time :datetime="note.updatedAt">{{ formatDate(note.updatedAt) }}</time>
        </NuxtLink>
        <div class="note-card__actions">
          <DeleteButton @click="removeNote(note.id)" />
        </div>
      </article>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
  const router = useRouter()
  const { notes, loading, createNote, removeNote } = useHeap()

  function formatDate(value: string) {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value))
  }

  function preview(body: string) {
    const text = body.trim()
    if (!text) return 'Пустая заметка'
    return text.length > 120 ? `${text.slice(0, 120)}…` : text
  }

  async function onCreate() {
    const note = await createNote()
    router.push(`/notes/${note.id}`)
  }
</script>

<style scoped>
  .notes {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .note-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    flex: 0 0 calc(25% - 0.75rem);
    max-width: calc(25% - 0.75rem);
    padding: 1.15rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface-raised);
    box-shadow: var(--shadow);
    transition: box-shadow 0.25s var(--ease);
    box-sizing: border-box;
  }

  .note-card:hover:not(.list-move):not(.list-leave-active) {
    box-shadow: 0 16px 36px rgb(14 18 24 / 12%);
  }

  .note-card.list-leave-active {
    flex: none;
    width: calc(25% - 0.75rem);
    max-width: calc(25% - 0.75rem);
  }

  @media (max-width: 1100px) {
    .note-card,
    .note-card.list-leave-active {
      flex-basis: calc(33.333% - 0.67rem);
      width: calc(33.333% - 0.67rem);
      max-width: calc(33.333% - 0.67rem);
    }
  }

  @media (max-width: 800px) {
    .note-card,
    .note-card.list-leave-active {
      flex-basis: calc(50% - 0.5rem);
      width: calc(50% - 0.5rem);
      max-width: calc(50% - 0.5rem);
    }
  }

  @media (max-width: 520px) {
    .note-card,
    .note-card.list-leave-active {
      flex-basis: 100%;
      width: 100%;
      max-width: 100%;
    }
  }

  .note-card__link {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    flex: 1;
    min-height: 8rem;
  }

  .note-card__actions {
    display: flex;
    justify-content: flex-end;
  }

  h2 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.2rem;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    flex: 1;
    color: var(--text-muted);
    line-height: 1.45;
    font-size: 0.94rem;
    white-space: pre-wrap;
  }

  time {
    font-size: 0.8rem;
    color: var(--text-muted);
    opacity: 0.8;
  }
</style>
