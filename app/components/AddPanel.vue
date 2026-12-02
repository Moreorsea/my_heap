<template>
  <section v-show="open" class="panel">
    <div class="panel__body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
  const open = defineModel<boolean>('open', { default: false })
</script>

<style scoped>
  .panel {
    margin-bottom: 1.25rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface-raised);
    box-shadow: var(--shadow);
    overflow: hidden;
    animation: open 0.28s var(--ease);
  }

  .panel__body {
    padding: 1.1rem;
  }

  @keyframes open {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
