// Diagramas específicos de la granulopoyesis (módulo 7).

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

// ─────────────────────────────────────────────────────────────────────────────
// 1. Reconstrucción interactiva de la Fig. 8: las tres ramas
// ─────────────────────────────────────────────────────────────────────────────

interface BNode {
  key: string
  cell: string
  name: string
  x: number
  y: number
  r: number
  parent?: string
  branch: 'comun' | 'eos' | 'bas' | 'neu'
  text: ReactNode
}

const BNODES: BNode[] = [
  { key: '1', cell: 'mieloblasto', name: 'Mieloblasto', x: 95, y: 175, r: 42, branch: 'comun',
    text: <>Núcleo grande y laxo con <b>3–5 nucléolos</b>; citoplasma <b>intensamente basófilo, sin gránulos</b>. Alta actividad mitótica.</> },
  { key: '2', cell: 'promielocito', name: 'Promielocito', x: 245, y: 175, r: 46, parent: '1', branch: 'comun',
    text: <>Un poco más grande; núcleo grande, esférico y <b>excéntrico</b>; citoplasma basófilo con regiones eosinofílicas donde están los <b>gránulos primarios</b>. Alta actividad mitótica.</> },
  { key: '3', cell: 'mielocito', name: 'Mielocito', x: 392, y: 175, r: 38, parent: '2', branch: 'comun',
    text: <>Más pequeño que el mieloblasto; núcleo más o menos esférico, <b>sin nucléolo evidente</b>, que se invagina más con cada división; basofilia leve. <b>Baja</b> actividad mitótica.</> },
  { key: '4a', cell: 'metamielocito-eosinofilo', name: 'Metamielocito eosinófilo', x: 560, y: 62, r: 34, parent: '3', branch: 'eos',
    text: <>Gránulos específicos con afinidad por <b>colorantes ácidos</b> (rosa-anaranjados). Núcleo arriñonado. Ya no se divide.</> },
  { key: '4b', cell: 'metamielocito-basofilo', name: 'Metamielocito basófilo', x: 560, y: 175, r: 34, parent: '3', branch: 'bas',
    text: <>Gránulos específicos con afinidad por <b>colorantes básicos</b> (azul-violeta oscuro). Núcleo arriñonado. Ya no se divide.</> },
  { key: '4c', cell: 'metamielocito', name: 'Metamielocito neutrófilo', x: 560, y: 288, r: 34, parent: '3', branch: 'neu',
    text: <>Gránulos específicos que <b>se tiñen débilmente</b>. Núcleo arriñonado. Citoplasma levemente acidófilo. Ya no se divide.</> },
  { key: '5a', cell: 'eosinofilo', name: 'Eosinófilo maduro', x: 720, y: 62, r: 37, parent: '4a', branch: 'eos',
    text: <>Maduro <b>bilobulado</b>. Por eso su estadio en banda es difícil de reconocer.</> },
  { key: '5b', cell: 'basofilo', name: 'Basófilo maduro', x: 720, y: 175, r: 37, parent: '4b', branch: 'bas',
    text: <>Maduro; también puede ser <b>bilobulado</b>. Los gránulos oscuros suelen tapar parcialmente el núcleo.</> },
  { key: '5c', cell: 'banda', name: 'Neutrófilo en banda', x: 712, y: 288, r: 34, parent: '4c', branch: 'neu',
    text: <>Núcleo <b>elongado en herradura de caballo</b>, todavía sin lóbulos.</> },
  { key: '6', cell: 'neutrofilo', name: 'Neutrófilo segmentado', x: 855, y: 288, r: 36, parent: '5c', branch: 'neu',
    text: <>Neutrófilo maduro: núcleo con <b>3 a 5 lóbulos</b>.</> },
]

const SHORT: Record<string, string> = { '1': 'mieloblasto', '2': 'promielocito', '3': 'mielocito', '4a': 'metamielocito', '4b': 'metamielocito', '4c': 'metamielocito', '5a': 'eosinófilo', '5b': 'basófilo', '5c': 'banda', '6': 'segmentado' }

const BRANCH_COLOR = { comun: 'var(--l-gran)', eos: '#c94a2a', bas: '#7d63d0', neu: '#94607b' }

export function GranuloBranches() {
  const [sel, setSel] = useState('3')
  const byKey = useMemo(() => new Map(BNODES.map((n) => [n.key, n])), [])
  // camino desde la raíz hasta el nodo seleccionado
  const path = useMemo(() => {
    const p = new Set<string>()
    let cur: BNode | undefined = byKey.get(sel)
    while (cur) { p.add(cur.key); cur = cur.parent ? byKey.get(cur.parent) : undefined }
    return p
  }, [sel, byKey])
  const node = byKey.get(sel)!
  const W = 920, H = 370

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="arr-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
        </defs>
        {/* fondos: compartimento proliferativo vs. de maduración */}
        <rect x={20} y={4} width={445} height={H - 34} rx={12} fill="var(--baso-soft)" opacity={0.6} />
        <rect x={490} y={4} width={W - 496} height={H - 34} rx={12} fill="var(--acido-soft)" opacity={0.6} />
        <text x={242} y={H - 10} textAnchor="middle" fontSize={16} fontWeight={600} className="svg-muted">Se dividen (mitosis)</text>
        <text x={(490 + W) / 2} y={H - 10} textAnchor="middle" fontSize={16} fontWeight={600} className="svg-muted">Ya no se dividen: solo maduran</text>
        {BNODES.filter((n) => n.parent).map((n) => {
          const p = byKey.get(n.parent!)!
          const on = path.has(n.key) && path.has(p.key)
          return (
            <line key={'e' + n.key} x1={p.x + p.r + 2} y1={p.y} x2={n.x - n.r - 6} y2={n.y}
              stroke={on ? BRANCH_COLOR[n.branch] : 'var(--border-strong)'} strokeWidth={on ? 3 : 1.6} markerEnd="url(#arr-g)" />
          )
        })}
        {BNODES.map((n) => (
          <g key={n.key} onClick={() => setSel(n.key)} style={{ cursor: 'pointer' }} opacity={path.has(n.key) || sel === n.key ? 1 : 0.7}>
            <CellGlyph spec={CELLS[n.cell].spec} cx={n.x} cy={n.y} r={n.r} seed={n.key.charCodeAt(0) + n.key.length} highlight={sel === n.key} />
            <text x={n.x - n.r - 2} y={n.y - n.r + 6} fontSize={17} fontWeight={800} fill={BRANCH_COLOR[n.branch]} textAnchor="end">{n.key}</text>
            <text x={n.x} y={n.y + n.r + 20} fontSize={15.5} textAnchor="middle" className="svg-text" fontWeight={sel === n.key ? 700 : 500}>{SHORT[n.key]}</text>
          </g>
        ))}
      </svg>
      <div className="panel" style={{ margin: '8px 0 0' }}>
        <div className="panel-title"><span style={{ color: BRANCH_COLOR[node.branch] }}>{node.key}</span> · {node.name}</div>
        <p style={{ margin: 0 }}>{node.text}</p>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        Haz clic en cualquier célula: se resalta su camino desde el mieloblasto. Numeración igual que en la Fig. 8 (en el original, 4a/4b/4c
        se dibujan como una única célula dividida en tres sectores para indicar los tres tipos posibles de metamielocito).
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Vaso sanguíneo: reserva marginal (pared) vs. circulante (centro)
// ─────────────────────────────────────────────────────────────────────────────

interface Particle { x: number; y: number; vx: number; marginal: boolean; phase: number }

function initParticles(): Particle[] {
  const ps: Particle[] = []
  for (let i = 0; i < 16; i++) {
    // la mitad marginales (pegados a pared superior/inferior), la mitad circulantes
    const marginal = i % 2 === 0
    const top = i % 4 === 0
    ps.push({
      x: (i * 61) % 760,
      y: marginal ? (top ? 54 : 186) : 95 + ((i * 37) % 50),
      vx: marginal ? 0.18 : 2.2 + ((i * 13) % 10) / 10,
      marginal,
      phase: i,
    })
  }
  return ps
}

export function VesselPools() {
  const [demarg, setDemarg] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [, force] = useState(0)
  const ps = useRef<Particle[]>(initParticles())
  const rbc = useRef(Array.from({ length: 26 }, (_, i) => ({ x: (i * 37) % 760, y: 70 + ((i * 53) % 100), v: 2 + (i % 5) * 0.3 })))

  useEffect(() => {
    if (!playing) return
    let raf = 0
    const tick = () => {
      for (const p of ps.current) {
        const targetMarg = p.marginal && !demarg
        if (targetMarg) {
          const wallY = p.phase % 4 === 0 ? 54 : 186
          p.y += (wallY - p.y) * 0.05
          p.vx += (0.18 - p.vx) * 0.05
        } else {
          const cy = 95 + ((p.phase * 37) % 50)
          p.y += (cy - p.y) * 0.04
          p.vx += (2.4 - p.vx) * 0.03
        }
        p.x += p.vx
        if (p.x > 790) p.x = -30
      }
      for (const r of rbc.current) { r.x += r.v; if (r.x > 790) r.x = -20 }
      force((v) => v + 1)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, demarg])

  const nCirc = ps.current.filter((p) => p.y > 75 && p.y < 165).length
  const nMarg = ps.current.length - nCirc

  return (
    <div>
      <svg viewBox="0 0 760 250" style={{ width: '100%', background: 'var(--bg-sunken)', borderRadius: 10 }}>
        {/* paredes */}
        <rect x={0} y={20} width={760} height={18} fill="#e9b04a" opacity={0.8} />
        <rect x={0} y={202} width={760} height={18} fill="#e9b04a" opacity={0.8} />
        <rect x={0} y={38} width={760} height={164} fill="rgba(222,82,100,.10)" />
        <text x={10} y={15} fontSize={13} className="svg-muted">pared del vaso (endotelio) — capilar o vénula</text>
        {/* flujo central */}
        <path d="M 20 120 L 740 120" stroke="var(--text-3)" strokeWidth={1.2} className="flow" opacity={0.6} />
        {rbc.current.map((r, i) => (
          <ellipse key={i} cx={r.x} cy={r.y} rx={6} ry={5} fill="#e0707f" opacity={0.55} />
        ))}
        {ps.current.map((p, i) => (
          <g key={i}>
            <CellGlyph spec={CELLS.neutrofilo.spec} cx={p.x} cy={p.y} r={13} seed={i + 4} />
          </g>
        ))}
        {/* jeringa: el análisis de sangre toma una muestra del centro */}
        <g transform="translate(600, 232)">
          <rect x={-95} y={-13} width={190} height={22} rx={11} fill="var(--bg-elev)" stroke="var(--border-strong)" />
          <text x={0} y={3} textAnchor="middle" fontSize={13} className="svg-text">recuento = solo circulantes</text>
        </g>
      </svg>
      <div className="btn-row" style={{ marginTop: 10 }}>
        <button className={`btn sm ${demarg ? 'on' : ''}`} onClick={() => setDemarg((d) => !d)}>
          {demarg ? 'Quitar estímulo' : 'Estrés / adrenalina: demarginación'}
        </button>
        <button className="btn sm" onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={14} /> : <Play size={14} />} {playing ? 'Pausa' : 'Reanudar'}</button>
        <span className="chip">Marginales: <b className="mono">{nMarg}</b></span>
        <span className="chip">Circulantes: <b className="mono">{nCirc}</b></span>
        <span className="muted small">(16 neutrófilos en total en ambos casos)</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Simulador de compartimentos (ODE, Euler)
//    Humano (por defecto): t½ en sangre ≈ 7 h (Summers et al. 2010: 6–8 h, marcaje con DFP); marginal:circulante ≈ 51:49
//    (Summers 2010) → ratio ≈ 1; tránsito posmitótico ≈ 5,5 días (Summers: 4–6 d; Overbeeke 2022: 5–6 d; Dancey 1976: 6,6 d).
//    Perro: t½ = 6,7 h y tránsito posmitótico 82 h (Deubelbeiss et al. 1975); marginal:circulante ≈ 1:1 en el perro y 2–3:1
//    en el gato (eClinPath). Bovino: reserva medular pequeña (eClinPath, MSD); su tamaño exacto no está en las fuentes → ×0,2.
//    Las intensidades de los estímulos (×2, ×3…) son ilustrativas.
// ─────────────────────────────────────────────────────────────────────────────

export type Species = 'humano' | 'perro' | 'gato' | 'bovino'

export const SPECIES: Record<Species, { label: string; ratio: number; storeH: number; tHalf: number; note: string }> = {
  humano: { label: 'Humano', ratio: 1, storeH: 132, tHalf: 7, note: 'marginal:circulante ≈ 51:49; t½ en sangre ≈ 7 h; tránsito posmitótico ≈ 5,5 días' },
  perro: { label: 'Perro', ratio: 1, storeH: 82, tHalf: 6.7, note: 'marginal:circulante ≈ 1:1; gran reserva medular (≈ 3,4 días de producción)' },
  gato: { label: 'Gato', ratio: 3, storeH: 82, tHalf: 6.7, note: 'marginal:circulante hasta ≈ 3:1 (2–3:1); reserva como la del perro (supuesto)' },
  bovino: { label: 'Bovino', ratio: 1, storeH: 16, tHalf: 6.7, note: 'reserva medular pequeña (tamaño ilustrativo: ×0,2 la del perro)' },
}

interface Params { P: number; rRel: number; kCM: number; kMC: number; kOut: number; kDeath: number }

const BLOOD = 100                // C + M en unidades arbitrarias

export function baseline(sp: Species) {
  const s = SPECIES[sp]
  const kOut = Math.LN2 / s.tHalf              // 1/h → tiempo medio de permanencia 1/k_out
  const kMC = 1.0                              // marginal → circulante (1/h): intercambio rápido
  const kCM = s.ratio * (kMC + kOut)           // elegido para que M*/C* = ratio
  const P = kOut * BLOOD                       // en equilibrio, producción = salida de la sangre
  const p: Params = { P, rRel: 1 / s.storeH, kCM, kMC, kOut, kDeath: 1 / 24 }
  const C = BLOOD / (1 + s.ratio)
  const x0 = { B: P * s.storeH, C, M: BLOOD - C, T: P * 24 }
  return { p, x0 }
}

type Scenario = { demarg: boolean; cort: boolean; infect: boolean; t0: number }
const T_MAX = 168

function simulate(sp: Species, sc: Scenario, hours = T_MAX, dt = 0.02) {
  const { p: BP, x0 } = baseline(sp)
  let { B, C, M, T } = x0
  const out: { t: number; B: number; C: number; M: number; T: number }[] = []
  const every = Math.round(0.5 / dt)
  for (let i = 0, t = 0; t <= hours; i++, t += dt) {
    const p = { ...BP }
    const since = t - sc.t0
    // adrenalina: demarginación transitoria (~2 h)
    if (sc.demarg && since >= 0 && since < 2) p.kMC = BP.kMC * 6
    // corticoides: ↑ liberación medular, ↓ marginación, ↓ migración a tejidos; 36 h y luego se apaga
    if (sc.cort && since >= 0) {
      const on = since < 36 ? 1 - Math.exp(-since / 2) : Math.exp(-(since - 36) / 8)
      p.rRel *= 1 + 0.6 * on
      p.kCM *= 1 - 0.3 * on
      p.kOut *= 1 - 0.3 * on
    }
    // infección bacteriana: ↑ consumo en tejidos y ↑ liberación desde el principio; ↑ producción con retraso (12–60 h); 96 h
    if (sc.infect && since >= 0) {
      const on = since < 96 ? 1 - Math.exp(-since / 3) : Math.exp(-(since - 96) / 10)
      const prod = since < 96 ? Math.min(1, Math.max(0, (since - 12) / 48)) : Math.exp(-(since - 96) / 24)
      p.kOut *= 1 + 1.0 * on     // consumo ×2
      p.rRel *= 1 + 2 * on       // liberación ×3
      p.P *= 1 + 2 * prod        // producción ×3
    }
    const dB = p.P - p.rRel * B
    const dC = p.rRel * B - p.kCM * C + p.kMC * M - p.kOut * C
    const dM = p.kCM * C - p.kMC * M - p.kOut * M
    const dT = p.kOut * (C + M) - p.kDeath * T
    B += dB * dt; C += dC * dt; M += dM * dt; T += dT * dt
    if (i % every === 0) out.push({ t, B, C, M, T })
  }
  return { out, x0 }
}

export function PoolSimulator() {
  const [sp, setSp] = useState<Species>('humano')
  const [sc, setSc] = useState<Scenario>({ demarg: false, cort: false, infect: false, t0: 12 })
  const [cursor, setCursor] = useState(24)
  const { out: data, x0: X0 } = useMemo(() => simulate(sp, sc), [sp, sc])
  const W = 760, H = 290, pl = 50, pr = 16, pt = 16, pb = 40
  const tMax = T_MAX
  const series: { key: 'C' | 'M' | 'B' | 'T'; label: string; color: string; base: number; dash?: string; w: number }[] = [
    { key: 'C', label: 'Circulante (lo que mide el análisis)', color: 'var(--accent)', base: X0.C, w: 3.2 },
    { key: 'M', label: 'Marginal (invisible)', color: 'var(--l-gran)', base: X0.M, dash: '6 4', w: 2.2 },
    { key: 'B', label: 'Reserva medular posmitótica', color: 'var(--baso)', base: X0.B, dash: '2 3', w: 2 },
    { key: 'T', label: 'Tejidos', color: 'var(--l-mono)', base: X0.T, w: 1.8 },
  ]
  const allPct = data.flatMap((d) => series.map((s) => (d[s.key] / s.base) * 100))
  const yMax = Math.max(220, Math.ceil(Math.max(...allPct) / 50) * 50)
  const yMin = Math.min(0, Math.floor(Math.min(...allPct) / 50) * 50)
  const x = (t: number) => pl + (t / tMax) * (W - pl - pr)
  const y = (v: number) => pt + (1 - (v - yMin) / (yMax - yMin)) * (H - pt - pb)
  const cur = data.reduce((a, b) => (Math.abs(b.t - cursor) < Math.abs(a.t - cursor) ? b : a), data[0])
  const any = sc.demarg || sc.cort || sc.infect

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <span className="small muted">Especie:</span>
        {(Object.keys(SPECIES) as Species[]).map((k) => (
          <button key={k} className={`btn sm ${sp === k ? 'on' : ''}`} onClick={() => setSp(k)}>{SPECIES[k].label}</button>
        ))}
        <span className="small muted">{SPECIES[sp].note}</span>
      </div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <label className="check"><input type="checkbox" checked={sc.demarg} onChange={(e) => setSc({ ...sc, demarg: e.target.checked })} /> Adrenalina (miedo, excitación: demarginación, ~2 h)</label>
        <label className="check"><input type="checkbox" checked={sc.cort} onChange={(e) => setSc({ ...sc, cort: e.target.checked })} /> Corticoides (estrés o tratamiento: ↑ liberación, ↓ marginación y ↓ salida a tejidos; 36 h)</label>
        <label className="check"><input type="checkbox" checked={sc.infect} onChange={(e) => setSc({ ...sc, infect: e.target.checked })} /> Infección bacteriana (↑ consumo en tejidos, ↑ liberación y, con retraso, ↑ producción; 96 h)</label>
        <button className="btn sm" onClick={() => setSc({ demarg: false, cort: false, infect: false, t0: 12 })}><RotateCcw size={14} /> Basal</button>
      </div>
      <div className="legend-row" style={{ marginBottom: 4 }}>
        {series.map((s) => (
          <span key={s.key}>
            <svg width={22} height={8}><line x1={0} x2={22} y1={4} y2={4} stroke={s.color} strokeWidth={s.w} strokeDasharray={s.dash} /></svg> {s.label}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {Array.from({ length: Math.floor((yMax - yMin) / 50) + 1 }, (_, k) => yMin + k * 50).map((v) => (
          <g key={v}>
            <line x1={pl} x2={W - pr} y1={y(v)} y2={y(v)} stroke={v === 100 ? 'var(--border-strong)' : 'var(--border)'} strokeDasharray={v === 100 ? '4 3' : undefined} />
            <text x={pl - 6} y={y(v) + 4} fontSize={12} textAnchor="end" className="svg-muted">{v}%</text>
          </g>
        ))}
        {[0, 24, 48, 72, 96, 120, 144, 168].map((t) => (
          <text key={t} x={x(t)} y={H - pb + 18} fontSize={12} textAnchor="middle" className="svg-muted">{t} h</text>
        ))}
        {any && <line x1={x(sc.t0)} x2={x(sc.t0)} y1={pt} y2={H - pb} stroke="var(--warn)" strokeWidth={1.5} />}
        {any && <text x={x(sc.t0) + 5} y={pt + 12} fontSize={12} fill="var(--warn)">estímulo</text>}
        {series.map((s) => (
          <path key={s.key} fill="none" stroke={s.color} strokeWidth={s.w} strokeDasharray={s.dash}
            d={data.map((d, i) => `${i ? 'L' : 'M'}${x(d.t).toFixed(1)} ${y((d[s.key] / s.base) * 100).toFixed(1)}`).join(' ')} />
        ))}
        <line x1={x(cursor)} x2={x(cursor)} y1={pt} y2={H - pb} stroke="var(--text-3)" strokeDasharray="2 3" />
        <text x={pl} y={H - 2} fontSize={11.5} className="svg-muted">% respecto del valor basal de cada compartimento</text>
      </svg>
      <div className="range-row">
        <span>Tiempo: <b className="mono">{cur.t.toFixed(0)} h</b></span>
        <input type="range" min={0} max={tMax} step={0.5} value={cursor} onChange={(e) => setCursor(+e.target.value)} />
        <output>{Math.round((cur.C / X0.C) * 100)}%</output>
      </div>
      <div className="grid-4" style={{ marginTop: 6 }}>
        <div className="card"><h4>Circulante (C)</h4><p className="mono">{cur.C.toFixed(0)} <span className="muted">/ basal {X0.C.toFixed(0)}</span></p></div>
        <div className="card"><h4>Marginal (M)</h4><p className="mono">{cur.M.toFixed(0)} <span className="muted">/ basal {X0.M.toFixed(0)}</span></p></div>
        <div className="card"><h4>Reserva MO (B)</h4><p className="mono">{cur.B.toFixed(0)} <span className="muted">/ basal {X0.B.toFixed(0)}</span></p></div>
        <div className="card"><h4>Tejidos (T)</h4><p className="mono">{cur.T.toFixed(0)} <span className="muted">/ basal {X0.T.toFixed(0)}</span></p></div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3b. La granulopoyesis como sistema de compartimentos (cinta transportadora)
//     Humano: Dancey et al. 1976 (pools medulares y tránsito posmitótico 6,6 d), Summers et al. 2010 (sangre 0,65 × 10⁹/kg,
//     t½ ≈ 7 h, posmitótico 4–6 d), Lahoz-Beneytez et al. 2016 (t½ ≈ 19 h con glucosa deuterada). Perro: Deubelbeiss et al. 1975.
// ─────────────────────────────────────────────────────────────────────────────

const KIN_BOXES = [
  { cells: ['mieloblasto', 'promielocito', 'mielocito'], title: 'Pool mitótico (proliferación)', sub: 'mieloblasto → promielocito → mielocito', days: 'humano: 2,1 × 10⁹ células/kg', fill: 'var(--baso-soft)', stroke: 'var(--baso)' },
  { cells: ['metamielocito', 'banda', 'neutrofilo'], title: 'Pool posmitótico (maduración y reserva)', sub: 'metamielocito → banda → segmentado', days: 'humano: ≈ 5–7 días (6,6 d)', fill: 'var(--acido-soft)', stroke: 'var(--acido)' },
]

export function GranuloKinetics() {
  const W = 920, H = 350
  const boxX = [16, 326]
  const boxW = 294
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="arr-k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      <text x={320} y={20} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">Médula ósea (en total, ≈ 10–14 días)</text>
      <text x={750} y={20} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">Sangre y tejidos</text>
      {KIN_BOXES.map((b, i) => (
        <g key={i}>
          <rect x={boxX[i]} y={32} width={boxW} height={174} rx={12} fill={b.fill} stroke={b.stroke} strokeWidth={1.5} />
          <text x={boxX[i] + boxW / 2} y={54} textAnchor="middle" fontSize={14.5} fontWeight={700} className="svg-text">{b.title}</text>
          <text x={boxX[i] + boxW / 2} y={72} textAnchor="middle" fontSize={12.5} className="svg-muted">{b.sub}</text>
          {b.cells.map((c, k) => (
            <g key={c}>
              <CellGlyph spec={CELLS[c].spec} cx={boxX[i] + 54 + k * 93} cy={126} r={i === 0 ? 30 - k * 2 : 25} seed={k + i * 5 + 50} />
              {k < 2 && <text x={boxX[i] + 100 + k * 93} y={132} textAnchor="middle" fontSize={16} className="svg-muted">→</text>}
            </g>
          ))}
          <text x={boxX[i] + boxW / 2} y={192} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">{b.days}</text>
        </g>
      ))}
      <rect x={660} y={32} width={180} height={112} rx={12} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
      <text x={750} y={54} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Sangre: C ⇄ M (≈ 1:1)</text>
      <text x={750} y={78} textAnchor="middle" fontSize={12} className="svg-text">t½ ≈ 7 h (humano, DFP)</text>
      <text x={750} y={96} textAnchor="middle" fontSize={12} className="svg-muted">≈ 19 h (glucosa deuterada)</text>
      <text x={750} y={114} textAnchor="middle" fontSize={12} className="svg-muted">perro ≈ 5–7 h</text>
      <text x={750} y={132} textAnchor="middle" fontSize={12} className="svg-muted">PDF: 12–24 h</text>
      <rect x={660} y={162} width={180} height={44} rx={12} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={1.5} />
      <text x={750} y={189} textAnchor="middle" fontSize={13.5} fontWeight={600} className="svg-text">Tejidos</text>
      <line x1={311} y1={126} x2={324} y2={126} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-k)" />
      <line x1={622} y1={126} x2={656} y2={96} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-k)" />
      <line x1={750} y1={145} x2={750} y2={160} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-k)" />
      <text x={16} y={240} fontSize={13.5} fontWeight={700} className="svg-text">Tamaño relativo de los compartimentos en el humano (células/kg):</text>
      <rect x={16} y={252} width={8.6 * 66} height={24} rx={5} fill="var(--acido)" opacity={0.85} />
      <text x={26} y={269} fontSize={12.5} fill="#fff" fontWeight={700} stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">Pool posmitótico medular ≈ 5,6 × 10⁹/kg (la reserva)</text>
      <rect x={16} y={284} width={66} height={24} rx={5} fill="var(--accent)" opacity={0.9} />
      <text x={92} y={301} fontSize={12.5} className="svg-text">Sangre (C + M) ≈ 0,65 × 10⁹/kg → la reserva medular es ≈ 8–9 veces mayor</text>
      <text x={16} y={326} fontSize={11.5} className="svg-muted">Humano: Dancey et al. (1976) y Summers et al. (2010). En el perro las cifras son casi idénticas: 5,61 y 0,67 × 10⁹/kg (Deubelbeiss et al. 1975).</text>
      <text x={16} y={343} fontSize={11.5} className="svg-muted">El total de 10–14 días suma la fase mitótica y la posmitótica (los apuntes del curso: 12–14 días).</text>
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Evolución de la forma del núcleo (solo núcleo, aislado)
// ─────────────────────────────────────────────────────────────────────────────

const NUC_STEPS: { name: string; shape: 'round' | 'indented' | 'kidney' | 'horseshoe' | 'segmented'; density: number; nucleoli: number; lobes?: number; note: string }[] = [
  { name: 'Mieloblasto', shape: 'round', density: 0.15, nucleoli: 4, note: 'laxo, 3–5 nucléolos' },
  { name: 'Promielocito', shape: 'round', density: 0.3, nucleoli: 1, note: 'esférico, excéntrico' },
  { name: 'Mielocito', shape: 'indented', density: 0.5, nucleoli: 0, note: 'se invagina' },
  { name: 'Metamielocito', shape: 'kidney', density: 0.65, nucleoli: 0, note: 'arriñonado' },
  { name: 'Banda', shape: 'horseshoe', density: 0.8, nucleoli: 0, note: 'herradura de caballo' },
  { name: 'Segmentado', shape: 'segmented', density: 0.9, nucleoli: 0, lobes: 4, note: '3–5 lóbulos' },
]

export function NucleusEvolution() {
  const W = 900, H = 195
  const x = (i: number) => 75 + i * 150
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <linearGradient id="dens-g" x1="0" x2="1">
          <stop offset="0" stopColor="rgb(150,112,205)" />
          <stop offset="1" stopColor="rgb(52,22,96)" />
        </linearGradient>
      </defs>
      {NUC_STEPS.map((s, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={70} r={50} fill="var(--bg-sunken)" stroke="var(--border)" />
          <CellGlyph spec={{ cyto: 0.6, cytoColor: 'transparent', nucleus: { shape: s.shape, r: 0.72, density: s.density, nucleoli: s.nucleoli, lobes: s.lobes } }} cx={x(i)} cy={70} r={46} seed={i + 40} outline="transparent" />
          <text x={x(i)} y={142} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">{s.name}</text>
          <text x={x(i)} y={160} textAnchor="middle" fontSize={12.5} className="svg-muted">{s.note}</text>
          {i < NUC_STEPS.length - 1 && <text x={x(i) + 75} y={76} textAnchor="middle" fontSize={18} className="svg-muted">→</text>}
        </g>
      ))}
      <rect x={75} y={176} width={750} height={8} rx={4} fill="url(#dens-g)" />
      <text x={68} y={185} textAnchor="end" fontSize={12} className="svg-muted">laxa</text>
      <text x={832} y={185} fontSize={12} className="svg-muted">densa</text>
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. Dinámica de los gránulos («targeting by timing»): primarios (promielocito), específicos (mielocito–metamielocito)
//    y terciarios o de gelatinasa (banda). Etapas según Cowland y Borregaard (2016), datos humanos. Valores por célula: cualitativos.
// ─────────────────────────────────────────────────────────────────────────────

const GRAN_DATA = [
  { st: 'Mieloblasto', prim: 0, spec: 0, ter: 0, baso: 1 },
  { st: 'Promielocito', prim: 1, spec: 0, ter: 0, baso: 0.8 },
  { st: 'Mielocito', prim: 0.5, spec: 0.45, ter: 0, baso: 0.45 },
  { st: 'Metamielocito', prim: 0.25, spec: 0.85, ter: 0.1, baso: 0.15 },
  { st: 'Banda', prim: 0.2, spec: 0.9, ter: 0.4, baso: 0.05 },
  { st: 'Segmentado', prim: 0.2, spec: 0.9, ter: 0.45, baso: 0 },
]

const G_COL = { prim: '#7a2e8e', spec: '#d9a0b8', ter: '#e0a542' }

export function GranuleDynamics() {
  const W = 760, H = 300, pl = 20, pr = 20, pt = 64, pb = 52
  const n = GRAN_DATA.length
  const bw = (W - pl - pr) / n
  const y = (v: number) => pt + (1 - v / 1.1) * (H - pt - pb)
  const bars: { k: 'prim' | 'spec' | 'ter'; off: number }[] = [{ k: 'prim', off: 0.14 }, { k: 'spec', off: 0.4 }, { k: 'ter', off: 0.66 }]
  return (
    <div>
      <div className="legend-row" style={{ marginBottom: 6 }}>
        <span><span className="swatch" style={{ background: G_COL.prim }} /> Primarios / azurófilos (mieloperoxidasa)</span>
        <span><span className="swatch" style={{ background: G_COL.spec }} /> Secundarios / específicos (lactoferrina)</span>
        <span><span className="swatch" style={{ background: G_COL.ter }} /> Terciarios / de gelatinasa (MMP-9)</span>
        <span><span className="swatch" style={{ background: 'var(--baso)' }} /> Basofilia del citoplasma (ribosomas)</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <line x1={pl} x2={W - pr} y1={y(0)} y2={y(0)} stroke="var(--border-strong)" />
        {/* ventanas de fabricación */}
        <rect x={pl + bw} y={6} width={bw - 4} height={10} rx={3} fill={G_COL.prim} opacity={0.8} />
        <text x={pl + bw * 1.5} y={30} textAnchor="middle" fontSize={12} className="svg-muted">fabrica primarios</text>
        <rect x={pl + bw * 2} y={6} width={bw * 2 - 4} height={10} rx={3} fill={G_COL.spec} opacity={0.9} />
        <text x={pl + bw * 3} y={30} textAnchor="middle" fontSize={12} className="svg-muted">fabrica específicos</text>
        <rect x={pl + bw * 3.5} y={36} width={bw * 1.5 - 4} height={10} rx={3} fill={G_COL.ter} opacity={0.9} />
        <text x={pl + bw * 4.25} y={58} textAnchor="middle" fontSize={12} className="svg-muted">fabrica terciarios</text>
        {GRAN_DATA.map((d, i) => {
          const x0 = pl + i * bw
          return (
            <g key={i}>
              {bars.map((b) => (
                <rect key={b.k} x={x0 + bw * b.off} y={y(d[b.k])} width={bw * 0.22} height={y(0) - y(d[b.k])} fill={G_COL[b.k]} rx={3} />
              ))}
              <text x={x0 + bw / 2} y={H - pb + 20} textAnchor="middle" fontSize={13} className="svg-text">{d.st}</text>
            </g>
          )
        })}
        <path d={GRAN_DATA.map((d, i) => `${i ? 'L' : 'M'}${pl + (i + 0.5) * bw} ${y(d.baso)}`).join(' ')} fill="none" stroke="var(--baso)" strokeWidth={2.5} strokeDasharray="6 4" />
        {GRAN_DATA.map((d, i) => <circle key={i} cx={pl + (i + 0.5) * bw} cy={y(d.baso)} r={3.5} fill="var(--baso)" />)}
        <text x={pl + bw * 3} y={H - 6} textAnchor="middle" fontSize={12} className="svg-muted">las divisiones de promielocitos y mielocitos reparten los primarios entre las hijas: se «diluyen»</text>
      </svg>
      <p className="muted small" style={{ margin: 0 }}>
        Valores relativos y cualitativos. La basofilia decreciente está en el PDF; la secuencia de gránulos es un dato externo
        (Cowland y Borregaard, 2016, en neutrófilos humanos).
      </p>
    </div>
  )
}
