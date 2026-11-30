// Módulo 3 · Ampliación: las tres oleadas de la hematopoyesis embrionaria del ratón
// (primitiva, EMP y CMHem definitivas) frente a las tres «fases» del capítulo.

import { useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

type Wave = 'prim' | 'emp' | 'hsc'

const WAVES: { k: Wave; name: string; where: string; from: number; to: number; tail: number; color: string; text: ReactNode }[] = [
  { k: 'prim', name: '1 · Oleada primitiva', where: 'saco vitelino (islotes sanguíneos)', from: 7.25, to: 9, tail: 12.5, color: '#e6a03c',
    text: <>Empieza hacia <b>E7,25–7,5</b> en los islotes sanguíneos del saco vitelino. Produce sobre todo <b>eritrocitos primitivos</b>: grandes, que circulan <b>nucleados</b> y con <b>Hb embrionaria</b> (en el ratón, se enuclean más tarde, entre E12,5 y E16,5, ya en la sangre). También forma macrófagos y megacariocitos primitivos. No pasa por CMHem: es la fase «vitelina» del capítulo.</> },
  { k: 'emp', name: '2 · Progenitores eritromieloides (EMP)', where: 'endotelio hemogénico del saco vitelino → hígado fetal', from: 8.25, to: 10.5, tail: 16, color: '#d0568f',
    text: <>Desde <b>E8,25</b> surgen del endotelio hemogénico del saco vitelino unos progenitores <b>eritromieloides</b> que <b>no dependen de CMHem</b>. Colonizan el hígado fetal y fabrican allí los primeros eritrocitos <b>anucleados</b> de tipo definitivo, granulocitos y monocitos, mientras las CMHem todavía no están listas. Además originan la mayoría de los <b>macrófagos residentes</b> de los tejidos (microglía, células de Kupffer, de Langerhans, alveolares), que se mantienen toda la vida sin la MO. Poco después aparecen también progenitores linfoides previos a las CMHem.</> },
  { k: 'hsc', name: '3 · CMHem definitivas', where: 'aorta dorsal de la AGM (EHT) → hígado → MO', from: 10.5, to: 11.5, tail: 21, color: '#c4283a',
    text: <>Hacia <b>E10,5–11,5</b>, células del endotelio de la pared <b>ventral de la aorta dorsal</b> (región AGM) se redondean, se sueltan y se convierten en CMHem: la <b>transición endotelio-hematopoyética (EHT)</b>, filmada en tiempo real. Las CMHem colonizan el <b>hígado fetal</b>, donde se expanden; entre E12 y E17 circulan en pequeño número y siembran de forma gradual el <b>bazo</b> y la <b>MO</b>, que las mantiene toda la vida adulta.</> },
]

const PHASES = [
  { n: 'Fase vitelina', a: 7.25, b: 11, c: '#e6a03c' },
  { n: 'Fase hepática (hepatoesplénica)', a: 10, b: 20.5, c: '#8d5a3b' },
  { n: 'Fase medular', a: 17, b: 21, c: '#c4283a' },
]

export function EmbryonicWavesDiagram() {
  const [sel, setSel] = useState<Wave>('emp')
  const W = 860, H = 330, pl = 210, pr = 24
  const D0 = 7, D1 = 21
  const x = (d: number) => pl + ((d - D0) / (D1 - D0)) * (W - pl - pr)
  const rowY = (i: number) => 48 + i * 62
  const w = WAVES.find((v) => v.k === sel)!
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Oleadas de la hematopoyesis embrionaria del ratón">
        {/* eje de días */}
        {[7.5, 8.5, 10.5, 12.5, 14.5, 16.5, 18.5].map((d) => (
          <g key={d}>
            <line x1={x(d)} x2={x(d)} y1={30} y2={232} stroke="var(--border)" strokeDasharray="3 4" />
            <text x={x(d)} y={22} textAnchor="middle" fontSize={11} className="svg-muted">E{String(d).replace('.', ',')}</text>
          </g>
        ))}
        <line x1={x(19.5)} x2={x(19.5)} y1={26} y2={300} stroke="var(--text-2)" strokeWidth={1.5} />
        <text x={x(19.5) + 4} y={40} fontSize={11} fontWeight={700} className="svg-text">nacimiento</text>
        {/* oleadas */}
        {WAVES.map((v, i) => {
          const y = rowY(i)
          const on = sel === v.k
          return (
            <g key={v.k} onMouseEnter={() => setSel(v.k)} onClick={() => setSel(v.k)} style={{ cursor: 'pointer' }} opacity={on ? 1 : 0.55}>
              <text x={12} y={y + 4} fontSize={13} fontWeight={800} className="svg-text">{v.name}</text>
              <text x={12} y={y + 20} fontSize={10.5} className="svg-muted">{v.where}</text>
              {/* emergencia (barra sólida) + persistencia de la progenie (barra tenue) */}
              <rect x={x(v.from)} y={y - 9} width={x(v.tail) - x(v.from)} height={18} rx={9} fill={v.color} opacity={0.25} />
              <rect x={x(v.from)} y={y - 9} width={x(v.to) - x(v.from)} height={18} rx={9} fill={v.color} stroke={on ? 'var(--text)' : 'none'} strokeWidth={1.5} />
              {v.k === 'hsc' && <path d={`M ${x(21) - 2} ${y - 9} l 10 9 l -10 9 z`} fill={v.color} opacity={0.5} />}
            </g>
          )
        })}
        {/* iconos de productos */}
        <CellGlyph spec={{ cyto: 0.85, nucleus: { shape: 'round', r: 0.4, density: 0.8 } }} cx={x(10.6)} cy={rowY(0)} r={10} seed={1} />
        <CellGlyph spec={CELLS.eritrocito.spec} cx={x(12.4)} cy={rowY(1)} r={9} seed={2} />
        <CellGlyph spec={CELLS.macrofago.spec} cx={x(14.2)} cy={rowY(1)} r={11} seed={3} />
        <CellGlyph spec={CELLS.cmhem.spec} cx={x(13.2)} cy={rowY(2)} r={10} seed={4} />
        {/* fases del capítulo */}
        <text x={12} y={262} fontSize={12} fontWeight={800} className="svg-text">Fases del capítulo</text>
        <text x={12} y={278} fontSize={10.5} className="svg-muted">(según el órgano protagonista)</text>
        {PHASES.map((p, i) => (
          <g key={p.n}>
            <rect x={x(p.a)} y={252 + i * 16} width={x(p.b) - x(p.a)} height={13} rx={6} fill={p.c} opacity={0.8} />
            <text x={x(p.a) + 6} y={262 + i * 16} fontSize={10.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.45)" strokeWidth={3} paintOrder="stroke">{p.n}</text>
          </g>
        ))}
      </svg>
      <div className="stepper" style={{ marginTop: 4 }}>
        {WAVES.map((v) => <button key={v.k} className={sel === v.k ? 'on' : ''} onClick={() => setSel(v.k)}>{v.name}</button>)}
      </div>
      <div className="card" style={{ marginTop: 8, borderLeft: `4px solid ${w.color}`, minHeight: 110 }}>
        <h4>{w.name} · <span className="muted" style={{ fontWeight: 500 }}>{w.where}</span></h4>
        <p>{w.text}</p>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Esquema propio con días del <b>ratón</b> (gestación ≈ 19–20 días). Barra sólida: cuándo aparece cada oleada; barra tenue: cuánto
        persiste su producción. Los límites son aproximados y las oleadas se solapan.
      </p>
    </div>
  )
}
