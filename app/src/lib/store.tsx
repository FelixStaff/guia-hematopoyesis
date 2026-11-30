import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

// Estado persistente en localStorage: progreso, puntuaciones, cajas Leitner, tema.

interface Persisted {
  done: number[]                       // módulos completados
  quiz: Record<string, { score: number; total: number }> // por id de quiz
  leitner: Record<string, number>      // id de tarjeta → caja (0..4)
  theme: 'light' | 'dark'
}

const KEY = 'hemato-guia-v1'

function load(): Persisted {
  const dflt: Persisted = {
    done: [], quiz: {}, leitner: {},
    theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  }
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return dflt
    return { ...dflt, ...JSON.parse(raw) }
  } catch {
    return dflt
  }
}

interface Store extends Persisted {
  toggleDone: (n: number) => void
  setDone: (n: number, v: boolean) => void
  saveQuiz: (id: string, score: number, total: number) => void
  setBox: (cardId: string, box: number) => void
  resetLeitner: () => void
  toggleTheme: () => void
  resetAll: () => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<Persisted>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(s))
    document.documentElement.dataset.theme = s.theme
  }, [s])

  const setDone = useCallback((n: number, v: boolean) =>
    setS((p) => ({ ...p, done: v ? [...new Set([...p.done, n])] : p.done.filter((x) => x !== n) })), [])
  const toggleDone = useCallback((n: number) =>
    setS((p) => ({ ...p, done: p.done.includes(n) ? p.done.filter((x) => x !== n) : [...p.done, n] })), [])
  const saveQuiz = useCallback((id: string, score: number, total: number) =>
    setS((p) => ({ ...p, quiz: { ...p.quiz, [id]: { score, total } } })), [])
  const setBox = useCallback((cardId: string, box: number) =>
    setS((p) => ({ ...p, leitner: { ...p.leitner, [cardId]: box } })), [])
  const resetLeitner = useCallback(() => setS((p) => ({ ...p, leitner: {} })), [])
  const toggleTheme = useCallback(() => setS((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' })), [])
  const resetAll = useCallback(() => setS((p) => ({ ...p, done: [], quiz: {}, leitner: {} })), [])

  const value = useMemo(
    () => ({ ...s, toggleDone, setDone, saveQuiz, setBox, resetLeitner, toggleTheme, resetAll }),
    [s, toggleDone, setDone, saveQuiz, setBox, resetLeitner, toggleTheme, resetAll],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useStore fuera de StoreProvider')
  return c
}
