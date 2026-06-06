import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { MealCards } from './MealCards'
import { GroceryList } from './GroceryList'
import { SubstitutionList } from './SubstitutionList'
import { BudgetWidget } from './BudgetWidget'
import { TodoChecklist } from './TodoChecklist'
import type { MealPlanResponse, MealPlanRequest } from '../types'

interface ResultsViewProps {
  plan: MealPlanResponse
  request: MealPlanRequest
  onReset: () => void
}

export function ResultsView({ plan, request, onReset }: ResultsViewProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <MealCards meals={plan.meals} />

      <div className="grid md:grid-cols-2 gap-4">
        <GroceryList items={plan.grocery_list} />
        <div className="space-y-4">
          <BudgetWidget budget={plan.budget} userBudget={request.budget} />
          <SubstitutionList substitutions={plan.substitutions} />
        </div>
      </div>

      <TodoChecklist items={plan.todo_list} prepTips={plan.prep_tips} />

      <motion.button
        type="button"
        onClick={onReset}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-stone-200 text-stone-500 text-sm font-medium hover:border-sage-400 hover:text-sage-700 transition"
      >
        <RotateCcw size={15} />
        Plan a different day
      </motion.button>
    </motion.div>
  )
}
