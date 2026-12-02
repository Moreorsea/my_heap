<template>
  <form class="form" @submit.prevent="emit('submit')">
    <div class="form__grid">
      <slot />
    </div>
    <div class="form__actions">
      <UiButton type="submit">{{ submitLabel || 'Добавить' }}</UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
  defineProps<{
    submitLabel?: string
  }>()

  const emit = defineEmits<{
    submit: []
  }>()
</script>

<style scoped>
  .form__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
    padding-top: 1rem;
  }

  .form__actions {
    margin-top: 1rem;
  }

  @media (max-width: 700px) {
    .form__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
