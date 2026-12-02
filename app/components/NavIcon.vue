<template>
  <svg
    class="nav-icon"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <template v-if="name === 'watchlist'">
      <path
        d="M4 7.5h16M4 12h16M4 16.5h10"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
      <circle cx="18.5" cy="16.5" r="2.2" stroke="currentColor" stroke-width="1.7" />
    </template>

    <template v-else-if="name === 'watched'">
      <path
        d="M3.5 12s3.2-5.5 8.5-5.5S20.5 12 20.5 12 17.3 17.5 12 17.5 3.5 12 3.5 12Z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
      <circle cx="12" cy="12" r="2.4" stroke="currentColor" stroke-width="1.7" />
    </template>

    <template v-else-if="name === 'books'">
      <path
        d="M5 5.5h7.5A2.5 2.5 0 0 1 15 8v11H7.5A2.5 2.5 0 0 0 5 21.5V5.5Z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
      <path
        d="M15 8h2.5A2.5 2.5 0 0 1 20 10.5V21.5H15V8Z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
    </template>

    <template v-else-if="name === 'articles'">
      <path
        d="M6.5 4.5h11A1.5 1.5 0 0 1 19 6v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18V6a1.5 1.5 0 0 1 1.5-1.5Z"
        stroke="currentColor"
        stroke-width="1.7"
      />
      <path
        d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>

    <template v-else-if="name === 'notes'">
      <path
        d="M7 4.5h7.5L17.5 8v11.5A1.5 1.5 0 0 1 16 21H7a1.5 1.5 0 0 1-1.5-1.5v-14A1.5 1.5 0 0 1 7 4.5Z"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linejoin="round"
      />
      <path
        d="M14 4.5V8h3.5M8.5 12h7M8.5 15.5h5"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>

    <template v-else-if="name === 'dashboard'">
      <path
        d="M4.5 19.5V12M9.5 19.5V6.5M14.5 19.5v-8M19.5 19.5V9"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
      />
    </template>
  </svg>
</template>

<script setup lang="ts">
  import type { NavLink } from '~/utils/nav'

  defineProps<{
    name: NavLink['icon']
  }>()
</script>

<style scoped>
  .nav-icon {
    display: block;
    width: 1.35rem;
    height: 1.35rem;
  }
</style>
