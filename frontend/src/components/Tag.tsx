import { motion } from 'framer-motion'
import { cn } from '../utils'

interface TagProps {
  label: string
  emoji?: string
  selected: boolean
  onClick: () => void
}

export function Tag({ label, emoji, selected, onClick }: TagProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium border transition-all duration-200',
        selected
          ? 'bg-sage-600 border-sage-600 text-white shadow-sm'
          : 'bg-white border-stone-200 text-stone-600 hover:border-sage-400 hover:text-sage-700'
      )}
    >
      {emoji && <span className="text-base leading-none">{emoji}</span>}
      {label}
    </motion.button>
  )
}
