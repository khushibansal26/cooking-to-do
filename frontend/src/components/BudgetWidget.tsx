import { motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'
import { SectionCard } from './SectionCard'
import { formatCurrency, pct } from '../utils'
import type { Budget } from '../types'

interface BudgetWidgetProps {
  budget: Budget
  userBudget: number
}

const BAR_COLORS: Record<string, string> = {
  breakfast: 'bg-amber-400',
  lunch:     'bg-sage-500',
  dinner:    'bg-indigo-400',
}

export function BudgetWidget({ budget, userBudget }: BudgetWidgetProps) {
  const totalPct = pct(budget.estimated_total, userBudget)
  const isOver = budget.estimated_total > userBudget

  return (
    <SectionCard title="Budget Feasibility" icon="💰" delay={0.2}>
      {/* Main bar */}
      <div className="mb-5">
        <div className="flex justify-between items-end mb-1.5">
          <span className="text-sm text-stone-500">Estimated spend</span>
          <span className={`text-base font-bold ${isOver ? 'text-clay-600' : 'text-sage-600'}`}>
            {formatCurrency(budget.estimated_total)} / {formatCurrency(userBudget)}
          </span>
        </div>
        <div className="h-3 rounded-full bg-stone-100 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${totalPct}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-full rounded-full ${isOver ? 'bg-clay-500' : 'bg-sage-500'}`}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            isOver ? 'bg-clay-100 text-clay-700' : 'bg-sage-100 text-sage-700'
          }`}>{budget.verdict}</span>
          <span className="text-xs text-stone-400">{totalPct}% of budget</span>
        </div>
      </div>

      {/* Breakdown bars */}
      <div className="space-y-2.5 mb-5">
        {(Object.entries(budget.breakdown) as [string, number][]).map(([meal, cost]) => (
          <div key={meal} className="flex items-center gap-3">
            <span className="w-20 text-xs text-stone-500 capitalize">{meal}</span>
            <div className="flex-1 h-2 rounded-full bg-stone-100 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct(cost, budget.estimated_total)}%` }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                className={`h-full rounded-full ${BAR_COLORS[meal] ?? 'bg-stone-400'}`}
              />
            </div>
            <span className="w-14 text-xs text-right font-medium text-stone-600">{formatCurrency(cost)}</span>
          </div>
        ))}
      </div>

      {/* Savings stat */}
      {budget.savings_possible > 0 && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-sage-50 border border-sage-100 mb-3">
          <span className="text-lg">💸</span>
          <p className="text-sm text-sage-700">
            <span className="font-semibold">Save up to {formatCurrency(budget.savings_possible)}</span> with substitutions
          </p>
        </div>
      )}

      {/* Tip */}
      {budget.tip && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-100">
          <Lightbulb size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800">{budget.tip}</p>
        </div>
      )}
    </SectionCard>
  )
}
