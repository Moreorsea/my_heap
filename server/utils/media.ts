export const mediaWithTags = {
  include: {
    tags: {
      include: {
        tag: true,
      },
      orderBy: {
        tag: { name: 'asc' as const },
      },
    },
  },
}
