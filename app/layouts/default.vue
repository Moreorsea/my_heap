<template>
  <div class="shell">
    <AppSidebar :counts="counts" />
    <div class="shell__main">
      <div class="shell__glow" aria-hidden="true" />
      <main class="shell__content">
        <div v-if="loading && !ready" class="state">Загрузка…</div>
        <div v-else-if="error" class="state state--error">
          <p>{{ error }}</p>
          <p class="state__hint">
            Проверьте Supabase: URL/anon key в
            <code>.env</code>, миграции и RLS (<code>supabase/rls.sql</code>), что вы вошли в
            аккаунт.
          </p>
          <div class="state__actions">
            <UiButton @click="() => refresh()">Повторить</UiButton>
            <UiButton variant="ghost" @click="onSeed">Засеять демо</UiButton>
          </div>
        </div>
        <slot v-else />
      </main>
    </div>
    <AppBottomNav />
  </div>
</template>

<script setup lang="ts">
  const { counts, ready, loading, error, refresh, seedDemo } = useHeap()

  async function onSeed() {
    await seedDemo()
  }
</script>

<style scoped>
  .shell {
    display: grid;
    grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
    min-height: 100vh;
    min-height: 100dvh;
  }

  .shell__main {
    position: relative;
    min-width: 0;
  }

  .shell__glow {
    pointer-events: none;
    position: absolute;
    inset: 0 0 auto auto;
    width: min(520px, 55vw);
    height: 280px;
    background: radial-gradient(circle at top right, rgb(31 138 122 / 18%), transparent 70%);
    animation: glow-drift 10s var(--ease) infinite alternate;
  }

  .shell__content {
    position: relative;
    z-index: 1;
    padding: 2rem 2.25rem 3rem;
    padding-top: calc(2rem + env(safe-area-inset-top));
    padding-bottom: calc(3rem + env(safe-area-inset-bottom));
    max-width: 1100px;
  }

  .state {
    padding: 2rem 1rem;
    color: var(--text-muted);
  }

  .state--error {
    display: grid;
    gap: 0.75rem;
    max-width: 36rem;
    color: var(--text);
  }

  .state__hint {
    margin: 0;
    color: var(--text-muted);
    line-height: 1.5;
  }

  .state__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  code {
    font-size: 0.9em;
  }

  @keyframes glow-drift {
    from {
      opacity: 0.7;
      transform: translate3d(0, 0, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(-24px, 12px, 0);
    }
  }

  @media (max-width: 900px) {
    .shell {
      grid-template-columns: 1fr;
    }

    .shell__content {
      padding: 1.25rem 1rem;
      padding-top: calc(1.25rem + env(safe-area-inset-top));
      padding-bottom: calc(5.25rem + env(safe-area-inset-bottom));
    }
  }
</style>
