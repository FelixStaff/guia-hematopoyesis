import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GLOSSARY } from '../../content/glossary'
import { MODULES, displayNum } from '../../content/modules'

interface Item { kind: string; title: string; sub: string; to: string; hay: string }

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

const INDEX: Item[] = [
  ...MODULES.map((m) => ({ kind: 'Módulo', title: `${displayNum(m)}. ${m.title}`, sub: m.subtitle, to: `/m/${m.slug}`, hay: norm(`${m.title} ${m.subtitle}`) })),
  ...MODULES.flatMap((m) => m.sections.map((s) => ({ kind: 'Sección', title: s.title, sub: `Módulo ${displayNum(m)} · ${m.short}`, to: `/m/${m.slug}#${s.id}`, hay: norm(`${s.title} ${m.short}`) }))),
  ...GLOSSARY.map((g) => ({ kind: 'Glosario', title: g.term + (g.full ? ` — ${g.full}` : ''), sub: g.def, to: `/glosario#${g.id}`, hay: norm(`${g.term} ${g.full ?? ''} ${(g.aliases ?? []).join(' ')} ${g.def}`) })),
  { kind: 'Página', title: 'Mapa general', sub: 'Todo el capítulo en un diagrama', to: '/mapa', hay: 'mapa general conceptual' },
  { kind: 'Página', title: 'Tarjetas de repaso', sub: 'Repetición espaciada (Leitner)', to: '/repaso', hay: 'tarjetas flashcards repaso leitner' },
  { kind: 'Página', title: 'Examen de práctica', sub: 'Preguntas de todos los módulos', to: '/examen', hay: 'examen practica preguntas quiz' },
  { kind: 'Página', title: 'Fuentes y referencias', sub: 'Todas las fuentes externas consultadas', to: '/fuentes', hay: 'fuentes referencias bibliografia citas' },
  { kind: 'Página', title: 'Galería de figuras', sub: 'Las 13 figuras y la tabla del PDF', to: '/figuras', hay: 'figuras galeria imagenes micrografias' },
]

export function SearchPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const nav = useNavigate()
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => input.current?.focus(), [])

  const results = useMemo(() => {
    const nq = norm(q.trim())
    if (!nq) return INDEX.filter((i) => i.kind === 'Módulo')
    const terms = nq.split(/\s+/)
    return INDEX
      .map((i) => {
        const t = norm(i.title)
        let score = 0
        for (const w of terms) {
          if (!i.hay.includes(w) && !t.includes(w)) return null
          if (t.startsWith(w)) score += 10
          else if (t.includes(w)) score += 5
          else score += 1
        }
        if (i.kind === 'Glosario') score += 1
        return { i, score }
      })
      .filter((x): x is { i: Item; score: number } => !!x)
      .sort((a, b) => b.score - a.score)
      .slice(0, 40)
      .map((x) => x.i)
  }, [q])

  const go = (it: Item) => { nav(it.to); onClose() }

  return (
    <div className="palette-bg" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          placeholder="Busca: UFC-GEMM, reticulocito, endomitosis, EPO…"
          onChange={(e) => { setQ(e.target.value); setSel(0) }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)) }
            if (e.key === 'Enter' && results[sel]) go(results[sel])
          }}
        />
        <div className="palette-list">
          {results.length === 0 && <div className="muted small" style={{ padding: 14 }}>Sin resultados.</div>}
          {results.map((r, i) => (
            <div key={r.kind + r.to + r.title} className={`palette-item ${i === sel ? 'sel' : ''}`} onMouseEnter={() => setSel(i)} onClick={() => go(r)}>
              <span className="pi-kind">{r.kind}</span>
              <div>
                <div className="pi-title">{r.title}</div>
                <div className="pi-sub">{r.sub.length > 140 ? r.sub.slice(0, 140) + '…' : r.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
