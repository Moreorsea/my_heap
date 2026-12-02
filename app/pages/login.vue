<template>
  <div class="login">
    <div class="login__card">
      <p class="login__brand">my_heap</p>
      <h1 class="login__title">Вход</h1>
      <p class="login__hint">
        Личный архив на Supabase. Создайте аккаунт один раз, затем отключите публичную регистрацию в
        панели Supabase.
      </p>

      <form class="login__form" @submit.prevent="onSubmit">
        <FieldInput v-model="email" label="Email" type="email" required autocomplete="username" />
        <FieldInput
          v-model="password"
          label="Пароль"
          type="password"
          revealable
          required
          autocomplete="current-password"
        />
        <p v-if="error" class="login__error">{{ error }}</p>
        <div class="login__actions">
          <UiButton type="submit" :disabled="loading">{{
            mode === 'in' ? 'Войти' : 'Создать аккаунт'
          }}</UiButton>
          <UiButton type="button" variant="ghost" :disabled="loading" @click="toggleMode">
            {{ mode === 'in' ? 'Регистрация' : 'У меня уже есть аккаунт' }}
          </UiButton>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
  definePageMeta({
    layout: false,
  })

  const email = ref('')
  const password = ref('')
  const error = ref('')
  const mode = ref<'in' | 'up'>('in')
  const { signIn, signUp, loading, session, refreshSession } = useAuth()

  onMounted(async () => {
    try {
      await refreshSession()
      if (session.value) await navigateTo('/watchlist')
    } catch {
      // stay on login
    }
  })

  function toggleMode() {
    mode.value = mode.value === 'in' ? 'up' : 'in'
    error.value = ''
  }

  async function onSubmit() {
    error.value = ''
    try {
      if (mode.value === 'in') await signIn(email.value.trim(), password.value)
      else await signUp(email.value.trim(), password.value)
      await navigateTo('/watchlist')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Не удалось войти'
    }
  }
</script>

<style scoped>
  .login {
    min-height: 100vh;
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding: 1.5rem;
    background:
      radial-gradient(circle at top right, rgb(31 138 122 / 18%), transparent 42%),
      var(--bg, #0f1412);
  }

  .login__card {
    width: min(100%, 26rem);
    display: grid;
    gap: 0.85rem;
    padding: 1.75rem 1.5rem;
    border: 1px solid rgb(255 255 255 / 10%);
    border-radius: 1rem;
    background: rgb(255 255 255 / 3%);
  }

  .login__brand {
    margin: 0;
    font-family: "Bricolage Grotesque", sans-serif;
    font-weight: 700;
    letter-spacing: -0.03em;
  }

  .login__title {
    margin: 0;
    font-size: 1.6rem;
  }

  .login__hint {
    margin: 0;
    color: var(--text-muted, #9aa69f);
    line-height: 1.45;
    font-size: 0.95rem;
  }

  .login__form {
    display: grid;
    gap: 0.85rem;
  }

  .login__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .login__error {
    margin: 0;
    color: #ff8f8f;
  }
</style>
