import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let browserClient: SupabaseClient | null = null

export function useSupabaseClient() {
  const config = useRuntimeConfig()
  const url = String(config.public.supabaseUrl || '')
  const key = String(config.public.supabaseAnonKey || '')

  if (!url || !key) {
    throw new Error('Задайте NUXT_PUBLIC_SUPABASE_URL и NUXT_PUBLIC_SUPABASE_ANON_KEY в .env')
  }

  if (import.meta.server) {
    return createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  }

  if (!browserClient) {
    browserClient = createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  }

  return browserClient
}

export function supabaseErrorMessage(err: unknown, fallback = 'Ошибка Supabase') {
  if (err && typeof err === 'object' && 'message' in err) {
    return String((err as { message?: string }).message || fallback)
  }
  return fallback
}
