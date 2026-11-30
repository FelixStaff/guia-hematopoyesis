// Diagramas del módulo de regulación: productores de citocinas, red citocina → diana, lazo de la EPO y simulador ODE.

import { useMemo, useState } from 'react'
import { CYTOKINES, cytokine as getCyt } from '../../content/cytokines'
import { NODE } from '../../content/lineage'
import { CellGlyph } from './CellGlyph'
import { CELLS } from '../../content/cells'
import { LineageTree } from './LineageTree'
import { T } from '../ui/Term'

/* ───────────────────────── 1. Quién secreta (nicho) ───────────────────────── */

export function ProducersDiagram() {
  const [hover, setHover] = useState<string | null>(null)
  const W = 860, H = 380
  const sources = [
    { id: 'osteo', label: 'Osteoblastos', sub: 'superficie ósea', x: 110, y: 80 },
    { id: 'endostio', label: 'Células del endostio', sub: 'tapizan el hueso', x: 330, y: 70 },
    { id: 'reticular', label: 'Células reticulares', sub: 'del estroma', x: 130, y: 310 },
    { id: 'adventicia', label: 'Reticulares adventicias', sub: 'pericitos del sinusoide', x: 630, y: 320 },
    { id: 'endotelio', label: 'Células endoteliales', sub: 'pared del sinusoide', x: 740, y: 140 },
  ]
  const cx = 420, cy = 210
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="pd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--warn)" />
          </marker>
        </defs>
        {/* hueso */}
        <path d={`M0 0 H${W} V36 C ${W * 0.7} 52, ${W * 0.3} 26, 0 44 Z`} fill="#efd9b6" stroke="#c9a86d" />
        <text x={W - 16} y={26} textAnchor="end" fontSize={14} fill="#8a6a2f" fontWeight={600}>trabécula ósea</text>
        {/* sinusoide */}
        <path d={`M${W - 90} 40 C ${W - 60} 150, ${W - 120} 260, ${W - 70} ${H}`} stroke="#e9b04a" strokeWidth={12} fill="none" opacity={0.75} />
        <text x={W - 36} y={H - 10} textAnchor="middle" fontSize={13} className="svg-muted">sinusoide</text>
        {/* zona de células hematopoyéticas */}
        <ellipse cx={cx} cy={cy} rx={150} ry={88} fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="5 4" />
        {[
          ['progenitor', -90, -30], ['progenitor', -40, 20], ['cmhem', 0, -20], ['progenitor', 50, 25], ['progenitor', 95, -25],
          ['proeritroblasto', -100, 40], ['mieloblasto', 100, 45], ['progenitor', 10, 55],
        ].map(([id, dx, dy], i) => (
          <CellGlyph key={i} spec={CELLS[id as string].spec} cx={cx + (dx as number)} cy={cy + (dy as number)} r={id === 'cmhem' ? 20 : 15} seed={i + 1} highlight={id === 'cmhem'} />
        ))}
        <text x={cx} y={cy + 104} textAnchor="middle" fontSize={13.5} fontWeight={600} className="svg-text">células madre y progenitores (dianas)</text>
        {sources.map((s) => {
          const on = hover === null || hover === s.id
          const dx = cx - s.x, dy = cy - s.y, d = Math.hypot(dx, dy)
          const ex = cx - (dx / d) * 150 * 0.95, ey = cy - (dy / d) * 88 * 0.95
          return (
            <g key={s.id} opacity={on ? 1 : 0.3} onMouseEnter={() => setHover(s.id)} onMouseLeave={() => setHover(null)} style={{ cursor: 'default' }}>
              <line x1={s.x} y1={s.y} x2={ex} y2={ey} stroke="var(--warn)" strokeWidth={2.5} className="flow" markerEnd="url(#pd-arr)" />
              {[0.3, 0.5, 0.7].map((k) => <circle key={k} cx={s.x + (ex - s.x) * k + 6} cy={s.y + (ey - s.y) * k - 6} r={3.2} fill="#f5c04a" />)}
              <rect x={s.x - 100} y={s.y - 26} width={200} height={50} rx={10} fill="var(--bg-elev)" stroke="var(--warn)" strokeWidth={1.5} />
              <text x={s.x} y={s.y - 4} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">{s.label}</text>
              <text x={s.x} y={s.y + 14} textAnchor="middle" fontSize={12.5} className="svg-muted">{s.sub}</text>
            </g>
          )
        })}
        <g transform="translate(20, 355)">
          <circle cx={6} cy={0} r={4} fill="#f5c04a" />
          <text x={16} y={4} fontSize={13} className="svg-muted">citocinas secretadas → estimulan o inhiben</text>
        </g>
      </svg>
    </div>
  )
}

/* ───────────────────────── 2. Red citocina → diana ───────────────────────── */

export function CytokineExplorer() {
  const [id, setId] = useState('epo')
  const c = getCyt(id)!
  const main = c.targets.filter((t) => t.role === 'main').map((t) => NODE.get(t.node)!.label)
  const co = c.targets.filter((t) => t.role === 'co').map((t) => NODE.get(t.node)!.label)
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 12 }}>
        {CYTOKINES.map((k) => (
          <button key={k.id} className={`btn sm ${id === k.id ? 'on' : ''}`} onClick={() => setId(k.id)}
            style={{ borderLeft: `4px solid ${k.effect === 'stim' ? 'var(--ok)' : 'var(--bad)'}` }}>
            {k.name}
          </button>
        ))}
      </div>
      <div className="panel" style={{ margin: '0 0 12px' }}>
        <div className="panel-title">
          <T id={c.glossId}>{c.name}</T> <span className="muted" style={{ fontWeight: 400 }}>— {c.full}</span>{' '}
          <span className={`pill ${c.effect === 'stim' ? 'stim' : 'inhib'}`}>{c.effect === 'stim' ? 'estimulante' : 'inhibidor'}</span>
        </div>
        <p style={{ margin: '6px 0' }}><b>Según la tabla:</b> {c.activity}</p>
        <p className="small" style={{ margin: '4px 0' }}>
          <b>Dianas principales:</b> {main.join(', ')}{co.length > 0 && <> · <b>coestimula / acción secundaria:</b> {co.join(', ')}</>}
        </p>
        {c.note && <p className="small muted" style={{ margin: '4px 0' }}>{c.note}</p>}
        <p className="small" style={{ margin: '4px 0', color: 'var(--ok)' }}><b>Quién la produce (dato extra):</b> {c.producers}</p>
      </div>
      <LineageTree cytokine={id} compact />
      <div className="legend-row" style={{ marginTop: 6 }}>
        <span><span className="swatch" style={{ background: 'var(--ok-soft)', border: '2px solid var(--ok)' }} /> estimula (acción principal)</span>
        <span><span className="swatch" style={{ background: 'var(--ok-soft)', border: '2px dashed var(--ok)' }} /> coestimula / acción secundaria</span>
        <span><span className="swatch" style={{ background: 'var(--bad-soft)', border: '2px solid var(--bad)' }} /> inhibe</span>
      </div>
    </div>
  )
}

/** Matriz citocina × célula: vista "tabla de verdad" de la red. */
export function CytokineMatrix() {
  const cols = ['cmhem', 'cmp', 'gemm', 'gm', 'ufcg', 'ufcm', 'mege', 'cmhe', 'ufce', 'ufcmeg', 'megacariocito', 'neutrofilo', 'monocito', 'eritrocito']
  return (
    <div className="table-wrap">
      <table className="data" style={{ fontSize: '.78rem' }}>
        <thead>
          <tr><th>Citocina</th>{cols.map((c) => <th key={c} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', padding: '8px 4px', textTransform: 'none' }}>{NODE.get(c)!.label}</th>)}</tr>
        </thead>
        <tbody>
          {CYTOKINES.map((k) => (
            <tr key={k.id} className={k.effect === 'stim' ? 'row-stim' : 'row-inhib'}>
              <td><b>{k.name}</b></td>
              {cols.map((c) => {
                const t = k.targets.find((x) => x.node === c)
                return (
                  <td key={c} style={{ textAlign: 'center', padding: 4, background: t ? (t.inhib ? 'var(--bad-soft)' : t.role === 'main' ? 'var(--ok-soft)' : 'transparent') : undefined }}>
                    {t ? (t.inhib ? '−' : t.role === 'main' ? '+' : '(+)') : ''}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ───────────────────────── 3. Lazo de realimentación de la EPO ───────────────────────── */

export function EpoLoop() {
  const W = 900, H = 330
  const blocks = [
    { x: 10, y: 60, w: 220, label: 'Sensor de O₂ renal', sub: 'células REP peritubulares (HIF-2)', c: 'var(--info)' },
    { x: 330, y: 60, w: 170, label: 'EPO en plasma', sub: 'señal de control', c: 'var(--warn)' },
    { x: 600, y: 60, w: 250, label: 'Médula ósea', sub: 'CMHem-E y UFC-E proliferan', c: 'var(--accent)' },
    { x: 660, y: 200, w: 220, label: 'Masa de eritrocitos', sub: 'hematocrito', c: 'var(--l-ery)' },
    { x: 300, y: 200, w: 250, label: 'Aporte de O₂ a tejidos', sub: 'incluido el riñón', c: 'var(--ok)' },
  ]
  const b = (i: number) => blocks[i]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="el-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
        </marker>
      </defs>
      {blocks.map((k, i) => (
        <g key={i}>
          <rect x={k.x} y={k.y} width={k.w} height={58} rx={10} fill="var(--bg-elev)" stroke={k.c} strokeWidth={2.5} />
          <text x={k.x + k.w / 2} y={k.y + 26} textAnchor="middle" fontSize={17} fontWeight={700} className="svg-text">{k.label}</text>
          <text x={k.x + k.w / 2} y={k.y + 46} textAnchor="middle" fontSize={13} className="svg-muted">{k.sub}</text>
        </g>
      ))}
      {/* flechas */}
      <line x1={b(0).x + b(0).w} y1={89} x2={b(1).x - 4} y2={89} stroke="var(--text-2)" strokeWidth={2.2} markerEnd="url(#el-arr)" />
      <text x={(b(0).x + b(0).w + b(1).x) / 2} y={80} textAnchor="middle" fontSize={13} className="svg-muted">hipoxia</text>
      <line x1={b(1).x + b(1).w} y1={89} x2={b(2).x - 4} y2={89} stroke="var(--text-2)" strokeWidth={2.2} markerEnd="url(#el-arr)" />
      <text x={(b(1).x + b(1).w + b(2).x) / 2} y={80} textAnchor="middle" fontSize={13} className="svg-muted">estimula</text>
      <path d={`M ${b(2).x + b(2).w} 89 C ${b(2).x + b(2).w + 80} 89, ${b(3).x + b(3).w / 2} 120, ${b(3).x + b(3).w / 2} ${b(3).y - 4}`} fill="none" stroke="var(--text-2)" strokeWidth={2.2} markerEnd="url(#el-arr)" />
      <text x={b(3).x + b(3).w / 2 - 12} y={160} textAnchor="end" fontSize={13} className="svg-muted">retardo ≈ días</text>
      <line x1={b(3).x} y1={229} x2={b(4).x + b(4).w + 4} y2={229} stroke="var(--text-2)" strokeWidth={2.2} markerEnd="url(#el-arr)" />
      <path d={`M ${b(4).x} 229 C ${b(0).x + b(0).w / 2} 229, ${b(0).x + b(0).w / 2} 200, ${b(0).x + b(0).w / 2} ${b(0).y + 62}`} fill="none" stroke="var(--text-2)" strokeWidth={2.2} markerEnd="url(#el-arr)" />
      <circle cx={b(0).x + b(0).w / 2 + 22} cy={150} r={14} fill="var(--bad-soft)" stroke="var(--bad)" strokeWidth={2} />
      <text x={b(0).x + b(0).w / 2 + 22} y={156} textAnchor="middle" fontSize={18} fontWeight={800} fill="var(--bad)">−</text>
      <text x={b(0).x + b(0).w / 2 + 44} y={180} fontSize={13} className="svg-muted">más O₂ → menos EPO</text>
      {/* perturbaciones */}
      <g>
        <text x={b(3).x + b(3).w / 2} y={304} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--bad)">hemorragia: masa ↓</text>
        <line x1={b(3).x + b(3).w / 2} y1={288} x2={b(3).x + b(3).w / 2} y2={262} stroke="var(--bad)" strokeWidth={2} markerEnd="url(#el-arr)" />
        <text x={b(4).x + b(4).w / 2} y={304} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--bad)">altura: pO₂ del aire ↓</text>
        <line x1={b(4).x + b(4).w / 2} y1={288} x2={b(4).x + b(4).w / 2} y2={262} stroke="var(--bad)" strokeWidth={2} markerEnd="url(#el-arr)" />
      </g>
      <text x={b(2).x + b(2).w / 2} y={30} textAnchor="middle" fontSize={13} className="svg-muted">+ reserva de reticulocitos (inmediata)</text>
      <line x1={b(2).x + b(2).w / 2} y1={36} x2={b(2).x + b(2).w / 2} y2={b(2).y - 2} stroke="var(--border-strong)" strokeDasharray="3 3" />
    </svg>
  )
}

/* ───────────────────────── 4. Simulador ODE ───────────────────────── */

type Scenario = 'none' | 'hemorrhage' | 'altitude'

interface SimParams { gain: number; delay: number; reserve: boolean; scenario: Scenario; lifespan?: number }

interface SimOut { t: number[]; H: number[]; E: number[]; R: number[]; P: number[] }

const DAYS = 90
const DT = 0.02
// Parámetros con respaldo bibliográfico (ver M05, sección del simulador):
// · vida del eritrocito por especie (eClinPath, «Normal erythrocytes»): perro 110–120 d, gato 65–76, caballo 140–150, bovino ~160;
// · TAU_E: la EPO tiene una vida media plasmática de 4–8 h (Souma et al. 2015) → constante de tiempo ≈ t½/ln 2 ≈ 0,35 d;
// · EMAX: la EPO endógena multiplica por ~5 la producción de hemoglobina en ovejas anémicas (Freise et al. 2007).
export const SPECIES_LIFESPAN = { humano: 120, perro: 115, gato: 70, caballo: 145, bovino: 160 } as const
export type SimSpecies = keyof typeof SPECIES_LIFESPAN
const TAU_E = 0.35   // días
const EMAX = 5       // respuesta medular máxima ≈ 5 × la basal
const R0 = 0.04      // reserva de reticulocitos (fracción de masa; exagerada para que se vea)

export function simulate({ gain, delay, reserve, scenario, lifespan = SPECIES_LIFESPAN.perro }: SimParams): SimOut {
  const LIFESPAN = lifespan
  const k = 3 / delay // 3 compartimentos en serie → retardo de Erlang con media `delay`
  const p0 = 1 / LIFESPAN // producción basal = pérdida basal (estado estacionario con H = 1)
  let H = 1, E = 1, R = reserve ? R0 : 0
  let P1 = p0 / k, P2 = p0 / k, P3 = p0 / k
  const out: SimOut = { t: [], H: [], E: [], R: [], P: [] }
  const steps = Math.round(DAYS / DT)
  for (let i = 0; i <= steps; i++) {
    const t = i * DT
    if (scenario === 'hemorrhage' && Math.abs(t - 5) < DT / 2) H *= 0.7
    const air = scenario === 'altitude' && t >= 5 ? 0.8 : 1
    const O = H * air
    const d = 1 - O
    const Etarget = Math.exp(gain * Math.max(-0.5, Math.min(0.6, d)))
    const f = (EMAX * E) / (EMAX - 1 + E) // saturación de la respuesta medular
    const release = reserve ? 4 * R * Math.max(0, d - 0.03) : 0
    const refill = reserve ? 0.15 * (R0 - R) * (d < 0.1 ? 1 : 0.2) : 0
    const out3 = k * P3
    const dE = (Etarget - E) / TAU_E
    const dP1 = p0 * f - k * P1
    const dP2 = k * P1 - k * P2
    const dP3 = k * P2 - k * P3
    const dH = out3 + release - H / LIFESPAN
    const dR = refill - release
    if (i % 10 === 0) { out.t.push(t); out.H.push(H); out.E.push(E); out.R.push(R0 ? R / R0 : 0); out.P.push((P1 + P2 + P3) / (3 * p0 / k)) }
    E += dE * DT; P1 += dP1 * DT; P2 += dP2 * DT; P3 += dP3 * DT; H += dH * DT; R += dR * DT
  }
  return out
}

export function EpoSimulator() {
  const [gain, setGain] = useState(7)
  const [delay, setDelay] = useState(5)
  const [reserve, setReserve] = useState(true)
  const [scenario, setScenario] = useState<Scenario>('hemorrhage')
  const [species, setSpecies] = useState<SimSpecies>('humano')
  const lifespan = SPECIES_LIFESPAN[species]
  const sim = useMemo(() => simulate({ gain, delay, reserve, scenario, lifespan }), [gain, delay, reserve, scenario, lifespan])

  const W = 820, pl = 54, pr = 54
  const x = (t: number) => pl + (t / DAYS) * (W - pl - pr)
  // panel superior: masa eritrocitaria (0.5–1.35) y reserva (0–1, eje der.)
  const T1 = 20, H1 = 200
  const yH = (v: number) => T1 + (1 - (v - 0.5) / 0.85) * H1
  const yR = (v: number) => T1 + (1 - v) * H1
  // panel inferior: EPO en escala log (0.3–40)
  const T2 = 270, H2 = 150
  const yE = (v: number) => T2 + (1 - (Math.log10(v) - Math.log10(0.3)) / (Math.log10(40) - Math.log10(0.3))) * H2
  const path = (ys: number[], fy: (v: number) => number) => ys.map((v, i) => `${i ? 'L' : 'M'}${x(sim.t[i]).toFixed(1)} ${fy(v).toFixed(1)}`).join('')

  const minH = Math.min(...sim.H)
  const tMin = sim.t[sim.H.indexOf(minH)]
  const target = scenario === 'altitude' ? 1 / 0.8 : 1
  const rec = sim.t.findIndex((t, i) => t > tMin && sim.H[i] >= target * 0.95 + (scenario === 'none' ? 1 : 0))
  const maxE = Math.max(...sim.E)

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <button className={`btn sm ${scenario === 'hemorrhage' ? 'on' : ''}`} onClick={() => setScenario('hemorrhage')}>🩸 Hemorragia aguda −30 % (día 5)</button>
        <button className={`btn sm ${scenario === 'altitude' ? 'on' : ''}`} onClick={() => setScenario('altitude')}>⛰ Hipoxia de altura (desde día 5)</button>
        <button className={`btn sm ${scenario === 'none' ? 'on' : ''}`} onClick={() => setScenario('none')}>Sin perturbación</button>
        <button className="btn sm ghost" onClick={() => { setGain(7); setDelay(5); setReserve(true); setScenario('hemorrhage'); setSpecies('humano') }}>↺ Reset</button>
      </div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <span className="small muted" style={{ alignSelf: 'center' }}>Especie (vida del eritrocito, L):</span>
        {(Object.keys(SPECIES_LIFESPAN) as SimSpecies[]).map((s) => (
          <button key={s} className={`btn sm ${species === s ? 'on' : ''}`} onClick={() => setSpecies(s)}>{s} · {SPECIES_LIFESPAN[s]} d</button>
        ))}
      </div>
      <div className="range-row"><span>Ganancia del sensor (g)</span><input type="range" min={1} max={14} step={0.5} value={gain} onChange={(e) => setGain(+e.target.value)} /><output>{gain}</output></div>
      <div className="range-row"><span>Retardo de maduración (τ, días)</span><input type="range" min={2} max={12} step={0.5} value={delay} onChange={(e) => setDelay(+e.target.value)} /><output>{delay}</output></div>
      <label className="check" style={{ margin: '4px 0 10px' }}><input type="checkbox" checked={reserve} onChange={(e) => setReserve(e.target.checked)} /> Reserva medular de reticulocitos activa</label>

      <svg viewBox={`0 0 ${W} 460`} style={{ width: '100%' }} role="img" aria-label="Simulación">
        {/* Ejes y rejilla superiores */}
        {[0.6, 0.8, 1.0, 1.2].map((v) => (
          <g key={v}>
            <line x1={pl} x2={W - pr} y1={yH(v)} y2={yH(v)} stroke={v === 1 ? 'var(--border-strong)' : 'var(--border)'} strokeDasharray={v === 1 ? '5 4' : undefined} />
            <text x={pl - 6} y={yH(v) + 4} fontSize={12.5} textAnchor="end" className="svg-muted">{v.toFixed(1)}</text>
          </g>
        ))}
        {[0, 0.5, 1].map((v) => <text key={v} x={W - pr + 6} y={yR(v) + 4} fontSize={12.5} className="svg-muted">{v}</text>)}
        <text x={pl} y={T1 - 6} fontSize={14} fontWeight={700} fill="var(--l-ery)">Masa eritrocitaria (1 = normal)</text>
        <text x={W - pr} y={T1 - 6} fontSize={13} textAnchor="end" fill="var(--l-mono)">– – reserva de reticulocitos (0–1)</text>
        {scenario !== 'none' && <line x1={x(5)} x2={x(5)} y1={T1} y2={T2 + H2} stroke="var(--bad)" strokeDasharray="3 3" />}
        {reserve && <path d={path(sim.R, yR)} fill="none" stroke="var(--l-mono)" strokeWidth={2} strokeDasharray="6 4" />}
        <path d={path(sim.H, yH)} fill="none" stroke="var(--l-ery)" strokeWidth={3} />
        {/* Panel inferior: EPO */}
        {[0.5, 1, 2, 5, 10, 20].map((v) => (
          <g key={v}>
            <line x1={pl} x2={W - pr} y1={yE(v)} y2={yE(v)} stroke={v === 1 ? 'var(--border-strong)' : 'var(--border)'} strokeDasharray={v === 1 ? '5 4' : undefined} />
            <text x={pl - 6} y={yE(v) + 4} fontSize={12.5} textAnchor="end" className="svg-muted">{v}×</text>
          </g>
        ))}
        <text x={pl} y={T2 - 6} fontSize={14} fontWeight={700} fill="var(--warn)">EPO plasmática (× basal, escala log)</text>
        <path d={path(sim.E.map((v) => Math.max(0.3, Math.min(40, v))), yE)} fill="none" stroke="var(--warn)" strokeWidth={3} />
        {Array.from({ length: 10 }, (_, i) => i * 10).map((t) => (
          <text key={t} x={x(t)} y={T2 + H2 + 18} fontSize={12.5} textAnchor="middle" className="svg-muted">{t}</text>
        ))}
        <text x={W / 2} y={T2 + H2 + 36} fontSize={13} textAnchor="middle" className="svg-muted">días</text>
      </svg>
      <div className="grid-3" style={{ marginTop: 8 }}>
        <div className="card"><h4>Mínimo de masa</h4><p className="mono">{minH.toFixed(2)} (día {tMin.toFixed(1)})</p></div>
        <div className="card"><h4>Pico de EPO</h4><p className="mono">{maxE.toFixed(1)}× basal</p></div>
        <div className="card"><h4>{scenario === 'altitude' ? 'Llega al 95 % del nuevo equilibrio (1,25)' : 'Recupera el 95 %'}</h4><p className="mono">{scenario === 'none' ? '—' : rec > 0 ? `día ${sim.t[rec].toFixed(0)}` : `> ${DAYS} días`}</p></div>
      </div>
    </div>
  )
}
