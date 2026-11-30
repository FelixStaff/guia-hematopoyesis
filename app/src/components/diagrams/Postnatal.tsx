// Esquemas propios del módulo 4: escasez y quiescencia de la CMHem, primera bifurcación,
// rutas de maduración linfoide según la especie y colonias de UFC.

import { useMemo, useState } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph, rng } from './CellGlyph'

/* ───────────── 1. Censo de la médula: pocas CMHem, la mayoría en G0 ───────────── */

export function QuiescenceCensus() {
  const [demand, setDemand] = useState(false)
  const N = 26 * 14
  const cells = useMemo(() => {
    const r = rng(42)
    return Array.from({ length: N }, (_, i) => {
      const u = r()
      const kind = i === 57 || i === 190 || i === 301 ? 'stem' : u < 0.42 ? 'gran' : u < 0.7 ? 'ery' : u < 0.82 ? 'lymph' : u < 0.9 ? 'mono' : 'other'
      return { kind, jitter: r() }
    })
  }, [N])
  const color: Record<string, string> = { gran: 'var(--l-gran)', ery: 'var(--l-ery)', lymph: 'var(--l-lymph)', mono: 'var(--l-mono)', other: 'var(--border-strong)' }
  const W = 560, cols = 26, s = W / cols
  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <div>
        <svg viewBox={`0 0 ${W} ${s * 14}`} style={{ width: '100%' }}>
          {cells.map((c, i) => {
            const x = (i % cols) * s + s / 2, y = Math.floor(i / cols) * s + s / 2
            if (c.kind === 'stem') {
              const active = demand && i === 190
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r={s * 0.75} fill="none" stroke="var(--l-stem)" strokeWidth={2} className={active ? 'pulse' : undefined} />
                  <circle cx={x} cy={y} r={s * 0.38} fill={active ? 'var(--l-stem)' : 'var(--bg-elev)'} stroke="var(--l-stem)" strokeWidth={2.5} />
                </g>
              )
            }
            return <circle key={i} cx={x} cy={y} r={s * (0.28 + c.jitter * 0.08)} fill={color[c.kind]} opacity={0.75} />
          })}
        </svg>
        <div className="legend-row" style={{ marginTop: 6 }}>
          <span><span className="swatch" style={{ background: 'var(--bg-elev)', border: '2px solid var(--l-stem)', borderRadius: 99 }} /> CMHem en G0 (hueca)</span>
          <span><span className="swatch" style={{ background: 'var(--l-stem)', borderRadius: 99 }} /> CMHem en ciclo</span>
          <span><span className="swatch" style={{ background: 'var(--l-gran)' }} /> granulocíticas</span>
          <span><span className="swatch" style={{ background: 'var(--l-ery)' }} /> eritroides</span>
          <span><span className="swatch" style={{ background: 'var(--l-lymph)' }} /> linfoides</span>
          <span><span className="swatch" style={{ background: 'var(--l-mono)' }} /> monocíticas</span>
        </div>
      </div>
      <div>
        <CellCycleWheel activeG0={!demand} />
        <div className="btn-row" style={{ justifyContent: 'center', marginTop: 6 }}>
          <button className={`btn sm ${demand ? 'on' : ''}`} onClick={() => setDemand((d) => !d)}>
            {demand ? '↺ Volver al reposo' : '⚡ Simular demanda (p. ej., hemorragia)'}
          </button>
        </div>
        <p className="small muted" style={{ marginTop: 8 }}>
          Entre cientos de células nucleadas solo hay unas pocas CMHem (anillos dorados), y la mayoría están <b>en G0</b>: vivas
          pero fuera del ciclo de división. Ante una demanda, alguna reingresa al ciclo (G0 → G1).
          <i> Proporciones ilustrativas: en la MO real la frecuencia es todavía mucho menor (del orden de 1 en 10⁴–10⁵ células nucleadas, dato extra).</i>
        </p>
      </div>
    </div>
  )
}

function CellCycleWheel({ activeG0 }: { activeG0: boolean }) {
  const cx = 150, cy = 120, R = 78
  const phases = [
    { n: 'G1', a0: -90, a1: 60, c: '#7fb3e6' },
    { n: 'S', a0: 60, a1: 170, c: '#8bcf9b' },
    { n: 'G2', a0: 170, a1: 230, c: '#e8c26a' },
    { n: 'M', a0: 230, a1: 270, c: '#e48a8a' },
  ]
  const arc = (a0: number, a1: number, r: number) => {
    const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]
    const [x0, y0] = p(a0), [x1, y1] = p(a1)
    return `M${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
  }
  return (
    <svg viewBox="0 0 320 250" style={{ width: '100%', maxWidth: 360, display: 'block', margin: '0 auto' }}>
      {phases.map((p) => (
        <g key={p.n}>
          <path d={arc(p.a0, p.a1, R)} stroke={p.c} strokeWidth={22} fill="none" />
          <text x={cx + R * Math.cos((((p.a0 + p.a1) / 2) * Math.PI) / 180)} y={cy + R * Math.sin((((p.a0 + p.a1) / 2) * Math.PI) / 180) + 4}
            textAnchor="middle" fontSize={12} fontWeight={700} fill="#222">{p.n}</text>
        </g>
      ))}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize={12} className="svg-text" fontWeight={700}>ciclo celular</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize={10} className="svg-muted">(división)</text>
      {/* G0 como desvío */}
      <path d={`M ${cx + R * Math.cos(-0.9)} ${cy + R * Math.sin(-0.9)} C 270 20, 300 60, 285 110`} fill="none" stroke="var(--l-stem)" strokeWidth={2.5} strokeDasharray={activeG0 ? undefined : '4 4'} />
      <circle cx={285} cy={130} r={24} fill={activeG0 ? 'var(--l-stem)' : 'var(--bg-elev)'} stroke="var(--l-stem)" strokeWidth={2.5} />
      <text x={285} y={135} textAnchor="middle" fontSize={14} fontWeight={800} fill={activeG0 ? '#fff' : 'var(--l-stem)'} stroke={activeG0 ? 'rgba(0,0,0,.4)' : 'none'} strokeWidth={3} paintOrder="stroke">G0</text>
      <text x={285} y={172} textAnchor="middle" fontSize={10.5} className="svg-muted">reposo</text>
      <text x={160} y={232} textAnchor="middle" fontSize={11} fill="var(--l-stem)" fontWeight={600}>{activeG0 ? 'La mayoría de las CMHem: en G0' : 'Demanda: G0 → G1, la CMHem se divide'}</text>
    </svg>
  )
}

/* ───────────── 2. Primera bifurcación y autorrenovación ───────────── */

export function FirstSplit() {
  const W = 860, H = 300
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="fs-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
        </marker>
      </defs>
      {/* CMHem madre */}
      <CellGlyph spec={CELLS.cmhem.spec} cx={110} cy={150} r={36} seed={3} />
      <circle cx={110} cy={150} r={42} fill="none" stroke="var(--l-stem)" strokeWidth={3} />
      <text x={110} y={210} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">CMHem</text>
      <text x={110} y={226} textAnchor="middle" fontSize={11} className="svg-muted">pluripotente</text>
      {/* división */}
      <line x1={160} y1={150} x2={250} y2={150} stroke="var(--text-2)" strokeWidth={2.5} markerEnd="url(#fs-arr)" />
      <text x={205} y={140} textAnchor="middle" fontSize={11} className="svg-muted">mitosis</text>
      {/* hija 1: CMHem (autorrenovación) */}
      <CellGlyph spec={CELLS.cmhem.spec} cx={300} cy={80} r={26} seed={4} />
      <circle cx={300} cy={80} r={31} fill="none" stroke="var(--l-stem)" strokeWidth={3} />
      <text x={340} y={76} fontSize={13} fontWeight={700} className="svg-text">CMHem</text>
      <text x={340} y={92} fontSize={11} fill="var(--l-stem)" fontWeight={600}>autorrenovación ↺ (vuelve al reservorio)</text>
      <path d="M 285 52 C 230 10, 120 20, 110 104" fill="none" stroke="var(--l-stem)" strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#fs-arr)" />
      {/* hija 2: se diferencia */}
      <CellGlyph spec={CELLS.progenitor.spec} cx={300} cy={220} r={26} seed={5} />
      <text x={300} y={268} textAnchor="middle" fontSize={11} className="svg-muted">empieza a diferenciarse</text>
      <line x1={330} y1={220} x2={470} y2={160} stroke="var(--l-gran)" strokeWidth={2.5} markerEnd="url(#fs-arr)" />
      <line x1={330} y1={220} x2={470} y2={255} stroke="var(--l-lymph)" strokeWidth={2.5} markerEnd="url(#fs-arr)" />
      {/* UFC-GEMM */}
      <CellGlyph spec={CELLS.progenitor.spec} cx={510} cy={150} r={26} seed={6} />
      <circle cx={510} cy={150} r={31} fill="none" stroke="var(--l-gran)" strokeWidth={3} />
      <text x={550} y={140} fontSize={13.5} fontWeight={700} className="svg-text">UFC-GEMM (PM)</text>
      <text x={550} y={157} fontSize={11} className="svg-muted">granulocítica · eritroide · monocítica · megacariocítica</text>
      <text x={550} y={173} fontSize={11} fill="var(--bad)" fontWeight={600}>✗ no se autorrenueva</text>
      {/* CML */}
      <CellGlyph spec={CELLS.progenitor.spec} cx={510} cy={262} r={26} seed={7} />
      <circle cx={510} cy={262} r={31} fill="none" stroke="var(--l-lymph)" strokeWidth={3} />
      <text x={550} y={252} fontSize={13.5} fontWeight={700} className="svg-text">CML / PL</text>
      <text x={550} y={269} fontSize={11} className="svg-muted">célula madre (progenitora) linfoide</text>
      <text x={550} y={285} fontSize={11} fill="var(--bad)" fontWeight={600}>✗ no se autorrenueva</text>
    </svg>
  )
}

/* ───────────── 3. Rutas linfoides según la especie ───────────── */

type Sp = 'general' | 'rumiante' | 'ave'

export function LymphoidRoutes() {
  const [sp, setSp] = useState<Sp>('general')
  const W = 900, H = 350
  const org = {
    mo: { x: 100, y: 170, w: 190, label: 'Médula ósea', sub: 'CML → CMLT + CMLB' },
    sangre: { x: 300, y: 170, w: 150, label: 'Sangre', sub: 'transporte' },
    timo: { x: 540, y: 60, w: 200, label: 'Timo', sub: 'pro-T → pre-T → linfocito T' },
    peyer: { x: 540, y: 170, w: 200, label: 'Placas de Peyer', sub: 'intestino (rumiantes, cerdos)' },
    bolsa: { x: 540, y: 280, w: 200, label: 'Bolsa de Fabricio', sub: 'exclusiva de las aves' },
    sec: { x: 790, y: 170, w: 200, label: 'Órganos linfoides 2.º', sub: 'linfonodos, bazo, tejidos' },
  }
  const bInMO = sp === 'general'
  const Box = ({ k, on, color }: { k: keyof typeof org; on: boolean; color: string }) => {
    const o = org[k]
    return (
      <g opacity={on ? 1 : 0.28}>
        <rect x={o.x - o.w / 2} y={o.y - 32} width={o.w} height={64} rx={12} fill="var(--bg-elev)" stroke={color} strokeWidth={on ? 2.5 : 1.5} />
        <text x={o.x} y={o.y - 5} textAnchor="middle" fontSize={16} fontWeight={700} className="svg-text">{o.label}</text>
        <text x={o.x} y={o.y + 15} textAnchor="middle" fontSize={12} className="svg-muted">{o.sub}</text>
      </g>
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, c: string, on = true, label?: string) => (
    <g opacity={on ? 1 : 0.15}>
      <path d={`M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`} fill="none" stroke={c} strokeWidth={3} className={on ? 'flow' : undefined} markerEnd={`url(#lr-${c === 'var(--l-lymph)' ? 'b' : 't'})`} />
      {label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} textAnchor="middle" fontSize={13} fill={c} fontWeight={700}>{label}</text>}
    </g>
  )
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={sp === 'general' ? 'on' : ''} onClick={() => setSp('general')}>Humano y mayoría de los mamíferos</button>
        <button className={sp === 'rumiante' ? 'on' : ''} onClick={() => setSp('rumiante')}>Rumiantes</button>
        <button className={sp === 'ave' ? 'on' : ''} onClick={() => setSp('ave')}>Aves</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="lr-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8b54c9" /></marker>
          <marker id="lr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--l-lymph)" /></marker>
        </defs>
        {arrow(195, 160, 223, 160, '#8b54c9', true)}
        {arrow(375, 160, 438, 60, '#8b54c9', true, 'CMLT')}
        {arrow(640, 60, 688, 158, '#8b54c9', true, 'linfocito T')}
        {arrow(195, 182, 223, 182, 'var(--l-lymph)', !bInMO)}
        {arrow(375, 182, 438, 172, 'var(--l-lymph)', sp === 'rumiante')}
        {arrow(375, 182, 438, 280, 'var(--l-lymph)', sp === 'ave', 'CMLB')}
        {arrow(640, 172, 688, 172, 'var(--l-lymph)', sp === 'rumiante')}
        {arrow(640, 280, 688, 186, 'var(--l-lymph)', sp === 'ave', 'linfocito B')}
        {bInMO && (
          <g>
            <path d="M 100 204 C 100 320, 720 330, 790 204" fill="none" stroke="var(--l-lymph)" strokeWidth={3} className="flow" markerEnd="url(#lr-b)" />
            <text x={450} y={336} textAnchor="middle" fontSize={13} fill="var(--l-lymph)" fontWeight={600}>la CMLB permanece y madura en la MO → los linfocitos B circulan a tejidos y órganos 2.º</text>
          </g>
        )}
        <Box k="mo" on color="var(--l-stem)" />
        <Box k="sangre" on color="var(--hb)" />
        <Box k="timo" on color="#8b54c9" />
        <Box k="peyer" on={sp === 'rumiante'} color="var(--l-lymph)" />
        <Box k="bolsa" on={sp === 'ave'} color="var(--l-lymph)" />
        <Box k="sec" on color="var(--l-mono)" />
      </svg>
      <div className="legend-row">
        <span><span className="swatch" style={{ background: '#8b54c9' }} /> ruta T (igual en todas las especies: siempre el timo)</span>
        <span><span className="swatch" style={{ background: 'var(--l-lymph)' }} /> ruta B (depende de la especie)</span>
      </div>
    </div>
  )
}

/* ───────────── 4. UFC de granulocitos → tres colonias ───────────── */

export function ColonyDish() {
  const W = 760, H = 270
  const colonies = [
    { cx: 230, cy: 120, id: 'basofilo', label: 'colonia basófila', n: 9 },
    { cx: 380, cy: 158, id: 'eosinofilo', label: 'colonia eosinófila', n: 10 },
    { cx: 530, cy: 115, id: 'neutrofilo', label: 'colonia neutrófila', n: 12 },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <ellipse cx={380} cy={140} rx={330} ry={118} fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth={3} />
      <ellipse cx={380} cy={140} rx={316} ry={106} fill="none" stroke="var(--border)" />
      <text x={380} y={262} textAnchor="middle" fontSize={11} className="svg-muted">placa de cultivo (semisólido): cada progenitor aislado forma un clon → «unidad formadora de colonias»</text>
      {colonies.map((c, k) => {
        const r = rng(k * 11 + 3)
        return (
          <g key={c.id}>
            <circle cx={c.cx} cy={c.cy} r={60} fill="var(--bg-elev)" opacity={0.6} />
            {Array.from({ length: c.n }).map((_, i) => {
              const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 42
              return <CellGlyph key={i} spec={CELLS[c.id].spec} cx={c.cx + d * Math.cos(a)} cy={c.cy + d * Math.sin(a)} r={11} seed={i + k * 20} />
            })}
            <text x={c.cx} y={c.cy + 78} textAnchor="middle" fontSize={12} fontWeight={700} className="svg-text">{c.label}</text>
          </g>
        )
      })}
    </svg>
  )
}
