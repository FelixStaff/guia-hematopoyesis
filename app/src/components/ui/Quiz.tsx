import { useMemo, useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { QuizQuestion } from '../../content/types'
import { useStore } from '../../lib/store'

/** Generador pseudoaleatorio con semilla (mulberry32): mismo orden durante un intento, nuevo orden al reintentar. */
function rng(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

/** Fisher–Yates con un generador dado. */
function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Mezcla el orden de las preguntas y de las opciones de cada una, recalculando el índice de la respuesta correcta. */
function shuffleQuiz(questions: QuizQuestion[], seed: number): QuizQuestion[] {
  const rand = rng(seed)
  return shuffle(questions, rand).map((q) => {
    const order = shuffle(q.options.map((_, i) => i), rand)
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
  })
}

const newSeed = () => Math.floor(Math.random() * 2 ** 31)

/** Cuestionario de opción múltiple con explicación inmediata y puntuación persistente.
 *  Las preguntas y las opciones se mezclan al abrir la página y en cada «Reintentar». */
export function Quiz({ id, title = 'Comprueba lo que aprendiste', questions }: { id: string; title?: string; questions: QuizQuestion[] }) {
  const { quiz, saveQuiz } = useStore()
  const [seed, setSeed] = useState(newSeed)
  const shown = useMemo(() => shuffleQuiz(questions, seed), [questions, seed])
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null))
  const answered = picked.filter((p) => p !== null).length
  const score = picked.reduce<number>((s, p, i) => s + (p === shown[i].answer ? 1 : 0), 0)
  const prev = quiz[id]

  const pick = (qi: number, oi: number) => {
    if (picked[qi] !== null) return
    const next = picked.map((p, i) => (i === qi ? oi : p))
    setPicked(next)
    if (next.every((p) => p !== null)) {
      const s = next.reduce<number>((acc, p, i) => acc + (p === shown[i].answer ? 1 : 0), 0)
      saveQuiz(id, s, shown.length)
    }
  }

  const retry = () => {
    setSeed(newSeed())
    setPicked(questions.map(() => null))
  }

  return (
    <section className="quiz">
      <div className="quiz-head">
        <h3>{title}</h3>
        <span className="chip" style={{ marginLeft: 'auto' }}>{shown.length} preguntas</span>
        {prev && <span className="chip">Último intento: {prev.score}/{prev.total}</span>}
      </div>
      {shown.map((q, qi) => {
        const p = picked[qi]
        return (
          <div className="quiz-q" key={`${seed}-${qi}`}>
            <div className="q-text">{qi + 1}. {q.q}</div>
            <div className="quiz-opts">
              {q.options.map((o, oi) => {
                const cls = p === null ? '' : oi === q.answer ? 'correct' : oi === p ? 'wrong' : ''
                return (
                  <button key={oi} className={`quiz-opt ${cls}`} disabled={p !== null} onClick={() => pick(qi, oi)}>
                    <span className="opt-l">{String.fromCharCode(65 + oi)}</span>
                    <span style={{ flex: 1 }}>{o}</span>
                    {p !== null && oi === q.answer && <CheckCircle2 size={18} color="var(--ok)" />}
                    {p !== null && oi === p && oi !== q.answer && <XCircle size={18} color="var(--bad)" />}
                  </button>
                )
              })}
            </div>
            {p !== null && <div className="quiz-expl"><b>{p === q.answer ? '¡Correcto! ' : 'No exactamente. '}</b>{q.explain}</div>}
          </div>
        )
      })}
      <div className="quiz-foot">
        <span className="score">{score}/{answered} correctas</span>
        <span className="muted small">({answered} de {shown.length} respondidas)</span>
        <button className="btn sm" style={{ marginLeft: 'auto' }} onClick={retry}>
          <RotateCcw size={14} /> Reintentar (nuevo orden)
        </button>
      </div>
    </section>
  )
}
