import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionCard } from './SectionCard'
import { CATEGORY_COLORS, formatCurrency } from '../utils'
import type { GroceryItem } from '../types'

interface GroceryListProps {
  items: GroceryItem[]
}

const CATEGORIES = ['All', 'Vegetables', 'Dairy', 'Grains', 'Protein', 'Spices', 'Other']

export function GroceryList({ items }: GroceryListProps) {
  const [filter, setFilter] = useState('All')
  const [checked, setChecked] = useState<Set<number>>(new Set())

  const visible = filter === 'All' ? items : items.filter((i) => i.category === filter)
  const total = items.reduce((s, i) => s + i.est_cost, 0)

  const toggle = (idx: number) =>
    setChecked((prev) => { const n = new Set(prev); n.has(idx) ? n.delete(idx) : n.add(idx); return n })

  return (
    <SectionCard title="Grocery List" icon="🛒" delay={0.1}>
      {/* Filter chips */}
      <div className="flex gap-1.5 flex-wrap mb-4">
        {CATEGORIES.filter((c) => c === 'All' || items.some((i) => i.category === c)).map((cat) => (
          <button key={cat} onClick={() => setFilter(cat)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
              filter === cat ? 'bg-sage-600 text-white border-sage-600' : 'border-stone-200 text-stone-500 hover:border-sage-400'
            }`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {visible.map((item, i) => {
          const realIdx = items.indexOf(item)
          const done = checked.has(realIdx)
          return (
            <motion.button
              key={`${item.item}-${i}`}
              type="button"
              onClick={() => toggle(realIdx)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                done ? 'bg-stone-50 border-stone-100 opacity-50' : 'bg-white border-stone-100 hover:border-sage-300'
              }`}
            >
              <div className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-all ${
                done ? 'bg-sage-500 border-sage-500' : 'border-stone-300'
              }`}>
                {done && <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>}
              </div>
              <div className="flex-1 min-w-0">
                <span className={`text-sm font-medium text-stone-800 ${done ? 'line-through' : ''}`}>{item.item}</span>
                <span className="text-xs text-stone-400 ml-2">{item.qty}</span>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[item.category] ?? 'bg-gray-100 text-gray-700'}`}>
                {item.category}
              </span>
              <span className="text-sm font-semibold text-stone-600 flex-shrink-0">{formatCurrency(item.est_cost)}</span>
            </motion.button>
          )
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-stone-100 flex justify-between items-center">
        <span className="text-xs text-stone-400">{checked.size}/{items.length} items checked off</span>
        <span className="font-semibold text-stone-800">Total: {formatCurrency(total)}</span>
      </div>
    </SectionCard>
  )
}
