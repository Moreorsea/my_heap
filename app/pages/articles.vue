<template>
  <div>
    <PageHeader
      title="Статьи"
      description="Ссылки и материалы, которые не хочется потерять в закладках."
    >
      <template #actions>
        <AddButton v-model:open="panelOpen" label="Добавить статью" />
      </template>
    </PageHeader>

    <AddPanel v-model:open="panelOpen">
      <HeapForm @submit="onSubmit">
        <FieldInput v-model="title" label="Заголовок" required placeholder="Название статьи" />
        <FieldInput v-model="source" label="Источник" placeholder="Блог, журнал..." />
        <FieldInput v-model="url" label="Ссылка" type="url" placeholder="https://" span />
        <FieldTextarea v-model="note" label="Заметка" placeholder="Коротко, о чём статья" />
      </HeapForm>
    </AddPanel>

    <EmptyState
      v-if="!loading && !articles.length"
      title="Статей нет"
      text="Сохраняйте интересные материалы — ссылка и заметка рядом."
    />

    <ItemGrid v-else-if="articles.length">
      <ArticleCard
        v-for="item in articles"
        :key="item.id"
        :item="item"
        @remove="removeArticle"
        @save="updateArticle"
      />
    </ItemGrid>
  </div>
</template>

<script setup lang="ts">
  const { articles, loading, addArticle, removeArticle, updateArticle } = useHeap()

  const panelOpen = ref(false)
  const title = ref('')
  const source = ref('')
  const url = ref('')
  const note = ref('')

  async function onSubmit() {
    if (!title.value.trim()) return

    await addArticle({
      title: title.value,
      source: source.value,
      url: url.value,
      note: note.value,
    })

    title.value = ''
    source.value = ''
    url.value = ''
    note.value = ''
    panelOpen.value = false
  }
</script>
