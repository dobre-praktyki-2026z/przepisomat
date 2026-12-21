import { z } from 'zod'
import type { Recipe, RecipeInput } from '../types'

export const formSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(80, 'Keep it under 80 characters'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(300, 'Keep it under 300 characters'),
  image: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === '' ||
        /^data:image\//i.test(value) ||
        /^https?:\/\/.+/i.test(value),
      'Upload a file or enter a valid image URL',
    ),
  prepTime: z.coerce
    .number()
    .int('Whole minutes only')
    .positive('Must be positive')
    .max(600, 'Too long'),
  servings: z.coerce
    .number()
    .int('Whole servings only')
    .positive('Must be positive')
    .max(50, 'Too many'),
  ingredients: z.string().trim().min(1, 'Add at least one ingredient'),
  steps: z.string().trim().min(1, 'Add at least one step'),
})

export type FormState = {
  title: string
  description: string
  image: string
  prepTime: string
  servings: string
  ingredients: string
  steps: string
}

export const emptyForm: FormState = {
  title: '',
  description: '',
  image: '',
  prepTime: '30',
  servings: '4',
  ingredients: '',
  steps: '',
}

export type FormErrors = Partial<Record<keyof FormState, string>>

export function toFormState(recipe: Recipe): FormState {
  return {
    title: recipe.title,
    description: recipe.description,
    image: recipe.image,
    prepTime: String(recipe.prepTime),
    servings: String(recipe.servings),
    ingredients: recipe.ingredients.join('\n'),
    steps: recipe.steps.join('\n'),
  }
}

export function toRecipeInput(
  data: z.output<typeof formSchema>,
  favorite: boolean,
): RecipeInput {
  return {
    title: data.title,
    description: data.description,
    image: data.image,
    prepTime: data.prepTime,
    servings: data.servings,
    ingredients: splitItems(data.ingredients, /[\n,]/),
    steps: splitItems(data.steps, '\n'),
    favorite,
  }
}

export function toFormErrors(error: z.ZodError): FormErrors {
  const errors: FormErrors = {}
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof FormState | undefined
    if (key && !errors[key]) {
      errors[key] = issue.message
    }
  }
  return errors
}

function splitItems(text: string, separator: string | RegExp): string[] {
  return text
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean)
}
