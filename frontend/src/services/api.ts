import axios from 'axios'
import type { MealPlanRequest, MealPlanResponse } from '../types'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.detail ?? err.message ?? 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

export const mealPlanService = {
  generate: (data: MealPlanRequest): Promise<MealPlanResponse> =>
    api.post<MealPlanResponse>('/meal-plan', data).then((r) => r.data),
}
