import { useState, useCallback } from 'react'

export function useChecklist(items: string[]) {
  const [checked, setChecked] = useState<Set<number>>(new Set())

  const toggle = useCallback((idx: number) => {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(idx) ? next.delete(idx) : next.add(idx)
      return next
    })
  }, [])

  const reset = useCallback(() => setChecked(new Set()), [])

  const progress = items.length > 0 ? Math.round((checked.size / items.length) * 100) : 0

  return { checked, toggle, reset, progress }
}
