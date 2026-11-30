// Diagramas del módulo 2: estructura de la médula ósea.

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph, rng } from './CellGlyph'

/* ═══════════════════════════════════════════════════════════════════════════
   1 · Corte radial de la MO roja (reconstrucción de la Fig. 2)
   ═══════════════════════════════════════════════════════════════════════════ */

type Layer = 'to' | 'ch' | 's' | 'vc' | 'flow'

const LAYER_INFO: Record<Layer, { name: string; text: ReactNode }> = {
  to: { name: 'TO · Tejido óseo', text: <>El hueso (trabéculas o pared de la cavidad medular) que contiene a la MO. Desde él ingresan las <b>arterias nutricias</b>; su superficie interna (endostio) es uno de los nichos de las CMHem.</> },
  ch: { name: 'CH · Compartimento hematopoyético', text: <>Columnas (cordones) de células hematopoyéticas (CMHem, UFC y células de los linajes) sostenidas por el estroma: células reticulares, fibras reticulares, macrófagos y adipocitos. Ocupan los espacios <b>entre</b> los sinusoides.</> },
  s: { name: 'S · Sinusoides', text: <>Capilares anchos de pared fina: endotelio con poros con diafragma y lámina basal discontinua. Por sus uniones intercelulares pasan las células maduras hacia la sangre.</> },
  vc: { name: 'VC · Vena central', text: <>Los sinusoides convergen y drenan en la vena central, que lleva la sangre (con las células recién producidas) al sistema venoso.</> },
  flow: { name: 'Flujo de sangre', text: <>Arterias nutricias (periferia) → capilares sinusoides → vena central → sistema venoso. Con el compartimento vascular forman el «VC + S» de la figura.</> },
}

export function MarrowCrossSection() {
  const [on, setOn] = useState<Record<Layer, boolean>>({ to: true, ch: true, s: true, vc: true, flow: true })
  const [hover, setHover] = useState<Layer | null>(null)
  const C = 300
  const R_MAR = 238
  const NS = 8 // sinusoides radiales

  const sinusAngles = Array.from({ length: NS }, (_, i) => (i / NS) * Math.PI * 2 + 0.2)
  const sinusPath = (a: number) => {
    // banda radial que se ensancha hacia la periferia, con borde ondulado
    const pts: string[] = []
    const r0 = 34, r1 = R_MAR - 6
    const steps = 14
    for (let k = 0; k <= steps; k++) {
      const r = r0 + ((r1 - r0) * k) / steps
      const w = 0.05 + 0.07 * (k / steps) + 0.012 * Math.sin(k * 1.7 + a * 3)
      pts.push(`${C + r * Math.cos(a - w)},${C + r * Math.sin(a - w)}`)
    }
    for (let k = steps; k >= 0; k--) {
      const r = r0 + ((r1 - r0) * k) / steps
      const w = 0.05 + 0.07 * (k / steps) + 0.012 * Math.cos(k * 1.3 + a * 2)
      pts.push(`${C + r * Math.cos(a + w)},${C + r * Math.sin(a + w)}`)
    }
    return 'M' + pts.join(' L') + ' Z'
  }

  // Células del compartimento hematopoyético, en las cuñas entre sinusoides
  const cells = useMemo(() => {
    const rand = rng(42)
    const pool = ['proeritroblasto', 'eritroblasto-basofilo', 'eritroblasto-policromatofilo', 'eritroblasto-ortocromatico', 'mieloblasto', 'promielocito', 'mielocito', 'metamielocito', 'banda', 'linfocito', 'monocito']
    const out: { id: string; x: number; y: number; r: number }[] = []
    let tries = 0
    while (out.length < 150 && tries < 5000) {
      tries++
      const a = rand() * Math.PI * 2
      const rr = 50 + Math.sqrt(rand()) * (R_MAR - 62)
      // distancia angular al sinusoide más próximo
      const dA = Math.min(...sinusAngles.map((s) => Math.abs(Math.atan2(Math.sin(a - s), Math.cos(a - s)))))
      const halfW = 0.05 + 0.07 * ((rr - 34) / (R_MAR - 40)) + 0.03
      if (dA < halfW) continue
      const x = C + rr * Math.cos(a), y = C + rr * Math.sin(a)
      const r = 6 + rand() * 4
      if (out.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + r + 1)) continue
      out.push({ id: pool[Math.floor(rand() * pool.length)], x, y, r })
    }
    // algunos megacariocitos junto a sinusoides, y adipocitos
    return out
  }, [])
  const megas = sinusAngles.filter((_, i) => i % 3 === 0).map((a, i) => ({ x: C + 150 * Math.cos(a + 0.24), y: C + 150 * Math.sin(a + 0.24), k: i }))
  const fats = [0.75, 2.4, 4.3].map((a, i) => ({ x: C + 190 * Math.cos(a), y: C + 190 * Math.sin(a), k: i }))

  const hov = (l: Layer) => ({ onMouseEnter: () => setHover(l), style: { cursor: 'help' } as const })
  const dim = (l: Layer) => (hover && hover !== l ? 0.72 : 1)

  return (
    <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,1fr)', alignItems: 'start' }}>
      <svg viewBox="0 0 600 600" style={{ width: '100%' }} role="img" aria-label="Corte radial de la médula ósea roja">
        <defs>
          <marker id="mo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#c0392b" />
          </marker>
        </defs>
        {/* tejido óseo */}
        {on.to && (
          <g {...hov('to')} opacity={dim('to')}>
            <path d={wobble(C, C, 288, 0.025, 7, 3)} fill="#cfc8bd" stroke="#8d8579" strokeWidth={2} />
            {Array.from({ length: 22 }).map((_, i) => {
              const a = (i / 22) * Math.PI * 2
              return <ellipse key={i} cx={C + 266 * Math.cos(a)} cy={C + 266 * Math.sin(a)} rx={5} ry={2.5} transform={`rotate(${(a * 180) / Math.PI} ${C + 266 * Math.cos(a)} ${C + 266 * Math.sin(a)})`} fill="#a89f92" />
            })}
            <text x={C} y={46} textAnchor="middle" fontSize={22} fontWeight={800} fill="#5e564c">TO</text>
          </g>
        )}
        {/* fondo de la médula (estroma) */}
        <circle cx={C} cy={C} r={R_MAR} fill="#f6e9ec" stroke="#d9b8c0" />
        {/* compartimento hematopoyético */}
        {on.ch && (
          <g {...hov('ch')} opacity={dim('ch')}>
            {fats.map((f) => <circle key={f.k} cx={f.x} cy={f.y} r={17} fill="#fff8e1" stroke="#e6cf8a" strokeWidth={1.5} />)}
            {cells.map((c, i) => <CellGlyph key={i} spec={CELLS[c.id].spec} cx={c.x} cy={c.y} r={c.r} seed={i} />)}
            {megas.map((m) => <CellGlyph key={'m' + m.k} spec={CELLS.megacariocito.spec} cx={m.x} cy={m.y} r={22} seed={m.k + 50} />)}
            <text x={C + 120} y={C - 150} fontSize={24} fontWeight={800} fill="#3b2a55" stroke="#fff" strokeWidth={4} paintOrder="stroke">CH</text>
            <text x={C - 175} y={C + 70} fontSize={24} fontWeight={800} fill="#3b2a55" stroke="#fff" strokeWidth={4} paintOrder="stroke">CH</text>
          </g>
        )}
        {/* sinusoides */}
        {on.s && (
          <g {...hov('s')} opacity={dim('s')}>
            {sinusAngles.map((a, i) => (
              <g key={i}>
                <path d={sinusPath(a)} fill="#fff4f4" stroke="#e9b04a" strokeWidth={3} />
                {[0.35, 0.6, 0.85].map((f, j) => (
                  <CellGlyph key={j} spec={CELLS.eritrocito.spec} cx={C + (40 + f * 190) * Math.cos(a)} cy={C + (40 + f * 190) * Math.sin(a)} r={5.5} seed={i * 3 + j} />
                ))}
              </g>
            ))}
            <text x={C + 170 * Math.cos(sinusAngles[1])} y={C + 170 * Math.sin(sinusAngles[1]) + 5} fontSize={24} fontWeight={800} fill="#a0611a" textAnchor="middle" stroke="#fff" strokeWidth={4} paintOrder="stroke">S</text>
            <text x={C + 170 * Math.cos(sinusAngles[5])} y={C + 170 * Math.sin(sinusAngles[5]) + 5} fontSize={24} fontWeight={800} fill="#a0611a" textAnchor="middle" stroke="#fff" strokeWidth={4} paintOrder="stroke">S</text>
          </g>
        )}
        {/* vena central */}
        {on.vc && (
          <g {...hov('vc')} opacity={dim('vc')}>
            <circle cx={C} cy={C} r={36} fill="#7b2233" stroke="#e9b04a" strokeWidth={3} />
            <text x={C} y={C + 8} textAnchor="middle" fontSize={22} fontWeight={800} fill="#fff">VC</text>
          </g>
        )}
        {/* flujo: arterias nutricias en la periferia → sinusoides → VC */}
        {on.flow && (
          <g {...hov('flow')}>
            {sinusAngles.map((a, i) => (
              <g key={i}>
                <line x1={C + 228 * Math.cos(a)} y1={C + 228 * Math.sin(a)} x2={C + 52 * Math.cos(a)} y2={C + 52 * Math.sin(a)} stroke="#c0392b" strokeWidth={2.2} className="flow" markerEnd="url(#mo-arr)" />
                <circle cx={C + 262 * Math.cos(a)} cy={C + 262 * Math.sin(a)} r={7} fill="#e03c3c" stroke="#fff" strokeWidth={1.5} />
              </g>
            ))}
          </g>
        )}
      </svg>
      <div>
        <div className="btn-row" style={{ marginBottom: 12 }}>
          {(Object.keys(LAYER_INFO) as Layer[]).map((l) => (
            <label key={l} className="check" style={{ minWidth: '45%' }}>
              <input type="checkbox" checked={on[l]} onChange={(e) => setOn({ ...on, [l]: e.target.checked })} /> {LAYER_INFO[l].name}
            </label>
          ))}
        </div>
        <div className="card" style={{ minHeight: 150 }} onMouseLeave={() => setHover(null)}>
          {hover ? (
            <>
              <h4>{LAYER_INFO[hover].name}</h4>
              <p>{LAYER_INFO[hover].text}</p>
            </>
          ) : <p className="muted">Pasa el cursor sobre una zona del corte.</p>}
        </div>
        <div className="legend-row" style={{ marginTop: 12 }}>
          <span><span className="swatch" style={{ background: '#e03c3c', borderRadius: 99 }} /> arteria nutricia (corte)</span>
          <span><span className="swatch" style={{ background: '#e9b04a' }} /> endotelio</span>
          <span><span className="swatch" style={{ background: '#fff8e1', border: '1px solid #e6cf8a' }} /> adipocito</span>
        </div>
        <p className="small muted" style={{ marginTop: 10 }}>
          Pasa el cursor sobre el dibujo para leer qué es cada zona. Los megacariocitos (células grandes rosadas) se ubican junto a los
          sinusoides, y los precursores eritroides y granulocíticos rellenan los cordones.
        </p>
      </div>
    </div>
  )
}

function wobble(cx: number, cy: number, r: number, amp: number, freq: number, seed: number) {
  const rand = rng(seed)
  const ph = rand() * 6
  let d = ''
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2
    const rr = r * (1 + amp * Math.sin(freq * a + ph) + amp * 0.5 * Math.sin((freq + 4) * a))
    d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1)
  }
  return d + 'Z'
}

/* ═══════════════════════════════════════════════════════════════════════════
   2 · Esqueleto de cuadrúpedo con distribución de MO roja / amarilla según la edad
   ═══════════════════════════════════════════════════════════════════════════ */

interface Bone {
  id: string
  name: string
  /** ¿conserva MO roja en el adulto? 'all' | 'diaphysis' | 'no' */
  adult: 'all' | 'diaphysis' | 'no'
  kind: 'rect' | 'long' | 'poly' | 'path' | 'ellipse'
  geom: number[] | string
  w?: number
}

const BONES: Bone[] = (() => {
  const b: Bone[] = []
  // Cráneo
  b.push({ id: 'craneo', name: 'Huesos del cráneo', adult: 'all', kind: 'path', geom: 'M60 150 C 50 110, 120 92, 165 112 C 190 125, 190 165, 160 178 C 130 188, 90 182, 30 172 C 18 168, 20 156, 34 152 Z' })
  // Vértebras: cervicales, torácicas, lumbares, sacro, caudales
  const vert = (n: number, x0: number, x1: number, y0: number, y1: number, h: number, pre: string, name: string) => {
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0 : i / (n - 1)
      const x = x0 + (x1 - x0) * t
      const y = y0 + (y1 - y0) * t
      const w = ((x1 - x0) / Math.max(1, n - 1)) * 0.82 || 30
      b.push({ id: `${pre}${i}`, name, adult: 'all', kind: 'rect', geom: [x - w / 2, y - h / 2, w, h] })
    }
  }
  vert(7, 195, 285, 160, 178, 16, 'c', 'Vértebras cervicales')
  vert(13, 300, 520, 180, 176, 15, 't', 'Vértebras torácicas')
  vert(7, 535, 640, 177, 182, 17, 'l', 'Vértebras lumbares')
  b.push({ id: 'sacro', name: 'Sacro', adult: 'all', kind: 'rect', geom: [650, 176, 46, 16] })
  vert(10, 712, 880, 190, 250, 10, 'cd', 'Vértebras caudales')
  // Costillas
  for (let i = 0; i < 13; i++) {
    const x = 310 + i * 17.5
    const len = 150 - Math.abs(i - 4) * 7
    b.push({ id: 'r' + i, name: 'Costillas', adult: 'all', kind: 'path', w: 5,
      geom: `M${x} 186 C ${x - 25} ${200 + len * 0.3}, ${x - 30} ${200 + len * 0.75}, ${x - 12 - i * 1.5} ${186 + len}` })
  }
  // Esternón (esternebras)
  for (let i = 0; i < 7; i++) b.push({ id: 'st' + i, name: 'Esternón', adult: 'all', kind: 'rect', geom: [292 + i * 26, 330 + i * 1.5, 22, 11] })
  // Escápula
  b.push({ id: 'escapula', name: 'Escápula', adult: 'all', kind: 'poly', geom: [292, 176, 352, 184, 336, 280, 316, 282] })
  // Miembro torácico
  b.push({ id: 'humero', name: 'Húmero', adult: 'diaphysis', kind: 'long', geom: [330, 285, 302, 370], w: 15 })
  b.push({ id: 'radio', name: 'Radio y cúbito', adult: 'no', kind: 'long', geom: [302, 372, 310, 452], w: 12 })
  b.push({ id: 'mano', name: 'Carpo, metacarpo y falanges', adult: 'no', kind: 'long', geom: [310, 455, 292, 488], w: 8 })
  // Pelvis (coxal: ilion, isquion, pubis)
  b.push({ id: 'pelvis', name: 'Pelvis (ilion, isquion y pubis)', adult: 'all', kind: 'poly', geom: [630, 168, 712, 190, 724, 236, 690, 262, 660, 230] })
  // Miembro pelviano
  b.push({ id: 'femur', name: 'Fémur', adult: 'diaphysis', kind: 'long', geom: [690, 262, 662, 358], w: 16 })
  b.push({ id: 'tibia', name: 'Tibia y peroné', adult: 'no', kind: 'long', geom: [662, 360, 700, 446], w: 12 })
  b.push({ id: 'pie', name: 'Tarso, metatarso y falanges', adult: 'no', kind: 'long', geom: [700, 448, 690, 488], w: 8 })
  return b
})()

function mix(a: number[], b: number[], t: number) {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}
const RED = [196, 40, 58]
const YEL = [238, 200, 92]

export function SkeletonMarrowMap() {
  const [age, setAge] = useState(1) // 0 = neonato, 1 = adulto, 1.5 = anciano
  const [bleed, setBleed] = useState(false)
  const [hover, setHover] = useState<Bone | null>(null)

  // fracción "amarilla" de cada hueso según la edad
  const yellowFrac = (b: Bone, part: 'whole' | 'epi' = 'whole') => {
    let y: number
    if (b.adult === 'no' || (b.adult === 'diaphysis' && part === 'epi')) y = smooth((age - 0.15) / 0.75)
    else y = Math.max(0, (age - 1) * 0.5) // incluso los sitios persistentes pierden algo de MO roja con la vejez
    if (bleed) y *= 0.25 // la MO amarilla se reconvierte en roja
    return Math.min(1, Math.max(0, y))
  }

  const ageLabel = age < 0.2 ? 'Neonato' : age < 0.6 ? 'Joven' : age < 1.15 ? 'Adulto' : 'Senil'

  return (
    <div>
      <svg viewBox="0 0 900 510" style={{ width: '100%' }} role="img" aria-label="Esqueleto de cuadrúpedo con la médula ósea roja resaltada">
        {/* silueta corporal tenue */}
        <path d="M40 160 C 120 80, 260 120, 300 160 C 420 150, 600 150, 700 175 C 760 190, 800 200, 880 250 L 870 262 C 800 225, 760 230, 720 250 C 715 300, 712 400, 705 495 L 680 495 C 670 420, 650 340, 640 270 C 540 290, 420 300, 330 300 C 320 380, 318 440, 315 495 L 288 495 C 290 420, 290 360, 280 300 C 240 260, 200 220, 160 190 C 120 190, 60 185, 26 172 Z"
          fill="var(--bg-sunken)" stroke="var(--border)" />
        {BONES.map((b) => {
          const fill = mix(RED, YEL, yellowFrac(b))
          const common = { onMouseEnter: () => setHover(b), onMouseLeave: () => setHover(null), style: { cursor: 'help' } as const }
          const stroke = hover?.name === b.name ? 'var(--accent)' : '#6f665b'
          const sw = hover?.name === b.name ? 3 : 1.4
          if (b.kind === 'rect') {
            const [x, y, w, h] = b.geom as number[]
            return <rect key={b.id} x={x} y={y} width={w} height={h} rx={3} fill={fill} stroke={stroke} strokeWidth={sw} {...common} />
          }
          if (b.kind === 'poly') return <polygon key={b.id} points={(b.geom as number[]).join(' ')} fill={fill} stroke={stroke} strokeWidth={sw} {...common} />
          if (b.kind === 'path') {
            return b.w
              ? <g key={b.id} {...common}><path d={b.geom as string} fill="none" stroke={stroke} strokeWidth={b.w + 2.5} strokeLinecap="round" /><path d={b.geom as string} fill="none" stroke={fill} strokeWidth={b.w} strokeLinecap="round" /></g>
              : <path key={b.id} d={b.geom as string} fill={fill} stroke={stroke} strokeWidth={sw} {...common} />
          }
          // hueso largo: corteza (hueso) + cavidad medular; en húmero y fémur la diáfisis puede quedar roja
          const [x1, y1, x2, y2] = b.geom as number[]
          const w = b.w ?? 12
          const lerp = (t: number) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]
          const epiFill = mix(RED, YEL, yellowFrac(b, 'epi'))
          // húmero y fémur: el extremo proximal (geom[0..1]) y la diáfisis quedan rojos; el extremo distal, amarillo
          const [bx, by] = lerp(0.78)
          return (
            <g key={b.id} {...common}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={w + 3} strokeLinecap="round" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ece6dc" strokeWidth={w} strokeLinecap="round" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={b.adult === 'diaphysis' ? epiFill : fill} strokeWidth={w * 0.55} strokeLinecap="round" />
              {b.adult === 'diaphysis' && <line x1={x1} y1={y1} x2={bx} y2={by} stroke={fill} strokeWidth={w * 0.55} strokeLinecap="round" />}
            </g>
          )
        })}
        <text x={20} y={30} fontSize={14} fontWeight={700} className="svg-text">{ageLabel}{bleed ? ' · tras una gran hemorragia' : ''}</text>
      </svg>
      <div className="range-row" style={{ gridTemplateColumns: '120px 1fr 90px' }}>
        <span>Edad</span>
        <input type="range" min={0} max={1.5} step={0.01} value={age} onChange={(e) => setAge(+e.target.value)} />
        <output>{ageLabel}</output>
      </div>
      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
        <label className="check"><input type="checkbox" checked={bleed} onChange={(e) => setBleed(e.target.checked)} /> Simular una gran pérdida de sangre (la MO amarilla se diferencia a roja)</label>
        <div className="legend-row">
          <span><span className="swatch" style={{ background: 'rgb(196,40,58)' }} /> MO roja (hematopoyética)</span>
          <span><span className="swatch" style={{ background: 'rgb(238,200,92)' }} /> MO amarilla (adiposa)</span>
        </div>
      </div>
      <div className="card" style={{ marginTop: 10, minHeight: 64 }}>
        {hover ? (
          <p><b>{hover.name}</b>: {hover.adult === 'all' ? 'conserva MO roja en el animal adulto.' : hover.adult === 'diaphysis' ? 'según el capítulo, en el adulto conserva MO roja en la diáfisis. Las fuentes clínicas destacan sobre todo su extremo proximal, que es donde se toman las muestras; el extremo distal se vuelve amarillo.' : 'en el adulto su MO roja se reemplaza por MO amarilla.'}</p>
        ) : <p className="muted">Pasa el cursor sobre un hueso. Mueve la edad de «Neonato» a «Senil».</p>}
      </div>
    </div>
  )
}
const smooth = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x) }

/* ═══════════════════════════════════════════════════════════════════════════
   3 · Pared del sinusoide ampliada: endotelio, lámina basal, adventicia, migración
   ═══════════════════════════════════════════════════════════════════════════ */

export function SinusoidWall() {
  const [species, setSpecies] = useState<'raton' | 'perro'>('perro')
  const [play, setPlay] = useState(true)
  const [t, setT] = useState(0)
  const coverage = species === 'raton' ? 2 / 3 : 1 / 4

  useEffect(() => {
    if (!play) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      setT((v) => v + (now - last) / 1000)
      last = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [play])

  const W = 860, H = 420
  const wallY = 230 // línea del endotelio
  const NE = 10 // células endoteliales
  const ew = (W - 40) / NE
  const junctions = Array.from({ length: NE - 1 }, (_, i) => 20 + ew * (i + 1))
  // la adventicia cubre una fracción del largo, en parches repartidos
  const covered = (x: number) => {
    const u = ((x - 20) / (W - 40)) * 3 // 3 períodos
    return u - Math.floor(u) < coverage
  }
  const openJ = junctions.filter((x) => !covered(x))

  // Células que migran (cada una usa una unión libre)
  const migrants = useMemo(() => [0, 1, 2, 3, 4, 5], [])
  const migrSpecs = ['eritrocito', 'neutrofilo', 'reticulocito', 'monocito', 'eritrocito', 'linfocito']

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg">
          <button className={species === 'raton' ? 'on' : ''} onClick={() => setSpecies('raton')}>Ratón: adventicia ≈ 2/3</button>
          <button className={species === 'perro' ? 'on' : ''} onClick={() => setSpecies('perro')}>Perro: adventicia ≈ 1/4</button>
        </div>
        <button className="btn sm" onClick={() => setPlay((p) => !p)}>{play ? <Pause size={14} /> : <Play size={14} />} {play ? 'Pausa' : 'Animar'}</button>
        <span className="chip">Superficie libre para la salida: <b style={{ marginLeft: 4 }}>{Math.round((1 - coverage) * 100)} %</b></span>
        <span className="chip">Uniones disponibles: <b style={{ marginLeft: 4 }}>{openJ.length}/{junctions.length}</b></span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Pared del sinusoide">
        <defs>
          <linearGradient id="lumen" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fde6e8" /><stop offset="1" stopColor="#f7c9cf" /></linearGradient>
        </defs>
        {/* compartimento hematopoyético */}
        <rect x={0} y={0} width={W} height={wallY - 22} fill="#f6eef7" />
        <text x={14} y={22} fontSize={13} fontWeight={700} fill="#5a3f72">Compartimento hematopoyético</text>
        {/* fibras reticulares */}
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M ${i * 100 + 10} 40 C ${i * 100 + 60} 90, ${i * 100 - 20} 140, ${i * 100 + 50} ${wallY - 30}`} stroke="#b9a4c9" strokeWidth={1.4} fill="none" opacity={0.8} />
        ))}
        {/* células hematopoyéticas de fondo */}
        {['proeritroblasto', 'mielocito', 'eritroblasto-policromatofilo', 'promielocito', 'metamielocito', 'eritroblasto-basofilo', 'mieloblasto', 'banda'].map((id, i) => (
          <CellGlyph key={id + i} spec={CELLS[id].spec} cx={70 + i * 102} cy={80 + (i % 2) * 50} r={20} seed={i + 30} />
        ))}
        {/* lumen del sinusoide */}
        <rect x={0} y={wallY + 10} width={W} height={H - wallY - 10} fill="url(#lumen)" />
        <text x={14} y={H - 14} fontSize={13} fontWeight={700} fill="#8a2236">Luz del sinusoide (sangre) →</text>
        {/* eritrocitos que fluyen */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = ((i * 110 + t * 60) % (W + 60)) - 30
          return <CellGlyph key={'f' + i} spec={CELLS.eritrocito.spec} cx={x} cy={wallY + 80 + (i % 3) * 40} r={13} seed={i} />
        })}
        {/* lámina basal discontinua (del lado del compartimento hematopoyético) */}
        {Array.from({ length: 26 }).map((_, i) => (
          i % 3 !== 2 ? <line key={'bl' + i} x1={20 + i * 32} y1={wallY - 12} x2={20 + i * 32 + 22} y2={wallY - 12} stroke="#6b8f3a" strokeWidth={3} strokeLinecap="round" /> : null
        ))}
        {/* endotelio con poros con diafragma */}
        {Array.from({ length: NE }).map((_, i) => {
          const x0 = 20 + i * ew + 3, x1 = 20 + (i + 1) * ew - 3
          return (
            <g key={'e' + i}>
              <rect x={x0} y={wallY - 6} width={x1 - x0} height={14} rx={7} fill="#f2c14e" stroke="#c48a14" />
              <ellipse cx={(x0 + x1) / 2} cy={wallY + 1} rx={14} ry={4.5} fill="#8a5a00" opacity={0.75} />
              {/* poros (fenestras) con diafragma */}
              {[0.2, 0.78].map((f, j) => {
                const px = x0 + (x1 - x0) * f
                return <g key={j}><rect x={px - 3} y={wallY - 7} width={6} height={16} fill="url(#lumen)" /><line x1={px - 3} x2={px + 3} y1={wallY + 1} y2={wallY + 1} stroke="#7a4f00" strokeWidth={1.2} /></g>
              })}
            </g>
          )
        })}
        {/* células reticulares adventicias (cubren una fracción) */}
        {Array.from({ length: 3 }).map((_, k) => {
          const seg = (W - 40) / 3
          const x0 = 20 + k * seg
          const w = seg * coverage
          return (
            <g key={'adv' + k}>
              <path d={`M ${x0} ${wallY - 16} Q ${x0 + w / 2} ${wallY - 34} ${x0 + w} ${wallY - 16} L ${x0 + w} ${wallY - 10} L ${x0} ${wallY - 10} Z`} fill="#9d6bc0" opacity={0.85} />
              <ellipse cx={x0 + w / 2} cy={wallY - 22} rx={Math.min(18, w / 3)} ry={5} fill="#4b2a6b" />
              {/* prolongaciones hacia el compartimento hematopoyético */}
              <path d={`M ${x0 + w * 0.3} ${wallY - 24} C ${x0 + w * 0.25} ${wallY - 70}, ${x0 + w * 0.1} ${wallY - 90}, ${x0 + w * 0.05} ${wallY - 120}`} stroke="#9d6bc0" strokeWidth={3} fill="none" />
              <path d={`M ${x0 + w * 0.7} ${wallY - 24} C ${x0 + w * 0.75} ${wallY - 60}, ${x0 + w * 0.9} ${wallY - 80}, ${x0 + w * 0.95} ${wallY - 110}`} stroke="#9d6bc0" strokeWidth={3} fill="none" />
            </g>
          )
        })}
        {/* migrantes a través de uniones libres */}
        {openJ.length > 0 && migrants.map((m) => {
          const period = 6
          const ph = ((t + m * (period / migrants.length)) % period) / period
          const jx = openJ[m % openJ.length]
          let x = jx, y: number, squeeze = 1
          if (ph < 0.45) { y = 150 + (ph / 0.45) * (wallY - 30 - 150) }
          else if (ph < 0.6) { y = wallY - 30 + ((ph - 0.45) / 0.15) * 70; squeeze = 0.55 }
          else { y = wallY + 40 + (ph - 0.6) * 60; x = jx + (ph - 0.6) * 260 }
          const id = migrSpecs[m]
          return (
            <g key={'m' + m} transform={`translate(${x} ${y}) scale(${squeeze} ${1 / Math.sqrt(squeeze)})`}>
              <CellGlyph spec={CELLS[id].spec} cx={0} cy={0} r={id === 'eritrocito' || id === 'reticulocito' ? 12 : 15} seed={m + 70} highlight={ph > 0.42 && ph < 0.62} />
            </g>
          )
        })}
        {/* etiquetas */}
        <g fontSize={12} fontWeight={700}>
          <text x={W - 14} y={wallY - 42} textAnchor="end" fill="#6b3f90" stroke="#f6eef7" strokeWidth={4} paintOrder="stroke">célula reticular adventicia</text>
          <text x={W - 14} y={wallY + 28} textAnchor="end" fill="#8a5a00" stroke="#fde6e8" strokeWidth={4} paintOrder="stroke">endotelio · lámina basal (verde, discontinua)</text>
        </g>
      </svg>
      <div className="legend-row" style={{ marginTop: 6 }}>
        <span><span className="swatch" style={{ background: '#f2c14e' }} /> célula endotelial (con poros con diafragma)</span>
        <span><span className="swatch" style={{ background: '#6b8f3a' }} /> lámina basal discontinua</span>
        <span><span className="swatch" style={{ background: '#9d6bc0' }} /> célula reticular adventicia (pericito) y sus prolongaciones</span>
        <span><span className="swatch" style={{ background: '#b9a4c9' }} /> fibras reticulares</span>
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        Las células maduras atraviesan la pared por las <b>uniones entre células endoteliales</b> (se deforman al pasar: resaltadas con borde
        discontinuo). Donde la célula adventicia cubre el sinusoide no pueden salir. Por eso, en el perro (≈ 1/4 de cobertura) queda más
        superficie libre que en el ratón (≈ 2/3). El esquema es didáctico y no está a escala.
      </p>
    </div>
  )
}
