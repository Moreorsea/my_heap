<template>
  <div class="empty">
    <div class="empty__orb" aria-hidden="true" />
    <h2>{{ title }}</h2>
    <p>{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    title: string
    text: string
  }>()
</script>

<style scoped>
  .empty {
    position: relative;
    overflow: hidden;
    padding: 2.5rem 1.5rem;
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    background: rgb(255 255 255 / 45%);
    text-align: center;
  }

  @media (max-width: 900px) {
    .empty {
      padding: 1.75rem 1rem;
    }

    p {
      max-width: none;
      font-size: 0.95rem;
    }
  }

  .empty__orb {
    width: 3rem;
    height: 3rem;
    margin: 0 auto 1rem;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #7ad9c7, var(--accent));
    opacity: 0.85;
  }

  h2 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.25rem;
  }

  p {
    margin: 0.5rem auto 0;
    max-width: 36ch;
    color: var(--text-muted);
    line-height: 1.5;
  }
</style>
