// Diagramas del módulo 0 (Kit de supervivencia): mapa del capítulo, composición de la sangre,
// células maduras, escala, anatomía celular, química de las tinciones, ciclo celular, apoptosis,
// señalización por citocinas y vocabulario.

import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { MODULES, displayNum, displayNumOf } from '../../content/modules'
import { CELLS, LINEAGE_COLOR } from '../../content/cells'
import { CellGlyph, CellIcon } from './CellGlyph'

/* ───────────────────────── Mapa conceptual de la guía ───────────────────────── */

// Posiciones indexadas por `num` (interno y estable). Las columnas siguen el orden de lectura:
// fundamentos → órgano y desarrollo → regulación → eritrocito → biometría → leucocitos e inmunidad → plaquetas,
// hemostasia, transfusión y cierre.
const MAP_COLS = [88, 264, 440, 616, 792, 968, 1144]
const MAP_POS: Record<number, [number, number]> = {
  0: [MAP_COLS[0], 70], 1: [MAP_COLS[0], 162],
  2: [MAP_COLS[1], 70], 3: [MAP_COLS[1], 162], 4: [MAP_COLS[1], 254],
  5: [MAP_COLS[2], 254], 12: [MAP_COLS[2], 346],
  6: [MAP_COLS[3], 70], 13: [MAP_COLS[3], 162], 14: [MAP_COLS[3], 254], 15: [MAP_COLS[3], 346],
  16: [MAP_COLS[4], 208],
  7: [MAP_COLS[5], 70], 8: [MAP_COLS[5], 162], 9: [MAP_COLS[5], 254], 19: [MAP_COLS[5], 346],
  10: [MAP_COLS[6], 70], 17: [MAP_COLS[6], 162], 18: [MAP_COLS[6], 346], 11: [MAP_COLS[6], 470],
}
const MAP_LABEL: Record<number, string> = {
  0: 'Kit de\nsupervivencia', 1: 'Células madre\ny UFC', 2: 'Médula ósea', 3: 'Hematopoyesis\nprenatal', 4: 'Posnatal y\nlinajes',
  5: 'Citocinas', 12: 'Regulación\ngenética', 6: 'Eritropoyesis', 13: 'Hemoglobina', 14: 'Hierro, B12\ny folato',
  15: 'Fisiología del\neritrocito', 16: 'Biometría\nhemática', 7: 'Granulopoyesis', 8: 'Monocitopoyesis', 9: 'Linfopoyesis',
  19: 'Sistema\ninmunitario', 10: 'Trombopoyesis', 17: 'Hemostasia', 18: 'Grupos\nsanguíneos', 11: 'Síntesis',
}
const MAP_COL_TITLE: string[][] = [
  ['Fundamentos'], ['Órgano y', 'desarrollo'], ['Regulación'], ['El eritrocito'], ['Biometría', 'hemática'],
  ['Leucocitos', 'e inmunidad'], ['Plaquetas, transfusión', 'y cierre'],
]
// Un color por cada `group` de content/modules.ts (en el orden de lectura).
const GROUP_COLOR: Record<string, string> = {
  Fundamentos: 'var(--l-stem)', 'El órgano y su desarrollo': 'var(--l-mono)', Regulación: 'var(--ok)',
  'El eritrocito': 'var(--l-ery)', 'Biometría hemática': 'var(--info)', 'Leucocitos e inmunidad': 'var(--l-gran)',
  'Plaquetas, hemostasia y transfusión': 'var(--l-meg)', Cierre: 'var(--text-2)',
}
// [antes, después, ruta, desplazamiento vertical en el origen, en el destino]. Sin ruta: columnas contiguas (o vertical
// si son vecinos en la misma columna); 'arc' = misma columna saltando cajas (arco por la derecha);
// 'top' / 'bottom' = por el carril superior o inferior.
type MapRoute = 'arc' | 'top' | 'bottom'
const MAP_EDGES: [number, number, MapRoute?, number?, number?][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 12], [12, 6],
  [6, 13], [13, 14], [14, 15], [13, 16], [14, 16], [15, 16],
  [16, 7], [7, 8], [4, 9, 'bottom'], [9, 19], [7, 19, 'arc', 0, -20], [8, 19, 'arc', 0, -8],
  [4, 10, 'top'], [10, 17], [15, 18, 'bottom', 0, -14], [19, 18, undefined, 8, 8],
  [19, 11, undefined, 22, 0], [18, 11], [17, 11, 'arc'],
]
const MAP_BW = 158, MAP_BH = 64, MAP_GAP = 176 - 158, LANE_TOP = 20, LANE_BOTTOM = 404

/** Polilínea ortogonal con esquinas redondeadas. */
function roundedPath(pts: [number, number][], r = 8) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1]
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y)
    const k1 = Math.min(r, l1 / 2) / (l1 || 1), k2 = Math.min(r, l2 / 2) / (l2 || 1)
    d += ` L${x - (x - px) * k1} ${y - (y - py) * k1} Q${x} ${y} ${x + (nx - x) * k2} ${y + (ny - y) * k2}`
  }
  const [lx, ly] = pts[pts.length - 1]
  return d + ` L${lx} ${ly}`
}

function edgePath(a: number, b: number, route?: MapRoute, dyA = 0, dyB = 0) {
  const [x1, y0] = MAP_POS[a]
  const [x2, y3] = MAP_POS[b]
  const y1 = y0 + dyA, y2 = y3 + dyB
  const hw = MAP_BW / 2, hh = MAP_BH / 2
  if (route === 'arc') {
    const bulge = Math.min(13, 6 + Math.abs(y2 - y1) / 30)
    return `M${x1 + hw} ${y1} C${x1 + hw + bulge} ${y1}, ${x2 + hw + bulge} ${y2}, ${x2 + hw} ${y2}`
  }
  if (route === 'top') {
    const gx = x1 + hw + MAP_GAP / 2
    return roundedPath([[x1 + hw, y1], [gx, y1], [gx, LANE_TOP], [x2, LANE_TOP], [x2, y3 - hh]])
  }
  if (route === 'bottom') {
    const gx1 = x1 + hw + MAP_GAP / 2, gx2 = x2 - hw - MAP_GAP / 2
    return roundedPath([[x1 + hw, y1], [gx1, y1], [gx1, LANE_BOTTOM], [gx2, LANE_BOTTOM], [gx2, y2], [x2 - hw, y2]])
  }
  if (Math.abs(x1 - x2) < 10) return `M${x1} ${y0 + hh} L${x2} ${y3 - hh}`
  const sx = x1 + hw, ex = x2 - hw, mx = (sx + ex) / 2
  return `M${sx} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${ex} ${y2}`
}

export function ChapterMap() {
  const nav = useNavigate()
  const [hover, setHover] = useState<number | null>(null)
  const W = 1250, H = 568, bw = MAP_BW, bh = MAP_BH
  const edgeOn = (a: number, b: number) => hover === null || hover === a || hover === b
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Mapa de la guía en el orden de lectura">
        <defs>
          <marker id="cm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
        </defs>
        {MAP_COL_TITLE.map((lines, i) => (
          <text key={i} x={MAP_COLS[i]} y={H - (lines.length === 2 ? 28 : 10)} textAnchor="middle" fontSize={15} className="svg-muted">
            {lines.map((l, j) => <tspan key={j} x={MAP_COLS[i]} dy={j === 0 ? 0 : 18}>{l}</tspan>)}
          </text>
        ))}
        {MAP_EDGES.map(([a, b, route, dyA, dyB], k) => (
          <path key={k} d={edgePath(a, b, route, dyA, dyB)} fill="none" stroke="var(--text-3)"
            strokeWidth={edgeOn(a, b) ? 1.6 : 1}
            opacity={hover === null ? 0.55 : edgeOn(a, b) ? 0.95 : 0.12} markerEnd="url(#cm-arr)" />
        ))}
        {MODULES.map((m) => {
          if (!MAP_POS[m.num]) return null
          const [x, y] = MAP_POS[m.num]
          const w = bw
          const on = hover === null || hover === m.num || MAP_EDGES.some(([a, b]) => (a === hover && b === m.num) || (b === hover && a === m.num))
          const col = GROUP_COLOR[m.group] ?? 'var(--text-3)'
          const lines = (MAP_LABEL[m.num] ?? m.short).split('\n')
          return (
            <g key={m.num} style={{ cursor: 'pointer' }} opacity={on ? 1 : 0.45}
              onMouseEnter={() => setHover(m.num)} onMouseLeave={() => setHover(null)} onClick={() => nav(`/m/${m.slug}`)}>
              <rect x={x - w / 2} y={y - bh / 2} width={w} height={bh} rx={10} fill="var(--bg-elev)" stroke={col} strokeWidth={hover === m.num ? 3 : 1.8} />
              <rect x={x - w / 2} y={y - bh / 2} width={6} height={bh} rx={3} fill={col} />
              <text x={x - w / 2 + 14} y={y - 15} fontSize={13} fontWeight={700} fill={col} fontFamily="var(--font-mono)">{String(displayNum(m)).padStart(2, '0')}</text>
              <text x={x - w / 2 + 14} y={lines.length === 1 ? y + 12 : y + 4} fontSize={16} className="svg-text" fontWeight={600}>
                {lines.map((l, j) => <tspan key={j} x={x - w / 2 + 14} dy={j === 0 ? 0 : 18}>{l}</tspan>)}
              </text>
            </g>
          )
        })}
        <text x={MAP_COLS[2]} y={432} textAnchor="middle" fontSize={14} fill="var(--ok)">la regulación actúa</text>
        <text x={MAP_COLS[2]} y={450} textAnchor="middle" fontSize={14} fill="var(--ok)">sobre todos los linajes</text>
      </svg>
      <div className="legend-row" style={{ marginTop: 6 }}>
        {Object.entries(GROUP_COLOR).map(([g, c]) => <span key={g}><span className="swatch" style={{ background: c }} />{g}</span>)}
        <span className="muted">· Las columnas siguen el orden de lectura y el número es la posición en ese orden. Las flechas indican qué conviene saber antes. Pasa el ratón para ver conexiones; haz clic para abrir el módulo.</span>
      </div>
    </div>
  )
}

/* ───────────────────────── Composición de la sangre (tubo centrifugado) ───────────────────────── */

const TUBE_LAYERS = [
  { id: 'plasma', name: 'Plasma (~55 %)', frac: 0.55, color: '#f3d98b', text: 'Parte líquida (≈ 55 % de la sangre humana): agua (~92 %), proteínas (~7 %: albúmina, globulinas, fibrinógeno) y otros solutos (~1 %: sales, glucosa, urea, lípidos, hormonas, O₂ y CO₂… y las citocinas que regulan la hematopoyesis).' },
  { id: 'buffy', name: 'Capa leucoplaquetaria (< 1 %)', frac: 0.012, color: '#f4f1ee', text: 'Delgada capa blanquecina ("buffy coat") de leucocitos y plaquetas. Pocos en volumen, pero imprescindibles: defensa y hemostasia.' },
  { id: 'rbc', name: 'Eritrocitos (~45 %)', frac: 0.438, color: '#b8263b', text: 'Los glóbulos rojos son los más pesados y sedimentan al fondo. Su fracción de volumen es el hematocrito: en humanos, 42–52 % en el hombre y 37–47 % en la mujer. (En veterinaria varía mucho entre especies: en el perro, ≈ 40–58 % según el laboratorio, algo más en galgos.)' },
]

export function BloodTube() {
  const [sel, setSel] = useState<string>('rbc')
  const H = 300, top = 30, tubeH = 240, x = 70, w = 64
  let acc = top
  const layers = TUBE_LAYERS.map((l) => {
    const h = Math.max(l.frac * tubeH, 6)
    const y = acc
    acc += h
    return { ...l, y, h }
  })
  const cur = TUBE_LAYERS.find((l) => l.id === sel)!
  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <svg viewBox={`0 0 340 ${H}`} style={{ width: '100%', maxWidth: 360 }}>
        <defs>
          <clipPath id="tube-clip"><path d={`M${x} ${top} L${x} ${top + tubeH - 20} Q${x} ${top + tubeH + 10} ${x + w / 2} ${top + tubeH + 10} Q${x + w} ${top + tubeH + 10} ${x + w} ${top + tubeH - 20} L${x + w} ${top} Z`} /></clipPath>
        </defs>
        <g clipPath="url(#tube-clip)">
          {layers.map((l) => (
            <rect key={l.id} x={x} y={l.y} width={w} height={l.id === 'rbc' ? l.h + 30 : l.h} fill={l.color} style={{ cursor: 'pointer' }} onClick={() => setSel(l.id)}
              stroke={sel === l.id ? 'var(--accent)' : 'none'} strokeWidth={3} />
          ))}
        </g>
        <path d={`M${x} ${top - 12} L${x} ${top + tubeH - 20} Q${x} ${top + tubeH + 10} ${x + w / 2} ${top + tubeH + 10} Q${x + w} ${top + tubeH + 10} ${x + w} ${top + tubeH - 20} L${x + w} ${top - 12}`} fill="none" stroke="var(--text-2)" strokeWidth={2.5} />
        {layers.map((l) => (
          <g key={l.id} style={{ cursor: 'pointer' }} onClick={() => setSel(l.id)}>
            <line x1={x + w + 4} x2={x + w + 30} y1={l.y + l.h / 2} y2={l.y + l.h / 2 + (l.id === 'buffy' ? 0 : 0)} stroke="var(--text-3)" />
            <text x={x + w + 36} y={l.y + l.h / 2 + 4} fontSize={13} className="svg-text" fontWeight={sel === l.id ? 700 : 400}>{l.name}</text>
          </g>
        ))}
        <text x={x + w / 2} y={H - 4} textAnchor="middle" fontSize={11} className="svg-muted">tubo tras centrifugar</text>
      </svg>
      <div>
        <div className="btn-row" style={{ marginBottom: 10 }}>
          {TUBE_LAYERS.map((l) => <button key={l.id} className={`btn sm ${sel === l.id ? 'on' : ''}`} onClick={() => setSel(l.id)}>{l.name.split(' (')[0]}</button>)}
        </div>
        <p style={{ margin: 0 }}><b>{cur.name}.</b> {cur.text}</p>
      </div>
    </div>
  )
}

/* ───────────────────────── Galería de células maduras ───────────────────────── */

const MATURE = [
  { id: 'eritrocito', fam: 'Eritrocito', fn: 'Transporta O₂ (y parte del CO₂) unido a la hemoglobina. En mamíferos no tiene núcleo.', where: 'Humano: vive ≈ 120 días, siempre dentro de los vasos. (Otras especies: gato ≈ 70, perro ≈ 110–120, caballo ≈ 140–150, bovino ≈ 160.)' },
  { id: 'plaqueta', fam: 'Plaqueta', fn: 'Hemostasia: tapona lesiones de los vasos y participa en la coagulación. Es un fragmento de megacariocito, no una célula completa.', where: 'Humano: vive 7–10 días; ~1/3 está en el bazo. (Perro ≈ 6 días.)' },
  { id: 'neutrofilo', fam: 'Neutrófilo', fn: 'Granulocito más abundante. Fagocita y destruye bacterias: es la primera línea de defensa.', where: 'Horas en la sangre (humano: semivida ≈ 7–19 h; perro ≈ 10–15 h); luego pasa a los tejidos (1–2 días).' },
  { id: 'eosinofilo', fam: 'Eosinófilo', fn: 'Granulocito con gránulos que captan la eosina (rosa-naranja). Defensa contra parásitos y modulación de alergias.', where: 'Pasa a los tejidos (piel, intestino, pulmón).' },
  { id: 'basofilo', fam: 'Basófilo', fn: 'Granulocito con gránulos azul oscuro (histamina, heparina). Participa en la inflamación y la hipersensibilidad.', where: 'El menos abundante en sangre.' },
  { id: 'monocito', fam: 'Monocito', fn: 'Agranulocito fagocítico. Sale a los tejidos y se transforma en macrófago.', where: 'Humano: ~1–3 días en sangre; ya en el tejido, el macrófago puede persistir mucho más (semanas o más).' },
  { id: 'linfocito', fam: 'Linfocito', fn: 'Inmunidad específica: B (produce anticuerpos), T (inmunidad celular) y NK (mata células infectadas o tumorales).', where: 'Recircula entre sangre, linfa y órganos linfoides.' },
] as const

export function MatureCellsGallery() {
  return (
    <div className="grid-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))' }}>
      {MATURE.map((m) => {
        const c = CELLS[m.id]
        return (
          <div key={m.id} className="card" style={{ borderTop: `4px solid ${LINEAGE_COLOR[c.lineage]}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CellIcon spec={c.spec} size={58} title={m.fam} seed={3} />
              <div>
                <h4 style={{ margin: 0 }}>{m.fam}</h4>
                <span className="mono small muted">≈ {c.um[0]}–{c.um[1]} µm</span>
              </div>
            </div>
            <p style={{ marginTop: 8 }}>{m.fn}</p>
            <p className="small muted" style={{ marginTop: 6 }}>{m.where}</p>
          </div>
        )
      })}
    </div>
  )
}

/* ───────────────────────── Escala (µm) ───────────────────────── */

// Diámetros humanos típicos (punto medio de los rangos de cells.ts); promegacariocito, del PDF.
const SCALE_SET = [
  { id: 'plaqueta', um: 2.5 }, { id: 'eritrocito', um: 7.8 }, { id: 'linfocito', um: 7.5 }, { id: 'neutrofilo', um: 11 },
  { id: 'monocito', um: 16 }, { id: 'proeritroblasto', um: 16.5 }, { id: 'promegacariocito', um: 45 }, { id: 'megacariocito', um: 75 },
]

export function ScaleRuler() {
  const [withMega, setWithMega] = useState(false)
  const set = SCALE_SET.filter((s) => withMega || (s.id !== 'megacariocito' && s.id !== 'promegacariocito'))
  const W = 900, gap = 22, pad = 20
  const sum = set.reduce((a, s) => a + s.um, 0)
  const k = (W - 2 * pad - gap * (set.length - 1)) / sum // px por µm
  const maxD = Math.max(...set.map((s) => s.um)) * k
  const H = Math.max(190, maxD + 120)
  const base = maxD + 30
  let cx = pad
  const ruler = withMega ? 50 : 10
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <label className="check"><input type="checkbox" checked={withMega} onChange={(e) => setWithMega(e.target.checked)} /> Incluir promegacariocito y megacariocito (cambia la escala)</label>
        <span className="chip mono">1 µm = {k.toFixed(1)} px en este dibujo</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <line x1={pad} x2={W - pad} y1={base} y2={base} stroke="var(--border-strong)" />
        {set.map((s, i) => {
          const d = s.um * k
          const x = cx + d / 2
          cx += d + gap
          const c = CELLS[s.id]
          return (
            <g key={s.id}>
              <CellGlyph spec={c.spec} cx={x} cy={base - d / 2} r={d / 2} seed={i + 1} />
              <text x={x} y={base + 20} textAnchor="middle" fontSize={14} className="svg-text">{c.name.split(' (')[0].replace('Neutrófilo segmentado', 'Neutrófilo').replace('Linfocito pequeño', 'Linfocito')}</text>
              <text x={x} y={base + 37} textAnchor="middle" fontSize={13} className="svg-muted" fontFamily="var(--font-mono)">{String(s.um).replace('.', ',')} µm</text>
            </g>
          )
        })}
        <g transform={`translate(${W - pad - ruler * k}, ${H - 18})`}>
          <line x1={0} x2={ruler * k} y1={0} y2={0} stroke="var(--text)" strokeWidth={3} />
          <text x={(ruler * k) / 2} y={-7} textAnchor="middle" fontSize={14} className="svg-text">{ruler} µm</text>
        </g>
      </svg>
    </div>
  )
}

/* ───────────────────────── Anatomía de la célula ───────────────────────── */

const ORGANELLES: { id: string; name: string; what: string; stain: string }[] = [
  { id: 'membrana', name: 'Membrana plasmática', what: 'Límite de la célula. Contiene los receptores que "escuchan" a las citocinas.', stain: 'No se ve como estructura: solo marca el borde.' },
  { id: 'nucleo', name: 'Núcleo', what: 'Contiene el ADN (el "código fuente"). Su tamaño y aspecto cambian mucho durante la maduración.', stain: 'Azul-violeta (el ADN es ácido → capta el colorante básico).' },
  { id: 'cromatina', name: 'Cromatina laxa / densa', what: 'ADN + histonas. Laxa (clara, fina) = muchos genes activos (célula joven). Densa (grumosa, oscura) = célula madura o en reposo.', stain: 'Laxa: violeta claro y fino. Densa: violeta oscuro, en grumos.' },
  { id: 'nucleolo', name: 'Nucléolo', what: 'Fábrica de ribosomas dentro del núcleo. Su presencia indica una célula inmadura, que está montando su maquinaria de síntesis.', stain: 'Zona redondeada más clara o azulada dentro del núcleo.' },
  { id: 'ribosomas', name: 'Ribosomas / polirribosomas', what: 'Máquinas que traducen ARNm a proteína. Muchos ribosomas libres = fábrica de proteínas para la propia célula (p. ej., hemoglobina).', stain: 'Dan BASOFILIA al citoplasma (su ARN es ácido) → azul.' },
  { id: 'rer', name: 'Retículo endoplasmático rugoso', what: 'Membranas cubiertas de ribosomas; fabrica proteínas para exportar (p. ej., anticuerpos en la célula plasmática).', stain: 'También basófilo (azul).' },
  { id: 'golgi', name: 'Complejo de Golgi', what: 'Empaqueta y clasifica proteínas: forma los gránulos de los granulocitos.', stain: 'No capta colorante → zona pálida junto al núcleo (halo claro).' },
  { id: 'mitocondria', name: 'Mitocondrias', what: 'Producen energía (ATP). El reticulocito todavía conserva algunas.', stain: 'No se distinguen individualmente al microscopio óptico con estas tinciones.' },
  { id: 'granulos', name: 'Gránulos / lisosomas', what: 'Vesículas con enzimas u otras sustancias. Los gránulos específicos definen al neutrófilo, al eosinófilo y al basófilo.', stain: 'Según su contenido: rosa-naranja (eosinófilo), azul oscuro (basófilo), tenue (neutrófilo).' },
]

export function CellAnatomy() {
  const [sel, setSel] = useState('nucleo')
  const cur = ORGANELLES.find((o) => o.id === sel)!
  const hl = (id: string) => (sel === id ? 'var(--accent)' : 'none')
  const op = (id: string) => (sel === id ? 1 : 0.75)
  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <svg viewBox="0 0 380 320" style={{ width: '100%' }}>
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('membrana')}>
          <ellipse cx={190} cy={160} rx={170} ry={140} fill="#c9c3e6" stroke={sel === 'membrana' ? 'var(--accent)' : '#6b5aa8'} strokeWidth={sel === 'membrana' ? 5 : 3} />
        </g>
        {/* RER */}
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('rer')} opacity={op('rer')}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${45 + i * 6} ${95 + i * 15} q 20 -14 40 0 t 40 0`} fill="none" stroke={sel === 'rer' ? 'var(--accent)' : '#4f5fbf'} strokeWidth={4} strokeLinecap="round" />
          ))}
          {[0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => <circle key={`${i}-${j}`} cx={51 + i * 6 + j * 20} cy={89 + i * 15 + (j % 2) * 6} r={2.2} fill="#2c3b9a" />))}
        </g>
        {/* ribosomas libres */}
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('ribosomas')} opacity={op('ribosomas')}>
          {Array.from({ length: 40 }).map((_, i) => {
            const a = (i * 137.5 * Math.PI) / 180
            const r = 120 + (i % 5) * 7
            const x = 190 + Math.cos(a) * r
            const y = 160 + Math.sin(a) * r * 0.78
            return <circle key={i} cx={x} cy={y} r={sel === 'ribosomas' ? 3.4 : 2.4} fill={sel === 'ribosomas' ? 'var(--accent)' : '#3442a8'} />
          })}
        </g>
        {/* Golgi */}
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('golgi')} opacity={op('golgi')}>
          <ellipse cx={262} cy={110} rx={38} ry={28} fill="rgba(255,255,255,.55)" stroke={hl('golgi')} strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${236} ${98 + i * 8} q 26 ${-10} 52 0`} fill="none" stroke="#8a6aa8" strokeWidth={3.2} strokeLinecap="round" />)}
        </g>
        {/* mitocondrias */}
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('mitocondria')} opacity={op('mitocondria')}>
          {[[300, 200, 20], [110, 230, -25], [250, 260, 10]].map(([x, y, rot], i) => (
            <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={22} ry={10} fill="#e7a66b" stroke={sel === 'mitocondria' ? 'var(--accent)' : '#a8642c'} strokeWidth={sel === 'mitocondria' ? 3 : 1.5} />
              <path d={`M ${x - 14} ${y} l 5 -6 l 5 12 l 5 -12 l 5 12 l 5 -6`} fill="none" stroke="#a8642c" strokeWidth={1.3} />
            </g>
          ))}
        </g>
        {/* gránulos */}
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('granulos')} opacity={op('granulos')}>
          {[[320, 150], [330, 175], [305, 128], [96, 190], [80, 170], [150, 268], [200, 280], [278, 232]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={6} fill="#e06a5a" stroke={hl('granulos')} strokeWidth={2} />
          ))}
        </g>
        {/* núcleo */}
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('nucleo')}>
          <circle cx={180} cy={175} r={68} fill="#7d55b8" stroke={sel === 'nucleo' ? 'var(--accent)' : '#3d1f66'} strokeWidth={sel === 'nucleo' ? 5 : 2} />
        </g>
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('cromatina')} opacity={op('cromatina')}>
          {Array.from({ length: 22 }).map((_, i) => {
            const a = i * 2.4
            const r = 12 + (i % 6) * 9
            return <circle key={i} cx={180 + Math.cos(a) * r} cy={175 + Math.sin(a) * r} r={sel === 'cromatina' ? 6 : 4.5} fill={sel === 'cromatina' ? 'var(--accent)' : '#3d1f66'} opacity={0.7} />
          })}
        </g>
        <g style={{ cursor: 'pointer' }} onClick={() => setSel('nucleolo')}>
          <circle cx={200} cy={160} r={14} fill="#a9b8ee" stroke={sel === 'nucleolo' ? 'var(--accent)' : '#5060b0'} strokeWidth={sel === 'nucleolo' ? 4 : 2} />
        </g>
      </svg>
      <div>
        <div className="btn-row" style={{ marginBottom: 10 }}>
          {ORGANELLES.map((o) => <button key={o.id} className={`btn sm ${sel === o.id ? 'on' : ''}`} onClick={() => setSel(o.id)}>{o.name.split(' /')[0]}</button>)}
        </div>
        <h4 style={{ margin: '4px 0', textTransform: 'none', letterSpacing: 0, fontSize: '1.05rem', color: 'var(--text)' }}>{cur.name}</h4>
        <p style={{ margin: '0 0 8px' }}>{cur.what}</p>
        <p className="small" style={{ margin: 0, padding: '8px 12px', borderRadius: 8, background: 'var(--bg-sunken)' }}><b>En la tinción:</b> {cur.stain}</p>
        <p className="small muted" style={{ marginTop: 8 }}>Haz clic en las estructuras del dibujo o en los botones.</p>
      </div>
    </div>
  )
}

/* ───────────────────────── Química de las tinciones ───────────────────────── */

export function StainChemistry() {
  const Charge = ({ x, y, s, c }: { x: number; y: number; s: '+' | '−'; c: string }) => (
    <g>
      <circle cx={x} cy={y} r={9} fill={c} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff">{s}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 860 290" style={{ width: '100%' }}>
      {/* Panel izquierdo: colorante básico + ácidos nucleicos */}
      <rect x={10} y={10} width={410} height={270} rx={14} fill="var(--baso-soft)" />
      <text x={215} y={36} textAnchor="middle" fontSize={18} fontWeight={700} fill="var(--baso)">Colorante BÁSICO (catión, +)</text>
      <text x={215} y={58} textAnchor="middle" fontSize={14} className="svg-muted">hematoxilina · azul de metileno · azures</text>
      {/* hebra de ARN */}
      <path d="M 40 190 C 100 150, 160 230, 220 190 S 340 150, 390 190" fill="none" stroke="#5a6b8c" strokeWidth={6} />
      {[60, 120, 180, 240, 300, 360].map((x, i) => <Charge key={i} x={x} y={i % 2 ? 202 : 178} s="−" c="#5a6b8c" />)}
      <text x={215} y={240} textAnchor="middle" fontSize={14.5} className="svg-text">ARN / ADN: fosfatos con carga −</text>
      {[90, 210, 330].map((x, i) => (
        <g key={i}>
          <rect x={x - 22} y={92} width={44} height={30} rx={8} fill="var(--baso)" />
          <text x={x} y={112} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff">+</text>
          <line x1={x} y1={124} x2={x + (i - 1) * 2} y2={164} stroke="var(--baso)" strokeWidth={2} strokeDasharray="4 3" />
        </g>
      ))}
      <text x={215} y={268} textAnchor="middle" fontSize={16} fontWeight={700} fill="var(--baso)">→ AZUL / VIOLETA = «basófilo»</text>

      {/* Panel derecho: eosina + proteínas */}
      <rect x={440} y={10} width={410} height={270} rx={14} fill="var(--acido-soft)" />
      <text x={645} y={36} textAnchor="middle" fontSize={18} fontWeight={700} fill="var(--acido)">Colorante ÁCIDO (anión, −)</text>
      <text x={645} y={58} textAnchor="middle" fontSize={14} className="svg-muted">eosina</text>
      {/* proteína globular (Hb) */}
      <path d="M 520 200 C 500 150, 560 130, 600 150 C 640 120, 720 140, 730 180 C 760 210, 700 240, 650 225 C 600 245, 530 240, 520 200 Z" fill="#e6a0ac" stroke="#b33a50" strokeWidth={2} />
      {[[560, 170], [620, 150], [690, 165], [710, 205], [640, 215], [560, 210]].map(([x, y], i) => <Charge key={i} x={x} y={y} s="+" c="#b33a50" />)}
      <text x={645} y={250} textAnchor="middle" fontSize={14.5} className="svg-text">Proteínas (p. ej., hemoglobina): grupos con carga +</text>
      {[560, 645, 730].map((x, i) => (
        <g key={i}>
          <rect x={x - 22} y={78} width={44} height={30} rx={8} fill="var(--acido)" />
          <text x={x} y={98} textAnchor="middle" fontSize={15} fontWeight={800} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">−</text>
          <line x1={x} y1={110} x2={x - (i - 1) * 6} y2={142} stroke="var(--acido)" strokeWidth={2} strokeDasharray="4 3" />
        </g>
      ))}
      <text x={645} y={272} textAnchor="middle" fontSize={16} fontWeight={700} fill="var(--acido)">→ ROSA / ROJO = «acidófilo» o «eosinófilo»</text>
    </svg>
  )
}

/* ───────────────────────── Ciclo celular: normal, G0, endomitosis ───────────────────────── */

type CycleMode = 'mitosis' | 'g0' | 'endomitosis'

const PHASES = [
  { id: 'G1', a0: 0, a1: 150, color: '#7fb2e5', desc: 'G1: la célula crece y trabaja. Aquí decide si sigue con el ciclo o sale a G0.' },
  { id: 'S', a0: 150, a1: 260, color: '#e5b25f', desc: 'S (síntesis): replica su ADN → pasa de 2n a 4n de contenido de ADN.' },
  { id: 'G2', a0: 260, a1: 310, color: '#a98ad9', desc: 'G2: comprueba la copia y se prepara para dividirse.' },
  { id: 'M', a0: 310, a1: 360, color: '#e0687c', desc: 'M (mitosis + citocinesis): reparte el ADN en dos núcleos y divide el citoplasma → dos células 2n.' },
]

const MODE_TEXT: Record<CycleMode, ReactNode> = {
  mitosis: <>Ciclo normal: <b>G1 → S → G2 → M</b> → dos células hijas. El contenido de ADN sube de 2n a 4n en S y vuelve a 2n en cada hija tras M. Así se dividen los precursores (p. ej., eritroblastos basófilos).</>,
  g0: <>Desde G1 la célula puede salir del ciclo a <b>G0</b>: un estado de reposo, viva y funcional pero sin prepararse para dividirse. <b>Muchas CMHem están en G0</b>, lo que protege su ADN y evita que se "agoten".</>,
  endomitosis: <>En la <b>endomitosis</b> la célula replica el ADN (S) pero <b>no divide ni el núcleo ni la célula</b>: vuelve a G1 con el doble de ADN. Cada vuelta duplica la ploidía (2n → 4n → 8n → 16n…). Es lo que hace gigantes a los <b>megacariocitos</b> (módulo {displayNumOf(10)}).</>,
}

export function CellCycle() {
  const [mode, setMode] = useState<CycleMode>('mitosis')
  const [t, setT] = useState(0) // grados recorridos acumulados
  const [play, setPlay] = useState(true)
  useEffect(() => {
    if (!play) return
    const id = setInterval(() => setT((v) => v + 4), 40)
    return () => clearInterval(id)
  }, [play])
  useEffect(() => setT(0), [mode])

  const cx = 160, cy = 150, R = 118, rw = 38
  const arc = (a0: number, a1: number, r: number) => {
    const p = (a: number) => [cx + r * Math.cos(((a - 90) * Math.PI) / 180), cy + r * Math.sin(((a - 90) * Math.PI) / 180)]
    const [x0, y0] = p(a0)
    const [x1, y1] = p(a1)
    return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
  }

  // Posición del marcador según el modo
  let angle = t % 360
  let inG0 = false
  const lap = Math.floor(t / 360)
  if (mode === 'g0') {
    const cyc = t % 600
    if (cyc < 90) angle = cyc
    else if (cyc < 330) { angle = 90; inG0 = true }
    else angle = 90 + (cyc - 330) * (270 / 270)
  }
  if (mode === 'endomitosis' && angle > 310) angle = 310 // salta M
  const phase = inG0 ? null : PHASES.find((p) => angle >= p.a0 && angle < p.a1) ?? PHASES[0]

  // Contenido de ADN (en múltiplos de n)
  const dnaAt = (deg: number, l: number) => {
    const inS = deg >= 150 && deg < 260 ? (deg - 150) / 110 : deg >= 260 ? 1 : 0
    if (mode === 'endomitosis') {
      const base = 2 * 2 ** Math.min(l, 5)
      return base * (1 + inS)
    }
    return 2 * (1 + inS)
  }
  const dna = mode === 'endomitosis' ? dnaAt(angle, lap) : dnaAt(angle, 0)
  const mp = [cx + R * Math.cos(((angle - 90) * Math.PI) / 180), cy + R * Math.sin(((angle - 90) * Math.PI) / 180)]
  const g0x = cx + 210, g0y = cy - 10

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg">
          <button className={mode === 'mitosis' ? 'on' : ''} onClick={() => setMode('mitosis')}>Ciclo con mitosis</button>
          <button className={mode === 'g0' ? 'on' : ''} onClick={() => setMode('g0')}>Salida a G0</button>
          <button className={mode === 'endomitosis' ? 'on' : ''} onClick={() => setMode('endomitosis')}>Endomitosis</button>
        </div>
        <button className="btn sm" onClick={() => setPlay((p) => !p)}>{play ? <Pause size={14} /> : <Play size={14} />} {play ? 'Pausa' : 'Reanudar'}</button>
      </div>
      <div className="grid-2" style={{ alignItems: 'center' }}>
        <svg viewBox="0 0 430 300" style={{ width: '100%' }}>
          {PHASES.map((p) => {
            const skip = mode === 'endomitosis' && p.id === 'M'
            return (
              <g key={p.id}>
                <path d={arc(p.a0 + 1, p.a1 - 1, R)} stroke={p.color} strokeWidth={rw} fill="none" opacity={skip ? 0.18 : phase?.id === p.id ? 1 : 0.6} />
                {(() => {
                  const mid = (p.a0 + p.a1) / 2
                  const x = cx + (R + 0) * Math.cos(((mid - 90) * Math.PI) / 180)
                  const y = cy + (R + 0) * Math.sin(((mid - 90) * Math.PI) / 180)
                  return <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#fff" stroke="rgba(0,0,0,.45)" strokeWidth={3.5} paintOrder="stroke" style={{ textDecoration: skip ? 'line-through' : undefined }}>{p.id}</text>
                })()}
              </g>
            )
          })}
          {mode === 'endomitosis' && <path d={`M ${cx + (R - 30) * Math.cos(((300 - 90) * Math.PI) / 180)} ${cy + (R - 30) * Math.sin(((300 - 90) * Math.PI) / 180)} Q ${cx - 30} ${cy - 40} ${cx + (R - 30) * Math.cos(((-90 + 6) * Math.PI) / 180)} ${cy + (R - 30) * Math.sin(((-90 + 6) * Math.PI) / 180)}`} fill="none" stroke="var(--l-meg)" strokeWidth={2.5} strokeDasharray="6 4" className="flow" />}
          {/* G0 */}
          <g opacity={mode === 'g0' ? 1 : 0.3}>
            <path d={`M ${cx + R * Math.cos(0)} ${cy + R * Math.sin(0) - 4} Q ${cx + 170} ${cy - 50} ${g0x - 34} ${g0y}`} fill="none" stroke="var(--text-3)" strokeWidth={2} strokeDasharray="5 4" />
            <circle cx={g0x} cy={g0y} r={32} fill="var(--bg-sunken)" stroke="var(--text-3)" strokeWidth={2} />
            <text x={g0x} y={g0y + 7} textAnchor="middle" fontSize={19} fontWeight={800} className="svg-text">G0</text>
            <text x={g0x} y={g0y + 52} textAnchor="middle" fontSize={13} className="svg-muted">reposo</text>
          </g>
          {/* marcador */}
          {inG0 ? <circle cx={g0x} cy={g0y - 46} r={9} fill="var(--accent)" className="pulse" /> : <circle cx={mp[0]} cy={mp[1]} r={10} fill="var(--accent)" stroke="#fff" strokeWidth={2.5} />}
          <text x={cx} y={cy - 8} textAnchor="middle" fontSize={14.5} className="svg-muted">contenido de ADN</text>
          <text x={cx} y={cy + 24} textAnchor="middle" fontSize={32} fontWeight={800} className="svg-text" fontFamily="var(--font-mono)">{dna.toFixed(dna % 1 ? 1 : 0)}n</text>
          {mode === 'endomitosis' && <text x={cx} y={cy + 46} textAnchor="middle" fontSize={13} fill="var(--l-meg)">ronda {Math.min(lap, 5) + 1}</text>}
        </svg>
        <div>
          <p style={{ marginTop: 0 }}>{MODE_TEXT[mode]}</p>
          <p className="small" style={{ padding: '8px 12px', borderRadius: 8, background: 'var(--bg-sunken)', minHeight: 56 }}>
            {inG0 ? <><b>G0:</b> la célula está fuera del ciclo; puede volver a G1 si recibe la señal adecuada.</> : phase ? <><b>Ahora:</b> {phase.desc}</> : null}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── Apoptosis paso a paso ───────────────────────── */

const APO_STEPS = [
  { t: 'Célula normal', d: 'Núcleo con cromatina normal, membrana íntegra.' },
  { t: 'Condensación', d: 'La célula se encoge y la cromatina se condensa (picnosis): el núcleo se vuelve pequeño y oscuro. Se activan las caspasas (p. ej., caspasa 3).' },
  { t: 'Fragmentación', d: 'El núcleo se fragmenta (cariorrexis) y la membrana forma "burbujas".' },
  { t: 'Cuerpos apoptóticos', d: 'La célula se divide en fragmentos rodeados de membrana, sin derramar su contenido → no hay inflamación.' },
  { t: 'Fagocitosis', d: 'Un macrófago engulle los cuerpos apoptóticos. Limpio y silencioso.' },
]

export function ApoptosisStrip() {
  const [s, setS] = useState(0)
  const W = 760, H = 170
  const x = (i: number) => 80 + i * 150
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {APO_STEPS.map((st, i) => {
          const on = i <= s
          const cx = x(i), cy = 70
          return (
            <g key={i} opacity={on ? 1 : 0.35} style={{ cursor: 'pointer' }} onClick={() => setS(i)}>
              {i === 0 && <CellGlyph spec={{ cyto: 0.35, nucleus: { shape: 'round', r: 0.55, density: 0.4, nucleoli: 1 } }} cx={cx} cy={cy} r={40} seed={2} />}
              {i === 1 && <CellGlyph spec={{ cyto: 0.6, nucleus: { shape: 'pyknotic', r: 0.4, density: 1 } }} cx={cx} cy={cy} r={31} seed={3} />}
              {i === 2 && (
                <g>
                  <path d={`M ${cx - 30} ${cy} q 6 -34 30 -32 q 30 -4 32 26 q 6 30 -30 34 q -36 4 -32 -28 z`} fill="rgb(190,140,170)" stroke="rgba(60,30,80,.35)" />
                  {[[-10, -8], [8, -4], [-2, 10], [12, 12]].map(([dx, dy], k) => <circle key={k} cx={cx + dx} cy={cy + dy} r={6} fill="rgb(52,22,96)" />)}
                  {[[-30, -20], [28, -24], [30, 20]].map(([dx, dy], k) => <circle key={'b' + k} cx={cx + dx} cy={cy + dy} r={7} fill="rgb(190,140,170)" stroke="rgba(60,30,80,.35)" />)}
                </g>
              )}
              {i === 3 && [[-22, -14, 14], [10, -22, 12], [18, 12, 15], [-14, 18, 11], [0, 0, 9]].map(([dx, dy, r], k) => (
                <g key={k}><circle cx={cx + dx} cy={cy + dy} r={r} fill="rgb(200,150,178)" stroke="rgba(60,30,80,.4)" />{k % 2 === 0 && <circle cx={cx + dx} cy={cy + dy} r={r * 0.4} fill="rgb(52,22,96)" />}</g>
              ))}
              {i === 4 && (
                <g>
                  <CellGlyph spec={{ cyto: 0.4, cytoColor: '#c8c3dc', shape: 'macrophage', nucleus: { shape: 'oval', r: 0.32, density: 0.45, dx: -0.3 } }} cx={cx} cy={cy} r={44} seed={8} />
                  <circle cx={cx + 14} cy={cy - 4} r={9} fill="rgb(200,150,178)" stroke="rgba(60,30,80,.4)" />
                  <circle cx={cx + 18} cy={cy + 14} r={7} fill="rgb(200,150,178)" stroke="rgba(60,30,80,.4)" />
                </g>
              )}
              <text x={cx} y={145} textAnchor="middle" fontSize={13.5} fontWeight={i === s ? 700 : 400} className="svg-text">{i + 1}. {st.t}</text>
              {i < APO_STEPS.length - 1 && <text x={cx + 75} y={cy + 5} textAnchor="middle" fontSize={18} className="svg-muted">→</text>}
            </g>
          )
        })}
      </svg>
      <div className="btn-row">
        <input type="range" min={0} max={APO_STEPS.length - 1} value={s} onChange={(e) => setS(+e.target.value)} style={{ flex: 1 }} aria-label="Paso de la apoptosis" />
      </div>
      <p style={{ marginTop: 8 }}><b>{APO_STEPS[s].t}.</b> {APO_STEPS[s].d}</p>
    </div>
  )
}

/* ───────────────────────── Citocinas: emisor → receptor (pub/sub) ───────────────────────── */

const SIGNALS = [
  { id: 'EPO', color: '#b47d10', from: 'Riñón (dato extra)', targets: ['ery'] },
  { id: 'G-CSF', color: '#2f9e6a', from: 'Macrófagos, endotelio…', targets: ['gran'] },
  { id: 'TPO', color: '#8b54c9', from: 'Hígado (dato extra)', targets: ['meg', 'ery', 'stem'] },
  { id: 'M-CSF', color: '#1f9e89', from: 'Estroma, endotelio…', targets: ['mono'] },
] as const

const RECEIVERS = [
  { id: 'stem', name: 'Célula madre', cell: 'cmhem', rec: ['TPO'] },
  { id: 'ery', name: 'Progenitor eritroide', cell: 'proeritroblasto', rec: ['EPO', 'TPO'] },
  { id: 'gran', name: 'Progenitor granulocítico', cell: 'mieloblasto', rec: ['G-CSF'] },
  { id: 'mono', name: 'Progenitor monocítico', cell: 'monoblasto', rec: ['M-CSF'] },
  { id: 'meg', name: 'Megacarioblasto', cell: 'megacarioblasto', rec: ['TPO'] },
]

export function CytokineSignal() {
  const [sig, setSig] = useState<(typeof SIGNALS)[number]['id']>('EPO')
  const s = SIGNALS.find((x) => x.id === sig)!
  const W = 860, H = 250, cy = 95
  const rx = (i: number) => 370 + i * 112
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <span className="small muted">Elige la señal (el «evento») que se emite:</span>
        {SIGNALS.map((x) => <button key={x.id} className={`btn sm ${sig === x.id ? 'on' : ''}`} onClick={() => setSig(x.id)}>{x.id}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <CellGlyph spec={{ cyto: 0.4, cytoColor: '#d7d1e6', nucleus: { shape: 'oval', r: 0.45, density: 0.5 } }} cx={95} cy={cy} r={58} seed={4} />
        <text x={95} y={cy + 82} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">Célula emisora</text>
        <text x={95} y={cy + 100} textAnchor="middle" fontSize={13} className="svg-muted">{s.from}</text>
        {Array.from({ length: 14 }).map((_, i) => {
          const tx = 175 + (i % 7) * 24 + (i > 6 ? 12 : 0)
          const ty = cy - 22 + (i > 6 ? 44 : 0) + (i % 3) * 6
          return <circle key={i} cx={tx} cy={ty} r={6} fill={s.color} className="pulse" style={{ animationDelay: `${i * 0.1}s` }} />
        })}
        <text x={245} y={cy - 40} textAnchor="middle" fontSize={16} fontWeight={800} fill={s.color}>{s.id}</text>
        <text x={245} y={cy + 52} textAnchor="middle" fontSize={13} className="svg-muted">difunde por el líquido</text>
        {RECEIVERS.map((r, i) => {
          const responds = (r.rec as readonly string[]).includes(sig)
          const x = rx(i)
          const words = r.name.split(' ')
          return (
            <g key={r.id}>
              <g opacity={responds ? 1 : 0.35}>
                <CellGlyph spec={CELLS[r.cell].spec} cx={x} cy={cy} r={38} seed={i + 2} highlight={responds} />
              </g>
              {r.rec.map((rc, k) => {
                const sc = SIGNALS.find((q) => q.id === rc)!
                const a = Math.PI + (k - (r.rec.length - 1) / 2) * 0.55
                const px = x + 40 * Math.cos(a), py = cy + 40 * Math.sin(a)
                const ox = px + 9 * Math.cos(a), oy = py + 9 * Math.sin(a)
                return (
                  <path key={rc} d={`M ${px} ${py} L ${ox} ${oy} M ${ox + 7 * Math.cos(a + 1.3)} ${oy + 7 * Math.sin(a + 1.3)} L ${ox} ${oy} L ${ox + 7 * Math.cos(a - 1.3)} ${oy + 7 * Math.sin(a - 1.3)}`}
                    stroke={sc.color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                )
              })}
              <text x={x} y={cy + 62} textAnchor="middle" fontSize={13.5} className="svg-text" fontWeight={responds ? 700 : 400}>{words[0]}</text>
              <text x={x} y={cy + 79} textAnchor="middle" fontSize={13.5} className="svg-text" fontWeight={responds ? 700 : 400}>{words.slice(1).join(' ')}</text>
              <text x={x} y={cy + 102} textAnchor="middle" fontSize={13} fill={responds ? 'var(--ok)' : 'var(--text-3)'} fontWeight={responds ? 700 : 400}>{responds ? '✓ responde' : 'sin receptor'}</text>
              <text x={x} y={cy + 120} textAnchor="middle" fontSize={11.5} className="svg-muted">rec.: {r.rec.join(', ')}</text>
            </g>
          )
        })}
      </svg>
      <p className="small muted" style={{ margin: 0 }}>Las pequeñas «antenas» de colores en el borde izquierdo de cada célula son sus receptores (color = citocina que reconocen). Solo responden las células que tienen el receptor de la señal emitida. Detalle completo de cada citocina en el módulo 5.</p>
    </div>
  )
}

/* ───────────────────────── Descomponedor de palabras ───────────────────────── */

export const ROOTS: Record<string, string> = {
  hemato: 'sangre', hemo: 'sangre', poyesis: 'formación, producción', poyetina: 'que produce (hormona)',
  eritro: 'rojo', leuco: 'blanco', trombo: 'coágulo', mielo: 'médula (aquí: línea mieloide)', linfo: 'linfa',
  blasto: 'germen, célula inmadura', cito: 'célula', pro: 'antes de', meta: 'después de, más allá',
  mega: 'grande', cario: 'núcleo', picno: 'denso, compacto', orto: 'recto, correcto', poli: 'muchos',
  cromato: 'color', cromo: 'color', filo: 'que ama, afín a', baso: 'base (colorante básico)', eos: 'aurora → eosina (colorante rosa)',
  granulo: 'gránulo', mono: 'uno (un núcleo no segmentado)', normo: 'normal', reticulo: 'red pequeña', plaq: 'placa',
  endo: 'dentro', mitosis: 'hilo (división nuclear)', apo: 'lejos de', ptosis: 'caída', angio: 'vaso',
}

const WORDS: { w: string; parts: string[]; meaning: string }[] = [
  { w: 'Hematopoyesis', parts: ['hemato', 'poyesis'], meaning: 'formación de la sangre' },
  { w: 'Eritropoyesis', parts: ['eritro', 'poyesis'], meaning: 'formación de glóbulos rojos' },
  { w: 'Eritropoyetina', parts: ['eritro', 'poyetina'], meaning: 'hormona que hace producir glóbulos rojos (EPO)' },
  { w: 'Proeritroblasto', parts: ['pro', 'eritro', 'blasto'], meaning: 'célula germinal (inmadura) que precede a los eritroblastos' },
  { w: 'Normoblasto', parts: ['normo', 'blasto'], meaning: 'eritroblasto «normal» (ortocromático)' },
  { w: 'Reticulocito', parts: ['reticulo', 'cito'], meaning: 'célula con una «redecilla» (ribosomas residuales teñidos)' },
  { w: 'Policromatófilo', parts: ['poli', 'cromato', 'filo'], meaning: 'afín a muchos colores' },
  { w: 'Ortocromático', parts: ['orto', 'cromo'], meaning: 'de color correcto (el del eritrocito)' },
  { w: 'Picnótico', parts: ['picno'], meaning: 'núcleo denso, compacto' },
  { w: 'Leucopoyesis', parts: ['leuco', 'poyesis'], meaning: 'formación de glóbulos blancos' },
  { w: 'Granulocito', parts: ['granulo', 'cito'], meaning: 'célula con gránulos' },
  { w: 'Basófilo', parts: ['baso', 'filo'], meaning: 'afín al colorante básico (azul)' },
  { w: 'Eosinófilo', parts: ['eos', 'filo'], meaning: 'afín a la eosina (rosa)' },
  { w: 'Mieloblasto', parts: ['mielo', 'blasto'], meaning: 'célula inmadura de la línea mieloide (granulocítica)' },
  { w: 'Metamielocito', parts: ['meta', 'mielo', 'cito'], meaning: 'célula posterior al mielocito' },
  { w: 'Monocito', parts: ['mono', 'cito'], meaning: 'célula de un solo núcleo, no segmentado' },
  { w: 'Linfopoyesis', parts: ['linfo', 'poyesis'], meaning: 'formación de linfocitos' },
  { w: 'Trombopoyesis', parts: ['trombo', 'poyesis'], meaning: 'formación de plaquetas (trombocitos)' },
  { w: 'Megacarioblasto', parts: ['mega', 'cario', 'blasto'], meaning: 'célula inmadura de núcleo grande' },
  { w: 'Megacariocito', parts: ['mega', 'cario', 'cito'], meaning: 'célula de núcleo gigante' },
  { w: 'Endomitosis', parts: ['endo', 'mitosis'], meaning: 'mitosis «hacia dentro»: replica el ADN sin dividirse' },
  { w: 'Apoptosis', parts: ['apo', 'ptosis'], meaning: '«caída» (como las hojas de un árbol): muerte programada' },
  { w: 'Hemangioblasto', parts: ['hemo', 'angio', 'blasto'], meaning: 'célula inmadura que origina sangre y vasos' },
]

const PART_COLORS = ['var(--l-ery)', 'var(--l-lymph)', 'var(--l-mono)', 'var(--l-meg)']

export function WordDecomposer() {
  const [i, setI] = useState(3)
  const w = WORDS[i]
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 14 }}>
        {WORDS.map((x, k) => <button key={x.w} className={`btn sm ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>{x.w}</button>)}
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '1.9rem', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-.01em' }}>
          {w.parts.map((p, k) => <span key={k} style={{ color: PART_COLORS[k % 4] }}>{p}{k < w.parts.length - 1 ? '·' : ''}</span>)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
          {w.parts.map((p, k) => (
            <div key={k} className="card" style={{ borderTop: `3px solid ${PART_COLORS[k % 4]}`, minWidth: 150 }}>
              <b className="mono">{p}-</b>
              <p>{ROOTS[p]}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 12 }}><b>{w.w}</b> = {w.meaning}.</p>
      </div>
    </div>
  )
}
