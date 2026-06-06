import { useState } from 'react'
import { mealPlanService } from '../services/api'
import type { MealPlanRequest, MealPlanResponse, Step } from '../types'
import toast from 'react-hot-toast'

export function useMealPlan() {
  const [step, setStep] = useState<Step>('form')
  const [plan, setPlan] = useState<MealPlanResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const generate = async (req: MealPlanRequest) => {
    setIsLoading(true)
    setStep('loading')
    try {
      const result = await mealPlanService.generate(req)
      setPlan(result)
      setStep('results')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to generate plan')
      setStep('form')
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    setPlan(null)
    setStep('form')
  }

  return { step, plan, isLoading, generate, reset }
}
