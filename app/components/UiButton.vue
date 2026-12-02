<template>
  <button class="btn" :class="`btn--${variant}`" :type="type" :disabled="disabled">
    <slot />
  </button>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      variant?: 'primary' | 'ghost' | 'danger'
      type?: 'button' | 'submit' | 'reset'
      disabled?: boolean
    }>(),
    {
      variant: 'primary',
      type: 'button',
      disabled: false,
    },
  )
</script>

<style scoped>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-height: 2.5rem;
    padding: 0.55rem 1rem;
    border: 1px solid transparent;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.92rem;
    transition:
      transform 0.2s var(--ease),
      background 0.2s var(--ease),
      border-color 0.2s var(--ease),
      color 0.2s var(--ease);
  }

  .btn:hover {
    transform: translateY(-1px);
  }

  .btn:active {
    transform: translateY(0);
  }

  .btn--primary {
    background: var(--accent);
    color: white;
  }

  .btn--primary:hover {
    background: #187567;
  }

  .btn--ghost {
    background: var(--surface-raised);
    border-color: var(--border);
    color: var(--text);
  }

  .btn--ghost:hover {
    border-color: rgb(31 138 122 / 35%);
  }

  .btn--danger {
    background: transparent;
    color: var(--danger);
    border-color: rgb(196 75 75 / 25%);
  }

  .btn--danger:hover {
    background: rgb(196 75 75 / 8%);
  }
</style>
