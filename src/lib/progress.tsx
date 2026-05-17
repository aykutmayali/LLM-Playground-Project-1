import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { getAllPageIds } from "./navigation"

interface ProgressContextValue {
  completedPages: Set<string>
  togglePage: (id: string) => void
  isCompleted: (id: string) => boolean
  progressPercent: number
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedPages, setCompletedPages] = useState<Set<string>>(new Set())
  const allPages = getAllPageIds()

  const togglePage = useCallback((id: string) => {
    setCompletedPages((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const isCompleted = useCallback(
    (id: string) => completedPages.has(id),
    [completedPages]
  )

  const progressPercent = allPages.length > 0
    ? Math.round((completedPages.size / allPages.length) * 100)
    : 0

  return (
    <ProgressContext.Provider value={{ completedPages, togglePage, isCompleted, progressPercent }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider")
  return ctx
}
