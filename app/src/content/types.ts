import type { ReactNode } from 'react'

export interface QuizQuestion {
  q: ReactNode
  options: ReactNode[]
  /** índice de la opción correcta */
  answer: number
  explain: ReactNode
}

export interface Flashcard {
  id: string
  front: string
  back: string
  module: number
}

/** Datos de repaso de un módulo: se colocan en src/content/modules/mXX.ts */
export interface ModuleReview {
  module: number
  quiz: QuizQuestion[]
  cards: Flashcard[]
}

/** Fuente externa consultada para verificar o ampliar un módulo (src/content/sources/mXX.ts). */
export interface Source {
  /** id corto y único dentro del módulo, p. ej. 'usask-anemia' */
  id: string
  /** cita breve: «Autor/Institución (año)» */
  cite: string
  title: string
  url: string
  /** tipo de fuente: libro abierto, revisión, manual veterinario, etc. */
  kind: 'libro abierto' | 'artículo de revisión' | 'artículo original' | 'manual' | 'material universitario' | 'base de datos' | 'otro'
  /** para qué se usó en la guía */
  note?: string
}
