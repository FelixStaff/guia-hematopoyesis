// "Morfómetro": recorre los estadios de maduración de un linaje mostrando la célula a escala
// y la evolución de sus variables (tamaño, relación núcleo/citoplasma, basofilia, capacidad mitótica).

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { CELLS } from '../../content/cells'
import type { Stage } from '../../content/stages'
import { CellGlyph, cytoColor } from './CellGlyph'

interface Props {
  stages: Stage[]
  color: string
  /** 'true' = tamaño real relativo; 'log' = eje de tamaños logarítmico (útil para megacariocitos) */
  sizeAxis?: 'linear' | 'log'
  showHb?: boolean
}

export function StageExplorer({ stages, color, sizeAxis = 'linear', showHb = false }: Props) {
  const [i, setI] = useState(0)
  const [scaleMode, setScaleMode] = useState<'real' | 'detalle'>('real')
  const [playing, setPlaying] = useState(false)
  const s = stages[i]
  const def = CELLS[s.cellId]

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setI((v) => (v + 1) % stages.length), 1600)
    return () => clearInterval(t)
  }, [playing, stages.length])

  // Escala: el estadio más grande ocupa ~ 120 px de radio en modo "real"
  const maxUm = Math.max(...stages.map((x) => x.um[1]))
  const VIEW = 300
  const mid = (s.um[0] + s.um[1]) / 2
  let r: number
  if (scaleMode === 'detalle') r = 118
  else if (sizeAxis === 'log') r = 118 * (Math.log(mid + 1) / Math.log(maxUm + 1))
  else r = 118 * (mid / maxUm)
  r = Math.max(r, 3)
  const pxPerUm = scaleMode === 'real' && sizeAxis === 'linear' ? r / (mid / 2) : null
  const barUm = maxUm > 60 ? 50 : 10

  const prev = i > 0 ? stages[i - 1] : null
  const prevMid = prev ? (prev.um[0] + prev.um[1]) / 2 : 0
  const prevR = prev && scaleMode === 'real' && sizeAxis === 'linear' ? 118 * (prevMid / maxUm) : null

  return (
    <div>
      <div className="btn-row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
        <div className="stepper">
          {stages.map((st, k) => (
            <button key={k} className={k === i ? 'on' : k < i ? 'past' : ''} onClick={() => { setI(k); setPlaying(false) }}>
              {k + 1}. {st.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'stretch' }}>
        <div style={{ background: 'var(--bg-sunken)', borderRadius: 10, position: 'relative' }}>
          <svg viewBox={`0 0 ${VIEW} ${VIEW}`} style={{ width: '100%', maxHeight: 340 }}>
            {prevR && <circle cx={VIEW / 2} cy={VIEW / 2 - 8} r={prevR} fill="none" stroke="var(--text-3)" strokeDasharray="4 4" opacity={0.7} />}
            <CellGlyph spec={def.spec} cx={VIEW / 2} cy={VIEW / 2 - 8} r={r} seed={i + 3} />
            {pxPerUm && (
              <g transform={`translate(${VIEW - 20 - pxPerUm * barUm}, ${VIEW - 22})`}>
                <line x1={0} x2={pxPerUm * barUm} y1={0} y2={0} stroke="var(--text)" strokeWidth={3} />
                <text x={(pxPerUm * barUm) / 2} y={-6} textAnchor="middle" fontSize={11} className="svg-text">{barUm} µm</text>
              </g>
            )}
            {prevR && <text x={12} y={VIEW - 14} fontSize={10.5} className="svg-muted">- - - contorno del estadio anterior</text>}
            {scaleMode === 'real' && sizeAxis === 'log' && <text x={12} y={VIEW - 14} fontSize={10.5} className="svg-muted">radio en escala logarítmica</text>}
          </svg>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="swatch" style={{ background: color, width: 10, height: 26, borderRadius: 4 }} />
            <div>
              <div className="muted small">Estadio {i + 1} de {stages.length}</div>
              <div style={{ fontWeight: 700, fontSize: '1.15rem', fontFamily: 'var(--font-display)' }}>{s.name}</div>
            </div>
          </div>
          <dl className="kv" style={{ marginTop: 12 }}>
            <dt>Tamaño</dt>
            <dd>
              <b className="mono">{s.um[0]}–{s.um[1]} µm</b>{' '}
              {s.umFromPdf ? <span className="pill stim">dato del PDF</span>
                : s.umHuman ? <span className="pill" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}>humano</span>
                : <span className="pill" style={{ background: 'var(--bg-sunken)', color: 'var(--text-3)' }}>orientativo</span>}
              {s.umNote && <div className="small muted" style={{ marginTop: 2 }}>{s.umNote}</div>}
            </dd>
            <dt>Núcleo</dt><dd>{s.nucleus}</dd>
            <dt>Nucléolos</dt><dd>{s.nucleoli}</dd>
            <dt>Citoplasma</dt>
            <dd><span className="swatch" style={{ background: def.spec.cytoColor ?? cytoColor(def.spec.cyto), verticalAlign: -1, marginRight: 6 }} />{s.cytoplasm}</dd>
            <dt>¿Se divide?</dt><dd>{s.mitosis === 'no' ? 'No' : s.mitosis === 'endomitosis' ? 'Endomitosis (replica ADN sin dividirse)' : s.mitosis === 'alta' ? 'Sí — alta actividad mitótica' : s.mitosis === 'baja' ? 'Sí — baja actividad mitótica' : 'Sí'}</dd>
            {s.where && <><dt>Dónde</dt><dd>{s.where}</dd></>}
          </dl>
          {s.notes && <p className="small" style={{ marginTop: 10, color: 'var(--text-2)' }}>{s.notes}</p>}
        </div>
      </div>

      <div className="btn-row" style={{ marginTop: 12 }}>
        <button className="btn sm" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0}><ChevronLeft size={15} /> Anterior</button>
        <input type="range" min={0} max={stages.length - 1} value={i} onChange={(e) => { setI(+e.target.value); setPlaying(false) }} style={{ flex: 1, minWidth: 120 }} aria-label="Estadio" />
        <button className="btn sm" onClick={() => setI((v) => Math.min(stages.length - 1, v + 1))} disabled={i === stages.length - 1}>Siguiente <ChevronRight size={15} /></button>
        <button className="btn sm" onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={14} /> : <Play size={14} />} {playing ? 'Pausa' : 'Animar'}</button>
        <div className="seg">
          <button className={scaleMode === 'real' ? 'on' : ''} onClick={() => setScaleMode('real')}>A escala</button>
          <button className={scaleMode === 'detalle' ? 'on' : ''} onClick={() => setScaleMode('detalle')}>Detalle</button>
        </div>
      </div>

      <StageCharts stages={stages} current={i} onPick={setI} color={color} log={sizeAxis === 'log'} showHb={showHb} />
    </div>
  )
}

/** Gráfico de variables por estadio: barras de rango de tamaño + líneas N/C y basofilia (+ Hb opcional). */
function StageCharts({ stages, current, onPick, color, log, showHb }: { stages: Stage[]; current: number; onPick: (i: number) => void; color: string; log: boolean; showHb: boolean }) {
  const W = 760, H = 262, pl = 46, pr = 46, pt = 18, pb = 64
  const n = stages.length
  const x = (k: number) => pl + ((k + 0.5) * (W - pl - pr)) / n
  const maxUm = Math.max(...stages.map((s) => s.um[1]))
  const minUm = Math.min(...stages.map((s) => s.um[0]))
  const yUm = (v: number) => {
    if (log) {
      const a = Math.log10(Math.max(1, minUm * 0.8)), b = Math.log10(maxUm * 1.1)
      return pt + (1 - (Math.log10(v) - a) / (b - a)) * (H - pt - pb)
    }
    return pt + (1 - v / (maxUm * 1.1)) * (H - pt - pb)
  }
  const y01 = (v: number) => pt + (1 - v) * (H - pt - pb)
  const step = maxUm > 60 ? 50 : maxUm > 30 ? 10 : 5
  const ticks = log ? [1, 2, 5, 10, 20, 50, 100, 200].filter((t) => t >= minUm * 0.8 && t <= maxUm * 1.1) : Array.from({ length: Math.floor((maxUm * 1.1) / step) + 1 }, (_, k) => k * step)
  const line = (vals: number[]) => vals.map((v, k) => `${k === 0 ? 'M' : 'L'}${x(k)} ${y01(v)}`).join(' ')
  const bw = Math.min(46, ((W - pl - pr) / n) * 0.45)

  return (
    <div style={{ marginTop: 18 }}>
      <div className="legend-row" style={{ marginBottom: 6 }}>
        <span><span className="swatch" style={{ background: color, opacity: 0.55 }} /> Rango de tamaño (µm, eje izq.)</span>
        <span><span className="swatch" style={{ background: 'var(--nucleus)' }} /> Relación núcleo/célula (0–1, eje der.)</span>
        <span><span className="swatch" style={{ background: 'var(--baso)' }} /> Basofilia del citoplasma (0–1)</span>
        {showHb && <span><span className="swatch" style={{ background: 'var(--hb)' }} /> Hemoglobina (0–1)</span>}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Variables por estadio">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pl} x2={W - pr} y1={yUm(t || 0.0001)} y2={yUm(t || 0.0001)} stroke="var(--border)" />
            <text x={pl - 6} y={yUm(t || 0.0001) + 4} fontSize={10} textAnchor="end" className="svg-muted">{t}</text>
          </g>
        ))}
        {[0, 0.5, 1].map((t) => <text key={t} x={W - pr + 6} y={y01(t) + 4} fontSize={10} className="svg-muted">{t}</text>)}
        <text x={12} y={pt + (H - pt - pb) / 2} fontSize={10} className="svg-muted" transform={`rotate(-90 12 ${pt + (H - pt - pb) / 2})`} textAnchor="middle">µm{log ? ' (log)' : ''}</text>
        {stages.map((s, k) => (
          <g key={k} onClick={() => onPick(k)} style={{ cursor: 'pointer' }}>
            <rect x={x(k) - (W - pl - pr) / n / 2} y={pt} width={(W - pl - pr) / n} height={H - pt - pb} fill={k === current ? 'var(--accent-soft)' : 'transparent'} />
            <rect x={x(k) - bw / 2} y={yUm(s.um[1])} width={bw} height={Math.max(2, yUm(s.um[0]) - yUm(s.um[1]))} rx={4} fill={color} opacity={k === current ? 0.85 : 0.45} />
            <rect x={x(k) - bw / 2} y={H - pb + 6} width={bw} height={8} rx={2} fill={cytoColor(1 - s.basophilia)} />
            {labelLines(s.name).map((ln, li) => (
              <text key={li} x={x(k)} y={H - pb + 26 + li * 12} fontSize={10.5} textAnchor="middle" className="svg-text" fontWeight={k === current ? 700 : 400}>{ln}</text>
            ))}
            <text x={x(k)} y={H - pb + 52} fontSize={9.5} textAnchor="middle" className="svg-muted">
              {s.mitosis === 'no' ? 'no se divide' : s.mitosis === 'endomitosis' ? 'endomitosis' : 'se divide'}
            </text>
          </g>
        ))}
        <path d={line(stages.map((s) => s.ncRatio))} fill="none" stroke="var(--nucleus)" strokeWidth={2.5} />
        <path d={line(stages.map((s) => s.basophilia))} fill="none" stroke="var(--baso)" strokeWidth={2.5} strokeDasharray="6 4" />
        {showHb && <path d={line(stages.map((s) => s.hb ?? 0))} fill="none" stroke="var(--hb)" strokeWidth={2.5} />}
        {stages.map((s, k) => (
          <g key={'p' + k}>
            <circle cx={x(k)} cy={y01(s.ncRatio)} r={4} fill="var(--nucleus)" />
            <circle cx={x(k)} cy={y01(s.basophilia)} r={3.5} fill="var(--baso)" />
            {showHb && <circle cx={x(k)} cy={y01(s.hb ?? 0)} r={3.5} fill="var(--hb)" />}
          </g>
        ))}
      </svg>
      <p className="muted small" style={{ margin: '4px 0 0' }}>
        Franja de color bajo cada estadio = color del citoplasma. Haz clic en una columna para saltar a ese estadio. La relación
        núcleo/célula y la basofilia son estimaciones visuales (0–1) para mostrar la <i>tendencia</i>. Tamaños: «humano» = atlas y textos de
        hematología humana; «dato del PDF» = capítulo veterinario original (cuando no hay un dato humano mejor). Los valores alternativos se muestran bajo el tamaño.
      </p>
    </div>
  )
}

/** Parte un nombre de estadio en ≤ 2 líneas cortas para el eje X. */
function labelLines(name: string): string[] {
  const base = name.split(' (')[0].replace(/^Eritroblasto /, 'E. ').replace(/^Granulocito maduro/, 'Maduro').replace(/^Linfocito /, 'L. ')
  const words = base.split(' ')
  if (base.length <= 13 || words.length === 1) return [base]
  const half = Math.ceil(words.length / 2)
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')]
}
