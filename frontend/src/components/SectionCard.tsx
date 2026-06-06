import { motion } from 'framer-motion'
import { cn } from '../utils'
import type { ReactNode } from 'react'

interface SectionCardProps {
  title: string
  icon: ReactNode
  children: ReactNode
  delay?: number
  className?: string
}

export function SectionCard({ title, icon, children, delay = 0, className }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn('bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden', className)}
    >
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-stone-100">
        <span className="text-xl">{icon}</span>
        <h2 className="font-display text-lg font-semibold text-stone-800">{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </motion.div>
  )
}
