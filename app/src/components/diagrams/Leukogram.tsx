// Leucograma veterinario (módulo 7): patrones de respuesta y cambios tóxicos.
// Contenido basado en eClinPath (Leukogram patterns, Left shift) y MSD Veterinary Manual (Leukogram Abnormalities in Animals).

import { useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph, type CellSpec } from './CellGlyph'

type Level = [number, number] // posición (0–1) en el eje: 0 = muy bajo, 0.5 = centro del intervalo de referencia, 1 = muy alto

interface Row { key: string; label: string; cell: string }
const ROWS: Row[] = [
  { key: 'seg', label: 'Neutrófilos segmentados', cell: 'neutrofilo' },
  { key: 'band', label: 'Bandas (y más inmaduros)', cell: 'banda' },
  { key: 'lin', label: 'Linfocitos', cell: 'linfocito' },
  { key: 'mono', label: 'Monocitos', cell: 'monocito' },
  { key: 'eos', label: 'Eosinófilos', cell: 'eosinofilo' },
]

const N: Level = [0.5, 0.5], UP: Level = [0.78, 0.78], DOWN: Level = [0.2, 0.2], VAR: Level = [0.32, 0.72]

interface Pattern {
  key: string
  name: string
  short: string
  levels: Record<string, Level>
  notes: Record<string, string>
  toxic: string
  text: ReactNode
}

const PATTERNS: Pattern[] = [
  {
    key: 'fisio', name: 'Fisiológico (adrenalina)', short: 'Adrenalina',
    levels: { seg: UP, band: N, lin: [0.85, 0.85], mono: N, eos: N },
    notes: { seg: 'leve, maduros', band: 'sin desviación', lin: '↑ (sobre todo en gatos y potros)', mono: '—', eos: 'en gatos puede ↑' },
    toxic: 'No',
    text: <>Miedo, excitación o ejercicio liberan <b>adrenalina</b>: los neutrófilos marginales pasan a la reserva circulante (demarginación) y aumentan los linfocitos. Es típico de <b>gatos</b> (de cualquier edad) y <b>caballos jóvenes</b> (≤ 1 año). Aparece en minutos y desaparece unos <b>30 min</b> después de que el animal se calma. No hay células nuevas.</>,
  },
  {
    key: 'estres', name: 'Estrés (corticoides)', short: 'Corticoides',
    levels: { seg: UP, band: N, lin: DOWN, mono: [0.74, 0.74], eos: [0.16, 0.16] },
    notes: { seg: 'madura', band: 'sin desviación', lin: '↓ (el cambio más constante)', mono: '↑ en el perro; raro en gato, caballo y vaca', eos: '↓' },
    toxic: 'No',
    text: <>Cortisol endógeno (enfermedad, dolor, estrés prolongado) o corticoides administrados. Los neutrófilos suben porque salen más desde la reserva medular, se marginan menos y pasan menos a los tejidos. Lo más constante es la <b>linfopenia</b>; la <b>monocitosis</b> es frecuente en el <b>perro</b>. La neutrofilia suele ser moderada (en general no supera el doble del límite superior). Se distingue de la inflamación porque no hay desviación a la izquierda ni cambios tóxicos.</>,
  },
  {
    key: 'regen', name: 'Inflamación: desviación regenerativa', short: 'Desv. regenerativa',
    levels: { seg: [0.86, 0.86], band: [0.72, 0.72], lin: VAR, mono: VAR, eos: VAR },
    notes: { seg: '↑ (más numerosos que las bandas)', band: '↑', lin: 'variable', mono: 'variable', eos: 'variable' },
    toxic: 'Posible',
    text: <>Hay <b>neutrofilia</b> y aparecen inmaduros, pero los <b>segmentados siguen siendo mayoría</b>. Interpretación: la médula está cubriendo (o superando) la demanda de los tejidos.</>,
  },
  {
    key: 'degen', name: 'Inflamación: desviación degenerativa', short: 'Desv. degenerativa',
    levels: { seg: [0.14, 0.5], band: [0.8, 0.8], lin: VAR, mono: VAR, eos: VAR },
    notes: { seg: 'normal o ↓', band: '↑ (más que los segmentados)', lin: 'variable', mono: 'variable', eos: 'variable' },
    toxic: 'Frecuente, moderado a intenso',
    text: <>Recuento de neutrófilos <b>normal o bajo</b> con <b>más inmaduros que segmentados</b>: la demanda supera a la producción y la reserva se agotó. Indica una lesión aguda y grave. Es <b>frecuente en bovinos</b> con inflamación aguda (mastitis, metritis), porque su reserva medular es pequeña; si persiste a los 3–4 días, la inflamación «va ganando».</>,
  },
]

export function LeukogramPatterns() {
  const [sel, setSel] = useState('estres')
  const pat = PATTERNS.find((p) => p.key === sel)!
  const W = 860, rowH = 58, top = 34, axX0 = 260, axX1 = 600
  const H = top + ROWS.length * rowH + 50
  const ax = (v: number) => axX0 + v * (axX1 - axX0)
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {PATTERNS.map((p) => (
          <button key={p.key} className={`btn sm ${sel === p.key ? 'on' : ''}`} onClick={() => setSel(p.key)}>{p.name}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <text x={ax(0.5)} y={18} textAnchor="middle" fontSize={13} className="svg-muted">intervalo de referencia</text>
        <text x={axX0} y={18} fontSize={13} className="svg-muted">bajo</text>
        <text x={axX1} y={18} textAnchor="end" fontSize={13} className="svg-muted">alto</text>
        <text x={620} y={18} fontSize={13} fontWeight={700} className="svg-text">Comentario</text>
        {ROWS.map((r, i) => {
          const yc = top + i * rowH + rowH / 2
          const [lo, hi] = pat.levels[r.key]
          const isRange = hi - lo > 0.01
          const v = (lo + hi) / 2
          const col = v > 0.62 ? 'var(--bad)' : v < 0.38 ? 'var(--info)' : 'var(--ok)'
          return (
            <g key={r.key}>
              {i % 2 === 0 && <rect x={0} y={yc - rowH / 2} width={W} height={rowH} fill="var(--bg-sunken)" opacity={0.6} />}
              <CellGlyph spec={CELLS[r.cell].spec} cx={26} cy={yc} r={19} seed={i + 30} />
              <text x={54} y={yc + 5} fontSize={14.5} fontWeight={600} className="svg-text">{r.label}</text>
              <line x1={axX0} x2={axX1} y1={yc} y2={yc} stroke="var(--border-strong)" strokeWidth={2} />
              <rect x={ax(0.36)} y={yc - 9} width={ax(0.64) - ax(0.36)} height={18} rx={4} fill="var(--ok-soft)" stroke="var(--ok)" strokeOpacity={0.5} />
              {isRange ? (
                <g>
                  <line x1={ax(lo)} x2={ax(hi)} y1={yc} y2={yc} stroke={col} strokeWidth={7} strokeLinecap="round" opacity={0.55} />
                  <circle cx={ax(lo)} cy={yc} r={5} fill={col} />
                  <circle cx={ax(hi)} cy={yc} r={5} fill={col} />
                </g>
              ) : (
                <circle cx={ax(v)} cy={yc} r={9} fill={col} stroke="var(--bg-elev)" strokeWidth={2} style={{ transition: 'cx .35s' }} />
              )}
              <text x={620} y={yc + 5} fontSize={13} className="svg-text">{pat.notes[r.key]}</text>
            </g>
          )
        })}
        <text x={54} y={H - 18} fontSize={14} fontWeight={600} className="svg-text">Cambios tóxicos en los neutrófilos:</text>
        <text x={300} y={H - 18} fontSize={14} fontWeight={700} fill={pat.toxic === 'No' ? 'var(--ok)' : 'var(--bad)'}>{pat.toxic}</text>
      </svg>
      <div className="panel" style={{ margin: '6px 0 0' }}>
        <div className="panel-title">{pat.name}</div>
        <p style={{ margin: 0 }}>{pat.text}</p>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        Esquema cualitativo: las posiciones indican la dirección del cambio, no valores numéricos. Los intervalos de referencia
        dependen de la especie y del laboratorio. Basado en eClinPath (Cornell) y en el MSD Veterinary Manual.
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Neutrófilo normal vs. con cambios tóxicos (maduración acelerada)
// ─────────────────────────────────────────────────────────────────────────────

const TOXIC_STEPS = [
  { key: 'normal', name: 'Normal', d: 'Citoplasma pálido, casi incoloro; cromatina condensada.' },
  { key: 'dohle', name: 'Cuerpos de Döhle', d: 'Pequeñas inclusiones azul grisáceas, cerca de la membrana: restos de retículo endoplásmico rugoso. Es el cambio más leve. En el gato pueden verse en animales sanos.' },
  { key: 'baso', name: 'Basofilia difusa', d: 'El citoplasma se tiñe de azul porque conserva ribosomas (ARN): la célula salió de la médula antes de terminar de madurar.' },
  { key: 'foam', name: 'Vacuolización («espumoso»)', d: 'Citoplasma azul con pequeñas vacuolas: grado más intenso.' },
]

export function ToxicChange() {
  const [s, setS] = useState(0)
  const base = CELLS.neutrofilo.spec
  const spec = (k: number): CellSpec => ({
    ...base,
    cytoColor: k >= 2 ? (k === 3 ? '#9aa6d6' : '#b9c0e2') : base.cytoColor,
  })
  const W = 760, H = 230
  const cx = [110, 290, 470, 650]
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {TOXIC_STEPS.map((t, i) => {
          const on = i <= s
          return (
            <g key={t.key} onClick={() => setS(i)} style={{ cursor: 'pointer' }} opacity={on ? 1 : 0.35}>
              <CellGlyph spec={spec(i)} cx={cx[i]} cy={100} r={66} seed={77} highlight={i === s} />
              {i >= 1 && [[-40, -26], [44, 18], [-14, 50]].map(([dx, dy], k) => (
                <ellipse key={k} cx={cx[i] + dx} cy={100 + dy} rx={7} ry={4.5} fill="#5d7fb8" opacity={0.85} />
              ))}
              {i === 3 && [[-22, -42], [30, -36], [48, -8], [-50, 6], [10, 42], [-30, 30], [40, 40], [0, -52]].map(([dx, dy], k) => (
                <circle key={k} cx={cx[i] + dx} cy={100 + dy} r={4.5} fill="#f3f1fb" stroke="#7f89b8" strokeWidth={0.8} />
              ))}
              <text x={cx[i]} y={192} textAnchor="middle" fontSize={14.5} fontWeight={700} className="svg-text">{t.name}</text>
              <text x={cx[i]} y={212} textAnchor="middle" fontSize={12} className="svg-muted">{i === 0 ? 'sin cambios' : `grado ${i === 1 ? 'leve' : i === 2 ? 'moderado' : 'intenso'}`}</text>
            </g>
          )
        })}
      </svg>
      <div className="stepper" style={{ marginTop: 6 }}>
        {TOXIC_STEPS.map((t, k) => (
          <button key={k} className={k === s ? 'on' : k < s ? 'past' : ''} onClick={() => setS(k)}>{k + 1}. {t.name}</button>
        ))}
      </div>
      <p style={{ marginTop: 10, minHeight: 44 }}><b>{TOXIC_STEPS[s].name}.</b> {TOXIC_STEPS[s].d}</p>
      <p className="muted small" style={{ margin: 0 }}>Esquema propio (los cambios se acumulan de izquierda a derecha). La gradación sigue la escala semicuantitativa habitual en patología clínica veterinaria.</p>
    </div>
  )
}
