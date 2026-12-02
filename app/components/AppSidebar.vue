<template>
  <aside class="sidebar">
    <div class="sidebar__brand">
      <NuxtLink to="/" class="brand">
        <span class="brand__mark" aria-hidden="true" />
        <span class="brand__name">my_heap</span>
      </NuxtLink>
      <p class="sidebar__tag">личный архив медиа и мыслей</p>
    </div>

    <nav class="sidebar__nav" aria-label="Разделы">
      <NuxtLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="nav-link"
        active-class="nav-link--active"
      >
        <span>{{ link.label }}</span>
        <span v-if="link.count" class="nav-link__count">{{ counts[link.count] }}</span>
      </NuxtLink>
    </nav>

    <div class="sidebar__foot">
      <p>данные в Supabase</p>
      <button type="button" class="sidebar__logout" @click="onLogout">Выйти</button>
    </div>
  </aside>
</template>

<script setup lang="ts">
  import { navLinks, type NavCountKey } from '~/utils/nav'

  defineProps<{
    counts: Record<NavCountKey, number>
  }>()

  const { signOut } = useAuth()

  async function onLogout() {
    await signOut()
  }
</script>

<style scoped>
  .sidebar {
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    height: 100vh;
    height: 100dvh;
    padding: 1.75rem 1.25rem;
    background: linear-gradient(180deg, rgb(255 255 255 / 3%), transparent 28%), var(--sidebar);
    border-right: 1px solid var(--sidebar-edge);
    color: var(--sidebar-text);
    animation: sidebar-in 0.55s var(--ease) both;
  }

  .sidebar__brand {
    padding: 0 0.35rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
  }

  .brand__mark {
    width: 0.85rem;
    height: 0.85rem;
    border-radius: 3px;
    background: linear-gradient(135deg, var(--accent), #3ecfaf 55%, var(--accent-warm));
    box-shadow: 0 0 18px rgb(31 138 122 / 45%);
    animation: mark-pulse 3.2s var(--ease) infinite;
  }

  .brand__name {
    font-family: var(--font-display);
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: var(--sidebar-active);
    line-height: 1;
  }

  .sidebar__tag {
    margin: 0.7rem 0 0;
    font-size: 0.82rem;
    line-height: 1.4;
    max-width: 16ch;
  }

  .sidebar__nav {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    flex: 1;
  }

  .nav-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.72rem 0.85rem;
    border-radius: 10px;
    transition:
      background 0.22s var(--ease),
      color 0.22s var(--ease),
      transform 0.22s var(--ease);
  }

  .nav-link:hover {
    color: var(--sidebar-active);
    background: rgb(255 255 255 / 4%);
    transform: translateX(2px);
  }

  .nav-link--active {
    color: var(--sidebar-active);
    background: rgb(31 138 122 / 18%);
  }

  .nav-link__count {
    min-width: 1.5rem;
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-size: 0.85rem;
    opacity: 0.75;
  }

  .sidebar__foot {
    margin-top: auto;
    display: grid;
    gap: 0.55rem;
    padding: 0 0.35rem;
    font-size: 0.75rem;
    opacity: 0.7;
  }

  .sidebar__foot p {
    margin: 0;
    opacity: 0.8;
  }

  .sidebar__logout {
    justify-self: start;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    cursor: pointer;
    opacity: 0.85;
  }

  .sidebar__logout:hover {
    opacity: 1;
  }

  @keyframes sidebar-in {
    from {
      opacity: 0;
      transform: translateX(-12px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes mark-pulse {
    0%,
    100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.08);
    }
  }

  @media (max-width: 900px) {
    .sidebar {
      display: none !important;
    }
  }
</style>
