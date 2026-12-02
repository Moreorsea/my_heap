<template>
  <div ref="root" class="field" :class="{ 'field--span': span, 'field--open': open }">
    <span class="field__label">{{ label }}</span>

    <button
      class="trigger"
      type="button"
      :aria-expanded="open"
      aria-haspopup="listbox"
      @click="toggle"
    >
      <span v-if="!model.length" class="trigger__placeholder">{{ placeholder }}</span>
      <ul v-else class="trigger__chips">
        <li v-for="tag in model" :key="tag" class="chip">
          <span>{{ tag }}</span>
          <span
            class="chip__remove"
            role="button"
            tabindex="0"
            :aria-label="`Убрать ${tag}`"
            @click.stop="remove(tag)"
            @keydown.enter.prevent="remove(tag)"
          >
            ×
          </span>
        </li>
      </ul>
      <span class="trigger__caret" aria-hidden="true">▾</span>
    </button>

    <div v-if="open" class="dropdown" role="listbox" aria-multiselectable="true">
      <input
        ref="searchRef"
        v-model="query"
        class="dropdown__search"
        type="text"
        placeholder="Поиск или новый тег…"
        @keydown.enter.prevent="addFromQuery"
      >

      <p v-if="pending" class="dropdown__hint">Загрузка…</p>
      <p v-else-if="!filtered.length && !query.trim()" class="dropdown__hint">Тегов пока нет</p>
      <p v-else-if="!filtered.length" class="dropdown__hint">
        Enter — добавить «{{ query.trim().toLowerCase() }}»
      </p>

      <ul v-else class="dropdown__list">
        <li v-for="tag in filtered" :key="tag.id">
          <label class="option">
            <input
              type="checkbox"
              :checked="model.includes(tag.name)"
              @change="toggleTag(tag.name)"
            >
            <span>{{ tag.name }}</span>
          </label>
        </li>
      </ul>

      <button v-if="canCreateQuery" class="dropdown__create" type="button" @click="addFromQuery">
        Добавить «{{ normalizedQuery }}»
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { TagItem } from '~/types/heap'
  import { apiFetch } from '~/utils/api'

  defineProps<{
    label: string
    placeholder?: string
    span?: boolean
  }>()

  const model = defineModel<string[]>({ default: () => [] })

  const root = ref<HTMLElement | null>(null)
  const searchRef = ref<HTMLInputElement | null>(null)
  const open = ref(false)
  const query = ref('')

  const {
    data: tags,
    pending,
    refresh,
  } = useAsyncData('all-tags', () => apiFetch<TagItem[]>('/api/tags'), { default: () => [] })

  const normalizedQuery = computed(() => query.value.trim().toLowerCase())

  const filtered = computed(() => {
    const q = normalizedQuery.value
    const list = tags.value ?? []
    if (!q) return list
    return list.filter((tag) => tag.name.includes(q))
  })

  const canCreateQuery = computed(() => {
    const q = normalizedQuery.value
    if (!q || q.length > 64) return false
    return !(tags.value ?? []).some((tag) => tag.name === q) && !model.value.includes(q)
  })

  function toggle() {
    open.value = !open.value
    if (open.value) {
      refresh()
      nextTick(() => searchRef.value?.focus())
    }
  }

  function toggleTag(name: string) {
    if (model.value.includes(name)) {
      model.value = model.value.filter((tag) => tag !== name)
      return
    }
    model.value = [...model.value, name]
  }

  function remove(name: string) {
    model.value = model.value.filter((tag) => tag !== name)
  }

  function addFromQuery() {
    const q = normalizedQuery.value
    if (!q || q.length > 64) return
    if (!model.value.includes(q)) {
      model.value = [...model.value, q]
    }
    if (!(tags.value ?? []).some((tag) => tag.name === q)) {
      tags.value = [...(tags.value ?? []), { id: `local-${q}`, name: q }]
    }
    query.value = ''
  }

  function onPointerDown(event: MouseEvent) {
    if (!open.value || !root.value) return
    if (!root.value.contains(event.target as Node)) {
      open.value = false
      query.value = ''
    }
  }

  onMounted(() => {
    document.addEventListener('mousedown', onPointerDown)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('mousedown', onPointerDown)
  })
</script>

<style scoped>
  .field {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    grid-column: auto;
  }

  .field--span {
    grid-column: 1 / -1;
  }

  .field__label {
    line-height: 1.2;
  }

  .trigger {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    min-height: 2.55rem;
    padding: 0.4rem 0.65rem 0.4rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
    color: var(--text);
    text-align: left;
    outline: none;
    transition: border-color 0.2s var(--ease);
  }

  .field--open .trigger,
  .trigger:focus-visible {
    border-color: rgb(31 138 122 / 55%);
  }

  .trigger__placeholder {
    flex: 1;
    color: var(--text-muted);
  }

  .trigger__chips {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    gap: 0.3rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    padding: 0.15rem 0.35rem 0.15rem 0.5rem;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 600;
  }

  .chip__remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.1rem;
    height: 1.1rem;
    border-radius: 50%;
    cursor: pointer;
    line-height: 1;
  }

  .chip__remove:hover {
    background: rgb(31 138 122 / 18%);
  }

  .trigger__caret {
    flex-shrink: 0;
    opacity: 0.55;
    font-size: 0.75rem;
  }

  .dropdown {
    position: absolute;
    top: calc(100% + 0.35rem);
    left: 0;
    right: 0;
    z-index: 20;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    max-height: 16rem;
    padding: 0.65rem;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--surface-raised);
    box-shadow: var(--shadow);
  }

  .dropdown__search {
    width: 100%;
    min-height: 2.2rem;
    padding: 0.45rem 0.65rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    color: var(--text);
    outline: none;
  }

  .dropdown__search:focus {
    border-color: rgb(31 138 122 / 55%);
  }

  .dropdown__hint {
    margin: 0;
    padding: 0.35rem 0.25rem;
    font-size: 0.82rem;
  }

  .dropdown__list {
    margin: 0;
    padding: 0;
    list-style: none;
    overflow: auto;
    max-height: 10rem;
  }

  .option {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.45rem 0.35rem;
    border-radius: 8px;
    color: var(--text);
    cursor: pointer;
  }

  .option:hover {
    background: rgb(31 138 122 / 8%);
  }

  .option input {
    accent-color: var(--accent);
  }

  .dropdown__create {
    border: 0;
    border-radius: 8px;
    padding: 0.55rem 0.65rem;
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 600;
    text-align: left;
  }

  .dropdown__create:hover {
    background: rgb(31 138 122 / 22%);
  }
</style>
