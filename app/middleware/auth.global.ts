export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  if (to.path === '/login') return

  const { session, ready, refreshSession } = useAuth()
  if (!ready.value) {
    try {
      await refreshSession()
    } catch {
      return navigateTo('/login')
    }
  }

  if (!session.value) {
    return navigateTo('/login')
  }
})
