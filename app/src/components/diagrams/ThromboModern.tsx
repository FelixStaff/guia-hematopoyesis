// Ampliación del módulo 10: la TPO regulada por "sumidero" (las plaquetas captan y destruyen la TPO mediante c-Mpl).
// Modelo de juguete en estado estacionario: dT/dt = P − (c + k·M)·T  ⇒  T* = P / (c + k·M).

import { useState } from 'react'
import { CELLS } from '../../content/cells'
import { Tex } from '../ui/Tex'
import { CellGlyph, rng } from './CellGlyph'

const P = 1 // producción hepática (constante, unidades arbitrarias)
const C = 0.15 // eliminación basal no dependiente de plaquetas
const K = 0.85 // captación por c-Mpl por unidad de masa plaquetaria
const tpo = (m: number) => P / (C + K * m) // nivel libre en estado estacionario (= 1 con m = 1)

export function TpoSink() {
  const [m, setM] = useState(1)
  const t = tpo(m)
  const W = 760, H = 300
  // curva T*(M)
  const gx = (v: number) => 470 + (v / 3) * 260
  const gy = (v: number) => 250 - (Math.min(v, 6) / 6) * 200
  const curve = Array.from({ length: 61 }, (_, i) => { const v = 0.1 + (i / 60) * 2.9; return `${i ? 'L' : 'M'} ${gx(v).toFixed(1)} ${gy(tpo(v)).toFixed(1)}` }).join(' ')
  const r = rng(5)
  const nPlt = Math.round(6 + m * 14)
  const plts = Array.from({ length: nPlt }, () => ({ x: 170 + r() * 230, y: 70 + r() * 120 }))
  const nTpo = Math.max(2, Math.round(t * 7))
  const dots = Array.from({ length: nTpo }, () => ({ x: 170 + r() * 230, y: 70 + r() * 120 }))
  const arrowW = Math.max(1.5, Math.min(14, t * 4))
  const status = m < 0.6 ? 'Trombocitopenia: hay pocas plaquetas que «consuman» TPO → la TPO libre sube → la MO produce más megacariocitos y más plaquetas.'
    : m > 1.6 ? 'Muchas plaquetas: captan casi toda la TPO → la TPO libre baja → la producción se frena.'
    : 'Equilibrio: la masa de plaquetas consume la TPO justa para mantener la producción.'
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Regulación de la TPO por la masa de plaquetas">
        <defs>
          <marker id="arr-tpo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#c58f1d" />
          </marker>
        </defs>
        {/* hígado */}
        <rect x={10} y={95} width={124} height={70} rx={14} fill="#c98a6b" opacity={0.85} />
        <text x={72} y={127} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2b1408">Hígado</text>
        <text x={72} y={145} textAnchor="middle" fontSize={10.5} fill="#2b1408">fabrica TPO</text>
        <line x1={135} y1={130} x2={162} y2={130} stroke="#c58f1d" strokeWidth={3} markerEnd="url(#arr-tpo)" />
        {/* sangre */}
        <rect x={160} y={55} width={250} height={150} rx={14} fill="rgba(222,82,100,.10)" stroke="var(--border-strong)" />
        <text x={285} y={48} textAnchor="middle" fontSize={12} fontWeight={700} className="svg-text">Sangre</text>
        {plts.map((p, i) => <CellGlyph key={i} spec={CELLS.plaqueta.spec} cx={p.x} cy={p.y} r={5} seed={i} />)}
        {dots.map((d, i) => <circle key={'t' + i} cx={d.x} cy={d.y} r={3.2} fill="#e0a800" stroke="#7a5a00" strokeWidth={0.8} />)}
        <text x={285} y={222} textAnchor="middle" fontSize={11} className="svg-muted">● TPO libre · plaquetas con c-Mpl (la captan y degradan)</text>
        {/* MO */}
        <line x1={285} y1={232} x2={285} y2={262} stroke="#c58f1d" strokeWidth={arrowW} markerEnd="url(#arr-tpo)" />
        <text x={300} y={258} fontSize={11} className="svg-text">estímulo a la MO</text>
        {/* gráfica */}
        <line x1={gx(0)} y1={gy(0)} x2={gx(3)} y2={gy(0)} stroke="var(--border-strong)" />
        <line x1={gx(0)} y1={gy(0)} x2={gx(0)} y2={gy(6)} stroke="var(--border-strong)" />
        <path d={curve} fill="none" stroke="#c58f1d" strokeWidth={2.5} />
        <line x1={gx(1)} y1={gy(0)} x2={gx(1)} y2={gy(6)} stroke="var(--border)" strokeDasharray="3 3" />
        <circle cx={gx(m)} cy={gy(t)} r={6} fill="var(--accent)" />
        {[0, 1, 2, 3].map((v) => <text key={v} x={gx(v)} y={gy(0) + 15} fontSize={10.5} textAnchor="middle" className="svg-muted">{v}×</text>)}
        <text x={gx(1.5)} y={gy(0) + 32} fontSize={11} textAnchor="middle" className="svg-muted">masa de plaquetas (× normal)</text>
        <text x={gx(0) - 8} y={gy(6) + 4} fontSize={11} textAnchor="end" className="svg-muted">TPO</text>
        <text x={gx(0) - 8} y={gy(1) + 4} fontSize={10} textAnchor="end" className="svg-muted">1</text>
      </svg>
      <div className="range-row">
        <span>Masa de plaquetas ({m.toFixed(2)}×)</span>
        <input type="range" min={0.1} max={3} step={0.05} value={m} onChange={(e) => setM(+e.target.value)} />
        <output>TPO {t.toFixed(2)}×</output>
      </div>
      <p style={{ marginTop: 8, minHeight: 44 }}>{status}</p>
      <Tex block>{String.raw`\frac{dT}{dt} = P - (c + k\,M)\,T \quad\Longrightarrow\quad T^{*} = \frac{P}{c + k\,M}`}</Tex>
      <p className="small muted">
        Modelo de juguete (constantes arbitrarias, normalizado a TPO = 1 con masa normal). Lo que es real es la forma: la producción hepática es
        aproximadamente constante y el nivel de TPO libre lo fija el «sumidero» de receptores c-Mpl de plaquetas y megacariocitos, de modo que
        sube cuando esa masa baja y baja cuando sube.
      </p>
    </div>
  )
}
