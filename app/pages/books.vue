<template>
  <div>
    <PageHeader title="Книги" description="Стек чтения: то, к чему ещё не добрались.">
      <template #actions>
        <AddButton v-model:open="panelOpen" label="Добавить книгу" />
      </template>
    </PageHeader>

    <AddPanel v-model:open="panelOpen">
      <HeapForm @submit="onSubmit">
        <FieldInput v-model="title" label="Название" required placeholder="Название книги" />
        <FieldInput v-model="author" label="Автор" required placeholder="Автор" />
        <FieldTextarea v-model="note" label="Заметка" placeholder="Почему стоит прочитать" />
      </HeapForm>
    </AddPanel>

    <EmptyState
      v-if="!loading && !books.length"
      title="Полок пока нет"
      text="Добавьте первую книгу в список «хочу прочитать»."
    />

    <ItemGrid v-else-if="books.length">
      <BookCard
        v-for="item in books"
        :key="item.id"
        :item="item"
        @remove="removeBook"
        @save="updateBook"
      />
    </ItemGrid>
  </div>
</template>

<script setup lang="ts">
  const { books, loading, addBook, removeBook, updateBook } = useHeap()

  const panelOpen = ref(false)
  const title = ref('')
  const author = ref('')
  const note = ref('')

  async function onSubmit() {
    if (!title.value.trim() || !author.value.trim()) return

    await addBook({
      title: title.value,
      author: author.value,
      note: note.value,
    })

    title.value = ''
    author.value = ''
    note.value = ''
    panelOpen.value = false
  }
</script>
