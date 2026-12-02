import type { Session, User } from '@supabase/supabase-js'
import { supabaseErrorMessage, useSupabaseClient } from '~/utils/supabase'

export function useAuth() {
  const user = useState<User | null>('auth-user', () => null)
  const session = useState<Session | null>('auth-session', () => null)
  const ready = useState('auth-ready', () => false)
  const loading = useState('auth-loading', () => false)

  async function refreshSession() {
    const supabase = useSupabaseClient()
    const { data, error } = await supabase.auth.getSession()
    if (error) {
      user.value = null
      session.value = null
      throw new Error(supabaseErrorMessage(error, 'Не удалось получить сессию'))
    }
    session.value = data.session
    user.value = data.session?.user ?? null
    ready.value = true
    return data.session
  }

  async function signIn(email: string, password: string) {
    loading.value = true
    try {
      const supabase = useSupabaseClient()
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw new Error(supabaseErrorMessage(error, 'Ошибка входа'))
      session.value = data.session
      user.value = data.user
      ready.value = true
    } finally {
      loading.value = false
    }
  }

  async function signUp(email: string, password: string) {
    loading.value = true
    try {
      const supabase = useSupabaseClient()
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) throw new Error(supabaseErrorMessage(error, 'Ошибка регистрации'))
      session.value = data.session
      user.value = data.user
      ready.value = true
    } finally {
      loading.value = false
    }
  }

  async function signOut() {
    const supabase = useSupabaseClient()
    await supabase.auth.signOut()
    session.value = null
    user.value = null
    await navigateTo('/login')
  }

  function watchAuth() {
    const supabase = useSupabaseClient()
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      session.value = next
      user.value = next?.user ?? null
      ready.value = true
    })
    return () => data.subscription.unsubscribe()
  }

  return {
    user,
    session,
    ready,
    loading,
    refreshSession,
    signIn,
    signUp,
    signOut,
    watchAuth,
  }
}
