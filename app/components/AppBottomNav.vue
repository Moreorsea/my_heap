<template>
  <nav class="bottom-nav" aria-label="Разделы">
    <NuxtLink
      v-for="link in navLinks"
      :key="link.to"
      :to="link.to"
      class="bottom-nav__link"
      active-class="bottom-nav__link--active"
      :aria-label="link.label"
      :title="link.label"
    >
      <NavIcon :name="link.icon" />
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
  import { navLinks } from '~/utils/nav'
</script>

<style scoped>
  .bottom-nav {
    display: none;
  }

  @media (max-width: 900px) {
    .bottom-nav {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 40;
      display: flex;
      align-items: stretch;
      justify-content: space-around;
      gap: 0.15rem;
      min-height: 3.5rem;
      padding: 0.35rem 0.4rem calc(0.35rem + env(safe-area-inset-bottom));
      background: var(--sidebar);
      border-top: 1px solid var(--sidebar-edge);
      box-shadow: 0 -8px 28px rgb(14 18 24 / 18%);
    }

    .bottom-nav__link {
      display: inline-flex;
      flex: 1;
      align-items: center;
      justify-content: center;
      min-height: 2.75rem;
      border-radius: 12px;
      color: var(--sidebar-text);
      transition:
        color 0.2s var(--ease),
        background 0.2s var(--ease);
    }

    .bottom-nav__link:hover,
    .bottom-nav__link--active {
      color: var(--sidebar-active);
    }

    .bottom-nav__link--active {
      background: rgb(31 138 122 / 18%);
    }
  }
</style>
