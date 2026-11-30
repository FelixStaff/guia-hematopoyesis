// Módulo 1 (Medicina): las tres poblaciones de la médula ósea según los apuntes del curso (troncales, progenitoras,
// precursoras) en escala logarítmica, con sus marcadores CD y propiedades. Esquema propio.

import { useState } from 'react'

interface Tier {
  id: string; name: string; pct: [number, number]; pctLabel: string; color: string
  props: string[]; markers: string[]; note: string
}
const TIERS: Tier[] = [
  { id: 'troncal', name: 'Células troncales (HSC)', pct: [0.01, 0.1], pctLabel: '0,01–0,1 %', color: 'var(--l-stem)',
    props: ['Reservorio para toda la vida', 'Quiescentes (G0) la mayor parte del tiempo', 'Autorrenovables', 'Generan todos los linajes'],
    markers: ['CD34⁺', 'CD90⁺', 'CD117⁺ (c-Kit)', 'CD133⁺', 'CD38⁻'],
    note: 'No se reconocen al microscopio: parecen linfocitos pequeños.' },
  { id: 'progenitora', name: 'Células progenitoras (CFU/UFC)', pct: [0.5, 0.5], pctLabel: '≈ 0,5 %', color: 'var(--l-gran)',
    props: ['No se autorrenuevan', 'Ya comprometidas con uno o pocos linajes', 'Proliferan mucho (amplificación)'],
    markers: ['CD34⁺', 'CD38⁺'],
    note: 'Tampoco se reconocen al microscopio; se definen por las colonias que forman.' },
  { id: 'precursora', name: 'Células precursoras (blastos y sucesores)', pct: [90, 90], pctLabel: '≈ 90 %', color: 'var(--l-ery)',
    props: ['Morfología reconocible al microscopio', 'Maduran hacia la célula circulante', 'Pierden CD34'],
    markers: ['Mieloides ≈ 60 %: CD33⁺', 'Eritroides ≈ 25 %: CD71⁺', 'Linfoides ≈ 15 %', 'Todas CD45⁺ (salvo los eritroides maduros)'],
    note: 'Linfocitos maduros: T CD3⁺ (CD4⁺ o CD8⁺), B CD19⁺ CD20⁺, NK CD56⁺/CD57⁺, Treg CD25⁺.' },
]

export function MarrowPopulations() {
  const [sel, setSel] = useState('troncal')
  const t = TIERS.find((x) => x.id === sel)!
  // escala log10 de 0,001 % a 100 %
  const L0 = Math.log10(0.001), L1 = Math.log10(100)
  const X0 = 210, W = 500
  const x = (p: number) => X0 + ((Math.log10(p) - L0) / (L1 - L0)) * W
  return (
    <div>
      <svg viewBox="0 0 760 230" style={{ width: '100%' }} role="img" aria-label="Frecuencia de las poblaciones de la médula ósea en escala logarítmica">
        {[0.001, 0.01, 0.1, 1, 10, 100].map((p) => (
          <g key={p}>
            <line x1={x(p)} x2={x(p)} y1={14} y2={176} stroke="var(--border)" strokeDasharray="3 3" />
            <text x={x(p)} y={194} textAnchor="middle" fontSize={12} className="svg-muted">{String(p).replace('.', ',')} %</text>
          </g>
        ))}
        <text x={X0 + W / 2} y={218} textAnchor="middle" fontSize={12.5} className="svg-muted">fracción de las células nucleadas de la médula ósea (escala logarítmica)</text>
        {TIERS.map((tr, i) => {
          const y = 22 + i * 52
          const on = tr.id === sel
          return (
            <g key={tr.id} style={{ cursor: 'pointer' }} onClick={() => setSel(tr.id)} opacity={on ? 1 : 0.6}>
              <rect x={6} y={y - 4} width={196} height={40} rx={8} fill={on ? 'var(--accent-soft)' : 'var(--bg-elev)'} stroke={on ? 'var(--accent)' : 'var(--border)'} />
              <text x={14} y={y + 13} fontSize={12.5} fontWeight={700} className="svg-text">{tr.name.split(' (')[0]}</text>
              <text x={14} y={y + 29} fontSize={11.5} className="svg-muted">{tr.pctLabel}</text>
              <rect x={X0} y={y + 4} width={Math.max(6, x(tr.pct[1]) - X0)} height={24} rx={5} fill={tr.color} opacity={0.85} />
              {tr.pct[0] !== tr.pct[1] && <rect x={x(tr.pct[0])} y={y + 4} width={x(tr.pct[1]) - x(tr.pct[0])} height={24} fill="url(#mp-hatch)" />}
            </g>
          )
        })}
        <defs>
          <pattern id="mp-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,.6)" strokeWidth="2" />
          </pattern>
        </defs>
      </svg>
      <div className="grid-3" style={{ marginTop: 4 }}>
        <div className="card" style={{ borderTop: `4px solid ${t.color}` }}><h4>{t.name}</h4><p>{t.pctLabel} de las células nucleadas de la MO. {t.note}</p></div>
        <div className="card"><h4>Propiedades</h4><ul className="small" style={{ margin: 0, paddingLeft: 18 }}>{t.props.map((p) => <li key={p}>{p}</li>)}</ul></div>
        <div className="card"><h4>Marcadores</h4><ul className="small mono" style={{ margin: 0, paddingLeft: 18 }}>{t.markers.map((p) => <li key={p}>{p}</li>)}</ul></div>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>Haz clic en una población. Cifras y marcadores de los apuntes del curso; la tabla de abajo los compara con la literatura.</p>
    </div>
  )
}
