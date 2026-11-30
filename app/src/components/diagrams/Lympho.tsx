// Diagramas de la linfopoyesis: árbol linfoide (Fig. 11), simulador de selección tímica y mapa de órganos por especie.

import { useMemo, useState, type ReactNode } from 'react'
import { RefreshCw } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { Tex } from '../ui/Tex'
import { CellGlyph, rng, type CellSpec } from './CellGlyph'

/* ───────────────────────── 1 · Árbol linfoide interactivo ───────────────────────── */

interface LNode {
  id: string
  label: string
  x: number
  y: number
  r: number
  spec: CellSpec
  parent?: string
  where: string
  info: ReactNode
}

const PL_SPEC: CellSpec = { cyto: 0.6, cytoColor: '#d9b7c8', nucleus: { shape: 'round', r: 0.68, density: 0.35 } }
const CML_SPEC: CellSpec = { cyto: 0.1, cytoColor: '#8e86c8', nucleus: { shape: 'round', r: 0.78, density: 0.55, nucleoli: 1 } }
const PRO_SPEC: CellSpec = CELLS['linfoblasto'].spec

const LNODES: LNode[] = [
  { id: 'pl', label: 'PL o UFC-L', x: 380, y: 50, r: 26, spec: PL_SPEC, where: 'Médula ósea',
    info: <>Progenitora linfoide (también llamada CML o UFC-L). Deriva de la CMHem, es pluripotente <i>dentro del linaje linfoide</i> y <b>no se autorrenueva</b>. Prolifera y origina las células madre unipotentes CMLT y CMLB.</> },
  { id: 'cmlt', label: 'CMLT', x: 230, y: 165, r: 25, spec: CML_SPEC, parent: 'pl', where: 'MO → sangre → timo (las destinadas a T)',
    info: <>Célula madre linfoide T. Origina dos colonias: el linaje <b>NK</b>, que permanece en la médula ósea, y el linaje <b>T</b>, que circula por la sangre hasta el timo, donde se diferencia.</> },
  { id: 'cmlb', label: 'CMLB', x: 530, y: 165, r: 25, spec: CML_SPEC, parent: 'pl', where: 'MO (mayoría de mamíferos) · placas de Peyer (rumiantes, cerdo) · bolsa de Fabricio (aves)',
    info: <>Célula madre linfoide B. En la mayoría de los mamíferos <b>permanece en la MO</b>; en los rumiantes se traslada a las <b>placas de Peyer</b> y en las aves a la <b>bolsa de Fabricio</b>.</> },
  { id: 'nk', label: 'Natural killer', x: 90, y: 270, r: 22, spec: CELLS.nk.spec, parent: 'cmlt', where: 'Se diferencia en la MO',
    info: <>Linfocito NK: deriva de la CMLT y se diferencia en la MO. <b>No posee los receptores ni los marcadores específicos del linaje T</b>. Morfológicamente se parece a los linfocitos más grandes, con gránulos en el citoplasma.</> },
  { id: 'prot', label: 'Pro-T', x: 260, y: 255, r: 17, spec: PRO_SPEC, parent: 'cmlt', where: 'Timo',
    info: <>Primer estadio en el timo. Pro-T y pre-T <b>no se distinguen morfológicamente</b>: se definen por los genes y proteínas que expresan.</> },
  { id: 'pret', label: 'Pre-T', x: 270, y: 335, r: 16, spec: PRO_SPEC, parent: 'prot', where: 'Timo',
    info: <>Estadio en el que el timocito se somete a las selecciones <b>positiva</b> y <b>negativa</b>. Más del 95 % de las células muere en este proceso.</> },
  { id: 'lt', label: 'Linfocito T', x: 280, y: 420, r: 15, spec: CELLS['linfocito-t'].spec, parent: 'pret', where: 'Sale del timo → sangre y órganos linfoides secundarios',
    info: <>Linfocito T maduro: superó ambas selecciones, completó su maduración y salió del timo.</> },
  { id: 'prob', label: 'Pro-B', x: 545, y: 255, r: 17, spec: PRO_SPEC, parent: 'cmlb', where: 'Hígado fetal → MO (o placas de Peyer)',
    info: <>Primer estadio B reconocido por la figura. Al igual que pro-T/pre-T, pro-B y pre-B se definen por marcadores moleculares, no por su morfología.</> },
  { id: 'preb', label: 'Pre-B', x: 550, y: 335, r: 16, spec: PRO_SPEC, parent: 'prob', where: 'MO (o placas de Peyer / bolsa de Fabricio)',
    info: <>Estadio intermedio de la línea B. En cada estadio las células son <b>más pequeñas</b> que en el anterior.</> },
  { id: 'lb', label: 'Linfocito B', x: 545, y: 420, r: 15, spec: CELLS['linfocito-b'].spec, parent: 'preb', where: 'Circula desde la MO o las placas de Peyer a tejidos y órganos linfoides secundarios',
    info: <>Linfocito B maduro. Circula hacia los tejidos y los órganos linfoides secundarios. Frente a una <b>reacción inflamatoria</b> puede diferenciarse a célula plasmática.</> },
  { id: 'plasma', label: 'Célula plasmática', x: 600, y: 505, r: 24, spec: CELLS['celula-plasmatica'].spec, parent: 'lb', where: 'Tejidos (tras una reacción inflamatoria)',
    info: <>Linfocito B diferenciado con capacidad de <b>sintetizar y secretar anticuerpos</b>. Núcleo excéntrico y citoplasma muy basófilo (mucho RER).</> },
]

const below = (id: string) => id === 'nk' || id === 'plasma'

export function LymphoidTree() {
  const [sel, setSel] = useState('pl')
  const byId = Object.fromEntries(LNODES.map((n) => [n.id, n]))
  // Camino desde la raíz hasta el nodo seleccionado
  const path = new Set<string>()
  let cur: string | undefined = sel
  while (cur) { path.add(cur); cur = byId[cur].parent }
  const s = byId[sel]

  return (
    <div>
      <svg viewBox="0 0 720 580" style={{ width: '100%', maxHeight: 560 }} role="img" aria-label="Árbol de la linfopoyesis">
        <defs>
          <marker id="arr-l" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--l-lymph)" />
          </marker>
        </defs>
        <rect x={150} y={225} width={180} height={235} rx={14} fill="var(--bg-sunken)" stroke="var(--border)" strokeDasharray="5 4" />
        <text x={240} y={452} fontSize={12} textAnchor="middle" className="svg-muted">TIMO</text>
        <rect x={470} y={225} width={180} height={235} rx={14} fill="var(--bg-sunken)" stroke="var(--border)" strokeDasharray="5 4" />
        <text x={560} y={452} fontSize={11} textAnchor="middle" className="svg-muted">MO · p. de Peyer · b. Fabricio</text>
        <text x={90} y={330} fontSize={11.5} textAnchor="middle" className="svg-muted">(en la MO)</text>
        {LNODES.filter((n) => n.parent).map((n) => {
          const p = byId[n.parent!]
          const on = path.has(n.id)
          const isPlasma = n.id === 'plasma'
          return (
            <line key={n.id} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke={on ? 'var(--l-lymph)' : 'var(--border-strong)'} strokeWidth={on ? 3.5 : 2}
              strokeDasharray={isPlasma ? '7 5' : undefined} markerEnd={isPlasma ? 'url(#arr-l)' : undefined} />
          )
        })}
        {LNODES.map((n, k) => (
          <g key={n.id} onClick={() => setSel(n.id)} style={{ cursor: 'pointer' }}>
            <CellGlyph spec={n.spec} cx={n.x} cy={n.y} r={n.r} seed={k + 5} highlight={sel === n.id} />
            <text x={n.x + (below(n.id) ? 0 : n.r + 8)} y={below(n.id) ? n.y + n.r + 18 : n.y + 5} fontSize={15} fontWeight={path.has(n.id) ? 700 : 500}
              textAnchor={below(n.id) ? 'middle' : 'start'} className="svg-text">{n.label}</text>
          </g>
        ))}
        <text x={600} y={572} fontSize={12} textAnchor="middle" className="svg-muted">(en los tejidos, ante inflamación)</text>
      </svg>
      <div className="card" style={{ marginTop: 10 }}>
        <div className="muted small">Seleccionado</div>
        <h4 style={{ fontSize: '1.1rem' }}>{s.label}</h4>
        <dl className="kv" style={{ margin: '6px 0 10px' }}>
          <dt>Dónde</dt><dd>{s.where}</dd>
          <dt>Camino</dt><dd>{[...path].reverse().map((id) => byId[id].label).join(' → ')}</dd>
        </dl>
        <p style={{ fontSize: '.92rem' }}>{s.info}</p>
        <p className="muted small" style={{ marginTop: 10 }}>Haz clic en cualquier célula del árbol. La flecha discontinua indica una diferenciación que ocurre fuera del órgano de origen (en los tejidos).</p>
      </div>
    </div>
  )
}

/* ───────────────────────── 2 · Simulador del timo (filtro pasa-banda) ───────────────────────── */

// Afinidades ~ Kumaraswamy(α, β): CDF cerrada F(x) = 1 − (1 − x^α)^β, muestreo por inversión.
const KA = 1
const KB = 10
const kumaCdf = (x: number) => 1 - Math.pow(1 - Math.pow(Math.min(1, Math.max(0, x)), KA), KB)
const kumaSample = (u: number) => Math.pow(1 - Math.pow(1 - u, 1 / KB), 1 / KA)

export function ThymusSimulator() {
  const [n, setN] = useState(5000)
  const [lo, setLo] = useState(0.22)
  const [hi, setHi] = useState(0.28)
  const [seed, setSeed] = useState(42)
  const [logY, setLogY] = useState(true)

  const data = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: n }, () => kumaSample(r()))
  }, [n, seed])

  const XMAX = 0.7
  const BINS = 70
  const counts = useMemo(() => {
    const c = new Array(BINS).fill(0)
    for (const a of data) {
      const b = Math.min(BINS - 1, Math.floor((a / XMAX) * BINS))
      c[b]++
    }
    return c
  }, [data])

  const low = data.filter((a) => a < lo).length
  const surv = data.filter((a) => a >= lo && a < hi).length
  const neg = data.length - low - surv
  const pTheory = Math.max(0, kumaCdf(hi) - kumaCdf(lo))
  const pct = (v: number) => ((100 * v) / data.length).toFixed(1)

  const W = 760, H = 270, pl = 48, pr = 16, pt = 14, pb = 40
  const maxC = Math.max(...counts)
  const y = (c: number) => {
    if (c <= 0) return H - pb
    const f = logY ? Math.log10(c + 1) / Math.log10(maxC + 1) : c / maxC
    return H - pb - f * (H - pt - pb)
  }
  const x = (a: number) => pl + (a / XMAX) * (W - pl - pr)
  const bw = (W - pl - pr) / BINS
  const color = (mid: number) => (mid < lo ? 'var(--text-3)' : mid < hi ? 'var(--ok)' : 'var(--bad)')

  return (
    <div>
      <div className="grid-3" style={{ marginBottom: 12 }}>
        <div className="card" style={{ borderLeft: '4px solid var(--text-3)' }}>
          <h4>Sin señal: apoptosis</h4>
          <p><b className="mono" style={{ fontSize: '1.3rem' }}>{pct(low)} %</b><br />afinidad &lt; θ<sub>bajo</sub>: no reconocen el MHC propio (fallan la selección positiva)</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid var(--ok)' }}>
          <h4>Sobreviven y salen del timo</h4>
          <p><b className="mono" style={{ fontSize: '1.3rem', color: 'var(--ok)' }}>{pct(surv)} %</b><br />afinidad débil o moderada · teórico {(100 * pTheory).toFixed(1)} %</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid var(--bad)' }}>
          <h4>Selección negativa: apoptosis</h4>
          <p><b className="mono" style={{ fontSize: '1.3rem' }}>{pct(neg)} %</b><br />afinidad ≥ θ<sub>alto</sub>: reconocen con fuerza lo propio (autorreactivos)</p>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Histograma de afinidades">
        {/* bandas de fondo */}
        <rect x={x(0)} y={pt} width={x(lo) - x(0)} height={H - pt - pb} fill="var(--bg-sunken)" />
        <rect x={x(lo)} y={pt} width={Math.max(0, x(hi) - x(lo))} height={H - pt - pb} fill="var(--ok-soft)" />
        <rect x={x(hi)} y={pt} width={x(XMAX) - x(hi)} height={H - pt - pb} fill="var(--bad-soft)" />
        {counts.map((c, b) => {
          const mid = ((b + 0.5) / BINS) * XMAX
          return <rect key={b} x={pl + b * bw + 0.5} y={y(c)} width={Math.max(1, bw - 1)} height={H - pb - y(c)} fill={color(mid)} opacity={0.85} />
        })}
        <line x1={x(lo)} x2={x(lo)} y1={pt} y2={H - pb} stroke="var(--ok)" strokeWidth={2} />
        <line x1={x(hi)} x2={x(hi)} y1={pt} y2={H - pb} stroke="var(--bad)" strokeWidth={2} />
        <text x={x(lo) - 4} y={pt + 12} fontSize={11} textAnchor="end" fill="var(--ok)">θ_bajo</text>
        <text x={x(hi) + 4} y={pt + 12} fontSize={11} fill="var(--bad)">θ_alto</text>
        <line x1={pl} x2={W - pr} y1={H - pb} y2={H - pb} stroke="var(--border-strong)" />
        {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((t) => (
          <text key={t} x={x(t)} y={H - pb + 15} fontSize={10} textAnchor="middle" className="svg-muted">{t.toFixed(1)}</text>
        ))}
        <text x={(pl + W - pr) / 2} y={H - 6} fontSize={11} textAnchor="middle" className="svg-muted">afinidad del receptor T por el complejo MHC + péptido propio (unidades arbitrarias)</text>
        <text x={14} y={(pt + H - pb) / 2} fontSize={10.5} textAnchor="middle" className="svg-muted" transform={`rotate(-90 14 ${(pt + H - pb) / 2})`}>nº de timocitos{logY ? ' (log)' : ''}</text>
      </svg>

      <div className="range-row"><span>θ<sub>bajo</sub> (umbral positiva)</span>
        <input type="range" min={0.02} max={0.6} step={0.005} value={lo} onChange={(e) => { const v = +e.target.value; setLo(v); if (v > hi) setHi(v) }} />
        <output>{lo.toFixed(3)}</output></div>
      <div className="range-row"><span>θ<sub>alto</sub> (umbral negativa)</span>
        <input type="range" min={0.02} max={0.7} step={0.005} value={hi} onChange={(e) => { const v = +e.target.value; setHi(v); if (v < lo) setLo(v) }} />
        <output>{hi.toFixed(3)}</output></div>
      <div className="range-row"><span>N timocitos</span>
        <input type="range" min={200} max={20000} step={100} value={n} onChange={(e) => setN(+e.target.value)} />
        <output>{n}</output></div>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <button className="btn sm" onClick={() => setSeed((s) => s + 1)}><RefreshCw size={14} /> Nueva población (semilla {seed})</button>
        <div className="seg">
          <button className={logY ? 'on' : ''} onClick={() => setLogY(true)}>Eje Y log</button>
          <button className={!logY ? 'on' : ''} onClick={() => setLogY(false)}>Eje Y lineal</button>
        </div>
        <button className="btn sm ghost" onClick={() => { setLo(0.22); setHi(0.28); setN(5000) }}>Restablecer</button>
      </div>

      <div style={{ marginTop: 14 }}>
        <Tex block>{String.raw`s(a) = \mathbb{1}\!\left[\theta_{\text{bajo}} \le a < \theta_{\text{alto}}\right], \qquad a \sim \text{Kumaraswamy}(1,\,10)`}</Tex>
        <Tex block>{String.raw`P(\text{sobrevive}) = F(\theta_{\text{alto}}) - F(\theta_{\text{bajo}}), \qquad F(x) = 1-(1-x)^{10}`}</Tex>
        <p className="small muted">
          Con los valores por defecto sobrevive ≈ 4–5 % (se elimina &gt; 95 %, como dice el capítulo). La distribución y los umbrales son
          ilustrativos, no medidas reales: lo importante es la forma del filtro (pasa-banda) y que la mayoría de los receptores, generados
          al azar, no sirven.
        </p>
      </div>
    </div>
  )
}

/* ───────────────────────── 2b · Esquema del timo: recorrido y selecciones ───────────────────────── */

const THY_STEPS = [
  { t: 'Entrada', d: 'Durante el desarrollo embrionario, las CML-pre T llegan por la sangre desde la médula ósea e ingresan en el timo, donde se distribuyen.' },
  { t: 'Pro-T → pre-T', d: 'Proliferan y se diferencian a pro-T y luego a pre-T (no se distinguen morfológicamente). Cada célula genera al azar su propio receptor T.' },
  { t: 'Selección positiva', d: 'Interactúan con células que exhiben proteínas de membrana del MHC. Afinidad débil o moderada → señal de supervivencia. Sin afinidad → señal de apoptosis.' },
  { t: 'Selección negativa', d: 'Las sobrevivientes interactúan con células que expresan péptidos de superficie propios. Afinidad fuerte → apoptosis (si no, destruirían células normales del organismo).' },
  { t: 'Salida', d: 'Las pocas células sobrevivientes (< 5 %) completan su maduración final y salen del timo como linfocitos T.' },
]

export function ThymusSchematic() {
  const [step, setStep] = useState(0)
  const W = 760, H = 330
  const cx = 380, cy = 170
  const lymph = (x: number, y: number, k: number, state: 'ok' | 'dead' | 'neutral' = 'neutral') => (
    <g key={`${x}-${y}`}>
      <CellGlyph spec={CELLS['linfoblasto'].spec} cx={x} cy={y} r={9} seed={k} />
      {state === 'dead' && <g stroke="var(--bad)" strokeWidth={2.2}><line x1={x - 8} y1={y - 8} x2={x + 8} y2={y + 8} /><line x1={x + 8} y1={y - 8} x2={x - 8} y2={y + 8} /></g>}
      {state === 'ok' && <circle cx={x} cy={y} r={12} fill="none" stroke="var(--ok)" strokeWidth={2} />}
    </g>
  )
  const epi = (x: number, y: number, k: number, label?: string) => (
    <g key={'e' + k}>
      <path d={`M ${x - 18} ${y} Q ${x - 10} ${y - 16} ${x} ${y - 14} Q ${x + 14} ${y - 16} ${x + 18} ${y} Q ${x + 12} ${y + 15} ${x} ${y + 13} Q ${x - 14} ${y + 15} ${x - 18} ${y} Z`} fill="#f1dcc5" stroke="#b98a5a" />
      <circle cx={x} cy={y} r={5} fill="#8d68c4" />
      {[-1, 1].map((s) => <rect key={s} x={x + s * 16 - 3} y={y - 3} width={6} height={6} fill="#c58f1d" />)}
      {label && <text x={x} y={y + 28} textAnchor="middle" fontSize={10} className="svg-muted">{label}</text>}
    </g>
  )
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {/* lóbulo tímico: corteza (anillo) y médula (centro) */}
        <ellipse cx={cx} cy={cy} rx={300} ry={140} fill="var(--baso-soft)" stroke="var(--baso)" strokeWidth={2} />
        <ellipse cx={cx} cy={cy} rx={150} ry={68} fill="var(--bg-elev)" stroke="var(--border-strong)" strokeWidth={1.5} strokeDasharray="5 4" />
        <text x={cx - 270} y={cy - 100} fontSize={12} fontWeight={700} fill="var(--baso)">CORTEZA</text>
        <text x={cx} y={cy - 46} fontSize={12} fontWeight={700} textAnchor="middle" className="svg-text">MÉDULA</text>
        {/* vasos de entrada/salida */}
        <line x1={20} y1={cy} x2={78} y2={cy} stroke="var(--l-ery)" strokeWidth={6} />
        <text x={20} y={cy - 12} fontSize={10.5} className="svg-muted">sangre</text>
        <line x1={W - 78} y1={cy} x2={W - 20} y2={cy} stroke="var(--l-ery)" strokeWidth={6} />
        {/* células epiteliales con MHC */}
        {epi(190, 110, 1, 'célula con MHC')}
        {epi(200, 235, 2)}
        {epi(560, 110, 3)}
        {epi(380, 200, 4, 'presenta péptidos propios')}
        {/* timocitos según el paso */}
        {step === 0 && [0, 1, 2].map((k) => lymph(95 + k * 22, cy + (k - 1) * 14, k))}
        {step === 1 && Array.from({ length: 14 }).map((_, k) => lymph(130 + (k % 7) * 24, 75 + Math.floor(k / 7) * 200 + (k % 2) * 10, k))}
        {step === 2 && Array.from({ length: 14 }).map((_, k) => lymph(130 + (k % 7) * 24, 75 + Math.floor(k / 7) * 200 + (k % 2) * 10, k, k % 5 === 0 ? 'ok' : 'dead'))}
        {step === 3 && [0, 1, 2].map((k) => lymph(330 + k * 50, 150 + (k % 2) * 30, k, k === 1 ? 'dead' : 'ok'))}
        {step === 4 && [0, 1].map((k) => lymph(W - 110 + k * 22, cy + (k ? 10 : -8), k, 'ok'))}
        {/* flecha del recorrido */}
        <path d={`M 90 ${cy} C 140 40, 300 40, 330 120 S 560 260, ${W - 90} ${cy}`} fill="none" stroke="var(--text-3)" strokeWidth={1.5} strokeDasharray="6 5" className="flow" />
        <g fontSize={11}>
          <text x={20} y={H - 14} fill="var(--bad)">✕ apoptosis</text>
          <text x={110} y={H - 14} fill="var(--ok)">○ sobrevive</text>
          <text x={210} y={H - 14} fill="#a87516">■ MHC</text>
        </g>
      </svg>
      <div className="stepper" style={{ marginTop: 8 }}>
        {THY_STEPS.map((s, k) => <button key={k} className={k === step ? 'on' : k < step ? 'past' : ''} onClick={() => setStep(k)}>{k + 1}. {s.t}</button>)}
      </div>
      <p style={{ marginTop: 10, minHeight: 48 }}><b>{THY_STEPS[step].t}.</b> {THY_STEPS[step].d}</p>
      <p className="small muted">La ubicación corteza/médula de cada selección es un dato extra (el capítulo no la menciona); en el esquema, la selección positiva se dibuja en la corteza y la negativa sobre todo en la médula.</p>
    </div>
  )
}

/* ───────────────────────── 2c · Linfocito B → célula plasmática (anatomía rotulada) ───────────────────────── */

export function BToPlasma() {
  const W = 760, H = 270
  const lbl = (x1: number, y1: number, x2: number, y2: number, text: string, anchor: 'start' | 'end' = 'start') => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-2)" strokeWidth={1.1} />
      <circle cx={x1} cy={y1} r={2.3} fill="var(--text-2)" />
      <text x={x2 + (anchor === 'start' ? 5 : -5)} y={y2 + 4} fontSize={11.5} textAnchor={anchor} className="svg-text">{text}</text>
    </g>
  )
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="arr-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      <CellGlyph spec={CELLS['linfocito-b'].spec} cx={130} cy={125} r={46} seed={2} />
      {lbl(130, 110, 30, 40, 'Núcleo grande, denso', 'start')}
      {lbl(170, 150, 30, 225, 'Escaso citoplasma basófilo', 'start')}
      <text x={130} y={200} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Linfocito B</text>
      <line x1={200} y1={125} x2={330} y2={125} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-p)" />
      <text x={265} y={112} textAnchor="middle" fontSize={11} className="svg-muted">reacción inflamatoria</text>
      <text x={265} y={145} textAnchor="middle" fontSize={11} className="svg-muted">(en los tejidos)</text>
      <CellGlyph spec={CELLS['celula-plasmatica'].spec} cx={470} cy={125} r={86} seed={4} />
      {/* líneas de RER */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${470 - 10 + i * 4} ${70 + i * 22} q 40 -8 80 0`} stroke="rgba(30,40,130,.55)" strokeWidth={2.2} fill="none" />
      ))}
      {/* anticuerpos (Y) */}
      {[[590, 70], [615, 110], [598, 160], [625, 190]].map(([x, y], i) => (
        <g key={i} stroke="var(--ok)" strokeWidth={2.2} fill="none">
          <line x1={x} y1={y} x2={x} y2={y + 12} /><line x1={x} y1={y} x2={x - 7} y2={y - 8} /><line x1={x} y1={y} x2={x + 7} y2={y - 8} />
        </g>
      ))}
      {lbl(435, 125, 300, 230, 'Núcleo excéntrico', 'start')}
      {lbl(520, 95, 560, 30, 'RER abundante (muy basófilo)', 'start')}
      {lbl(478, 112, 650, 240, 'Zona pálida (Golgi)', 'start')}
      <text x={640} y={140} fontSize={11.5} fill="var(--ok)">anticuerpos</text>
      <text x={640} y={155} fontSize={11.5} fill="var(--ok)">secretados</text>
      <text x={470} y={232} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Célula plasmática</text>
    </svg>
  )
}

/** NK vs. linfocito T: mismo origen (CMLT), distinta identidad molecular. */
export function NkVsT() {
  const W = 760, H = 230
  const receptor = (x: number, y: number, a: number) => {
    const dx = Math.cos(a), dy = Math.sin(a)
    return <g key={`${x}${y}`} stroke="var(--l-lymph)" strokeWidth={2.4}>
      <line x1={x} y1={y} x2={x + dx * 14} y2={y + dy * 14} />
      <line x1={x + dx * 14} y1={y + dy * 14} x2={x + dx * 18 - dy * 5} y2={y + dy * 18 + dx * 5} />
      <line x1={x + dx * 14} y1={y + dy * 14} x2={x + dx * 18 + dy * 5} y2={y + dy * 18 - dx * 5} />
    </g>
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <CellGlyph spec={CELLS['linfocito-t'].spec} cx={190} cy={105} r={50} seed={3} />
      {Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * Math.PI * 2; return receptor(190 + 50 * Math.cos(a), 105 + 50 * Math.sin(a), a) })}
      <text x={190} y={192} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Linfocito T</text>
      <text x={190} y={210} textAnchor="middle" fontSize={11} className="svg-muted">receptores y marcadores del linaje T · madura en el timo</text>
      <CellGlyph spec={CELLS.nk.spec} cx={560} cy={105} r={64} seed={6} />
      <text x={560} y={192} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Linfocito NK</text>
      <text x={560} y={210} textAnchor="middle" fontSize={11} className="svg-muted">sin receptores ni marcadores T · más grande · con gránulos · se diferencia en la MO</text>
      <text x={375} y={60} textAnchor="middle" fontSize={11.5} className="svg-muted">ambos derivan de la CMLT</text>
      <line x1={300} y1={70} x2={450} y2={70} stroke="var(--border-strong)" strokeDasharray="4 4" />
    </svg>
  )
}

/* ───────────────────────── 3 · Órganos linfoides primarios según la especie ───────────────────────── */

type Sp = 'humano' | 'mamifero' | 'rumiante' | 'ave'
const SP_LABEL: Record<Sp, string> = { humano: 'Humano', mamifero: 'Otros mamíferos (perro, ratón…)', rumiante: 'Rumiantes y cerdos', ave: 'Aves' }

export function LymphoidOrgansMap() {
  const [sp, setSp] = useState<Sp>('humano')
  const bSite: Record<Sp, { name: string; note: string }> = {
    humano: { name: 'Médula ósea', note: 'Primero el hígado fetal y luego la médula ósea; después del nacimiento los linfocitos B se forman toda la vida en la MO y terminan de madurar en el bazo (B transicionales → B maduros naive). Los T maduran en el timo, que empieza a involucionar en la infancia pero sigue produciendo durante la vida adulta.' },
    mamifero: { name: 'Médula ósea', note: 'Las CMLB permanecen en la MO, donde maduran y se seleccionan los linfocitos B.' },
    rumiante: { name: 'Placas de Peyer', note: 'La linfopoyesis B comienza en el hígado fetal, sigue en la MO y continúa en las placas de Peyer del intestino (íleon).' },
    ave: { name: 'Bolsa de Fabricio', note: 'Órgano exclusivo de las aves, junto a la cloaca, donde maduran los linfocitos B.' },
  }
  const W = 760, H = 300
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string, color: string, on = true) => (
    <g opacity={on ? 1 : 0.35}>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--bg-elev)" stroke={color} strokeWidth={on ? 2.5 : 1.5} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">{title}</text>
      <text x={x + w / 2} y={y + 42} textAnchor="middle" fontSize={11} className="svg-muted">{sub}</text>
    </g>
  )
  return (
    <div>
      <div className="seg" style={{ marginBottom: 12 }}>
        {(Object.keys(SP_LABEL) as Sp[]).map((k) => <button key={k} className={sp === k ? 'on' : ''} onClick={() => setSp(k)}>{SP_LABEL[k]}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="arr-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
        </defs>
        {box(10, 120, 175, 60, 'Médula ósea', 'CMHem → PL → CMLT/CMLB', 'var(--l-stem)')}
        {box(260, 30, 190, 60, 'Timo', 'linfocitos T (todas las especies)', 'var(--l-lymph)')}
        {box(260, 210, 190, 60, bSite[sp].name, 'linfocitos B', 'var(--l-lymph)')}
        {box(260, 120, 190, 60, 'Médula ósea', 'linfocitos NK', 'var(--l-lymph)')}
        {box(560, 120, 180, 60, 'Órganos secundarios', 'linfonodos, bazo, mucosas', 'var(--text-3)')}
        <line x1={185} y1={135} x2={258} y2={62} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-o)" />
        <text x={214} y={86} fontSize={11} textAnchor="end" className="svg-muted">CMLT (por sangre)</text>
        <line x1={185} y1={150} x2={258} y2={150} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-o)" />
        <line x1={185} y1={165} x2={258} y2={238} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-o)" />
        <text x={214} y={226} fontSize={11} textAnchor="end" className="svg-muted">CMLB</text>
        <line x1={450} y1={60} x2={558} y2={140} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-o)" />
        <line x1={450} y1={240} x2={558} y2={162} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-o)" />
        <text x={470} y={290} fontSize={10.5} className="svg-muted">los linfocitos siguen formándose en los órganos secundarios</text>
        <text x={355} y={24} fontSize={10.5} textAnchor="middle" className="svg-muted">ÓRGANOS LINFOIDES PRIMARIOS</text>
      </svg>
      <p style={{ marginTop: 6 }}><b>{SP_LABEL[sp]}:</b> {bSite[sp].note}</p>
    </div>
  )
}
