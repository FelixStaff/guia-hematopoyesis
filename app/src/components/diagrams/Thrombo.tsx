// Diagramas de la trombopoyesis: cadena de origen, endomitosis/ploidía, formación de plaquetas y comparación de escala.

import { useEffect, useState } from 'react'
import { Pause, Play, SkipForward } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { Tex } from '../ui/Tex'
import { CellGlyph, rng, type CellSpec } from './CellGlyph'

/* ───────── 1 · Cadena de origen (Fig. 12) ───────── */

export function ThromboOriginChain() {
  const nodes: { label: string; sub: string; spec: CellSpec; r: number; f?: string[] }[] = [
    { label: 'UFC-GEMM', sub: 'progenitor mieloide', spec: CELLS.progenitor.spec, r: 24 },
    { label: 'UFC-MegE', sub: 'bipotente (Meg + E)', spec: CELLS.progenitor.spec, r: 24, f: ['EPO', 'TPO'] },
    { label: 'UFC-Meg', sub: 'megacariocítica', spec: CELLS.progenitor.spec, r: 24 },
    { label: 'Megacarioblasto', sub: '15–25 µm', spec: CELLS.megacarioblasto.spec, r: 28 },
    { label: 'Promegacariocito', sub: '≈ 45 µm', spec: CELLS.promegacariocito.spec, r: 36 },
    { label: 'Megacariocito', sub: '50–100 µm (PDF: 100–200)', spec: CELLS.megacariocito.spec, r: 46, f: ['TPO'] },
    { label: 'Plaquetas', sub: '2–3 µm', spec: CELLS.plaqueta.spec, r: 7 },
  ]
  const W = 940, H = 210
  const xs = [55, 180, 305, 430, 565, 715, 870]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="arr-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      {nodes.slice(0, -1).map((n, i) => (
        <line key={i} x1={xs[i] + n.r + 4} y1={100} x2={xs[i + 1] - nodes[i + 1].r - 8} y2={100} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-t)" />
      ))}
      {nodes.map((n, i) => (
        <g key={n.label}>
          {i === 6 ? (
            [[-14, -10], [8, -16], [0, 6], [16, 10], [-12, 16]].map(([dx, dy], k) => (
              <CellGlyph key={k} spec={n.spec} cx={xs[i] + dx} cy={100 + dy} r={n.r} seed={k + 1} />
            ))
          ) : (
            <CellGlyph spec={n.spec} cx={xs[i]} cy={100} r={n.r} seed={i + 4} />
          )}
          <text x={xs[i]} y={172} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">{n.label}</text>
          <text x={xs[i]} y={191} textAnchor="middle" fontSize={12.5} className="svg-muted">{n.sub}</text>
          {n.f && n.f.map((f, k) => (
            <g key={f}>
              <rect x={xs[i] - 22 + k * 0} y={6 + k * 22} width={44} height={19} rx={9.5} fill="#f5d27a" stroke="#c58f1d" />
              <text x={xs[i]} y={19.5 + k * 22} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#6b4700">{f}</text>
            </g>
          ))}
          {n.f && <line x1={xs[i]} y1={8 + n.f.length * 22} x2={xs[i]} y2={100 - n.r - 4} stroke="#c58f1d" strokeWidth={2} markerEnd="url(#arr-t)" />}
        </g>
      ))}
    </svg>
  )
}

/* ───────── 2 · Endomitosis: ploidía y tamaño ───────── */

export function EndomitosisExplorer() {
  const [k, setK] = useState(3)
  const ploidy = (j: number) => 2 * 2 ** j
  const W = 760, H = 250
  const barX = (j: number) => 60 + j * 62
  const yL = (v: number) => 210 - (Math.log2(v) / 7) * 180 // log2(128)=7
  const lobes = Math.min(9, 1 + k * 2)
  const d0 = 20 // µm del megacarioblasto (diploide), referencia
  const dk = d0 * Math.cbrt(2 ** k)
  const cellR = 26 + k * 12
  const spec: CellSpec = {
    cyto: Math.min(0.85, 0.05 + k * 0.17),
    cytoColor: k >= 4 ? '#e2b6cc' : undefined,
    shape: k >= 4 ? 'irregular' : 'round',
    nucleus: k === 0 ? { shape: 'kidney', r: 0.7, density: 0.45 } : k <= 2 ? { shape: 'lobulating', r: 0.6, density: 0.55, lobes: k + 1 } : { shape: 'multilobed', r: 0.45, density: 0.7, lobes },
    granules: k >= 2 ? { type: 'mega', n: 30 + k * 50 } : undefined,
  }
  return (
    <div>
      <div className="range-row">
        <span>Rondas de endomitosis (k)</span>
        <input type="range" min={0} max={5} value={k} onChange={(e) => setK(+e.target.value)} />
        <output>{ploidy(k)}n</output>
      </div>
      <div className="grid-2" style={{ alignItems: 'center', gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,1fr)' }}>
        <svg viewBox={`0 0 ${W / 1.6} ${H}`} style={{ width: '100%' }} role="img" aria-label="Ploidía por ronda">
          {[1, 2, 3, 4, 5, 6, 7].map((e) => (
            <g key={e}>
              <line x1={45} x2={W / 1.6 - 10} y1={yL(2 ** e)} y2={yL(2 ** e)} stroke="var(--border)" />
              <text x={40} y={yL(2 ** e) + 4} fontSize={12} textAnchor="end" className="svg-muted">{2 ** e}n</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map((j) => (
            <g key={j} onClick={() => setK(j)} style={{ cursor: 'pointer' }}>
              <rect x={barX(j)} y={yL(ploidy(j))} width={40} height={210 - yL(ploidy(j))} rx={4} fill="var(--l-meg)" opacity={j <= k ? (j === k ? 0.95 : 0.55) : 0.15} />
              <text x={barX(j) + 20} y={228} fontSize={13} textAnchor="middle" className="svg-text">k={j}</text>
              {j === 3 && <text x={barX(j) + 20} y={yL(16) - 7} fontSize={12} textAnchor="middle" fontWeight={700} fill="var(--l-meg)">media 16n</text>}
            </g>
          ))}
          <text x={(W / 1.6) / 2 + 20} y={248} fontSize={12} textAnchor="middle" className="svg-muted">eje Y en escala log₂: cada ronda sube un escalón</text>
        </svg>
        <div className="center">
          <svg viewBox="0 0 260 260" style={{ width: '100%', maxWidth: 260 }}>
            <CellGlyph spec={spec} cx={130} cy={130} r={cellR} seed={k + 3} />
          </svg>
          <div className="mono" style={{ fontWeight: 700 }}>{ploidy(k)}n · {lobes > 1 && k > 0 ? `≈ ${k <= 2 ? k + 1 : lobes} lóbulos` : '1 núcleo no lobulado'}</div>
          <div className="small muted">diámetro esperado si V ∝ ADN: {dk.toFixed(0)} µm</div>
        </div>
      </div>
      <Tex block>{String.raw`P_k = 2n \cdot 2^{k} \quad\Longrightarrow\quad \log_2\!\frac{P_k}{n} = k + 1, \qquad V_k \propto P_k \;\Rightarrow\; d_k \approx d_0 \cdot 2^{k/3}`}</Tex>
      <p className="small muted">
        La relación V ∝ ADN es una primera aproximación: el megacariocito maduro (50–100 µm en humanos; 100–200 µm en el PDF) es más grande de lo que predice, porque
        su citoplasma sigue creciendo y llenándose de gránulos durante la maduración, después de terminar las endomitosis.
      </p>
    </div>
  )
}

/** Comparación mitosis vs. endomitosis (esquema de 3 tiempos). */
export function MitosisVsEndomitosis() {
  const nuc = (cx: number, cy: number, r: number, label: string, lobes = 1) => (
    <g>
      <CellGlyph spec={{ cyto: 0.15, nucleus: lobes === 1 ? { shape: 'round', r: 0.55, density: 0.5 } : { shape: 'lobulating', r: 0.55, density: 0.55, lobes } }} cx={cx} cy={cy} r={r} seed={cx} />
      <text x={cx} y={cy + r + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">{label}</text>
    </g>
  )
  const arrow = (x1: number, y: number, x2: number) => <line x1={x1} y1={y} x2={x2} y2={y} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-m)" />
  return (
    <svg viewBox="0 0 760 270" style={{ width: '100%' }}>
      <defs>
        <marker id="arr-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      <text x={10} y={22} fontSize={12} fontWeight={700} fill="var(--l-lymph)">MITOSIS (división normal)</text>
      {nuc(90, 75, 26, '2n')}
      {arrow(125, 75, 205)}
      <text x={165} y={64} fontSize={10} textAnchor="middle" className="svg-muted">replica ADN</text>
      {nuc(250, 75, 32, '4n')}
      {arrow(292, 75, 372)}
      <text x={332} y={64} fontSize={10} textAnchor="middle" className="svg-muted">divide núcleo y célula</text>
      {nuc(410, 75, 24, '2n')}
      {nuc(470, 75, 24, '2n')}
      <text x={560} y={80} fontSize={11.5} className="svg-text">→ 2 células pequeñas</text>

      <text x={10} y={152} fontSize={12} fontWeight={700} fill="var(--l-meg)">ENDOMITOSIS (megacarioblasto → megacariocito)</text>
      {nuc(90, 205, 26, '2n')}
      {arrow(125, 205, 185)}
      {nuc(225, 205, 32, '4n', 2)}
      {arrow(265, 205, 325)}
      {nuc(372, 205, 40, '8n', 3)}
      {arrow(420, 205, 480)}
      {nuc(535, 205, 48, '16n', 4)}
      <text x={600} y={200} fontSize={11.5} className="svg-text">→ 1 célula gigante,</text>
      <text x={600} y={216} fontSize={11.5} className="svg-text">1 núcleo lobulado</text>
    </svg>
  )
}

/* ───────── 2b · Anatomía rotulada: promegacariocito y megacariocito ───────── */

export function MegaAnatomy() {
  const [which, setWhich] = useState<'pro' | 'mega'>('pro')
  const W = 760, H = 330
  const lbl = (x1: number, y1: number, x2: number, y2: number, text: string, anchor: 'start' | 'end' = 'start') => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-2)" strokeWidth={1.2} />
      <circle cx={x1} cy={y1} r={2.5} fill="var(--text-2)" />
      <text x={x2 + (anchor === 'start' ? 6 : -6)} y={y2 + 4} fontSize={12} textAnchor={anchor} className="svg-text">{text}</text>
    </g>
  )
  const cx = 210, cy = 165
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={which === 'pro' ? 'on' : ''} onClick={() => setWhich('pro')}>Promegacariocito (~45 µm)</button>
        <button className={which === 'mega' ? 'on' : ''} onClick={() => setWhich('mega')}>Megacariocito (50–100 µm; PDF: 100–200)</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {which === 'pro' ? (
          <g>
            <circle cx={cx} cy={cy} r={130} fill="rgb(150,128,178)" opacity={0.55} stroke="rgba(60,30,80,.35)" strokeWidth={2} />
            {Array.from({ length: 70 }).map((_, i) => {
              const r = rng(i + 7)
              const a = r() * Math.PI * 2, d = 70 + r() * 55
              return <circle key={i} cx={cx + d * Math.cos(a)} cy={cy + d * Math.sin(a)} r={2.2} fill="#e0566e" opacity={0.75} />
            })}
            {/* 3 lóbulos unidos por puentes */}
            <line x1={cx - 55} y1={cy - 5} x2={cx} y2={cy + 10} stroke="rgb(90,50,140)" strokeWidth={5} />
            <line x1={cx} y1={cy + 10} x2={cx + 52} y2={cy - 12} stroke="rgb(90,50,140)" strokeWidth={5} />
            <ellipse cx={cx - 62} cy={cy - 8} rx={38} ry={48} fill="rgb(105,62,160)" stroke="rgba(40,15,70,.45)" />
            <ellipse cx={cx + 2} cy={cy + 14} rx={30} ry={38} fill="rgb(105,62,160)" stroke="rgba(40,15,70,.45)" />
            <ellipse cx={cx + 60} cy={cy - 14} rx={36} ry={44} fill="rgb(105,62,160)" stroke="rgba(40,15,70,.45)" />
            {lbl(cx - 62, cy - 30, 400, 40, 'Lóbulo nuclear (2–4): parece un núcleo aparte…')}
            {lbl(cx - 28, cy + 2, 400, 90, '…pero está unido por puentes de cromatina')}
            {lbl(cx + 105, cy + 50, 400, 150, 'Gránulos eosinofílicos (aparecen)')}
            {lbl(cx - 100, cy + 70, 400, 210, 'Citoplasma: pierde basofilia → gris-violeta')}
            <text x={406} y={265} fontSize={12} className="svg-muted">Ploidía y tamaño mayores que el megacarioblasto.</text>
            <text x={406} y={283} fontSize={12} className="svg-muted">Se va acercando a los sinusoides.</text>
          </g>
        ) : (
          <g>
            <CellGlyph spec={CELLS.megacariocito.spec} cx={cx} cy={cy} r={140} seed={5} />
            {lbl(cx + 20, cy - 10, 410, 40, 'Núcleo multilobulado irregular')}
            {lbl(cx - 20, cy + 5, 410, 80, 'Sin nucléolos')}
            {lbl(cx + 95, cy + 70, 410, 140, 'Citoplasma eosinofílico')}
            {lbl(cx + 70, cy - 95, 410, 190, 'Abundantes gránulos (futuro contenido plaquetario)')}
            {lbl(cx + 130, cy + 40, 410, 240, 'Borde: aquí nacen las evaginaciones')}
            <text x={416} y={290} fontSize={12} className="svg-muted">Ubicación: adyacente al endotelio sinusoidal.</text>
          </g>
        )}
      </svg>
    </div>
  )
}

/* ───────── 3 · Formación de plaquetas paso a paso ───────── */

const PF_STEPS = [
  { t: 'Megacariocito junto al sinusoide', d: 'Al diferenciarse, la célula se acerca a los sinusoides: el megacariocito maduro se encuentra adyacente al endotelio sinusoidal.' },
  { t: 'Evaginaciones', d: 'El citoplasma del megacariocito forma evaginaciones que se proyectan entre las células del endotelio de los sinusoides.' },
  { t: 'Estrangulación → proplaquetas', d: 'Las evaginaciones se estrangulan en su base y se separan del resto de la célula, formando proplaquetas.' },
  { t: 'Preplaquetas', d: 'Las proplaquetas se fragmentan nuevamente, dentro del sinusoide, en varias preplaquetas.' },
  { t: 'Plaquetas', d: 'Las preplaquetas dan origen a las plaquetas propiamente dichas, que circulan con la sangre (flecha de la Fig. 3).' },
]

export function PlateletFormation() {
  const [step, setStep] = useState(0)
  const [play, setPlay] = useState(false)
  useEffect(() => {
    if (!play) return
    const t = setInterval(() => setStep((s) => (s + 1) % PF_STEPS.length), 2300)
    return () => clearInterval(t)
  }, [play])

  const W = 760, H = 380
  const wallY = 215 // pared del sinusoide (endotelio)
  const mk = CELLS.megacariocito.spec
  // Proyecciones (x de salida entre células endoteliales)
  const gaps = [250, 340, 430]
  const r = rng(11)
  const pre = Array.from({ length: 12 }, (_, i) => ({ x: 170 + i * 42 + r() * 18, y: 285 + r() * 50 }))
  const plts = Array.from({ length: 16 }, (_, i) => ({ x: 120 + i * 38 + r() * 14, y: 270 + r() * 70 }))

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {/* compartimento hematopoyético */}
        <text x={14} y={22} fontSize={11.5} className="svg-muted">COMPARTIMENTO HEMATOPOYÉTICO</text>
        {/* luz del sinusoide */}
        <rect x={0} y={wallY + 8} width={W} height={H - wallY - 8} fill="rgba(222,82,100,.10)" />
        <text x={14} y={H - 12} fontSize={11.5} className="svg-muted">LUZ DEL SINUSOIDE (sangre) →  flujo</text>
        {/* endotelio: células con huecos */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x0 = i * 90 - 10
          return (
            <g key={i}>
              <rect x={x0 + 6} y={wallY} width={78} height={9} rx={4.5} fill="#e9b04a" opacity={0.9} />
              <ellipse cx={x0 + 45} cy={wallY + 4.5} rx={12} ry={4} fill="#6b3f9a" opacity={0.7} />
            </g>
          )
        })}
        <text x={W - 14} y={wallY - 8} fontSize={11} textAnchor="end" className="svg-muted">endotelio sinusoidal</text>
        {/* megacariocito */}
        <CellGlyph spec={mk} cx={340} cy={112} r={98} seed={3} highlight={step === 0} />
        {/* evaginaciones / proplaquetas */}
        {step >= 1 && gaps.map((gx, i) => {
          const len = step === 1 ? 40 : 95
          const attached = step < 2
          return (
            <g key={i}>
              {attached ? (
                <path d={`M ${gx - 7} ${185} Q ${gx - 4} ${wallY} ${gx - 5} ${wallY + len} Q ${gx} ${wallY + len + 10} ${gx + 5} ${wallY + len} Q ${gx + 4} ${wallY} ${gx + 7} 185 Z`} fill="#e2b6cc" stroke="rgba(120,60,100,.5)" />
              ) : step === 2 ? (
                <g>
                  {[0, 1, 2, 3, 4].map((b) => <ellipse key={b} cx={gx + (b % 2) * 3} cy={wallY + 22 + b * 16} rx={6} ry={7.5} fill="#e2b6cc" stroke="rgba(120,60,100,.5)" />)}
                  <line x1={gx} y1={wallY + 22} x2={gx + 2} y2={wallY + 86} stroke="#e2b6cc" strokeWidth={3.5} />
                  <text x={gx + 14} y={wallY + 60} fontSize={10.5} className="svg-text">{i === 0 ? 'proplaqueta' : ''}</text>
                </g>
              ) : null}
            </g>
          )
        })}
        {step === 2 && <text x={470} y={wallY - 14} fontSize={12} fill="var(--bad)">✂ estrangulación en la base (se separan de la célula)</text>}
        {step === 3 && pre.map((p, i) => (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y} rx={9} ry={6.5} fill="#d5bde2" stroke="rgba(90,50,120,.5)" />
            {[0, 1, 2].map((g) => <circle key={g} cx={p.x - 4 + g * 4} cy={p.y + (g % 2 ? 1 : -1)} r={1.2} fill="#7a2e8e" />)}
          </g>
        ))}
        {step === 3 && <text x={560} y={300} fontSize={11.5} className="svg-text">preplaquetas</text>}
        {step === 4 && plts.map((p, i) => <CellGlyph key={i} spec={CELLS.plaqueta.spec} cx={p.x} cy={p.y} r={5} seed={i} />)}
        {step === 4 && <CellGlyph spec={CELLS.eritrocito.spec} cx={660} cy={300} r={12} seed={1} />}
        {step === 4 && <text x={600} y={340} fontSize={11.5} className="svg-text">plaquetas (y un eritrocito, a escala)</text>}
      </svg>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <div className="stepper">
          {PF_STEPS.map((s, k) => (
            <button key={k} className={k === step ? 'on' : k < step ? 'past' : ''} onClick={() => { setStep(k); setPlay(false) }}>{k + 1}. {s.t}</button>
          ))}
        </div>
        <button className="btn sm" onClick={() => setStep((s) => (s + 1) % PF_STEPS.length)}><SkipForward size={14} /> Paso</button>
        <button className="btn sm" onClick={() => setPlay((p) => !p)}>{play ? <Pause size={14} /> : <Play size={14} />}</button>
      </div>
      <p style={{ marginTop: 10, minHeight: 48 }}><b>{PF_STEPS[step].t}.</b> {PF_STEPS[step].d}</p>
    </div>
  )
}

/* ───────── 4 · Comparación de escala ───────── */

export function ThromboScale() {
  const [zoom, setZoom] = useState<'todo' | 'pequeñas'>('todo')
  const items = [
    { id: 'plaqueta', name: 'Plaqueta', um: 2.5 },
    { id: 'eritrocito', name: 'Eritrocito', um: 7.8 },
    { id: 'neutrofilo', name: 'Neutrófilo', um: 11 },
    { id: 'megacarioblasto', name: 'Megacarioblasto', um: 20 },
    { id: 'promegacariocito', name: 'Promegacariocito', um: 45 },
    { id: 'megacariocito', name: 'Megacariocito', um: 75 },
  ]
  const shown = zoom === 'todo' ? items : items.slice(0, 4)
  const maxUm = Math.max(...shown.map((i) => i.um))
  const W = 760
  const H = zoom === 'todo' ? 300 : 230
  const SLOT = 98 // ancho mínimo por célula para que las etiquetas no se solapen
  const pxPerUm = (H - 90) / maxUm
  let cursor = 20
  const bar = zoom === 'todo' ? 50 : 10
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={zoom === 'todo' ? 'on' : ''} onClick={() => setZoom('todo')}>Todas (con megacariocito)</button>
        <button className={zoom === 'pequeñas' ? 'on' : ''} onClick={() => setZoom('pequeñas')}>Zoom a las pequeñas</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {shown.map((it, i) => {
          const r = Math.max(1.5, (it.um * pxPerUm) / 2)
          const slot = Math.max(2 * r + 16, SLOT)
          const cx = cursor + slot / 2
          cursor += slot
          const base = H - 60
          return (
            <g key={it.id}>
              <CellGlyph spec={CELLS[it.id].spec} cx={cx} cy={base - r} r={r} seed={i + 2} />
              <text x={cx} y={base + 18} textAnchor="middle" fontSize={11.5} fontWeight={600} className="svg-text">{it.name}</text>
              <text x={cx} y={base + 33} textAnchor="middle" fontSize={10.5} className="svg-muted">~{it.um} µm</text>
            </g>
          )
        })}
        <g transform={`translate(${W - 30 - bar * pxPerUm}, 24)`}>
          <line x1={0} x2={bar * pxPerUm} y1={0} y2={0} stroke="var(--text)" strokeWidth={3} />
          <text x={(bar * pxPerUm) / 2} y={-6} textAnchor="middle" fontSize={11} className="svg-text">{bar} µm</text>
        </g>
      </svg>
      <p className="small muted">Valores medios humanos (megacariocito: punto medio de 50–100 µm; el PDF veterinario da 100–200 µm). Megacarioblasto y promegacariocito: tamaños del PDF, dentro de los rangos humanos. Un megacariocito humano mide lo que ~10 eritrocitos en fila (~20 con la cifra del PDF).</p>
    </div>
  )
}
