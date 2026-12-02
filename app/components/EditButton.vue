<template>
  <button
    class="icon-btn"
    type="button"
    :aria-label="label || 'Редактировать'"
    :title="label || 'Редактировать'"
    @click="emit('click', $event)"
  >
    <svg
      class="icon-btn__icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 20h4.5L19 9.5a1.8 1.8 0 0 0 0-2.5L17 5a1.8 1.8 0 0 0-2.5 0L4 15.5V20Z"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <path
        d="M13.5 6.5 17.5 10.5"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
      />
    </svg>
  </button>
</template>

<script setup lang="ts">
  defineProps<{
    label?: string
  }>()

  const emit = defineEmits<{
    click: [event: MouseEvent]
  }>()
</script>

<style scoped>
  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--text-muted);
    opacity: 0.8;
    line-height: 0;
    transition:
      background 0.2s var(--ease),
      color 0.2s var(--ease),
      opacity 0.2s var(--ease);
  }

  .icon-btn:hover {
    opacity: 1;
    background: rgb(31 138 122 / 10%);
    color: var(--accent);
  }

  .icon-btn__icon {
    display: block;
    width: 1.15rem;
    height: 1.15rem;
  }
</style>
