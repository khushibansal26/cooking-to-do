export type DietType = 'vegetarian' | 'vegan' | 'non-vegetarian' | 'jain' | 'gluten-free' | 'low-carb'
export type CuisineType = 'Indian' | 'Continental' | 'Chinese' | 'Mediterranean' | 'Mix'

export interface MealPlanRequest {
  day_description: string
  people: number
  budget: number
  diet: DietType[]
  cuisine: CuisineType
  pantry_items: string
}

export interface Meal {
  name: string
  time: string
  cal: string
  recipe_hint: string
}

export interface GroceryItem {
  item: string
  qty: string
  est_cost: number
  category: string
}

export interface Substitution {
  original: string
  substitute: string
  reason: string
}

export interface Budget {
  estimated_total: number
  breakdown: { breakfast: number; lunch: number; dinner: number }
  verdict: string
  tip: string
  savings_possible: number
}

export interface MealPlanResponse {
  meals: { breakfast: Meal; lunch: Meal; dinner: Meal }
  grocery_list: GroceryItem[]
  substitutions: Substitution[]
  budget: Budget
  todo_list: string[]
  prep_tips: string[]
}

export type Step = 'form' | 'loading' | 'results'
