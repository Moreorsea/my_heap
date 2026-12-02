export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const body = await readBody(event).catch(() => ({}))
  const force =
    query.force === '1' ||
    query.force === 'true' ||
    Boolean((body as { force?: boolean } | null)?.force)

  const result = await runSeed(prisma, { force })

  if (!result.seeded) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Database is not empty. Pass ?force=1 to wipe existing data and reseed.',
    })
  }

  setResponseStatus(event, 201)
  return { ok: true, ...result }
})
