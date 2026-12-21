import { randomUUID } from 'node:crypto'
import { db } from './connection.ts'
import { initSchema } from './schema.ts'
import { seedRecipes } from './seed-data.ts'

export function seedDatabase(): number {
  initSchema()

  const row = db
    .prepare('SELECT COUNT(*) AS count FROM recipes')
    .get() as unknown as {
    count: number
  }
  if (row.count > 0) {
    return 0
  }

  const insert = db.prepare(`
    INSERT INTO recipes
      (id, title, description, image, ingredients, steps, prep_time, servings, favorite, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const now = new Date().toISOString()

  for (const recipe of seedRecipes) {
    insert.run(
      randomUUID(),
      recipe.title,
      recipe.description,
      recipe.image,
      JSON.stringify(recipe.ingredients),
      JSON.stringify(recipe.steps),
      recipe.prepTime,
      recipe.servings,
      recipe.favorite ? 1 : 0,
      now,
      now,
    )
  }

  return seedRecipes.length
}
