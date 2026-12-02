<template>
  <TransitionGroup name="list" tag="div" class="grid">
    <slot />
  </TransitionGroup>
</template>

<style scoped>
  .grid {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: stretch;
  }

  .grid > :deep(*) {
    flex: 0 0 calc(25% - 0.75rem);
    max-width: calc(25% - 0.75rem);
    box-sizing: border-box;
  }

  .grid > :deep(.card--editing) {
    flex: 1 1 100%;
    max-width: 100%;
  }

  .grid :deep(.list-leave-active) {
    flex: none;
    width: calc(25% - 0.75rem);
    max-width: calc(25% - 0.75rem);
  }

  @media (max-width: 1100px) {
    .grid > :deep(*),
    .grid :deep(.list-leave-active) {
      flex-basis: calc(33.333% - 0.67rem);
      width: calc(33.333% - 0.67rem);
      max-width: calc(33.333% - 0.67rem);
    }
  }

  @media (max-width: 800px) {
    .grid {
      gap: 0.75rem;
    }

    .grid > :deep(*),
    .grid :deep(.list-leave-active) {
      flex-basis: calc(50% - 0.375rem);
      width: calc(50% - 0.375rem);
      max-width: calc(50% - 0.375rem);
    }
  }

  @media (max-width: 520px) {
    .grid {
      gap: 0.7rem;
    }

    .grid > :deep(*),
    .grid :deep(.list-leave-active) {
      flex-basis: 100%;
      width: 100%;
      max-width: 100%;
    }
  }
</style>
