<template>
  <label class="field" :class="{ 'field--span': span !== false }">
    <span>{{ label }}</span>
    <textarea v-model="model" :rows="rows || 3" :placeholder="placeholder" />
  </label>
</template>

<script setup lang="ts">
  defineProps<{
    label: string
    placeholder?: string
    rows?: number
    span?: boolean
  }>()

  const model = defineModel<string>({ default: '' })
</script>

<style scoped>
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.85rem;
    color: var(--text-muted);
  }

  .field--span {
    grid-column: 1 / -1;
  }

  textarea {
    width: 100%;
    padding: 0.65rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
    color: var(--text);
    resize: vertical;
    outline: none;
    transition: border-color 0.2s var(--ease);
  }

  textarea:focus {
    border-color: rgb(31 138 122 / 55%);
  }
</style>
