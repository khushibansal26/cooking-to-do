import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { ChefHat } from 'lucide-react'
import { MealForm } from './components/MealForm'
import { LoadingScreen } from './components/LoadingScreen'
import { ResultsView } from './components/ResultsView'
import { useMealPlan } from './hooks/useMealPlan'
import type { MealPlanRequest } from './types'

const STEP_TITLES: Record<string, string> = {
  form:    'What\'s cooking today?',
  loading: 'Cooking up your plan…',
  results: 'Your cooking plan',
}

export default function App() {
  const { step, plan, isLoading, generate, reset } = useMealPlan()
  const [lastRequest, setLastRequest] = useState<MealPlanRequest | null>(null)

  const handleSubmit = (req: MealPlanRequest) => {
    setLastRequest(req)
    generate(req)
  }

  return (
    <div className="min-h-screen bg-cream-100 font-sans">
      <Toaster position="top-center" toastOptions={{ className: 'font-sans text-sm' }} />

      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sage-100 opacity-40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-cream-300 opacity-50 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-10 h-10 rounded-xl bg-sage-600 flex items-center justify-center shadow-sm">
            <ChefHat size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-stone-800 leading-none">
              {STEP_TITLES[step]}
            </h1>
            <p className="text-xs text-stone-400 mt-0.5">AI-powered meal planning for your day</p>
          </div>
        </motion.header>

        {/* Step indicator */}
        {step !== 'loading' && (
          <div className="flex gap-1.5 mb-6">
            {(['form', 'results'] as const).map((s, i) => (
              <div key={s} className={`h-1 rounded-full transition-all duration-300 ${
                step === 'results' || (step === 'form' && i === 0)
                  ? 'bg-sage-500 flex-[2]'
                  : 'bg-stone-200 flex-1'
              }`} />
            ))}
          </div>
        )}

        {/* Main content */}
        <AnimatePresence mode="wait">
          {step === 'form' && (
            <motion.div key="form" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
              className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
              <MealForm onSubmit={handleSubmit} isLoading={isLoading} />
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LoadingScreen />
            </motion.div>
          )}

          {step === 'results' && plan && lastRequest && (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ResultsView plan={plan} request={lastRequest} onReset={reset} />
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center text-xs text-stone-300 mt-8">Powered by Claude · Built for PromptWars</p>
      </div>
    </div>
  )
}
