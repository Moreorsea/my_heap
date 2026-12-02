<template>
  <label class="field" :class="{ 'field--span': span }">
    <span>{{ label }}</span>
    <span class="field__control" :class="{ 'field__control--reveal': revealable }">
      <input
        v-model="model"
        :type="inputType"
        :placeholder="placeholder"
        :required="required"
        :autocomplete="autocomplete"
      >
      <button
        v-if="revealable"
        type="button"
        class="field__reveal"
        :aria-label="revealed ? 'Скрыть пароль' : 'Показать пароль'"
        :aria-pressed="revealed"
        @click="revealed = !revealed"
      >
        <svg
          v-if="!revealed"
          class="field__icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.6" />
        </svg>
        <svg
          v-else
          class="field__icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2.6 2.6 0 0 0 3.7 3.7" />
          <path
            d="M9.9 5.4A10.4 10.4 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16.7 16.7 0 0 1-3.2 3.8"
          />
          <path
            d="M6.7 6.7C4.3 8.4 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.2 0 2.3-.2 3.3-.6"
          />
        </svg>
      </button>
    </span>
  </label>
</template>

<script setup lang="ts">
  const props = defineProps<{
    label: string
    type?: string
    placeholder?: string
    required?: boolean
    span?: boolean
    autocomplete?: string
    revealable?: boolean
  }>()

  const model = defineModel<string | number>({ default: '' })
  const revealed = ref(false)

  const inputType = computed(() => {
    if (!props.revealable) return props.type || 'text'
    return revealed.value ? 'text' : 'password'
  })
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

  .field__control {
    position: relative;
    display: block;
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

  .field__control--reveal input {
    padding-right: 2.75rem;
  }

  input:focus {
    border-color: rgb(31 138 122 / 55%);
  }

  .field__reveal {
    position: absolute;
    top: 50%;
    right: 0.35rem;
    display: inline-grid;
    place-items: center;
    width: 2.1rem;
    height: 2.1rem;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transform: translateY(-50%);
  }

  .field__reveal:hover {
    color: var(--text);
    background: rgb(255 255 255 / 4%);
  }

  .field__icon {
    width: 1.15rem;
    height: 1.15rem;
  }
</style>
