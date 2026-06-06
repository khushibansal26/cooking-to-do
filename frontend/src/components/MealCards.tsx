import { motion } from 'framer-motion'
import { Clock, Flame } from 'lucide-react'
import { MEAL_META } from '../utils'
import type { MealPlanResponse } from '../types'
import { SectionCard } from './SectionCard'

interface MealCardsProps {
  meals: MealPlanResponse['meals']
}

export function MealCards({ meals }: MealCardsProps) {
  return (
    <SectionCard title="Today's Meal Plan" icon="🍽️" delay={0.05}>
      <div className="grid gap-3">
        {(Object.entries(meals) as [string, MealPlanResponse['meals']['breakfast']][]).map(([key, meal], i) => {
          const meta = MEAL_META[key]
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className={`rounded-xl bg-gradient-to-r ${meta.gradient} border border-stone-100 p-4 flex gap-4 items-start`}
            >
              <span className="text-3xl mt-0.5 select-none">{meta.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-0.5">{meta.label}</p>
                <p className="font-display font-semibold text-stone-800 text-base truncate">{meal.name}</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">{meal.recipe_hint}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-stone-500">
                    <Clock size={11} />{meal.time}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-stone-500">
                    <Flame size={11} />{meal.cal}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </SectionCard>
  )
}
