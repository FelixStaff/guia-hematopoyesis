import { createContext, useContext, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BookMarked, CheckCircle2, Circle, Clock, ExternalLink, FileText, Library } from 'lucide-react'
import { MODULES, displayNum, moduleByNum, nextModule, prevModule, type ModuleMeta } from '../../content/modules'
import type { ModuleReview, Source } from '../../content/types'
import { useStore } from '../../lib/store'
import { Quiz } from './Quiz'

// Datos de repaso de cada módulo (src/content/modules/mXX.ts → export const review)
const reviews = import.meta.glob<{ review: ModuleReview }>('../../content/modules/m*.ts', { eager: true })
export const ALL_REVIEWS: ModuleReview[] = Object.values(reviews).map((m) => m.review).sort((a, b) => a.module - b.module)
export const reviewFor = (n: number) => ALL_REVIEWS.find((r) => r.module === n)

// Fuentes externas de cada módulo (src/content/sources/mXX.ts → export const sources: Source[])
const sourceFiles = import.meta.glob<{ sources: Source[] }>('../../content/sources/m*.ts', { eager: true })
export const SOURCES_BY_MODULE: Record<number, Source[]> = Object.fromEntries(
  Object.entries(sourceFiles).map(([path, m]) => [parseInt(path.match(/m(\d+)\.ts$/)![1], 10), m.sources]),
)
export const sourcesFor = (n: number) => SOURCES_BY_MODULE[n] ?? []

const LessonCtx = createContext<ModuleMeta | null>(null)

interface Props {
  num: number
  objectives: ReactNode[]
  summary: ReactNode[]
  intro?: ReactNode
  children: ReactNode
}

/** Plantilla de lección: cabecera → contenido → resumen → cuestionario → completar → navegación. */
export function Lesson({ num, objectives, summary, intro, children }: Props) {
  const m = moduleByNum(num)!
  const { done, toggleDone } = useStore()
  const isDone = done.includes(num)
  const prev = prevModule(m)
  const next = nextModule(m)
  const review = reviewFor(num)

  return (
    <LessonCtx.Provider value={m}>
      <header className="lesson-hero">
        <div className="lesson-kicker">MÓDULO {String(displayNum(m)).padStart(2, '0')} · {m.group.toUpperCase()}</div>
        <h1>{m.title}</h1>
        <p className="lead">{m.subtitle}</p>
        <div className="lesson-meta">
          {m.week && <span className="chip" style={{ background: 'var(--accent-soft)', color: 'var(--accent)', borderColor: 'transparent' }}>Semana {m.week} del curso</span>}
          <span className="chip"><Clock size={13} /> ~{m.minutes} min</span>
          <span className="chip"><FileText size={13} /> {m.pdfPages.includes('Medicina') ? 'Medicina humana · fuentes externas' : `PDF: págs. ${m.pdfPages}`}</span>
          {isDone && <span className="chip" style={{ color: 'var(--ok)' }}><CheckCircle2 size={13} /> Completado</span>}
        </div>
        <div className="objectives">
          <h4>Al terminar este módulo podrás…</h4>
          <ul>{objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        </div>
        {intro}
      </header>

      <article className="prose">{children}</article>

      <div className="lesson-end">
        <div className="summary">
          <h3><BookMarked size={18} style={{ verticalAlign: -3 }} /> Resumen del módulo</h3>
          <ol>{summary.map((s, i) => <li key={i}>{s}</li>)}</ol>
        </div>
        <SourcesList num={num} />
        {review && review.quiz.length > 0 && <Quiz id={`m${num}`} questions={review.quiz} />}
        <div className="complete-row">
          <button className={`btn ${isDone ? '' : 'primary'}`} onClick={() => toggleDone(num)}>
            {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            {isDone ? 'Módulo completado (clic para desmarcar)' : 'Marcar módulo como completado'}
          </button>
        </div>
        <nav className="pager">
          {prev ? (
            <Link to={`/m/${prev.slug}`}><small>← Anterior · Módulo {displayNum(prev)}</small>{prev.short}</Link>
          ) : <span />}
          {next ? (
            <Link className="next" to={`/m/${next.slug}`}><small>Siguiente · Módulo {displayNum(next)} →</small>{next.short}</Link>
          ) : (
            <Link className="next" to="/repaso"><small>Siguiente →</small>Repaso con tarjetas</Link>
          )}
        </nav>
      </div>
    </LessonCtx.Provider>
  )
}

/** Lista de fuentes externas del módulo (anclas #fuente-id para las citas). */
function SourcesList({ num }: { num: number }) {
  const list = sourcesFor(num)
  if (!list.length) return null
  return (
    <section className="panel" id="fuentes-externas" style={{ marginTop: 20 }}>
      <div className="panel-title"><Library size={17} style={{ verticalAlign: -3, color: '#0b7f7f' }} /> Fuentes externas consultadas</div>
      <p className="panel-sub">
        Se usaron para verificar los «Datos extra» y redactar las «Ampliaciones» de este módulo. Los números entre corchetes del texto remiten a esta lista.
      </p>
      <ol className="sources-list">
        {list.map((s, i) => (
          <li key={s.id} id={`fuente-${s.id}`}>
            <span className="sn">[{i + 1}]</span>
            <span>
              <b>{s.cite}.</b> <a href={s.url} target="_blank" rel="noreferrer">{s.title} <ExternalLink size={12} style={{ verticalAlign: -1 }} /></a>
              <span className="muted"> · {s.kind}</span>
              {s.note && <div className="muted small">{s.note}</div>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Cita a una fuente externa del módulo actual: <Cite id="usask-anemia" /> → [n] (o varias: <Cite id="a" also={['b']} />). */
export function Cite({ id, also = [] }: { id: string; also?: string[] }) {
  const m = useContext(LessonCtx)
  const list = m ? sourcesFor(m.num) : []
  const ids = [id, ...also]
  const parts = ids.map((x) => ({ x, i: list.findIndex((s) => s.id === x) }))
  if (import.meta.env.DEV) parts.filter((p) => p.i < 0).forEach((p) => console.warn('Fuente no registrada:', p.x))
  const valid = parts.filter((p) => p.i >= 0)
  if (!valid.length) return null
  const go = (x: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(`fuente-${x}`)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('flash')
    setTimeout(() => el.classList.remove('flash'), 1600)
  }
  return (
    <span className="cite">
      [{valid.map((p, k) => (
        <span key={p.x}>
          {k > 0 && ','}
          <a href={`#fuente-${p.x}`} onClick={go(p.x)} title={`${list[p.i].cite}: ${list[p.i].title}`} className="cite">{p.i + 1}</a>
        </span>
      ))}]
    </span>
  )
}

/** Encabezado de sección numerado; el título sale de modules.ts (así índice, TOC y búsqueda coinciden). */
export function Sec({ id, children }: { id: string; children?: ReactNode }) {
  const m = useContext(LessonCtx)
  const idx = m?.sections.findIndex((s) => s.id === id) ?? -1
  const title = idx >= 0 ? m!.sections[idx].title : id
  if (import.meta.env.DEV && idx < 0) console.warn('Sección no registrada en modules.ts:', id)
  return (
    <h2 id={id}>
      <span className="sec-num">{m ? `${displayNum(m)}.${idx + 1}` : ''}</span>{' '}
      <span>{children ?? title}</span>
    </h2>
  )
}

/** Contenedor estándar para diagramas interactivos. */
export function Diagram({ title, sub, tag = 'Interactivo', foot, children, id }: {
  title: ReactNode; sub?: ReactNode; tag?: string; foot?: ReactNode; children: ReactNode; id?: string
}) {
  return (
    <section className="diagram" id={id}>
      <div className="diagram-head">
        <div>
          <div className="dh-title">{title}</div>
          {sub && <p>{sub}</p>}
        </div>
        {tag && <span className="diagram-tag">{tag}</span>}
      </div>
      <div className="diagram-body">{children}</div>
      {foot && <div className="diagram-foot">{foot}</div>}
    </section>
  )
}

export { MODULES }
