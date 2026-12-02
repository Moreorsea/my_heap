<template>
  <label class="field" :class="{ 'field--span': span }">
    <span>{{ label }}</span>
    <input v-model="model" :type="type || 'text'" :placeholder="placeholder" :required="required">
  </label>
</template>

<script setup lang="ts">
  defineProps<{
    label: string
    type?: string
    placeholder?: string
    required?: boolean
    span?: boolean
  }>()

  const model = defineModel<string | number>({ default: '' })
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

  input {
    width: 100%;
    min-height: 2.55rem;
    padding: 0.55rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
    color: var(--text);
    outline: none;
    transition: border-color 0.2s var(--ease);
  }

  input:focus {
    border-color: rgb(31 138 122 / 55%);
  }
</style>
