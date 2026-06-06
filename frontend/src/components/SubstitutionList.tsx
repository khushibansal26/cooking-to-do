import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionCard } from './SectionCard'
import type { Substitution } from '../types'

export function SubstitutionList({ substitutions }: { substitutions: Substitution[] }) {
  return (
    <SectionCard title="Smart Swaps" icon="🔄" delay={0.15}>
      <div className="space-y-3">
        {substitutions.map((sub, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.07 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100"
          >
            <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
              <span className="text-xs font-medium text-stone-500 bg-stone-200 px-2 py-0.5 rounded-full max-w-[80px] truncate">{sub.original}</span>
              <ArrowRight size={12} className="text-stone-400 flex-shrink-0" />
              <span className="text-xs font-semibold text-sage-700 bg-sage-100 px-2 py-0.5 rounded-full max-w-[80px] truncate">{sub.substitute}</span>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">{sub.reason}</p>
          </motion.div>
        ))}
      </div>
    </SectionCard>
  )
}
