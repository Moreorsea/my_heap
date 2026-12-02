<template>
  <div>
    <PageHeader
      title="Хочу посмотреть"
      description="Фильмы и сериалы в очереди — без спойлеров, только список."
    >
      <template #actions>
        <AddButton v-model:open="panelOpen" label="Добавить фильм или сериал" />
      </template>
    </PageHeader>

    <AddPanel v-model:open="panelOpen">
      <HeapForm @submit="onSubmit">
        <FieldInput v-model="title" label="Название" required placeholder="Например, Dune" />
        <FieldSelect
          v-model="kind"
          label="Тип"
          :options="[
            { value: 'movie', label: 'Фильм' },
            { value: 'series', label: 'Сериал' },
          ]"
        />
        <FieldInput v-model="year" label="Год" type="number" placeholder="2024" />
        <FieldTagSelect v-model="tags" label="Теги" placeholder="Выберите теги" span />
        <FieldTextarea v-model="note" label="Заметка" placeholder="Почему хочу посмотреть" />
      </HeapForm>
    </AddPanel>

    <EmptyState
      v-if="!loading && !watchlist.length"
      title="Очередь пуста"
      text="Добавьте первый фильм или сериал — список сохранится в Supabase."
    />

    <ItemGrid v-else-if="watchlist.length">
      <MediaCard
        v-for="item in watchlist"
        :key="item.id"
        :item="item"
        mode="want"
        @primary="markWatched"
        @remove="removeMedia"
        @save="onSave"
      />
    </ItemGrid>
  </div>
</template>

<script setup lang="ts">
  import type { MediaKind } from '~/types/heap'

  const { watchlist, loading, addMedia, markWatched, removeMedia, updateMedia } = useHeap()

  const panelOpen = ref(false)
  const title = ref('')
  const kind = ref<MediaKind>('movie')
  const year = ref('')
  const tags = ref<string[]>([])
  const note = ref('')

  async function onSubmit() {
    if (!title.value.trim()) return

    await addMedia({
      title: title.value,
      kind: kind.value,
      year: year.value ? Number(year.value) : undefined,
      note: note.value,
      tags: tags.value,
    })

    await refreshNuxtData('all-tags')

    title.value = ''
    year.value = ''
    tags.value = []
    note.value = ''
    kind.value = 'movie'
    panelOpen.value = false
  }

  async function onSave(
    id: string,
    payload: {
      title: string
      kind: MediaKind
      year?: number | null
      note?: string | null
      tags: string[]
    },
  ) {
    await updateMedia(id, payload)
    await refreshNuxtData('all-tags')
  }
</script>
