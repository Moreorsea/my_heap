<template>
  <button
    class="add-btn"
    type="button"
    :aria-label="ariaLabel"
    :aria-expanded="mode === 'toggle' ? open : undefined"
    :title="ariaLabel"
    @click="onClick"
  >
    <span class="add-btn__icon" aria-hidden="true">{{ icon }}</span>
    <span class="add-btn__text">{{ text }}</span>
  </button>
</template>

<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      label?: string
      mode?: 'toggle' | 'action'
    }>(),
    {
      label: 'Добавить',
      mode: 'toggle',
    },
  )

  const emit = defineEmits<{
    click: []
  }>()

  const open = defineModel<boolean>('open', { default: false })

  const icon = computed(() => (props.mode === 'toggle' && open.value ? '−' : '+'))
  const text = computed(() => {
    if (props.mode === 'toggle' && open.value) return 'Скрыть'
    return 'Добавить'
  })
  const ariaLabel = computed(() => {
    if (props.mode === 'toggle' && open.value) return 'Скрыть форму'
    return props.label
  })

  function onClick() {
    if (props.mode === 'toggle') {
      open.value = !open.value
      return
    }
    emit('click')
  }
</script>

<style scoped>
  .add-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    height: 2.25rem;
    padding: 0 0.85rem 0 0.65rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface-raised);
    color: var(--text);
    font-weight: 600;
    font-size: 0.88rem;
    transition:
      background 0.2s var(--ease),
      border-color 0.2s var(--ease),
      color 0.2s var(--ease);
  }

  .add-btn:hover {
    border-color: rgb(31 138 122 / 35%);
    color: var(--accent);
  }

  .add-btn__icon {
    display: grid;
    place-items: center;
    width: 1.35rem;
    height: 1.35rem;
    border-radius: 50%;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 1rem;
    line-height: 1;
  }

  .add-btn__text {
    line-height: 1;
  }
</style>
