<template>
  <div>
    <PageHeader
      title="Просмотрено"
      description="То, что уже посмотрели — можно вернуть обратно в очередь."
    />

    <EmptyState
      v-if="!loading && !watched.length"
      title="Пока пусто"
      text="Отмечайте просмотренное в разделе «Хочу посмотреть» — оно появится здесь."
    />

    <ItemGrid v-else-if="watched.length">
      <MediaCard
        v-for="item in watched"
        :key="item.id"
        :item="item"
        mode="watched"
        @primary="markWant"
        @remove="removeMedia"
        @save="onSave"
      />
    </ItemGrid>
  </div>
</template>

<script setup lang="ts">
  import type { MediaKind } from '~/types/heap'

  const { watched, loading, markWant, removeMedia, updateMedia } = useHeap()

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
