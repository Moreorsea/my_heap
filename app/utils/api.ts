export function apiUrl(path: string) {
  const config = useRuntimeConfig()
  const base = String(config.public.apiBase || '').replace(/\/$/, '')
  return `${base}${path}`
}

export function apiFetch<T>(path: string, opts?: Parameters<typeof $fetch<T>>[1]) {
  return $fetch<T>(apiUrl(path), opts)
}
