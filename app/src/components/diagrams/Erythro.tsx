// Diagramas específicos de la eritropoyesis.

import { useEffect, useState } from 'react'
import { Pause, Play, SkipForward } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph, type CellSpec } from './CellGlyph'

/** Cadena de origen: UFC-GEMM → UFC-MegE → CMHem-E → UFC-E → proeritroblasto, con los puntos de acción de la EPO. */
export function ErythroOriginChain() {
  const nodes = [
    { id: 'gemm', label: 'UFC-GEMM', sub: 'progenitor mieloide', pot: 'multipotente' },
    { id: 'mege', label: 'UFC-MegE', sub: 'megacariocítica-eritroide', pot: 'bipotente' },
    { id: 'cmhe', label: 'CMHem-E', sub: 'célula madre eritroide', pot: 'unipotente', epo: true },
    { id: 'ufce', label: 'UFC-E', sub: 'colonia eritroide', pot: 'unipotente', epo: true },
    { id: 'pro', label: 'Proeritroblasto', sub: '1.ª célula reconocible', pot: 'precursor' },
  ]
  const W = 860, H = 190
  const x = (i: number) => 80 + i * 175
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="arr-e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      {nodes.slice(0, -1).map((_, i) => (
        <line key={i} x1={x(i) + 34} y1={90} x2={x(i + 1) - 38} y2={90} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-e)" />
      ))}
      {nodes.map((n, i) => (
        <g key={n.id}>
          {i < 4 ? (
            <CellGlyph spec={CELLS.progenitor.spec} cx={x(i)} cy={90} r={28} seed={i + 2} />
          ) : (
            <CellGlyph spec={CELLS.proeritroblasto.spec} cx={x(i)} cy={90} r={34} seed={9} />
          )}
          <text x={x(i)} y={140} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">{n.label}</text>
          <text x={x(i)} y={157} textAnchor="middle" fontSize={11} className="svg-muted">{n.sub}</text>
          <text x={x(i)} y={173} textAnchor="middle" fontSize={10.5} fill={n.pot === 'unipotente' ? 'var(--l-ery)' : 'var(--text-3)'}>{n.pot}</text>
          {n.epo && (
            <g>
              <rect x={x(i) - 24} y={14} width={48} height={22} rx={11} fill="#f5d27a" stroke="#c58f1d" />
              <text x={x(i)} y={29} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6b4700">EPO</text>
              <line x1={x(i)} y1={37} x2={x(i)} y2={56} stroke="#c58f1d" strokeWidth={2} markerEnd="url(#arr-e)" />
            </g>
          )}
        </g>
      ))}
    </svg>
  )
}

/** Islote eritroide + secuencia de enucleación (paso a paso). */
const ENUC_STEPS = [
  { t: 'Islote eritroide', d: 'Un macrófago central extiende prolongaciones y rodea a los precursores eritroides. El islote se ubica cerca del sinusoide.' },
  { t: 'Núcleo picnótico', d: 'El eritroblasto ortocromático tiene el citoplasma acidófilo y un núcleo pequeño, condensado (picnótico) y excéntrico.' },
  { t: 'Expulsión', d: 'El núcleo sale de la célula rodeado por un delgado halo de citoplasma y membrana.' },
  { t: 'Fagocitosis', d: 'El macrófago del islote fagocita el núcleo expulsado (y recicla sus componentes).' },
  { t: 'Reticulocito', d: 'Lo que queda es un reticulocito: anucleado, con algunos ribosomas y mitocondrias. Atraviesa el endotelio hacia el sinusoide.' },
]

export function EnucleationDiagram() {
  const [step, setStep] = useState(0)
  const [play, setPlay] = useState(false)
  useEffect(() => {
    if (!play) return
    const t = setInterval(() => setStep((s) => (s + 1) % ENUC_STEPS.length), 2200)
    return () => clearInterval(t)
  }, [play])

  const W = 720, H = 360
  const mcx = 250, mcy = 185
  const macro: CellSpec = { cyto: 0.4, cytoColor: '#d9c9e0', shape: 'macrophage', nucleus: { shape: 'oval', r: 0.3, density: 0.5 }, granules: { type: 'nonspecific', n: 30 } }
  // Anillo de precursores alrededor del macrófago (más inmaduros → más maduros en sentido horario)
  const ring = ['proeritroblasto', 'eritroblasto-basofilo', 'eritroblasto-basofilo', 'eritroblasto-policromatofilo', 'eritroblasto-policromatofilo', 'eritroblasto-ortocromatico', 'eritroblasto-ortocromatico']
  const tx = 470, ty = 150 // célula protagonista
  const nucX = step >= 2 ? (step >= 3 ? mcx + 40 : tx - 52) : tx + 10
  const nucY = step >= 2 ? (step >= 3 ? mcy - 10 : ty + 8) : ty - 4

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {/* sinusoide */}
        <path d={`M ${W - 110} 0 C ${W - 70} 120, ${W - 90} 240, ${W - 60} ${H}`} stroke="#e9b04a" strokeWidth={10} fill="none" opacity={0.85} />
        <path d={`M ${W - 110} 0 C ${W - 70} 120, ${W - 90} 240, ${W - 60} ${H} L ${W} ${H} L ${W} 0 Z`} fill="rgba(222,82,100,.12)" />
        <text x={W - 50} y={24} fontSize={12} className="svg-muted" textAnchor="middle">sinusoide</text>
        {[0, 1, 2].map((k) => <CellGlyph key={k} spec={CELLS.eritrocito.spec} cx={W - 40 + (k % 2) * 10} cy={90 + k * 90} r={13} seed={k} />)}

        {/* macrófago central */}
        <CellGlyph spec={macro} cx={mcx} cy={mcy} r={88} seed={4} />
        <text x={mcx} y={mcy + 120} textAnchor="middle" fontSize={12} className="svg-muted">macrófago central</text>
        {ring.map((id, k) => {
          const a = Math.PI * (0.65 + (k / ring.length) * 1.55)
          const R = 112
          const c = CELLS[id]
          const rr = id === 'proeritroblasto' ? 28 : id === 'eritroblasto-basofilo' ? 24 : id === 'eritroblasto-policromatofilo' ? 21 : 18
          return <CellGlyph key={k} spec={c.spec} cx={mcx + R * Math.cos(a)} cy={mcy + R * Math.sin(a)} r={rr} seed={k + 11} />
        })}

        {/* célula protagonista */}
        {step <= 1 && (
          <g>
            <CellGlyph spec={{ cyto: 0.9 }} cx={tx} cy={ty} r={30} seed={5} highlight={step === 1} />
          </g>
        )}
        {step >= 2 && (
          <CellGlyph spec={CELLS.reticulocito.spec} cx={step >= 4 ? W - 120 : tx} cy={step >= 4 ? 230 : ty} r={24} seed={6} highlight={step === 4} />
        )}
        {/* núcleo */}
        {step < 4 && (
          <g style={{ transition: 'transform .9s ease' }} transform={`translate(${nucX}, ${nucY})`}>
            {step >= 2 && <circle r={17} fill="rgba(222,82,100,.35)" stroke="rgba(160,50,70,.5)" />}
            <circle r={12} fill="rgb(52,22,96)" />
          </g>
        )}
        {step === 0 && <text x={tx} y={ty + 52} textAnchor="middle" fontSize={11.5} className="svg-text">eritroblasto ortocromático</text>}
        {step >= 3 && step < 4 && <text x={mcx + 40} y={mcy - 34} textAnchor="middle" fontSize={11} className="svg-text">núcleo fagocitado</text>}
        {step === 4 && <text x={W - 120} y={272} textAnchor="middle" fontSize={11.5} className="svg-text">reticulocito → sangre</text>}
      </svg>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <div className="stepper">
          {ENUC_STEPS.map((s, k) => (
            <button key={k} className={k === step ? 'on' : k < step ? 'past' : ''} onClick={() => { setStep(k); setPlay(false) }}>{k + 1}. {s.t}</button>
          ))}
        </div>
        <button className="btn sm" onClick={() => setStep((s) => (s + 1) % ENUC_STEPS.length)}><SkipForward size={14} /> Paso</button>
        <button className="btn sm" onClick={() => setPlay((p) => !p)}>{play ? <Pause size={14} /> : <Play size={14} />}</button>
      </div>
      <p style={{ marginTop: 10, minHeight: 48 }}><b>{ENUC_STEPS[step].t}.</b> {ENUC_STEPS[step].d}</p>
    </div>
  )
}

/** Amplificación por divisiones: 1 proeritroblasto → 2^k células. */
export function AmplificationTree({ k = 4 }: { k?: number }) {
  const [depth, setDepth] = useState(k)
  const W = 760, H = 230
  const levels = Array.from({ length: depth + 1 }, (_, L) => L)
  const names = ['Proeritroblasto', 'E. basófilos', 'E. basófilos / policromatófilos', 'E. policromatófilos', 'E. ortocromáticos', '…', '…']
  return (
    <div>
      <div className="range-row">
        <span>Divisiones (k)</span>
        <input type="range" min={1} max={6} value={depth} onChange={(e) => setDepth(+e.target.value)} />
        <output>2^{depth} = {2 ** depth}</output>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {levels.map((L) => {
          const n = 2 ** L
          const y = 22 + (L * (H - 44)) / Math.max(1, depth)
          const r = Math.max(2.2, 13 - L * 1.8)
          return (
            <g key={L}>
              {Array.from({ length: n }).map((_, j) => {
                const xx = ((j + 0.5) * (W - 180)) / n + 160
                if (L > 0) {
                  const pj = Math.floor(j / 2)
                  const px = ((pj + 0.5) * (W - 180)) / (n / 2) + 160
                  const py = 22 + ((L - 1) * (H - 44)) / Math.max(1, depth)
                  return (
                    <g key={j}>
                      <line x1={px} y1={py} x2={xx} y2={y} stroke="var(--border-strong)" />
                      <circle cx={xx} cy={y} r={r} fill={`rgb(${Math.round(70 + (L / depth) * 150)},${Math.round(92 - (L / depth) * 10)},${Math.round(200 - (L / depth) * 100)})`} />
                    </g>
                  )
                }
                return <circle key={j} cx={xx} cy={y} r={r} fill="rgb(70,92,200)" />
              })}
              <text x={8} y={y + 4} fontSize={11} className="svg-muted">{L === 0 ? names[0] : `división ${L}: ${n} cél.`}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
