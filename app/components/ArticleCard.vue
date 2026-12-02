<template>
  <article class="card" :class="{ 'card--editing': editing }">
    <template v-if="!editing">
      <p v-if="item.source" class="source">{{ item.source }}</p>
      <h3>{{ item.title }}</h3>
      <p v-if="item.note" class="note">{{ item.note }}</p>
      <div class="card__actions">
        <a v-if="item.url" class="link" :href="item.url" target="_blank" rel="noopener noreferrer">
          Открыть
        </a>
        <EditButton @click="startEdit" />
        <DeleteButton @click="emit('remove', item.id)" />
      </div>
    </template>

    <form v-else class="edit" @submit.prevent="onSave">
      <FieldInput v-model="draftTitle" label="Заголовок" required />
      <FieldInput v-model="draftSource" label="Источник" />
      <FieldInput v-model="draftUrl" label="Ссылка" type="url" placeholder="https://" />
      <FieldTextarea v-model="draftNote" label="Заметка" />
      <div class="card__actions">
        <UiButton type="submit">Сохранить</UiButton>
        <UiButton variant="ghost" type="button" @click="editing = false">Отмена</UiButton>
      </div>
    </form>
  </article>
</template>

<script setup lang="ts">
  import type { ArticleItem } from '~/types/heap'

  const props = defineProps<{
    item: ArticleItem
  }>()

  const emit = defineEmits<{
    remove: [id: string]
    save: [id: string, payload: { title: string; source?: string; url?: string; note?: string }]
  }>()

  const editing = ref(false)
  const draftTitle = ref('')
  const draftSource = ref('')
  const draftUrl = ref('')
  const draftNote = ref('')

  function startEdit() {
    draftTitle.value = props.item.title
    draftSource.value = props.item.source || ''
    draftUrl.value = props.item.url || ''
    draftNote.value = props.item.note || ''
    editing.value = true
  }

  function onSave() {
    if (!draftTitle.value.trim()) return
    emit('save', props.item.id, {
      title: draftTitle.value.trim(),
      source: draftSource.value,
      url: draftUrl.value,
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
    background: var(--surface-raised);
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

  .source {
    margin: 0;
    color: var(--accent);
    font-size: 0.82rem;
    font-weight: 600;
  }

  h3 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.15rem;
    letter-spacing: -0.02em;
    line-height: 1.3;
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

  .link {
    display: inline-flex;
    align-items: center;
    min-height: 2.5rem;
    padding: 0.55rem 1rem;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 600;
    font-size: 0.92rem;
    margin-right: auto;
  }
</style>
