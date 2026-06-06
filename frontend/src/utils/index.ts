import { clsx, type ClassValue } from 'clsx'

export const cn = (...inputs: ClassValue[]) => clsx(inputs)

export const formatCurrency = (n: number) =>
  `₹${n.toLocaleString('en-IN')}`

export const pct = (value: number, total: number) =>
  total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0

export const DIET_OPTIONS = [
  { value: 'vegetarian', label: 'Vegetarian', emoji: '🥦' },
  { value: 'vegan',      label: 'Vegan',      emoji: '🌱' },
  { value: 'non-vegetarian', label: 'Non-Veg', emoji: '🍗' },
  { value: 'jain',       label: 'Jain',        emoji: '🪷' },
  { value: 'gluten-free', label: 'Gluten-free', emoji: '🌾' },
  { value: 'low-carb',   label: 'Low-carb',   emoji: '⚖️' },
] as const

export const CUISINE_OPTIONS = [
  { value: 'Indian',        label: 'Indian',        emoji: '🫕' },
  { value: 'Continental',   label: 'Continental',   emoji: '🍝' },
  { value: 'Chinese',       label: 'Chinese',       emoji: '🥢' },
  { value: 'Mediterranean', label: 'Mediterranean', emoji: '🫒' },
  { value: 'Mix',           label: 'Mix it up',     emoji: '🌈' },
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  Vegetables: 'bg-sage-100 text-sage-800',
  Dairy:      'bg-cream-200 text-amber-800',
  Grains:     'bg-amber-100 text-amber-800',
  Protein:    'bg-clay-100 text-clay-700',
  Spices:     'bg-orange-100 text-orange-800',
  Other:      'bg-gray-100 text-gray-700',
}

export const MEAL_META: Record<string, { label: string; icon: string; gradient: string }> = {
  breakfast: { label: 'Breakfast', icon: '🌅', gradient: 'from-amber-50 to-orange-50' },
  lunch:     { label: 'Lunch',     icon: '☀️', gradient: 'from-sage-50 to-emerald-50' },
  dinner:    { label: 'Dinner',    icon: '🌙', gradient: 'from-indigo-50 to-purple-50' },
}
