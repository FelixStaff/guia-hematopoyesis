import { useEffect, useMemo, useState } from 'react'
import { RotateCcw, Shuffle } from 'lucide-react'
import { ALL_REVIEWS } from '../components/ui/Lesson'
import { MODULES, displayNum, displayNumOf } from '../content/modules'
import type { Flashcard } from '../content/types'
import { useStore } from '../lib/store'
import { rng } from '../components/diagrams/CellGlyph'
import { Callout } from '../components/ui/Callout'
import { Tex } from '../components/ui/Tex'

const BOXES = ['Nueva / fallada', 'Caja 1', 'Caja 2', 'Caja 3', 'Dominada']

/** Tarjetas con repetición espaciada (sistema de Leitner simplificado). */
export default function Review() {
  const { leitner, setBox, resetLeitner } = useStore()
  const [mods, setMods] = useState<number[]>([])
  const [seed, setSeed] = useState(1)
  const [idx, setIdx] = useState(0)
  const [flip, setFlip] = useState(false)

  const all: Flashcard[] = useMemo(() => ALL_REVIEWS.flatMap((r) => r.cards), [])
  const pool = useMemo(() => all.filter((c) => mods.length === 0 || mods.includes(c.module)), [all, mods])

  // Cola de estudio: se priorizan las cajas bajas; dentro de cada caja, orden aleatorio con semilla.
  const queue = useMemo(() => {
    const r = rng(seed)
    return [...pool]
      .map((c) => ({ c, k: (leitner[c.id] ?? 0) + r() * 0.9 }))
      .sort((a, b) => a.k - b.k)
      .map((x) => x.c)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, seed])

  useEffect(() => { setIdx(0); setFlip(false) }, [queue])
  const card = queue[idx % Math.max(1, queue.length)]
  const counts = BOXES.map((_, b) => pool.filter((c) => (leitner[c.id] ?? 0) === b).length)

  const grade = (g: 'fail' | 'hard' | 'ok') => {
    if (!card) return
    const cur = leitner[card.id] ?? 0
    setBox(card.id, g === 'fail' ? 0 : g === 'hard' ? cur : Math.min(4, cur + 1))
    setFlip(false)
    setIdx((i) => i + 1)
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return
      if (e.key === ' ') { e.preventDefault(); setFlip((f) => !f) }
      if (flip && e.key === '1') grade('fail')
      if (flip && e.key === '2') grade('hard')
      if (flip && e.key === '3') grade('ok')
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  return (
    <div className="prose" style={{ maxWidth: 900 }}>
      <div className="lesson-kicker">HERRAMIENTA</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '6px 0' }}>Tarjetas de repaso</h1>
      <p className="lead">{all.length} tarjetas de todos los módulos, con repetición espaciada. Responde mentalmente, gira la tarjeta y califícate con honestidad.</p>

      <div className="btn-row" style={{ marginBottom: 8 }}>
        <span className="small muted">Módulos:</span>
        <button className={`btn sm ${mods.length === 0 ? 'on' : ''}`} onClick={() => setMods([])}>Todos</button>
        {MODULES.filter((m) => all.some((c) => c.module === m.num)).map((m) => (
          <button key={m.num} className={`btn sm ${mods.includes(m.num) ? 'on' : ''}`} title={m.title}
            onClick={() => setMods((p) => (p.includes(m.num) ? p.filter((x) => x !== m.num) : [...p, m.num]))}>{displayNum(m)}</button>
        ))}
      </div>

      <div className="leitner">
        {BOXES.map((b, i) => <div key={b} className="leitner-box"><b>{counts[i]}</b><span>{b}</span></div>)}
      </div>

      {card ? (
        <>
          <div className="flash-stage">
            <div className={`flash ${flip ? 'flipped' : ''}`} onClick={() => setFlip((f) => !f)}>
              <div className="flash-face">
                <span className="f-label">Módulo {displayNumOf(card.module)} · caja {leitner[card.id] ?? 0} · {(idx % queue.length) + 1}/{queue.length}</span>
                <div className="flash-front-text">{card.front}</div>
                <div className="muted small" style={{ marginTop: 18 }}>Clic o <kbd>Espacio</kbd> para girar</div>
              </div>
              <div className="flash-face back">
                <span className="f-label">Respuesta</span>
                <div style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>{card.back}</div>
              </div>
            </div>
          </div>
          <div className="btn-row" style={{ justifyContent: 'center', marginTop: 16 }}>
            <button className="btn" disabled={!flip} onClick={() => grade('fail')} style={{ borderColor: 'var(--bad)' }}>✗ No la sabía <kbd>1</kbd></button>
            <button className="btn" disabled={!flip} onClick={() => grade('hard')} style={{ borderColor: 'var(--warn)' }}>~ Dudé <kbd>2</kbd></button>
            <button className="btn" disabled={!flip} onClick={() => grade('ok')} style={{ borderColor: 'var(--ok)' }}>✓ La sabía <kbd>3</kbd></button>
          </div>
        </>
      ) : <p className="muted center">No hay tarjetas para esta selección.</p>}

      <div className="btn-row" style={{ justifyContent: 'center', marginTop: 20 }}>
        <button className="btn sm ghost" onClick={() => setSeed((s) => s + 1)}><Shuffle size={14} /> Barajar</button>
        <button className="btn sm ghost" onClick={() => { if (confirm('¿Reiniciar todas las cajas?')) resetLeitner() }}><RotateCcw size={14} /> Reiniciar cajas</button>
      </div>

      <Callout kind="analogy" title="Cómo funciona (Leitner)">
        Cada tarjeta vive en una caja <Tex>{'b \\in \\{0,\\dots,4\\}'}</Tex>. Si la sabes, sube: <Tex>{'b \\leftarrow \\min(4, b+1)'}</Tex>;
        si fallas, vuelve a <Tex>b = 0</Tex>. La cola se ordena por <Tex>b</Tex> (más un pequeño ruido aleatorio), así que ves más a menudo
        lo que menos dominas. Es una cola de prioridad que aproxima la curva del olvido.
      </Callout>
    </div>
  )
}
