// Granulopoyesis humana en cifras (módulo 7, Medicina).
// 1) Porcentaje de cada estadio granulocítico entre las células nucleadas de la MO: apuntes del curso frente a
//    Parmentier et al. (2020, Ann Hematol; 236 donantes sanos de MO, recuento de 600 células).
// 2) Cuenta diferencial: por qué el valor absoluto es más fiable que el porcentaje (datos composicionales).

import { useState } from 'react'

/* ───────────────────────── 1 · % de cada estadio en la MO ───────────────────────── */

const MO_STAGES = [
  { st: 'Mieloblasto', phase: 'mit', curso: 0.5, ref: 1.6, range: '0–5,0' },
  { st: 'Promielocito', phase: 'mit', curso: 5, ref: 1.3, range: '0–5,5' },
  { st: 'Mielocito', phase: 'mit', curso: 12, ref: 13.7, range: '5,8–24,0' },
  { st: 'Metamielocito + banda', phase: 'post', curso: 22, ref: 20.2, range: 'meta 1,0–12,0 · banda 6,5–26,2' },
  { st: 'Segmentado', phase: 'post', curso: 20, ref: 9.8, range: '2,5–19,7' },
] as const

type Show = 'ambos' | 'curso' | 'ref'

export function MarrowGranuloShare() {
  const [show, setShow] = useState<Show>('ambos')
  const [sel, setSel] = useState(2)
  const W = 820, H = 300, pl = 46, pr = 14, pt = 40, pb = 54
  const n = MO_STAGES.length
  const bw = (W - pl - pr) / n
  const yMax = 25
  const y = (v: number) => pt + (1 - v / yMax) * (H - pt - pb)
  const sum = (k: 'curso' | 'ref', ph: 'mit' | 'post') => MO_STAGES.filter((s) => s.phase === ph).reduce((a, s) => a + s[k], 0)
  const c = { mit: sum('curso', 'mit'), post: sum('curso', 'post') }
  const r = { mit: sum('ref', 'mit'), post: sum('ref', 'post') }
  const s = MO_STAGES[sel]
  const C1 = '#c2410c', C2 = '#1f6fb2'
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 6 }}>
        <div className="seg">
          <button className={show === 'ambos' ? 'on' : ''} onClick={() => setShow('ambos')}>Comparar</button>
          <button className={show === 'curso' ? 'on' : ''} onClick={() => setShow('curso')}>Apuntes del curso</button>
          <button className={show === 'ref' ? 'on' : ''} onClick={() => setShow('ref')}>Parmentier et al. 2020</button>
        </div>
      </div>
      <div className="legend-row" style={{ marginBottom: 4 }}>
        {show !== 'ref' && <span><span className="swatch" style={{ background: C1 }} /> Apuntes del curso</span>}
        {show !== 'curso' && <span><span className="swatch" style={{ background: C2 }} /> Media en 236 donantes sanos (humano)</span>}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Porcentaje de cada estadio granulocítico en la médula ósea">
        {/* fondos de fase */}
        <rect x={pl} y={pt - 30} width={bw * 3} height={H - pb - pt + 30} fill="var(--baso-soft)" opacity={0.55} rx={8} />
        <rect x={pl + bw * 3} y={pt - 30} width={bw * 2} height={H - pb - pt + 30} fill="var(--acido-soft)" opacity={0.55} rx={8} />
        <text x={pl + bw * 1.5} y={pt - 12} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Fase mitótica (se dividen)</text>
        <text x={pl + bw * 4} y={pt - 12} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Fase posmitótica (maduran y esperan)</text>
        {[0, 5, 10, 15, 20, 25].map((v) => (
          <g key={v}>
            <line x1={pl} x2={W - pr} y1={y(v)} y2={y(v)} stroke="var(--border)" />
            <text x={pl - 6} y={y(v) + 4} fontSize={12} textAnchor="end" className="svg-muted">{v} %</text>
          </g>
        ))}
        {MO_STAGES.map((d, i) => {
          const x0 = pl + i * bw
          const bars: { v: number; col: string; off: number }[] = []
          if (show !== 'ref') bars.push({ v: d.curso, col: C1, off: show === 'ambos' ? 0.2 : 0.32 })
          if (show !== 'curso') bars.push({ v: d.ref, col: C2, off: show === 'ambos' ? 0.52 : 0.32 })
          return (
            <g key={i} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
              <rect x={x0 + 4} y={pt} width={bw - 8} height={H - pb - pt} fill={sel === i ? 'var(--accent-soft)' : 'transparent'} opacity={0.6} rx={6} />
              {bars.map((b, k) => (
                <g key={k}>
                  <rect x={x0 + bw * b.off} y={y(b.v)} width={bw * 0.28} height={y(0) - y(b.v)} fill={b.col} rx={3} />
                  <text x={x0 + bw * b.off + bw * 0.14} y={y(b.v) - 5} fontSize={12} textAnchor="middle" fontWeight={700} fill={b.col}>{String(b.v).replace('.', ',')}</text>
                </g>
              ))}
              <text x={x0 + bw / 2} y={H - pb + 20} fontSize={13} textAnchor="middle" className="svg-text" fontWeight={sel === i ? 700 : 500}>{d.st}</text>
            </g>
          )
        })}
        <text x={pl} y={H - 8} fontSize={11.5} className="svg-muted">% de las células nucleadas de la médula ósea (adulto). Haz clic en un estadio.</text>
      </svg>
      <div className="grid-2" style={{ marginTop: 6 }}>
        <div className="card">
          <h4>{s.st}</h4>
          <p className="small" style={{ margin: 0 }}>
            Apuntes del curso: <b>{String(s.curso).replace('.', ',')} %</b>. Donantes sanos: media <b>{String(s.ref).replace('.', ',')} %</b>
            {' '}(intervalo de referencia del 95 %: {s.range} %).
          </p>
        </div>
        <div className="card">
          <h4>Suma por fase</h4>
          <p className="small" style={{ margin: 0 }}>
            Mitótica: curso {String(c.mit).replace('.', ',')} % · donantes {r.mit.toFixed(1).replace('.', ',')} %.<br />
            Posmitótica: curso {c.post} % · donantes {r.post.toFixed(1).replace('.', ',')} %.<br />
            En ambos casos hay <b>más células esperando que dividiéndose</b>: la fase posmitótica es el almacén (la reserva medular).
          </p>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── 2 · Cuenta diferencial: absoluto frente a porcentaje ───────────────────────── */

const DIFF = [
  { k: 'neu', name: 'Neutrófilos', base: 4.4, lo: 1.8, hi: 7.7, color: '#94607b', step: 0.1, max: 16 },
  { k: 'lin', name: 'Linfocitos', base: 2.5, lo: 1.0, hi: 4.8, color: '#5b6fc7', step: 0.1, max: 8 },
  { k: 'mon', name: 'Monocitos', base: 0.3, lo: null, hi: null, color: '#3f9f8f', step: 0.05, max: 2 },
  { k: 'eos', name: 'Eosinófilos', base: 0.2, lo: null, hi: null, color: '#c94a2a', step: 0.05, max: 2 },
  { k: 'bas', name: 'Basófilos', base: 0.05, lo: 0.003, hi: 0.1, color: '#4b3a8f', step: 0.01, max: 0.5 },
] as const
type DK = (typeof DIFF)[number]['k']
const BASE = Object.fromEntries(DIFF.map((d) => [d.k, d.base])) as Record<DK, number>

const SCEN: { label: string; v: Partial<Record<DK, number>>; note: string }[] = [
  { label: 'Valores medios', v: {}, note: 'Valores medios del adulto según los apuntes del curso.' },
  { label: 'Solo bajan los linfocitos', v: { lin: 0.6 }, note: 'Los neutrófilos no cambiaron (4,4 × 10³/µL, normal), pero su porcentaje sube a ~80 % porque el denominador encogió: una «neutrofilia relativa» que no es real.' },
  { label: 'Solo suben los neutrófilos', v: { neu: 12 }, note: 'Los linfocitos siguen en 2,5 × 10³/µL (normal), pero su porcentaje cae a ~17 %: una «linfopenia relativa» que tampoco es real.' },
]

export function DifferentialCount() {
  const [v, setV] = useState<Record<DK, number>>(BASE)
  const [note, setNote] = useState(SCEN[0].note)
  const total = DIFF.reduce((a, d) => a + v[d.k], 0)
  const W = 820, H = 60
  let acc = 0
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {SCEN.map((s) => (
          <button key={s.label} className="btn sm" onClick={() => { setV({ ...BASE, ...s.v }); setNote(s.note) }}>{s.label}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Composición porcentual de los leucocitos">
        {DIFF.map((d) => {
          const w = (v[d.k] / total) * (W - 20)
          const x = 10 + acc
          acc += w
          return (
            <g key={d.k}>
              <rect x={x} y={8} width={Math.max(0, w - 1)} height={34} fill={d.color} />
              {w > 60 && <text x={x + w / 2} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{d.name.slice(0, 4)}. {((v[d.k] / total) * 100).toFixed(0)} %</text>}
            </g>
          )
        })}
        <text x={10} y={56} fontSize={11} className="svg-muted">Barra = 100 % de los leucocitos. Total: {total.toFixed(2).replace('.', ',')} × 10³/µL (referencia del curso: 4,5–11,0)</text>
      </svg>
      <div className="table-wrap" style={{ marginTop: 6 }}>
        <table className="data">
          <thead><tr><th>Tipo</th><th>Absoluto</th><th>%</th><th>Intervalo (curso)</th><th>¿Fuera de rango?</th></tr></thead>
          <tbody>
            {DIFF.map((d) => {
              const out = d.lo !== null && d.hi !== null && (v[d.k] < d.lo || v[d.k] > d.hi)
              return (
                <tr key={d.k}>
                  <td><span className="swatch" style={{ background: d.color }} /> {d.name}</td>
                  <td>
                    <input type="range" min={0} max={d.max} step={d.step} value={v[d.k]} onChange={(e) => setV({ ...v, [d.k]: +e.target.value })} style={{ width: 120, verticalAlign: 'middle' }} />{' '}
                    <span className="mono">{v[d.k].toFixed(d.step < 0.05 ? 2 : d.step < 0.1 ? 2 : 1).replace('.', ',')}</span>
                  </td>
                  <td className="num">{((v[d.k] / total) * 100).toFixed(1).replace('.', ',')}</td>
                  <td>{d.lo !== null && d.hi !== null ? `${String(d.lo).replace('.', ',')}–${String(d.hi).replace('.', ',')}` : '—'}</td>
                  <td>{d.lo === null ? '—' : out ? <b style={{ color: 'var(--bad)' }}>sí</b> : 'no'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 8, minHeight: 44 }}>{note}</p>
      <p className="muted small">
        Los porcentajes son <b>datos composicionales</b>: suman 100 por construcción, así que cambiar una sola variable mueve todas las demás.
        El valor absoluto (= leucocitos totales × porcentaje) no tiene esa restricción. Recuentos e intervalos en × 10³/µL, según los apuntes del curso; varían según el
        analizador y el laboratorio.
      </p>
    </div>
  )
}
