export function normalizeTagNames(input: unknown): string[] {
  const raw = Array.isArray(input) ? input : typeof input === 'string' ? input.split(/[,;#]+/) : []

  const names = raw
    .map((value) => String(value).trim().toLowerCase())
    .filter((value) => value.length > 0 && value.length <= 64)

  return [...new Set(names)]
}

export function tagConnectOrCreate(names: string[]) {
  return names.map((name) => ({
    where: { name },
    create: { name },
  }))
}
