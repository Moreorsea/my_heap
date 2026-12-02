<template>
  <article class="card" :class="{ 'card--editing': editing }">
    <template v-if="!editing">
      <div class="card__top">
        <span class="badge">{{ kindLabel(item.kind) }}</span>
        <span v-if="item.year" class="year">{{ item.year }}</span>
      </div>
      <h3>{{ item.title }}</h3>
      <p v-if="item.note" class="note">{{ item.note }}</p>
      <ul v-if="item.tags?.length" class="tags">
        <li v-for="tag in item.tags" :key="tag" class="tag">{{ tag }}</li>
      </ul>
      <div class="card__actions">
        <UiButton variant="ghost" @click="emit('primary', item.id)">
          {{ mode === 'want' ? 'Посмотрел' : 'Вернуть в список' }}
        </UiButton>
        <EditButton @click="startEdit" />
        <DeleteButton @click="emit('remove', item.id)" />
      </div>
    </template>

    <form v-else class="edit" @submit.prevent="onSave">
      <FieldInput v-model="draftTitle" label="Название" required />
      <FieldSelect
        v-model="draftKind"
        label="Тип"
        :options="[
          { value: 'movie', label: 'Фильм' },
          { value: 'series', label: 'Сериал' },
        ]"
      />
      <FieldInput v-model="draftYear" label="Год" type="number" />
      <FieldTagSelect v-model="draftTags" label="Теги" placeholder="Выберите теги" span />
      <FieldTextarea v-model="draftNote" label="Заметка" />
      <div class="card__actions">
        <UiButton type="submit">Сохранить</UiButton>
        <UiButton variant="ghost" type="button" @click="editing = false">Отмена</UiButton>
      </div>
    </form>
  </article>
</template>

<script setup lang="ts">
  import type { MediaItem, MediaKind } from '~/types/heap'

  const props = defineProps<{
    item: MediaItem
    mode: 'want' | 'watched'
  }>()

  const emit = defineEmits<{
    primary: [id: string]
    remove: [id: string]
    save: [
      id: string,
      payload: {
        title: string
        kind: MediaKind
        year?: number | null
        note?: string | null
        tags: string[]
      },
    ]
  }>()

  const editing = ref(false)
  const draftTitle = ref('')
  const draftKind = ref<MediaKind>('movie')
  const draftYear = ref('')
  const draftNote = ref('')
  const draftTags = ref<string[]>([])
  const saving = ref(false)

  const kindLabel = (kind: MediaItem['kind']) => (kind === 'movie' ? 'фильм' : 'сериал')

  function startEdit() {
    draftTitle.value = props.item.title
    draftKind.value = props.item.kind
    draftYear.value = props.item.year ? String(props.item.year) : ''
    draftNote.value = props.item.note || ''
    draftTags.value = [...(props.item.tags || [])]
    editing.value = true
  }

  async function onSave() {
    if (!draftTitle.value.trim() || saving.value) return
    saving.value = true
    try {
      emit('save', props.item.id, {
        title: draftTitle.value.trim(),
        kind: draftKind.value,
        year: draftYear.value ? Number(draftYear.value) : null,
        note: draftNote.value || null,
        tags: draftTags.value,
      })
      editing.value = false
    } finally {
      saving.value = false
    }
  }
</script>

<style scoped>
  .card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    padding: 1.1rem 1.15rem 1.15rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface-raised);
    box-shadow: var(--shadow);
    transition:
      border-color 0.25s var(--ease),
      box-shadow 0.25s var(--ease);
  }

  .card--editing {
    grid-column: 1 / -1;
    max-width: 100%;
    flex: 1 1 100%;
  }

  .card:hover:not(.list-move):not(.list-leave-active):not(.card--editing) {
    border-color: rgb(31 138 122 / 28%);
    box-shadow: 0 16px 36px rgb(14 18 24 / 12%);
  }

  .card__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .badge {
    display: inline-flex;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: lowercase;
  }

  .year {
    color: var(--text-muted);
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }

  h3 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.2rem;
    letter-spacing: -0.02em;
    line-height: 1.25;
  }

  .note {
    margin: 0;
    color: var(--text-muted);
    line-height: 1.45;
    font-size: 0.92rem;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .tag {
    padding: 0.18rem 0.5rem;
    border-radius: 999px;
    background: rgb(21 27 36 / 6%);
    color: var(--text-muted);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .edit {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
  }

  .card__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: auto;
    padding-top: 0.35rem;
    grid-column: 1 / -1;
  }

  @media (max-width: 700px) {
    .edit {
      grid-template-columns: 1fr;
    }
  }
</style>
