import { PrismaClient } from '@prisma/client'
import { runSeed } from '../server/utils/run-seed'

const prisma = new PrismaClient()
const force = process.argv.includes('--force') || process.env.SEED_FORCE === '1'

async function main() {
  const result = await runSeed(prisma, { force })

  if (!result.seeded) {
    console.log(
      'Seed skipped: database already has data. Use `pnpm db:seed -- --force` to wipe and reseed.',
    )
    return
  }

  console.log(`Seed completed (${result.reason}).`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
