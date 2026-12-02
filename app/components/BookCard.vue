<template>
  <article class="card" :class="{ 'card--editing': editing }">
    <template v-if="!editing">
      <p class="author">{{ item.author }}</p>
      <h3>{{ item.title }}</h3>
      <p v-if="item.note" class="note">{{ item.note }}</p>
      <div class="card__actions">
        <EditButton @click="startEdit" />
        <DeleteButton @click="emit('remove', item.id)" />
      </div>
    </template>

    <form v-else class="edit" @submit.prevent="onSave">
      <FieldInput v-model="draftTitle" label="Название" required />
      <FieldInput v-model="draftAuthor" label="Автор" required />
      <FieldTextarea v-model="draftNote" label="Заметка" />
      <div class="card__actions">
        <UiButton type="submit">Сохранить</UiButton>
        <UiButton variant="ghost" type="button" @click="editing = false">Отмена</UiButton>
      </div>
    </form>
  </article>
</template>

<script setup lang="ts">
  import type { BookItem } from '~/types/heap'

  const props = defineProps<{
    item: BookItem
  }>()

  const emit = defineEmits<{
    remove: [id: string]
    save: [id: string, payload: { title: string; author: string; note?: string }]
  }>()

  const editing = ref(false)
  const draftTitle = ref('')
  const draftAuthor = ref('')
  const draftNote = ref('')

  function startEdit() {
    draftTitle.value = props.item.title
    draftAuthor.value = props.item.author
    draftNote.value = props.item.note || ''
    editing.value = true
  }

  function onSave() {
    if (!draftTitle.value.trim() || !draftAuthor.value.trim()) return
    emit('save', props.item.id, {
      title: draftTitle.value.trim(),
      author: draftAuthor.value.trim(),
      note: draftNote.value,
    })
    editing.value = false
  }
</script>

<style scoped>
  .card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1.15rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background:
      linear-gradient(160deg, rgb(212 160 23 / 8%), transparent 42%), var(--surface-raised);
    box-shadow: var(--shadow);
    transition: box-shadow 0.25s var(--ease);
  }

  .card--editing {
    flex: 1 1 100%;
    max-width: 100%;
  }

  .card:hover:not(.list-move):not(.list-leave-active):not(.card--editing) {
    box-shadow: 0 16px 36px rgb(14 18 24 / 12%);
  }

  .author {
    margin: 0;
    color: var(--accent-warm);
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.02em;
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

  .edit {
    display: grid;
    gap: 0.85rem;
  }

  .card__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    margin-top: auto;
    padding-top: 0.5rem;
  }
</style>
