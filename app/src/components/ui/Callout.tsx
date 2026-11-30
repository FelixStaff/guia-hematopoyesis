import type { ReactNode } from 'react'
import { AlertTriangle, BookOpen, Code2, GraduationCap, Library, Lightbulb, PawPrint, Sparkles } from 'lucide-react'

type Kind = 'concept' | 'analogy' | 'extra' | 'warning' | 'key' | 'exam' | 'ampliacion' | 'veterinaria'

const META: Record<Kind, { title: string; icon: ReactNode }> = {
  concept: { title: 'Concepto', icon: <BookOpen size={20} /> },
  analogy: { title: 'Analogía para programadores', icon: <Code2 size={20} /> },
  extra: { title: 'Dato extra (fuera del PDF)', icon: <Sparkles size={20} /> },
  warning: { title: 'Ojo', icon: <AlertTriangle size={20} /> },
  key: { title: 'Idea clave', icon: <Lightbulb size={20} /> },
  exam: { title: 'Para el examen', icon: <GraduationCap size={20} /> },
  ampliacion: { title: 'Ampliación (fuentes externas)', icon: <Library size={20} /> },
  veterinaria: { title: 'En veterinaria', icon: <PawPrint size={20} /> },
}

export function Callout({ kind, title, children }: { kind: Kind; title?: string; children: ReactNode }) {
  const m = META[kind]
  return (
    <aside className={`callout ${kind}`}>
      <div className="callout-icon">{m.icon}</div>
      <div className="callout-title">{title ?? m.title}</div>
      <div className="callout-body">{children}</div>
    </aside>
  )
}

/** Cita textual del capítulo original */
export function PdfQuote({ children, page }: { children: ReactNode; page: number | string }) {
  return (
    <blockquote className="pdf-quote">
      {children}
      <cite>Texto original del capítulo, pág. {page}</cite>
    </blockquote>
  )
}
