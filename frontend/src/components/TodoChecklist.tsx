import { motion, AnimatePresence } from 'framer-motion'
import { SectionCard } from './SectionCard'
import { useChecklist } from '../hooks/useChecklist'

interface TodoChecklistProps {
  items: string[]
  prepTips: string[]
}

function ProgressRing({ pct }: { pct: number }) {
  const r = 20, circ = 2 * Math.PI * r
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" className="flex-shrink-0">
      <circle cx="24" cy="24" r={r} fill="none" stroke="#e7e5e4" strokeWidth="3.5" />
      <motion.circle cx="24" cy="24" r={r} fill="none" stroke="#4d7a4a" strokeWidth="3.5"
        strokeLinecap="round" strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: circ - (circ * pct) / 100 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ transformOrigin: 'center', rotate: '-90deg' }} />
      <text x="24" y="28" textAnchor="middle" className="fill-stone-700 font-semibold" fontSize="11">{pct}%</text>
    </svg>
  )
}

export function TodoChecklist({ items, prepTips }: TodoChecklistProps) {
  const { checked, toggle, progress } = useChecklist(items)

  return (
    <SectionCard title="Cooking To-Do List" icon="✅" delay={0.25}>
      {/* Progress header */}
      <div className="flex items-center gap-4 mb-4 p-3 rounded-xl bg-stone-50 border border-stone-100">
        <ProgressRing pct={progress} />
        <div>
          <p className="text-sm font-semibold text-stone-700">{checked.size} of {items.length} done</p>
          <p className="text-xs text-stone-400 mt-0.5">
            {progress === 100 ? '🎉 All done! Enjoy your meals.' : 'Tap items to check them off'}
          </p>
        </div>
      </div>

      {/* Tasks */}
      <div className="space-y-2 mb-5">
        <AnimatePresence>
          {items.map((item, i) => {
            const done = checked.has(i)
            return (
              <motion.button
                key={i} type="button" onClick={() => toggle(i)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all group ${
                  done ? 'bg-stone-50 border-stone-100' : 'bg-white border-stone-100 hover:border-sage-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                  done ? 'bg-sage-500 border-sage-500' : 'border-stone-300 group-hover:border-sage-400'
                }`}>
                  {done && (
                    <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10">
                      <path d="M1.5 5l3 3 4-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  )}
                </div>
                <span className={`text-sm text-stone-700 leading-relaxed ${done ? 'line-through text-stone-400' : ''}`}>{item}</span>
              </motion.button>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Prep tips */}
      {prepTips.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">Pro tips</p>
          <div className="space-y-1.5">
            {prepTips.map((tip, i) => (
              <div key={i} className="flex gap-2 items-start text-xs text-stone-500">
                <span className="text-sage-500 flex-shrink-0 font-bold mt-0.5">→</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionCard>
  )
}
