// Diagramas del módulo «Sistema inmunitario» (2/4): órganos linfoides, ganglio linfático y bazo (esquemas histológicos interactivos).

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

/** Reloj de animación (segundos) que avanza solo mientras `playing` es verdadero. */
export function useClock(playing: boolean) {
  const [t, setT] = useState(0)
  const last = useRef<number | null>(null)
  useEffect(() => {
    if (!playing) { last.current = null; return }
    let raf = 0
    const tick = (now: number) => {
      if (last.current != null) setT((x) => x + (now - last.current!) / 1000)
      last.current = now
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  return [t, setT] as const
}

/** Punto a una fracción f ∈ [0,1] de una polilínea. */
export function along(pts: [number, number][], f: number): [number, number] {
  const seg: number[] = []
  let total = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])
    seg.push(d)
    total += d
  }
  let target = Math.max(0, Math.min(1, f)) * total
  for (let i = 0; i < seg.length; i++) {
    if (target <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, target / seg[i]) : 0
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]
    }
    target -= seg[i]
  }
  return pts[pts.length - 1]
}

const DARK = '#1d2433'

/* ───────────────────────── 1 · Ganglio linfático ───────────────────────── */

type LNRegion = 'capsula' | 'aferente' | 'seno' | 'corteza' | 'centro' | 'paracorteza' | 'hev' | 'medula' | 'eferente'

const LN_INFO: Record<LNRegion, { title: string; text: ReactNode }> = {
  capsula: { title: 'Cápsula y trabéculas', text: <>Tejido conectivo denso que envuelve el ganglio y envía trabéculas hacia el interior. Por dentro, una malla de <b>fibras reticulares</b> (colágeno III) y células reticulares fibroblásticas sostiene a los linfocitos y forma «carreteras» por las que se desplazan.</> },
  aferente: { title: 'Vasos linfáticos aferentes', text: <>Llegan por la <b>cara convexa</b> (varios por ganglio) y traen la <b>linfa</b> desde los tejidos: líquido intersticial con antígenos libres y células dendríticas cargadas de antígeno. Tienen válvulas que impiden el reflujo.</> },
  seno: { title: 'Seno subcapsular', text: <>Primer espacio por el que circula la linfa, justo debajo de la cápsula. Lo tapizan <b>macrófagos</b> que capturan partículas y microbios (el ganglio es un <b>filtro</b>). Desde aquí la linfa sigue por los senos corticales y medulares.</> },
  corteza: { title: 'Corteza: folículos B', text: <>La corteza externa contiene <b>folículos linfoides</b>, zonas de <b>linfocitos B</b> organizadas por la quimiocina CXCL13 y las células dendríticas foliculares. Un folículo sin estimular es <b>primario</b>; tras el contacto con un antígeno se vuelve <b>secundario</b>, con un centro germinal y una corona (manto).</> },
  centro: { title: 'Centro germinal', text: <>Zona clara en el centro del folículo secundario, donde los B activados proliferan muy rápido, hacen <b>hipermutación somática</b> y <b>cambio de clase</b> y se seleccionan por afinidad con ayuda de los T foliculares (Tfh). Salen células plasmáticas y B de memoria.</> },
  paracorteza: { title: 'Paracorteza: zona T', text: <>Zona profunda de la corteza, rica en <b>linfocitos T</b> (atraídos por CCL19/CCL21). Aquí llegan las <b>células dendríticas</b> desde la linfa aferente y presentan los péptidos a los T vírgenes: es el lugar donde empieza la respuesta adaptativa.</> },
  hev: { title: 'Vénulas de endotelio alto (HEV)', text: <>Vénulas poscapilares de la paracorteza con endotelio <b>cúbico</b> («alto») especializado. Expresan adresinas a las que se une la <b>L-selectina</b> de los linfocitos vírgenes y presentan CCL21: es la <b>puerta de entrada de los linfocitos desde la sangre</b>.</> },
  medula: { title: 'Médula', text: <>Cordones medulares (con <b>células plasmáticas</b> que secretan anticuerpos y macrófagos) separados por <b>senos medulares</b> por los que la linfa se dirige al hilio.</> },
  eferente: { title: 'Hilio: vaso eferente, arteria y vena', text: <>Por la <b>cara cóncava</b> (hilio) entra la arteria y salen la vena y el <b>vaso linfático eferente</b> (habitualmente uno). La linfa eferente lleva anticuerpos y linfocitos activados hacia el siguiente ganglio y, al final, al conducto torácico y la sangre.</> },
}

type LNMode = 'linfa' | 'hev' | 'dendritica'

// Geometría
const CX = 340, CY = 215, RX0 = 270, RY0 = 170
const ell = (a: number, rx: number, ry: number, cx = CX, cy = CY): [number, number] => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]
const deg = (d: number) => (d * Math.PI) / 180
const FOLLICLES = [150, 185, 215, 245, 120, 275].map((d, i) => ({ a: deg(d), gc: i % 2 === 0 }))
const AFFERENTS = [135, 175, 210, 250]
const HEVS: [number, number][] = [[245, 170], [235, 260], [320, 140], [330, 290]]

export function LymphNodeDiagram() {
  const [sel, setSel] = useState<LNRegion>('paracorteza')
  const [mode, setMode] = useState<LNMode>('linfa')
  const [playing, setPlaying] = useState(true)
  const [t] = useClock(playing)

  const pick = (r: LNRegion) => (e: React.MouseEvent) => { e.stopPropagation(); setSel(r) }
  const hl = (r: LNRegion) => (sel === r ? { stroke: '#c0392b', strokeWidth: 3.5 } : {})

  // Trayectorias animadas
  const lymphPaths: [number, number][][] = AFFERENTS.map((d) => {
    const a = deg(d)
    const out = ell(a, RX0 + 60, RY0 + 50)
    const pts: [number, number][] = [out, ell(a, RX0 - 6, RY0 - 6)]
    // recorre el seno subcapsular hacia el hilio por el lado más corto
    const dir = d < 180 ? -1 : 1
    for (let k = 1; k <= 6; k++) pts.push(ell(a + dir * deg(k * ((d < 180 ? d - 40 : 320 - d) / 6)), RX0 - 6, RY0 - 6))
    pts.push([CX + 150, CY + (d < 180 ? 40 : -40)], [CX + 220, CY], [CX + 330, CY])
    return pts
  })
  const hevPaths: { pts: [number, number][]; kind: 'T' | 'B' }[] = [
    { pts: [[CX + 330, CY - 14], [CX + 180, CY - 30], [320, 140], [300, 160], [270, 200]], kind: 'T' },
    { pts: [[CX + 330, CY - 14], [CX + 180, CY - 30], [245, 170], [180, 150], ell(deg(185), RX0 - 65, RY0 - 45)], kind: 'B' },
    { pts: [[CX + 330, CY + 14], [CX + 180, CY + 30], [330, 290], [300, 265], [260, 240]], kind: 'T' },
    { pts: [[CX + 330, CY + 14], [CX + 180, CY + 30], [235, 260], [190, 290], ell(deg(245), RX0 - 65, RY0 - 45)], kind: 'B' },
  ]
  const dcPath: [number, number][] = [ell(deg(175), RX0 + 60, RY0 + 50), ell(deg(175), RX0 - 6, RY0 - 6), ell(deg(178), RX0 - 40, RY0 - 30), [215, 215], [262, 218]]

  const cyc = (period: number, offset = 0) => (((t + offset) % period) + period) % period / period

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg" role="group" aria-label="Qué mostrar">
          <button className={mode === 'linfa' ? 'on' : ''} onClick={() => setMode('linfa')}>Recorrido de la linfa</button>
          <button className={mode === 'hev' ? 'on' : ''} onClick={() => setMode('hev')}>Entrada de linfocitos (HEV)</button>
          <button className={mode === 'dendritica' ? 'on' : ''} onClick={() => setMode('dendritica')}>Dendrítica con antígeno</button>
        </div>
        <button className="btn sm" onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={14} /> : <Play size={14} />} {playing ? 'Pausa' : 'Animar'}</button>
      </div>
      <svg viewBox="0 0 720 440" style={{ width: '100%', maxHeight: 480 }} role="img" aria-label="Esquema de un ganglio linfático" onClick={() => undefined}>
        <defs>
          <marker id="ln-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f8a4e" /></marker>
        </defs>
        {/* vasos aferentes */}
        {AFFERENTS.map((d) => {
          const a = deg(d)
          const [x1, y1] = ell(a, RX0 + 60, RY0 + 50)
          const [x2, y2] = ell(a, RX0 + 2, RY0 + 2)
          return (
            <g key={d} onClick={pick('aferente')} style={{ cursor: 'pointer' }}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2f8a4e" strokeWidth={sel === 'aferente' ? 9 : 7} strokeLinecap="round" opacity={0.85} markerEnd="url(#ln-arr)" />
            </g>
          )
        })}
        {/* cápsula */}
        <ellipse cx={CX} cy={CY} rx={RX0} ry={RY0} fill="#cfc4b6" stroke="#8c7a64" strokeWidth={4} onClick={pick('capsula')} style={{ cursor: 'pointer' }} {...hl('capsula')} />
        {/* seno subcapsular */}
        <ellipse cx={CX} cy={CY} rx={RX0 - 6} ry={RY0 - 6} fill="#e4ecd9" onClick={pick('seno')} style={{ cursor: 'pointer' }} {...hl('seno')} />
        {/* corteza */}
        <ellipse cx={CX} cy={CY} rx={RX0 - 16} ry={RY0 - 16} fill="#dbe6f7" onClick={pick('corteza')} style={{ cursor: 'pointer' }} {...hl('corteza')} />
        {/* paracorteza */}
        <ellipse cx={CX - 20} cy={CY} rx={RX0 - 110} ry={RY0 - 70} fill="#f6e7c8" onClick={pick('paracorteza')} style={{ cursor: 'pointer' }} {...hl('paracorteza')} />
        {/* médula */}
        <ellipse cx={CX + 130} cy={CY} rx={100} ry={70} fill="#f5d9de" onClick={pick('medula')} style={{ cursor: 'pointer' }} {...hl('medula')} />
        {[-40, -14, 12, 38].map((dy, i) => (
          <path key={i} d={`M${CX + 50} ${CY + dy} q 30 -12 60 0 t 60 0 t 50 0`} stroke="#c98a98" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} pointerEvents="none" />
        ))}
        {/* trabéculas */}
        {[100, 160, 200, 260].map((d) => {
          const [x1, y1] = ell(deg(d), RX0 - 4, RY0 - 4)
          const [x2, y2] = ell(deg(d), RX0 - 70, RY0 - 55)
          return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a89580" strokeWidth={3} pointerEvents="none" />
        })}
        {/* folículos */}
        {FOLLICLES.map((f, i) => {
          const [x, y] = ell(f.a, RX0 - 55, RY0 - 42)
          return (
            <g key={i} onClick={pick(f.gc ? 'centro' : 'corteza')} style={{ cursor: 'pointer' }}>
              <circle cx={x} cy={y} r={30} fill="#7fa6e0" stroke={sel === 'corteza' || sel === 'centro' ? '#c0392b' : '#3b6fbd'} strokeWidth={sel === 'corteza' ? 3 : 1.5} />
              {f.gc && <circle cx={x} cy={y} r={17} fill="#fff4c7" stroke={sel === 'centro' ? '#c0392b' : '#d8b74a'} strokeWidth={sel === 'centro' ? 3 : 1.2} />}
            </g>
          )
        })}
        {/* HEV */}
        {HEVS.map(([x, y], i) => (
          <g key={i} onClick={pick('hev')} style={{ cursor: 'pointer' }}>
            <circle cx={x} cy={y} r={11} fill="#fff" stroke={sel === 'hev' ? '#c0392b' : '#b3263e'} strokeWidth={sel === 'hev' ? 6 : 5} />
            <circle cx={x} cy={y} r={4} fill="#d23a4e" />
          </g>
        ))}
        {/* hilio: arteria, vena, eferente */}
        <g onClick={pick('eferente')} style={{ cursor: 'pointer' }}>
          <line x1={CX + 180} y1={CY - 14} x2={CX + 335} y2={CY - 14} stroke="#d23a4e" strokeWidth={sel === 'eferente' ? 9 : 7} strokeLinecap="round" />
          <line x1={CX + 180} y1={CY + 14} x2={CX + 335} y2={CY + 14} stroke="#3b6fbd" strokeWidth={sel === 'eferente' ? 9 : 7} strokeLinecap="round" />
          <line x1={CX + 190} y1={CY} x2={CX + 335} y2={CY} stroke="#2f8a4e" strokeWidth={sel === 'eferente' ? 9 : 7} strokeLinecap="round" markerEnd="url(#ln-arr)" />
        </g>

        {/* etiquetas internas (texto oscuro fijo sobre colores claros) */}
        <text x={CX - 10} y={CY - 28} fontSize={13} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">Paracorteza (T)</text>
        <text x={CX + 130} y={CY + 56} fontSize={13} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">Médula</text>
        {(() => { const [x, y] = ell(deg(215), RX0 - 55, RY0 - 42); return <text x={x} y={y + 46} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">Folículo B</text> })()}

        {/* etiquetas externas */}
        <text x={20} y={30} fontSize={13} className="svg-text" fontWeight={600}>Aferentes (linfa de los tejidos)</text>
        <text x={CX + 300} y={CY - 40} fontSize={12} textAnchor="middle" className="svg-text">Hilio</text>
        <text x={CX + 325} y={CY + 50} fontSize={11} textAnchor="middle" className="svg-muted">arteria · eferente · vena</text>
        <text x={CX} y={CY + RY0 + 30} fontSize={12} textAnchor="middle" className="svg-muted">Cápsula → seno subcapsular → corteza (folículos B) → paracorteza (T, HEV) → médula → hilio</text>

        {/* animación */}
        {mode === 'linfa' && lymphPaths.map((pts, i) =>
          [0, 0.33, 0.66].map((o) => {
            const [x, y] = along(pts, cyc(7, i * 1.3 + o * 7))
            return <circle key={`${i}-${o}`} cx={x} cy={y} r={4.5} fill="#2f8a4e" stroke="#fff" strokeWidth={1.2} />
          }),
        )}
        {mode === 'hev' && hevPaths.map((h, i) => {
          const f = cyc(6, i * 1.5)
          const [x, y] = along(h.pts, f)
          return <g key={i}><CellGlyph spec={h.kind === 'T' ? CELLS['linfocito-t'].spec : CELLS['linfocito-b'].spec} cx={x} cy={y} r={9} seed={i + 2} />
            <text x={x + 11} y={y - 8} fontSize={11} fontWeight={700} fill={h.kind === 'T' ? '#7a4a00' : '#1d3f8a'}>{h.kind}</text></g>
        })}
        {mode === 'dendritica' && (() => {
          const f = cyc(8)
          const [x, y] = along(dcPath, Math.min(1, f * 1.4))
          const arrived = f * 1.4 >= 1
          return (
            <g>
              <CellGlyph spec={{ cyto: 0.35, cytoColor: '#c9cde6', shape: 'irregular', nucleus: { shape: 'kidney', r: 0.45, density: 0.5 } }} cx={x} cy={y} r={13} seed={4} />
              <polygon points={`${x + 8},${y - 15} ${x + 15},${y - 4} ${x + 1},${y - 4}`} fill="#2f6fb7" />
              {arrived && [[-26, -18], [24, -20], [-20, 22], [26, 18]].map(([dx, dy], k) => (
                <g key={k}>
                  <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke="#c0392b" strokeWidth={1.5} strokeDasharray="3 2" />
                  <CellGlyph spec={CELLS['linfocito-t'].spec} cx={x + dx} cy={y + dy} r={8} seed={k + 9} highlight={k === 1} />
                </g>
              ))}
              {arrived && <text x={x} y={y + 48} fontSize={11.5} textAnchor="middle" fill={DARK} fontWeight={700}>busca al T con el TCR que encaja</text>}
            </g>
          )
        })()}
      </svg>
      <div className="card" style={{ marginTop: 8 }}>
        <div className="muted small">Haz clic en una zona del ganglio</div>
        <h4 style={{ fontSize: '1.05rem' }}>{LN_INFO[sel].title}</h4>
        <p style={{ fontSize: '.92rem', margin: 0 }}>{LN_INFO[sel].text}</p>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        {mode === 'linfa' && 'Puntos verdes: linfa. Entra por los aferentes de la cara convexa, recorre el seno subcapsular y los senos medulares (filtrada por los macrófagos) y sale por el eferente del hilio.'}
        {mode === 'hev' && 'Linfocitos vírgenes que llegan por la arteria: salen de la sangre en las HEV de la paracorteza; los T se quedan en la paracorteza y los B se dirigen a los folículos. Si no encuentran su antígeno, salen por el eferente y siguen recirculando.'}
        {mode === 'dendritica' && 'La dendrítica captura el antígeno (triángulo azul) en el tejido, llega por la linfa aferente y se instala en la paracorteza, donde «interroga» a miles de linfocitos T hasta encontrar al que tiene el TCR adecuado.'}
      </p>
    </div>
  )
}

/* ───────────────────────── 2 · Bazo: pulpa blanca, zona marginal y pulpa roja ───────────────────────── */

type SpRegion = 'arteriola' | 'pals' | 'foliculo' | 'marginal' | 'cordones' | 'sinusoides'

const SP_INFO: Record<SpRegion, { title: string; text: ReactNode }> = {
  arteriola: { title: 'Arteriola central', text: <>Rama de la arteria esplénica (vía arterias trabeculares) rodeada de tejido linfoide. Aunque se llama «central», suele quedar excéntrica respecto al folículo. Sus ramas terminan en la zona marginal y en la pulpa roja.</> },
  pals: { title: 'PALS: vaina linfoide periarteriolar (zona T)', text: <>Manguito de <b>linfocitos T</b> pegado a la arteriola central. Equivale a la paracorteza del ganglio: allí las dendríticas presentan los antígenos que llegan con la sangre.</> },
  foliculo: { title: 'Folículo (zona B)', text: <>Nódulo de <b>linfocitos B</b> a un lado de la PALS. Tras la estimulación forma un <b>centro germinal</b>, igual que en el ganglio. Pulpa blanca = PALS + folículos.</> },
  marginal: { title: 'Zona marginal', text: <>Franja entre la pulpa blanca y la roja donde la sangre se enlentece. Sus macrófagos y sus <b>linfocitos B de la zona marginal</b> responden muy rápido (IgM) a antígenos polisacáridos de la sangre, como la cápsula de las <b>bacterias encapsuladas</b> (neumococo, <i>Haemophilus</i>, meningococo).</> },
  cordones: { title: 'Pulpa roja: cordones esplénicos (de Billroth)', text: <>Tejido reticular lleno de sangre que sale de los capilares sin endotelio continuo: <b>circulación abierta</b>. La sangre filtra lentamente entre macrófagos antes de volver a los vasos: es el área de «control de calidad».</> },
  sinusoides: { title: 'Pulpa roja: sinusoides venosos', text: <>Vasos de pared discontinua, con células endoteliales alargadas (en «duelas de barril») y <b>hendiduras</b> estrechas. Para volver a la circulación el eritrocito debe deformarse y pasar por ellas: los <b>viejos o rígidos</b> quedan atrapados y los fagocitan los macrófagos.</> },
}

export function SpleenDiagram() {
  const [sel, setSel] = useState<SpRegion>('marginal')
  const [deform, setDeform] = useState(0.8)
  const [playing, setPlaying] = useState(true)
  const [t] = useClock(playing)
  const pick = (r: SpRegion) => () => setSel(r)
  const ring = (r: SpRegion) => (sel === r ? '#c0392b' : undefined)

  // Panel de zoom: un eritrocito avanza hacia la hendidura (x = 560) en un ciclo de 6 s.
  const PERIOD = 6
  const ph = (t % PERIOD) / PERIOD
  const passes = deform >= 0.45
  let rbcX = 430 + ph * 260
  let squeeze = 1
  let eaten = 0
  if (passes) {
    const dist = Math.abs(rbcX - 560)
    squeeze = dist < 24 ? 0.35 + 0.65 * (dist / 24) : 1
  } else {
    if (rbcX > 545) { rbcX = 545; eaten = Math.min(1, (ph - (545 - 430) / 260) * 3) }
  }
  const rbcRx = 13 * squeeze
  const rbcRy = 13 / Math.max(0.55, squeeze)
  const stuckColor = deform < 0.45 ? '#a9384a' : '#d23a4e'

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <button className="btn sm" onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={14} /> : <Play size={14} />} {playing ? 'Pausa' : 'Animar'}</button>
        <span className="muted small">Haz clic en las zonas del esquema de la izquierda.</span>
      </div>
      <svg viewBox="0 0 720 360" style={{ width: '100%', maxHeight: 420 }} role="img" aria-label="Esquema del bazo">
        {/* pulpa roja de fondo */}
        <rect x={10} y={10} width={380} height={340} rx={14} fill="#f3c3c9" onClick={pick('cordones')} style={{ cursor: 'pointer' }} stroke={ring('cordones')} strokeWidth={3} />
        {/* sinusoides */}
        {[[40, 300, 160, 330], [250, 40, 370, 70], [300, 290, 380, 250], [30, 60, 90, 30]].map(([x1, y1, x2, y2], i) => (
          <path key={i} d={`M${x1} ${y1} Q ${(x1 + x2) / 2 + 20} ${(y1 + y2) / 2 - 20} ${x2} ${y2}`} stroke={sel === 'sinusoides' ? '#c0392b' : '#a33b52'} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="10 3" onClick={pick('sinusoides')} style={{ cursor: 'pointer' }} />
        ))}
        {/* eritrocitos dispersos */}
        {Array.from({ length: 26 }).map((_, i) => {
          const x = 30 + ((i * 97) % 340)
          const y = 30 + ((i * 53) % 300)
          const dd = Math.hypot(x - 200, y - 180)
          if (dd < 150) return null
          return <ellipse key={i} cx={x} cy={y} rx={5} ry={4} fill="#d23a4e" opacity={0.75} pointerEvents="none" />
        })}
        {/* zona marginal */}
        <ellipse cx={200} cy={180} rx={150} ry={128} fill="#e9f0d8" stroke={ring('marginal') ?? '#9bb36b'} strokeWidth={sel === 'marginal' ? 3.5 : 2} strokeDasharray="7 4" onClick={pick('marginal')} style={{ cursor: 'pointer' }} />
        {/* folículo */}
        <circle cx={230} cy={130} r={72} fill="#8fb1e6" stroke={ring('foliculo') ?? '#3b6fbd'} strokeWidth={sel === 'foliculo' ? 3.5 : 1.5} onClick={pick('foliculo')} style={{ cursor: 'pointer' }} />
        <circle cx={232} cy={118} r={36} fill="#fff4c7" stroke="#d8b74a" pointerEvents="none" />
        {/* PALS */}
        <ellipse cx={175} cy={215} rx={115} ry={46} fill="#f6e1b8" stroke={ring('pals') ?? '#c9a55a'} strokeWidth={sel === 'pals' ? 3.5 : 1.5} transform="rotate(-18 175 215)" onClick={pick('pals')} style={{ cursor: 'pointer' }} />
        {/* arteriola central */}
        <line x1={70} y1={262} x2={290} y2={186} stroke={sel === 'arteriola' ? '#c0392b' : '#b3263e'} strokeWidth={12} strokeLinecap="round" onClick={pick('arteriola')} style={{ cursor: 'pointer' }} />
        <line x1={70} y1={262} x2={290} y2={186} stroke="#f3a9b5" strokeWidth={4} strokeLinecap="round" pointerEvents="none" />
        {/* etiquetas (texto oscuro fijo) */}
        <text x={232} y={122} fontSize={11.5} textAnchor="middle" fill={DARK} pointerEvents="none">centro</text>
        <text x={232} y={135} fontSize={11.5} textAnchor="middle" fill={DARK} pointerEvents="none">germinal</text>
        <text x={268} y={82} fontSize={13} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">B</text>
        <text x={140} y={240} fontSize={13} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">PALS (T)</text>
        <text x={96} y={110} fontSize={11.5} textAnchor="middle" fill={DARK} fontWeight={600} pointerEvents="none">zona marginal</text>
        <text x={330} y={335} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">PULPA ROJA</text>
        <text x={200} y={28} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={700} pointerEvents="none">PULPA BLANCA (dentro de la línea discontinua)</text>

        {/* Panel de zoom: cordón → hendidura → sinusoide */}
        <rect x={405} y={10} width={305} height={340} rx={14} fill="#fbe9ec" stroke="#e3b5bf" />
        <text x={557} y={32} fontSize={13} textAnchor="middle" fill={DARK} fontWeight={700}>Zoom: el «examen» del eritrocito</text>
        <text x={470} y={60} fontSize={11.5} textAnchor="middle" fill={DARK}>cordón</text>
        <text x={650} y={60} fontSize={11.5} textAnchor="middle" fill={DARK}>sinusoide</text>
        <rect x={575} y={70} width={125} height={210} rx={10} fill="#f6cbd3" />
        {/* pared del sinusoide: duelas con una hendidura */}
        {[80, 110, 140, 196, 226, 256].map((y) => <rect key={y} x={554} y={y} width={12} height={y === 140 ? 30 : 26} rx={4} fill="#9b4b62" />)}
        {/* macrófago */}
        <g opacity={1}>
          <CellGlyph spec={CELLS.macrofago.spec} cx={500 + (passes ? 0 : eaten * 20)} cy={232 - (passes ? 0 : eaten * 40)} r={30} seed={11} />
        </g>
        {/* eritrocito */}
        {!(eaten >= 1) && (
          <ellipse cx={rbcX} cy={182} rx={rbcRx} ry={rbcRy} fill={stuckColor} stroke="#7a1f2d" strokeWidth={1} opacity={1 - eaten * 0.8} />
        )}
        <text x={557} y={308} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={700}>
          {passes ? 'Deformable: atraviesa la hendidura y vuelve a la sangre' : 'Rígido: se atasca y el macrófago lo fagocita'}
        </text>
        <text x={557} y={326} fontSize={11} textAnchor="middle" fill={DARK}>
          {passes ? 'eritrocito joven o sano' : 'eritrocito viejo (~120 días) o dañado'}
        </text>
      </svg>
      <div className="range-row" style={{ maxWidth: 560 }}>
        <label htmlFor="deform">Deformabilidad</label>
        <input id="deform" type="range" min={0} max={1} step={0.01} value={deform} onChange={(e) => setDeform(+e.target.value)} />
        <output>{deform < 0.45 ? 'baja' : deform < 0.7 ? 'media' : 'alta'}</output>
      </div>
      <div className="card" style={{ marginTop: 6 }}>
        <h4 style={{ fontSize: '1.05rem' }}>{SP_INFO[sel].title}</h4>
        <p style={{ fontSize: '.92rem', margin: 0 }}>{SP_INFO[sel].text}</p>
      </div>
    </div>
  )
}

/* ───────────────────────── 3 · Mapa de órganos linfoides ───────────────────────── */

type OrganId = 'mo' | 'timo' | 'ganglios' | 'bazo' | 'amigdalas' | 'peyer'

const ORGANS: Record<OrganId, { name: string; kind: 'primario' | 'secundario'; text: ReactNode; x: number; y: number }> = {
  mo: { name: 'Médula ósea', kind: 'primario', x: 92, y: 280, text: <>Produce todos los leucocitos y es donde <b>maduran y se seleccionan los linfocitos B</b> (eliminación de los autorreactivos: tolerancia central B). También aloja células plasmáticas de vida larga.</> },
  timo: { name: 'Timo', kind: 'primario', x: 150, y: 110, text: <>Recibe progenitores de la MO y es donde <b>maduran los linfocitos T</b>: selección positiva (reconocer el MHC propio) y negativa (eliminar los que reaccionan fuerte contra lo propio) = <b>tolerancia central T</b>. Involuciona tras la pubertad.</> },
  ganglios: { name: 'Ganglios linfáticos', kind: 'secundario', x: 112, y: 72, text: <>Filtran la <b>linfa</b>: allí se encuentran los antígenos que vienen de los tejidos con los linfocitos que recirculan. El ser humano tiene unos <b>500–600</b>, agrupados en cuello, axilas, ingles, mediastino y mesenterio.</> },
  bazo: { name: 'Bazo', kind: 'secundario', x: 196, y: 175, text: <>Filtra la <b>sangre</b>: pulpa roja (elimina eritrocitos viejos) y pulpa blanca (respuesta a antígenos que circulan en la sangre, como las bacterias encapsuladas).</> },
  amigdalas: { name: 'Amígdalas (MALT)', kind: 'secundario', x: 150, y: 50, text: <>Nódulos linfoides de la faringe, sin cápsula completa, con criptas que atrapan antígenos de lo que se inhala o se ingiere. Forman parte del anillo linfático de la faringe (de Waldeyer).</> },
  peyer: { name: 'Placas de Peyer (MALT)', kind: 'secundario', x: 165, y: 225, text: <>Agregados de folículos en la pared del íleon. Las <b>células M</b> del epitelio toman muestras del contenido intestinal y las entregan a las dendríticas y linfocitos de abajo. Son el principal inductor de la <b>IgA</b> intestinal. En el humano son órganos <b>secundarios</b> (en rumiantes y cerdos también actúan como primarios para los B, ver linfopoyesis).</> },
}

export function HumanLymphoidMap() {
  const [sel, setSel] = useState<OrganId>('timo')
  const o = ORGANS[sel]
  const col = (k: 'primario' | 'secundario') => (k === 'primario' ? '#b3263e' : '#2f6fb7')
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <svg viewBox="0 0 300 330" style={{ width: '100%', maxHeight: 380 }} role="img" aria-label="Órganos linfoides en el cuerpo humano">
        {/* silueta */}
        <circle cx={150} cy={36} r={26} fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth={2} />
        <path d="M110 70 Q150 60 190 70 L215 170 L205 300 L170 320 L130 320 L95 300 L85 170 Z" fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth={2} />
        <path d="M110 75 L60 190 M190 75 L240 190" stroke="var(--border-strong)" strokeWidth={14} strokeLinecap="round" opacity={0.5} />
        {/* fémur (MO) */}
        <rect x={84} y={250} width={18} height={70} rx={8} fill="#f0d6a8" stroke="#b08a4a" />
        {(Object.keys(ORGANS) as OrganId[]).map((id) => {
          const g = ORGANS[id]
          const on = sel === id
          return (
            <g key={id} onClick={() => setSel(id)} style={{ cursor: 'pointer' }}>
              {id === 'ganglios'
                ? [[112, 72], [188, 72], [92, 150], [208, 150], [120, 245], [180, 245]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={on ? 7 : 5.5} ry={on ? 5 : 4} fill={col(g.kind)} />)
                : <circle cx={g.x} cy={g.y} r={on ? 12 : 9} fill={col(g.kind)} stroke="#fff" strokeWidth={2} />}
              {on && <circle cx={g.x} cy={g.y} r={18} fill="none" stroke="var(--accent)" strokeWidth={2} strokeDasharray="4 3" />}
            </g>
          )
        })}
        <g fontSize={11}>
          <circle cx={20} cy={312} r={6} fill="#b3263e" /><text x={30} y={316} className="svg-text">Primario</text>
          <circle cx={100} cy={312} r={6} fill="#2f6fb7" /><text x={110} y={316} className="svg-text">Secundario</text>
        </g>
      </svg>
      <div>
        <div className="btn-row" style={{ gap: 6, marginBottom: 8 }}>
          {(Object.keys(ORGANS) as OrganId[]).map((id) => (
            <button key={id} className={`btn sm ${sel === id ? 'on' : ''}`} onClick={() => setSel(id)}>{ORGANS[id].name}</button>
          ))}
        </div>
        <div className="card">
          <span className="pill" style={{ background: o.kind === 'primario' ? 'var(--accent-soft)' : 'var(--info-soft)', color: o.kind === 'primario' ? 'var(--accent)' : 'var(--info)' }}>Órgano {o.kind}</span>
          <h4 style={{ fontSize: '1.05rem', marginTop: 6 }}>{o.name}</h4>
          <p style={{ fontSize: '.92rem', margin: 0 }}>{o.text}</p>
        </div>
      </div>
    </div>
  )
}
