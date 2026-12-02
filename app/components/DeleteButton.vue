<template>
  <button
    class="icon-btn"
    type="button"
    :aria-label="label || 'Удалить'"
    :title="label || 'Удалить'"
    @click="emit('click', $event)"
  >
    <svg
      class="icon-btn__icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M 20.5 4 A 1.50015 1.50015 0 0 0 19.066406 6 L 14.640625 6 C 12.796625 6 11.086453 6.9162188 10.064453 8.4492188 L 7.6972656 12 L 7.5 12 A 1.50015 1.50015 0 1 0 7.5 15 L 40.5 15 A 1.50015 1.50015 0 1 0 40.5 12 L 40.302734 12 L 37.935547 8.4492188 C 36.913547 6.9162187 35.202375 6 33.359375 6 L 28.933594 6 A 1.50015 1.50015 0 0 0 27.5 4 L 20.5 4 z M 8.9726562 18 L 11.125 38.085938 C 11.425 40.887937 13.77575 43 16.59375 43 L 31.40625 43 C 34.22325 43 36.574 40.887938 36.875 38.085938 L 39.027344 18 L 8.9726562 18 z"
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
    color: #c24a4a;
    opacity: 0.72;
    line-height: 0;
    transition:
      background 0.2s var(--ease),
      color 0.2s var(--ease),
      opacity 0.2s var(--ease);
  }

  .icon-btn:hover {
    opacity: 1;
    background: rgb(194 74 74 / 10%);
    color: #a83333;
  }

  .icon-btn:active {
    background: rgb(194 74 74 / 16%);
  }

  .icon-btn__icon {
    display: block;
    width: 1.15rem;
    height: 1.15rem;
  }
</style>
