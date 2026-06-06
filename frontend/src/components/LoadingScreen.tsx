import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const MESSAGES = [
  'Crafting your perfect meal plan…',
  'Checking market prices in your city…',
  'Finding smart ingredient swaps…',
  'Building your grocery list…',
  'Adding pro kitchen tips…',
]

export function LoadingScreen() {
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setMsgIdx((i) => (i + 1) % MESSAGES.length), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-8">
      {/* Animated pot */}
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
        className="text-7xl select-none">🫕</motion.div>

      {/* Shimmer bar */}
      <div className="w-48 h-1.5 rounded-full bg-stone-100 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-sage-300 via-sage-500 to-sage-300 rounded-full"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
        />
      </div>

      {/* Cycling message */}
      <AnimatePresence mode="wait">
        <motion.p
          key={msgIdx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-stone-500 text-sm font-medium text-center"
        >
          {MESSAGES[msgIdx]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
