// Dibujo paramétrico de células sanguíneas en SVG.
// Una célula = contorno + citoplasma (color según basofilia/acidofilia) + núcleo (forma, densidad, nucléolos) + gránulos.

import { useId } from 'react'

export type NucleusShape =
  | 'round' | 'oval' | 'kidney' | 'indented' | 'horseshoe' | 'bilobed' | 'segmented'
  | 'multilobed' | 'pyknotic' | 'lobulating' | 'none' | 'extruding'

export type GranuleType = 'primary' | 'neutro' | 'eosino' | 'baso' | 'fine' | 'mega' | 'nonspecific'

export interface CellSpec {
  /** 0 = intensamente basófilo (azul), 0.5 = policromatófilo, 1 = acidófilo (rosa-rojo) */
  cyto: number
  cytoColor?: string
  shape?: 'round' | 'oval' | 'irregular' | 'platelet' | 'macrophage' | 'rbc' | 'retic' | 'plasma'
  nucleus?: {
    shape: NucleusShape
    /** radio del núcleo como fracción del radio celular */
    r: number
    /** 0 = cromatina laxa, 1 = muy densa */
    density: number
    nucleoli?: number
    dx?: number
    dy?: number
    lobes?: number
  }
  granules?: { type: GranuleType; n: number }
  golgi?: boolean
}

// Escala de color del citoplasma (tinción tipo Romanowsky)
const CYTO_STOPS: [number, [number, number, number]][] = [
  [0.0, [70, 92, 200]],   // basofilia intensa
  [0.25, [104, 118, 205]],
  [0.5, [150, 128, 178]], // policromatófilo (gris-violeta)
  [0.75, [214, 126, 150]],
  [1.0, [222, 82, 100]],  // acidófilo / hemoglobina
]

export function cytoColor(t: number): string {
  const x = Math.max(0, Math.min(1, t))
  for (let i = 0; i < CYTO_STOPS.length - 1; i++) {
    const [a, ca] = CYTO_STOPS[i]
    const [b, cb] = CYTO_STOPS[i + 1]
    if (x >= a && x <= b) {
      const k = (x - a) / (b - a)
      const c = ca.map((v, j) => Math.round(v + (cb[j] - v) * k))
      return `rgb(${c[0]},${c[1]},${c[2]})`
    }
  }
  return 'rgb(222,82,100)'
}

export function nucleusColor(density: number): string {
  const a = [150, 112, 205]
  const b = [52, 22, 96]
  const k = Math.max(0, Math.min(1, density))
  const c = a.map((v, j) => Math.round(v + (b[j] - v) * k))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}

// PRNG determinista (mulberry32) para que los gránulos no "bailen" entre renders
export function rng(seed: number) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const GRANULE_STYLE: Record<GranuleType, { fill: string; size: number; opacity: number }> = {
  primary: { fill: '#7a2e8e', size: 0.045, opacity: 0.85 },
  neutro: { fill: '#c9a0b8', size: 0.03, opacity: 0.7 },
  eosino: { fill: '#f06a4a', size: 0.06, opacity: 0.95 },
  baso: { fill: '#2b1a66', size: 0.06, opacity: 0.9 },
  fine: { fill: '#b98fc9', size: 0.025, opacity: 0.7 },
  mega: { fill: '#b05a9c', size: 0.018, opacity: 0.6 },
  nonspecific: { fill: '#8a7bb8', size: 0.03, opacity: 0.55 },
}

function wobblyPath(cx: number, cy: number, r: number, amp: number, freq: number, seed: number, points = 72) {
  const rand = rng(seed)
  const phase = rand() * Math.PI * 2
  const phase2 = rand() * Math.PI * 2
  let d = ''
  for (let i = 0; i <= points; i++) {
    const a = (i / points) * Math.PI * 2
    const rr = r * (1 + amp * Math.sin(freq * a + phase) + amp * 0.6 * Math.sin((freq + 3) * a + phase2))
    const x = cx + rr * Math.cos(a)
    const y = cy + rr * Math.sin(a)
    d += (i === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2)
  }
  return d + 'Z'
}

function macrophagePath(cx: number, cy: number, r: number, seed: number) {
  const rand = rng(seed)
  const n = 7
  let d = ''
  const pts: [number, number][] = []
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 + rand() * 0.2
    const rr = i % 2 === 0 ? r * (1.05 + rand() * 0.3) : r * (0.7 + rand() * 0.1)
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)])
  }
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % pts.length]
    const mx = (p[0] + q[0]) / 2
    const my = (p[1] + q[1]) / 2
    d += i === 0 ? `M${mx.toFixed(1)} ${my.toFixed(1)}` : ''
    const q2 = pts[(i + 1) % pts.length]
    const nx = (q2[0] + pts[(i + 2) % pts.length][0]) / 2
    const ny = (q2[1] + pts[(i + 2) % pts.length][1]) / 2
    d += ` Q${q2[0].toFixed(1)} ${q2[1].toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`
  }
  return d + 'Z'
}

interface Props {
  spec: CellSpec
  cx: number
  cy: number
  /** radio de la célula en unidades SVG */
  r: number
  seed?: number
  outline?: string
  highlight?: boolean
}

export function CellGlyph({ spec, cx, cy, r, seed = 7, outline, highlight }: Props) {
  const uid = useId().replace(/:/g, '')
  const fill = spec.cytoColor ?? cytoColor(spec.cyto)
  const shape = spec.shape ?? 'round'
  const n = spec.nucleus
  const nr = n ? n.r * r : 0
  const ncx = cx + (n?.dx ?? 0) * r
  const ncy = cy + (n?.dy ?? 0) * r
  const nfill = n ? nucleusColor(n.density) : ''
  const rand = rng(seed * 97 + 13)

  // Contorno celular
  let body: React.ReactNode
  const stroke = outline ?? 'rgba(60,30,80,.35)'
  if (shape === 'irregular') {
    body = <path d={wobblyPath(cx, cy, r, 0.035, 9, seed)} fill={`url(#g${uid})`} stroke={stroke} strokeWidth={Math.max(0.6, r * 0.02)} />
  } else if (shape === 'macrophage') {
    body = <path d={macrophagePath(cx, cy, r, seed)} fill={`url(#g${uid})`} stroke={stroke} strokeWidth={Math.max(0.6, r * 0.02)} />
  } else if (shape === 'platelet') {
    body = <path d={wobblyPath(cx, cy, r, 0.12, 5, seed, 40)} fill="#c7b2dc" stroke="rgba(90,50,120,.5)" strokeWidth={Math.max(0.4, r * 0.06)} />
  } else if (shape === 'oval') {
    body = <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.86} fill={`url(#g${uid})`} stroke={stroke} strokeWidth={Math.max(0.6, r * 0.02)} />
  } else if (shape === 'plasma') {
    body = <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.74} fill={`url(#g${uid})`} stroke={stroke} strokeWidth={Math.max(0.6, r * 0.02)} />
  } else {
    body = <circle cx={cx} cy={cy} r={r} fill={`url(#g${uid})`} stroke={stroke} strokeWidth={Math.max(0.6, r * 0.02)} />
  }

  // Gradiente del citoplasma (más claro en el centro → aspecto 3D suave); eritrocito: palidez central
  const grad =
    shape === 'rbc' ? (
      <radialGradient id={`g${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#f3b6bf" />
        <stop offset="0.38" stopColor="#ef9aa6" />
        <stop offset="0.7" stopColor={fill} />
        <stop offset="1" stopColor={fill} />
      </radialGradient>
    ) : shape === 'retic' ? (
      <radialGradient id={`g${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#d6b3cf" />
        <stop offset="1" stopColor={fill} />
      </radialGradient>
    ) : (
      <radialGradient id={`g${uid}`} cx="42%" cy="38%" r="70%">
        <stop offset="0" stopColor={fill} stopOpacity={0.55} />
        <stop offset="1" stopColor={fill} stopOpacity={0.95} />
      </radialGradient>
    )

  // Gránulos: posiciones aleatorias deterministas dentro del citoplasma
  const granules: React.ReactNode[] = []
  if (spec.granules && spec.granules.n > 0) {
    const st = GRANULE_STYLE[spec.granules.type]
    const gr = rng(seed * 31 + 5)
    let placed = 0
    let tries = 0
    while (placed < spec.granules.n && tries < spec.granules.n * 20) {
      tries++
      const a = gr() * Math.PI * 2
      const rr = Math.sqrt(gr()) * r * 0.9
      const x = cx + rr * Math.cos(a)
      const y = cy + rr * Math.sin(a)
      // evitar parcialmente el núcleo (los basófilos sí cubren el núcleo)
      if (n && spec.granules.type !== 'baso' && n.shape !== 'none') {
        const dn = Math.hypot(x - ncx, y - ncy)
        if (dn < nr * 0.85 && gr() < 0.85) continue
      }
      const s = st.size * r * (0.7 + gr() * 0.6)
      granules.push(<circle key={placed} cx={x} cy={y} r={Math.max(0.35, s)} fill={st.fill} opacity={st.opacity} />)
      placed++
    }
  }

  return (
    <g>
      <defs>
        {grad}
        <radialGradient id={`n${uid}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor={nfill} stopOpacity={0.75} />
          <stop offset="1" stopColor={nfill} stopOpacity={1} />
        </radialGradient>
      </defs>
      {highlight && <circle cx={cx} cy={cy} r={r * 1.18} fill="none" stroke="var(--accent)" strokeWidth={Math.max(1.5, r * 0.05)} strokeDasharray="4 3" />}
      {body}
      {spec.golgi && n && (
        <ellipse cx={ncx + nr * 0.95} cy={ncy - nr * 0.2} rx={r * 0.22} ry={r * 0.18} fill="rgba(255,255,255,.45)" />
      )}
      {shape === 'retic' && Array.from({ length: 6 }).map((_, i) => {
        const a = rand() * Math.PI * 2
        const rr = rand() * r * 0.6
        return <path key={i} d={`M${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)} q ${r * 0.15} ${r * 0.1} ${r * 0.28} ${-r * 0.05}`} stroke="rgba(70,80,170,.45)" strokeWidth={Math.max(0.5, r * 0.03)} fill="none" />
      })}
      {spec.granules?.type !== 'baso' && granules}
      {n && n.shape !== 'none' && <Nucleus shape={n.shape} cx={ncx} cy={ncy} r={nr} fill={`url(#n${uid})`} solid={nfill} density={n.density} nucleoli={n.nucleoli ?? 0} lobes={n.lobes} seed={seed} />}
      {spec.granules?.type === 'baso' && granules}
    </g>
  )
}

function Nucleus({ shape, cx, cy, r, fill, solid, density, nucleoli, lobes, seed }: {
  shape: NucleusShape; cx: number; cy: number; r: number; fill: string; solid: string; density: number; nucleoli: number; lobes?: number; seed: number
}) {
  const rand = rng(seed * 17 + 3)
  const sw = Math.max(0.5, r * 0.03)
  const edge = 'rgba(40,15,70,.45)'
  const texture: React.ReactNode[] = []
  // Textura de cromatina: grumos oscuros (más numerosos cuanto más densa)
  const addTexture = (x0: number, y0: number, rr: number, k: number) => {
    const count = Math.round(4 + density * 10) * k
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2
      const d = Math.sqrt(rand()) * rr * 0.82
      texture.push(
        <circle key={texture.length} cx={x0 + d * Math.cos(a)} cy={y0 + d * Math.sin(a)} r={Math.max(0.3, rr * (0.05 + rand() * 0.06))} fill="rgba(30,10,60,.28)" />,
      )
    }
  }
  const nuc: React.ReactNode[] = []
  const nucleolusEls: React.ReactNode[] = []
  const addNucleoli = (x0: number, y0: number, rr: number) => {
    for (let i = 0; i < nucleoli; i++) {
      const a = (i / Math.max(1, nucleoli)) * Math.PI * 2 + 0.6
      const d = nucleoli === 1 ? rr * 0.15 : rr * 0.45
      nucleolusEls.push(
        <circle key={i} cx={x0 + d * Math.cos(a)} cy={y0 + d * Math.sin(a)} r={rr * 0.16} fill="rgba(170,190,240,.75)" stroke="rgba(80,90,170,.6)" strokeWidth={sw * 0.6} />,
      )
    }
  }

  switch (shape) {
    case 'round':
    case 'pyknotic':
      nuc.push(<circle key="n" cx={cx} cy={cy} r={r} fill={fill} stroke={edge} strokeWidth={sw} />)
      addTexture(cx, cy, r, 1)
      addNucleoli(cx, cy, r)
      break
    case 'oval':
      nuc.push(<ellipse key="n" cx={cx} cy={cy} rx={r} ry={r * 0.82} fill={fill} stroke={edge} strokeWidth={sw} />)
      addTexture(cx, cy, r * 0.85, 1)
      addNucleoli(cx, cy, r)
      break
    case 'kidney':
    case 'indented': {
      // judía: círculo con una muesca (indentación más o menos profunda)
      const k = shape === 'kidney' ? 0.55 : 0.3
      const d = `M ${cx - r} ${cy}
        C ${cx - r} ${cy - r * 1.1}, ${cx + r} ${cy - r * 1.1}, ${cx + r} ${cy}
        C ${cx + r} ${cy + r * 0.75}, ${cx + r * 0.35} ${cy + r * 0.9}, ${cx + r * 0.15} ${cy + r * (0.95 - k)}
        C ${cx} ${cy + r * (0.95 - k) - r * 0.08}, ${cx - r * 0.05} ${cy + r * (0.95 - k) - r * 0.08}, ${cx - r * 0.2} ${cy + r * (0.95 - k)}
        C ${cx - r * 0.4} ${cy + r * 0.9}, ${cx - r} ${cy + r * 0.75}, ${cx - r} ${cy} Z`
      nuc.push(<path key="n" d={d} fill={fill} stroke={edge} strokeWidth={sw} />)
      addTexture(cx, cy - r * 0.15, r * 0.75, 1)
      addNucleoli(cx, cy - r * 0.2, r * 0.8)
      break
    }
    case 'horseshoe': {
      const t = r * 0.42
      const d = `M ${cx - r * 0.75} ${cy + r * 0.55} C ${cx - r * 1.05} ${cy - r * 0.9}, ${cx + r * 1.05} ${cy - r * 0.9}, ${cx + r * 0.75} ${cy + r * 0.55}`
      nuc.push(<path key="n" d={d} fill="none" stroke={solid} strokeWidth={t} strokeLinecap="round" />)
      break
    }
    case 'bilobed': {
      const off = r * 0.55
      nuc.push(<line key="l" x1={cx - off} y1={cy} x2={cx + off} y2={cy} stroke={solid} strokeWidth={r * 0.12} />)
      nuc.push(<ellipse key="a" cx={cx - off} cy={cy} rx={r * 0.48} ry={r * 0.56} fill={fill} stroke={edge} strokeWidth={sw} />)
      nuc.push(<ellipse key="b" cx={cx + off} cy={cy} rx={r * 0.48} ry={r * 0.56} fill={fill} stroke={edge} strokeWidth={sw} />)
      break
    }
    case 'segmented':
    case 'lobulating': {
      const L = lobes ?? (shape === 'segmented' ? 4 : 2)
      const pts: [number, number][] = []
      for (let i = 0; i < L; i++) {
        const a = Math.PI * (0.95 + (i / Math.max(1, L - 1)) * 1.1)
        pts.push([cx + r * 0.62 * Math.cos(a), cy + r * 0.62 * Math.sin(a) + r * 0.25])
      }
      const lr = shape === 'segmented' ? r * 0.36 : r * 0.5
      for (let i = 0; i < pts.length - 1; i++) {
        nuc.push(<line key={'l' + i} x1={pts[i][0]} y1={pts[i][1]} x2={pts[i + 1][0]} y2={pts[i + 1][1]} stroke={solid} strokeWidth={shape === 'segmented' ? r * 0.08 : r * 0.35} strokeLinecap="round" />)
      }
      pts.forEach(([x, y], i) => nuc.push(<circle key={'c' + i} cx={x} cy={y} r={lr} fill={fill} stroke={edge} strokeWidth={sw} />))
      break
    }
    case 'multilobed': {
      const L = lobes ?? 7
      for (let i = 0; i < L; i++) {
        const a = (i / L) * Math.PI * 2 + rand() * 0.4
        const d = r * (0.42 + rand() * 0.12)
        const lr = r * (0.42 + rand() * 0.14)
        nuc.push(<circle key={i} cx={cx + d * Math.cos(a)} cy={cy + d * Math.sin(a)} r={lr} fill={fill} stroke={edge} strokeWidth={sw} />)
      }
      nuc.push(<circle key="core" cx={cx} cy={cy} r={r * 0.5} fill={solid} />)
      addTexture(cx, cy, r, 2)
      break
    }
    case 'extruding':
      nuc.push(<circle key="halo" cx={cx} cy={cy} r={r * 1.35} fill="rgba(222,82,100,.35)" stroke="rgba(160,50,70,.4)" strokeWidth={sw} />)
      nuc.push(<circle key="n" cx={cx} cy={cy} r={r} fill={fill} stroke={edge} strokeWidth={sw} />)
      break
    default:
      break
  }

  return (
    <g>
      {nuc}
      {texture}
      {nucleolusEls}
    </g>
  )
}

/** Celda SVG autónoma (icono) */
export function CellIcon({ spec, size = 48, seed, title }: { spec: CellSpec; size?: number; seed?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      {title && <title>{title}</title>}
      <CellGlyph spec={spec} cx={50} cy={50} r={spec.shape === 'macrophage' ? 38 : 44} seed={seed} />
    </svg>
  )
}
