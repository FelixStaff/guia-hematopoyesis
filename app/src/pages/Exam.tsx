import { useMemo, useState } from 'react'
import { Shuffle } from 'lucide-react'
import { ALL_REVIEWS } from '../components/ui/Lesson'
import { Quiz } from '../components/ui/Quiz'
import { MODULES, displayNum, displayNumOf } from '../content/modules'
import { rng } from '../components/diagrams/CellGlyph'
import type { QuizQuestion } from '../content/types'

/** Examen de práctica: mezcla preguntas de los módulos elegidos (y baraja las opciones). */
export default function Exam() {
  const [mods, setMods] = useState<number[]>([])
  const [n, setN] = useState(20)
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e6))

  const available = useMemo(() => ALL_REVIEWS.filter((r) => mods.length === 0 || mods.includes(r.module)), [mods])
  const total = available.reduce((s, r) => s + r.quiz.length, 0)

  const questions: QuizQuestion[] = useMemo(() => {
    const r = rng(seed)
    const pool = available.flatMap((rv) => rv.quiz.map((q) => ({ q, m: rv.module })))
    const shuffled = pool.map((x) => ({ x, k: r() })).sort((a, b) => a.k - b.k).map((y) => y.x).slice(0, n)
    return shuffled.map(({ q, m }) => {
      const order = q.options.map((_, i) => ({ i, k: r() })).sort((a, b) => a.k - b.k).map((o) => o.i)
      return {
        q: <><span className="chip" style={{ marginRight: 8 }}>M{displayNumOf(m)}</span>{q.q}</>,
        options: order.map((i) => q.options[i]),
        answer: order.indexOf(q.answer),
        explain: q.explain,
      }
    })
  }, [available, n, seed])

  return (
    <div className="prose" style={{ maxWidth: 900 }}>
      <div className="lesson-kicker">HERRAMIENTA</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '6px 0' }}>Examen de práctica</h1>
      <p className="lead">Preguntas al azar de los módulos que elijas, con las opciones barajadas. {total} preguntas disponibles.</p>
      <div className="panel">
        <div className="btn-row">
          <span className="small muted">Módulos:</span>
          <button className={`btn sm ${mods.length === 0 ? 'on' : ''}`} onClick={() => setMods([])}>Todos</button>
          {MODULES.filter((m) => ALL_REVIEWS.some((r) => r.module === m.num)).map((m) => (
            <button key={m.num} className={`btn sm ${mods.includes(m.num) ? 'on' : ''}`} title={m.title}
              onClick={() => setMods((p) => (p.includes(m.num) ? p.filter((x) => x !== m.num) : [...p, m.num]))}>{displayNum(m)}</button>
          ))}
        </div>
        <div className="btn-row" style={{ marginTop: 10 }}>
          <span className="small muted">Número de preguntas:</span>
          <div className="seg">
            {[10, 20, 40, 999].map((k) => <button key={k} className={n === k ? 'on' : ''} onClick={() => setN(k)}>{k === 999 ? 'Todas' : k}</button>)}
          </div>
          <button className="btn sm primary" style={{ marginLeft: 'auto' }} onClick={() => setSeed((s) => s + 1)}><Shuffle size={14} /> Nuevo examen</button>
        </div>
      </div>
      <Quiz key={`${seed}-${n}-${mods.join(',')}`} id={`examen-${mods.join('-') || 'todos'}`} title="Examen" questions={questions} />
    </div>
  )
}
