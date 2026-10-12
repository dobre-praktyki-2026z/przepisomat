import { seedDatabase } from './seed.ts'

const inserted = seedDatabase()

if (inserted === 0) {
  console.log('Database already contains recipes; nothing to seed.')
} else {
  console.log(`Seeded ${inserted} recipes.`)
}
