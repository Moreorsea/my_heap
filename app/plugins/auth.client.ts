export default defineNuxtPlugin(() => {
  const { watchAuth, refreshSession } = useAuth()
  watchAuth()
  refreshSession().catch(() => {
    // not signed in yet
  })
})
