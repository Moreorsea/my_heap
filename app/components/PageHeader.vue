<template>
  <header class="page-header">
    <p class="page-header__eyebrow">my_heap</p>
    <div class="page-header__title-row">
      <h1>{{ title }}</h1>
      <div v-if="$slots.actions" class="page-header__actions">
        <slot name="actions" />
      </div>
    </div>
    <p v-if="description" class="page-header__desc">{{ description }}</p>
  </header>
</template>

<script setup lang="ts">
  defineProps<{
    title: string
    description?: string
  }>()
</script>

<style scoped>
  .page-header {
    margin-bottom: 1.75rem;
    animation: rise 0.45s var(--ease) both;
  }

  .page-header__eyebrow {
    margin: 0 0 0.35rem;
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  .page-header__title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1rem;
    flex-wrap: wrap;
  }

  h1 {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 3vw, 2.35rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .page-header__desc {
    margin: 0.55rem 0 0;
    max-width: 42ch;
    color: var(--text-muted);
    line-height: 1.5;
  }

  .page-header__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  @media (max-width: 900px) {
    .page-header {
      margin-bottom: 1.25rem;
    }

    .page-header__title-row {
      align-items: flex-start;
      gap: 0.65rem;
    }

    h1 {
      font-size: clamp(1.55rem, 7vw, 2rem);
      flex: 1 1 auto;
      min-width: 0;
    }

    .page-header__actions {
      flex: 0 0 auto;
    }

    .page-header__desc {
      max-width: none;
      font-size: 0.95rem;
    }
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
