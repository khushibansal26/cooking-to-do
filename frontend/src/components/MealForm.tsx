import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChefHat, Users, Wallet, Leaf } from 'lucide-react'
import { Tag } from './Tag'
import { DIET_OPTIONS, CUISINE_OPTIONS } from '../utils'
import type { MealPlanRequest, DietType, CuisineType } from '../types'

interface MealFormProps {
  onSubmit: (data: MealPlanRequest) => void
  isLoading: boolean
}

const STAGGER = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const ITEM = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }

const FieldLabel = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <label className="flex items-center gap-1.5 text-sm font-medium text-stone-600 mb-2">
    {icon}
    {children}
  </label>
)

export function MealForm({ onSubmit, isLoading }: MealFormProps) {
  const [dayDesc, setDayDesc] = useState('')
  const [people, setPeople] = useState(2)
  const [budget, setBudget] = useState(500)
  const [diet, setDiet] = useState<DietType[]>([])
  const [cuisine, setCuisine] = useState<CuisineType>('Indian')
  const [pantry, setPantry] = useState('')

  const toggleDiet = (val: DietType) =>
    setDiet((prev) => prev.includes(val) ? prev.filter((d) => d !== val) : [...prev, val])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ day_description: dayDesc || 'Regular weekday', people, budget, diet, cuisine, pantry_items: pantry })
  }

  return (
    <motion.form
      variants={STAGGER}
      initial="hidden"
      animate="show"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Day description */}
      <motion.div variants={ITEM}>
        <FieldLabel icon="📅">How's your day looking?</FieldLabel>
        <textarea
          value={dayDesc}
          onChange={(e) => setDayDesc(e.target.value)}
          placeholder="e.g. Busy WFH day, gym at 6pm, need something quick for lunch…"
          rows={3}
          maxLength={500}
          className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition resize-none"
        />
      </motion.div>

      {/* People & Budget */}
      <motion.div variants={ITEM} className="grid grid-cols-2 gap-4">
        <div>
          <FieldLabel icon={<Users size={14} />}>People eating</FieldLabel>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))}
              className="w-9 h-9 rounded-lg border border-stone-200 text-stone-600 hover:border-sage-400 hover:text-sage-700 transition text-lg font-medium flex items-center justify-center">−</button>
            <span className="w-8 text-center font-semibold text-stone-800">{people}</span>
            <button type="button" onClick={() => setPeople((p) => Math.min(10, p + 1))}
              className="w-9 h-9 rounded-lg border border-stone-200 text-stone-600 hover:border-sage-400 hover:text-sage-700 transition text-lg font-medium flex items-center justify-center">+</button>
          </div>
        </div>
        <div>
          <FieldLabel icon={<Wallet size={14} />}>Daily budget (₹)</FieldLabel>
          <input
            type="number" value={budget} min={50} max={5000} step={50}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition"
          />
        </div>
      </motion.div>

      {/* Diet */}
      <motion.div variants={ITEM}>
        <FieldLabel icon={<Leaf size={14} />}>Diet preferences</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {DIET_OPTIONS.map((o) => (
            <Tag key={o.value} label={o.label} emoji={o.emoji}
              selected={diet.includes(o.value as DietType)}
              onClick={() => toggleDiet(o.value as DietType)} />
          ))}
        </div>
      </motion.div>

      {/* Cuisine */}
      <motion.div variants={ITEM}>
        <FieldLabel icon="🍽️">Cuisine vibe</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {CUISINE_OPTIONS.map((o) => (
            <Tag key={o.value} label={o.label} emoji={o.emoji}
              selected={cuisine === o.value}
              onClick={() => setCuisine(o.value as CuisineType)} />
          ))}
        </div>
      </motion.div>

      {/* Pantry */}
      <motion.div variants={ITEM}>
        <FieldLabel icon="🧺">Pantry staples you already have</FieldLabel>
        <input
          type="text" value={pantry}
          onChange={(e) => setPantry(e.target.value)}
          placeholder="e.g. rice, dal, onions, tomatoes, eggs…"
          maxLength={300}
          className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:border-transparent transition"
        />
      </motion.div>

      {/* Submit */}
      <motion.div variants={ITEM}>
        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-sage-600 text-white font-semibold text-base hover:bg-sage-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
        >
          <ChefHat size={18} />
          Generate my cooking plan
        </motion.button>
      </motion.div>
    </motion.form>
  )
}
