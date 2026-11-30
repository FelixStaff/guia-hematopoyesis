// Diagramas del módulo «Sistema inmunitario» (4/4): selección clonal y cinética de anticuerpos, estructura de las Ig,
// las dos vías de presentación (MHC I y MHC II) y activación del linfocito B.

import { useMemo, useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

const DARK = '#1d2433'

/* ───────────────────────── utilidades ───────────────────────── */

/** Interpolación lineal en una lista de puntos (x creciente). Fuera del rango devuelve el extremo. */
function interp(pts: [number, number][], x: number) {
  if (x <= pts[0][0]) return pts[0][1]
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[i + 1]
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return pts[pts.length - 1][1]
}
/** Suma de contribuciones dadas en log10 (0 = nada) → log10 del total. */
const logSum = (...v: number[]) => Math.log10(1 + v.reduce((a, b) => a + (Math.pow(10, b) - 1), 0))

/* ───────────────────────── 1 · Selección clonal y cinética ───────────────────────── */

type Shape = 'tri' | 'sq' | 'circ' | 'star' | 'dia' | 'hex' | 'cross' | 'pent'
const SHAPE_COLOR: Record<Shape, string> = { tri: '#c0392b', sq: '#2f6fb7', circ: '#2f8a4e', star: '#b7791f', dia: '#8b54c9', hex: '#16806e', cross: '#a33b52', pent: '#5b6b8a' }
const ANTIGENS: { id: Shape; label: string }[] = [
  { id: 'tri', label: 'Antígeno ▲' }, { id: 'star', label: 'Antígeno ★' }, { id: 'hex', label: 'Antígeno ⬢' }, { id: 'sq', label: 'Antígeno ■' },
]

function ShapeIcon({ s, x, y, r, fill }: { s: Shape; x: number; y: number; r: number; fill?: string }) {
  const c = fill ?? SHAPE_COLOR[s]
  const poly = (n: number, rot = -Math.PI / 2, k = 1) =>
    Array.from({ length: n }, (_, i) => { const a = rot + (i * 2 * Math.PI) / n; return `${x + r * k * Math.cos(a)},${y + r * k * Math.sin(a)}` }).join(' ')
  switch (s) {
    case 'tri': return <polygon points={poly(3)} fill={c} />
    case 'sq': return <rect x={x - r * 0.8} y={y - r * 0.8} width={r * 1.6} height={r * 1.6} fill={c} />
    case 'circ': return <circle cx={x} cy={y} r={r * 0.85} fill={c} />
    case 'dia': return <polygon points={poly(4, -Math.PI / 2)} fill={c} />
    case 'hex': return <polygon points={poly(6, 0)} fill={c} />
    case 'pent': return <polygon points={poly(5)} fill={c} />
    case 'cross': return <path d={`M${x - r * 0.3} ${y - r}h${r * 0.6}v${r * 0.7}h${r * 0.7}v${r * 0.6}h${-r * 0.7}v${r * 0.7}h${-r * 0.6}v${-r * 0.7}h${-r * 0.7}v${-r * 0.6}h${r * 0.7}z`} fill={c} />
    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.45 : r; return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}` }).join(' ')
      return <polygon points={pts} fill={c} />
    }
  }
}

// Repertorio: 16 clones vírgenes con receptores distintos (dos con la misma forma = respuesta policlonal).
const REPERTOIRE: Shape[] = ['circ', 'tri', 'sq', 'hex', 'dia', 'star', 'cross', 'pent', 'sq', 'pent', 'tri', 'circ', 'dia', 'cross', 'hex', 'star']

export function ClonalSelectionSim() {
  const [ag, setAg] = useState<Shape>('tri')
  const [day, setDay] = useState(9)
  const [second, setSecond] = useState(true)
  const [d2, setD2] = useState(40)
  const XMAX = 100

  const curves = useMemo(() => {
    const D = d2
    const igmP: [number, number][] = [[0, 0], [4, 0], [7, 1.4], [10, 2.3], [14, 2.0], [25, 0.6], [45, 0.1], [100, 0]]
    const iggP: [number, number][] = [[0, 0], [6, 0], [10, 1.1], [15, 2.0], [21, 1.9], [40, 1.3], [100, 0.8]]
    const igmS: [number, number][] = [[D, 0], [D + 2, 0], [D + 5, 1.5], [D + 9, 1.1], [D + 20, 0.2], [D + 40, 0]]
    const iggS: [number, number][] = [[D, 0], [D + 2, 0], [D + 5, 2.8], [D + 9, 3.9], [D + 25, 3.6], [D + 60, 3.1]]
    const cloneP: [number, number][] = [[0, 0], [1, 0], [8, 4], [14, 3], [30, 2], [100, 2]]
    const cloneS: [number, number][] = [[D, 0], [D + 1, 0], [D + 6, 4.8], [D + 14, 3.6], [D + 40, 3], [D + 70, 3]]
    const f = (x: number) => {
      const s = second && x >= D
      return {
        igm: logSum(interp(igmP, x), s ? interp(igmS, x) : 0),
        igg: logSum(interp(iggP, x), s ? interp(iggS, x) : 0),
        clone: s ? Math.max(interp(cloneP, x), logSum(interp(cloneP, x), interp(cloneS, x))) : interp(cloneP, x),
      }
    }
    const xs = Array.from({ length: 201 }, (_, i) => (i * XMAX) / 200)
    return { f, xs }
  }, [d2, second])

  const now = curves.f(day)
  const afterSecond = second && day >= d2
  const sinceLast = afterSecond ? day - d2 : day
  // Fracción de memoria dentro del clon: baja en el pico efector y sube al contraerse.
  const memFrac = Math.max(0.08, Math.min(0.9, (sinceLast - (afterSecond ? 6 : 8)) / 18))
  const nIcons = Math.max(1, Math.min(40, Math.round(1 + now.clone * 8)))

  // Gráfico
  const W = 760, H = 250, L = 52, Rm = 16, T = 16, B = 40
  const xp = (x: number) => L + (x / XMAX) * (W - L - Rm)
  const yp = (v: number) => H - B - (v / 4.5) * (H - T - B)
  const line = (k: 'igm' | 'igg') => curves.xs.map((x, i) => `${i ? 'L' : 'M'}${xp(x).toFixed(1)} ${yp(curves.f(x)[k]).toFixed(1)}`).join('')

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg" role="group" aria-label="Antígeno">
          {ANTIGENS.map((a) => <button key={a.id} className={ag === a.id ? 'on' : ''} onClick={() => setAg(a.id)}>{a.label}</button>)}
        </div>
        <label className="small" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <input type="checkbox" checked={second} onChange={(e) => setSecond(e.target.checked)} /> Segunda exposición al mismo antígeno
        </label>
      </div>
      <svg viewBox="0 0 760 230" style={{ width: '100%', maxHeight: 280 }} role="img" aria-label="Repertorio de linfocitos y expansión clonal">
        <text x={10} y={18} fontSize={12.5} className="svg-text" fontWeight={700}>Repertorio de linfocitos vírgenes (cada uno con un receptor distinto)</text>
        {REPERTOIRE.map((s, i) => {
          const x = 40 + (i % 8) * 44
          const y = 52 + Math.floor(i / 8) * 58
          const match = s === ag && day > 0
          return (
            <g key={i} opacity={day > 0 && !match ? 0.35 : 1}>
              <CellGlyph spec={CELLS['linfocito-b'].spec} cx={x} cy={y + 8} r={15} seed={i + 1} highlight={match} />
              <ShapeIcon s={s} x={x} y={y - 13} r={7} />
            </g>
          )
        })}
        <ShapeIcon s={ag} x={14} y={180} r={9} />
        <text x={28} y={185} fontSize={12} className="svg-text">{day > 0 ? 'El antígeno «elige» los clones cuyo receptor encaja (selección)' : 'Día 0: aún no hay antígeno'}</text>
        <text x={28} y={203} fontSize={11.5} className="svg-muted">Los demás clones no cambian: el antígeno no «enseña»</text>
        <text x={28} y={218} fontSize={11.5} className="svg-muted">nada, solo selecciona lo que ya existía.</text>

        {/* clon expandido */}
        <rect x={400} y={26} width={350} height={196} rx={12} fill="var(--bg-sunken)" stroke="var(--border)" />
        <text x={575} y={46} fontSize={12.5} textAnchor="middle" className="svg-text" fontWeight={700}>Clon seleccionado el día {day}</text>
        {Array.from({ length: nIcons }).map((_, i) => {
          const x = 425 + (i % 10) * 32
          const y = 74 + Math.floor(i / 10) * 32
          const mem = i < Math.round(nIcons * memFrac)
          return mem
            ? <CellGlyph key={i} spec={CELLS['linfocito-b'].spec} cx={x} cy={y} r={11} seed={i + 30} />
            : <CellGlyph key={i} spec={CELLS['celula-plasmatica'].spec} cx={x} cy={y} r={12} seed={i + 30} />
        })}
        <text x={575} y={200} fontSize={12} textAnchor="middle" className="svg-text">
          tamaño ≈ {Math.round(Math.pow(10, now.clone)).toLocaleString('es-ES', { maximumSignificantDigits: 2 })} × el inicial · {Math.round(memFrac * 100)} % memoria
        </text>
        <text x={575} y={215} fontSize={11} textAnchor="middle" className="svg-muted">células plasmáticas (efectoras) · linfocitos de memoria (pequeños)</text>
      </svg>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxHeight: 300 }} role="img" aria-label="Cinética de anticuerpos">
        {[0, 1, 2, 3, 4].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - Rm} y1={yp(v)} y2={yp(v)} stroke="var(--border)" />
            <text x={L - 6} y={yp(v) + 4} fontSize={11} textAnchor="end" className="svg-muted">{v === 0 ? '1' : `10${['', '¹', '²', '³', '⁴'][v]}`}</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map((d) => <text key={d} x={xp(d)} y={H - B + 16} fontSize={11} textAnchor="middle" className="svg-muted">{d}</text>)}
        <text x={(L + W) / 2} y={H - 6} fontSize={11.5} textAnchor="middle" className="svg-muted">días</text>
        <text x={14} y={H / 2} fontSize={11.5} textAnchor="middle" className="svg-muted" transform={`rotate(-90 14 ${H / 2})`}>título (log, relativo)</text>
        {/* exposiciones */}
        <line x1={xp(0)} x2={xp(0)} y1={T} y2={H - B} stroke="var(--text-3)" strokeDasharray="4 3" />
        <text x={xp(0) + 4} y={T + 10} fontSize={11} className="svg-text">1.ª exposición</text>
        {second && <>
          <line x1={xp(d2)} x2={xp(d2)} y1={T} y2={H - B} stroke="var(--text-3)" strokeDasharray="4 3" />
          <text x={xp(d2) + 4} y={T + 10} fontSize={11} className="svg-text">2.ª exposición</text>
        </>}
        <path d={line('igm')} fill="none" stroke="#e08a00" strokeWidth={2.5} />
        <path d={line('igg')} fill="none" stroke="#2f6fb7" strokeWidth={2.5} />
        {/* cursor del día */}
        <line x1={xp(day)} x2={xp(day)} y1={T} y2={H - B} stroke="var(--accent)" strokeWidth={1.5} />
        <circle cx={xp(day)} cy={yp(now.igm)} r={4} fill="#e08a00" />
        <circle cx={xp(day)} cy={yp(now.igg)} r={4} fill="#2f6fb7" />
        <g fontSize={11.5}>
          <rect x={W - 170} y={T + 18} width={12} height={4} fill="#e08a00" /><text x={W - 152} y={T + 24} className="svg-text">IgM</text>
          <rect x={W - 110} y={T + 18} width={12} height={4} fill="#2f6fb7" /><text x={W - 92} y={T + 24} className="svg-text">IgG</text>
        </g>
      </svg>
      <div className="range-row">
        <label htmlFor="cs-day">Día</label>
        <input id="cs-day" type="range" min={0} max={XMAX} step={1} value={day} onChange={(e) => setDay(+e.target.value)} />
        <output>{day}</output>
      </div>
      {second && (
        <div className="range-row">
          <label htmlFor="cs-d2">2.ª exposición (día)</label>
          <input id="cs-d2" type="range" min={25} max={55} step={1} value={d2} onChange={(e) => setD2(+e.target.value)} />
          <output>{d2}</output>
        </div>
      )}
      <p className="muted small" style={{ marginTop: 6 }}>
        Modelo cualitativo (curvas por puntos, no ajustadas a datos): en la respuesta primaria hay un retraso de días, predomina primero la IgM y el pico es bajo;
        en la secundaria, las células de memoria responden en menos tiempo, con un pico mucho mayor y casi solo de IgG (cambio de clase ya hecho).
      </p>
    </div>
  )
}

/* ───────────────────────── 2 · Estructura y clases de inmunoglobulinas ───────────────────────── */

type IgClass = 'IgG' | 'IgM' | 'IgA' | 'IgE' | 'IgD'

const HEAVY = '#2f6fb7'
const HEAVY_V = '#8fb6ea'
const LIGHT = '#e08a00'
const LIGHT_V = '#f6c77a'

/** Monómero de Ig con la bisagra en (x, y); `rot` en grados (0 = Fc hacia abajo). */
function IgMono({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  const w = 7
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinecap="round">
      {/* Fc: dos cadenas pesadas */}
      <line x1={-5} y1={0} x2={-5} y2={58} stroke={HEAVY} strokeWidth={w} />
      <line x1={5} y1={0} x2={5} y2={58} stroke={HEAVY} strokeWidth={w} />
      {/* brazos Fab: pesadas (constante → variable) */}
      <line x1={-5} y1={0} x2={-26} y2={-28} stroke={HEAVY} strokeWidth={w} />
      <line x1={-26} y1={-28} x2={-42} y2={-50} stroke={HEAVY_V} strokeWidth={w} />
      <line x1={5} y1={0} x2={26} y2={-28} stroke={HEAVY} strokeWidth={w} />
      <line x1={26} y1={-28} x2={42} y2={-50} stroke={HEAVY_V} strokeWidth={w} />
      {/* ligeras */}
      <line x1={-20} y1={-6} x2={-37} y2={-30} stroke={LIGHT} strokeWidth={w} />
      <line x1={-37} y1={-30} x2={-53} y2={-51} stroke={LIGHT_V} strokeWidth={w} />
      <line x1={20} y1={-6} x2={37} y2={-30} stroke={LIGHT} strokeWidth={w} />
      <line x1={37} y1={-30} x2={53} y2={-51} stroke={LIGHT_V} strokeWidth={w} />
      {/* puentes disulfuro */}
      <line x1={-5} y1={6} x2={5} y2={6} stroke="#333" strokeWidth={1.5} />
      <line x1={-12} y1={-9} x2={-19} y2={-5} stroke="#333" strokeWidth={1.5} />
      <line x1={12} y1={-9} x2={19} y2={-5} stroke="#333" strokeWidth={1.5} />
    </g>
  )
}

const IG_DATA: Record<IgClass, { form: string; serum: string; half: string; placenta: string; complement: string; role: ReactNode }> = {
  IgG: { form: 'Monómero (4 subclases: IgG1–4)', serum: '≈ 13,5 mg/mL (≈ 3/4 de la Ig sérica)', half: '≈ 21 días (IgG3: ≈ 7)', placenta: 'Sí (receptor FcRn)', complement: 'Sí (IgG1 e IgG3)',
    role: <>La más abundante en la sangre y en los tejidos y la <b>principal de la respuesta secundaria</b>. Neutraliza, <b>opsoniza</b> (los fagocitos tienen receptores Fcγ), activa el complemento y dirige la ADCC de las NK. Al atravesar la placenta protege al feto y al recién nacido.</> },
  IgM: { form: 'Pentámero (+ cadena J); monómero en la membrana del B', serum: '≈ 1,5 mg/mL', half: '≈ 10 días', placenta: 'No', complement: 'Sí: el mejor activador de la vía clásica',
    role: <>La <b>primera</b> en la respuesta primaria (no requiere cambio de clase). Con 10 sitios de unión tiene gran <b>avidez</b> aunque cada sitio tenga baja afinidad: aglutina y activa el complemento con una sola molécula. Como monómero de membrana forma el BCR de los B vírgenes. Las isohemaglutininas anti-A y anti-B son sobre todo IgM.</> },
  IgA: { form: 'Monómero en el suero; dímero (+ J + componente secretor) en las secreciones', serum: '≈ 3,5 mg/mL en el suero', half: '≈ 6 días', placenta: 'No', complement: 'Poco',
    role: <>La Ig de las <b>mucosas</b>: el epitelio la transporta a la luz (receptor poli-Ig, que queda unido como componente secretor) y allí <b>neutraliza</b> microbios y toxinas antes de que entren. Está en la saliva, las lágrimas y la leche materna. Contando lo que se secreta en las mucosas, es la Ig que más se produce al día.</> },
  IgE: { form: 'Monómero', serum: 'Trazas (≈ 0,00005 mg/mL)', half: '≈ 2 días libre; semanas unida a su receptor', placenta: 'No', complement: 'No',
    role: <>Casi toda está unida al receptor de alta afinidad <b>FcεRI</b> de mastocitos y basófilos, «armándolos». Cuando el antígeno une dos IgE vecinas, la célula desgranula: defensa contra <b>helmintos</b> y base de la <b>alergia</b>.</> },
  IgD: { form: 'Monómero, sobre todo de membrana', serum: '≈ 0,03 mg/mL', half: '≈ 3 días', placenta: 'No', complement: 'No',
    role: <>Junto con la IgM forma el <b>BCR</b> de los linfocitos B vírgenes maduros (ambas con la misma región variable, por corte y empalme alternativo). La función de la IgD secretada se conoce poco.</> },
}

type IgPart = 'fab' | 'fc' | 'v' | 'bisagra' | 'pesada' | 'ligera'
const PART_INFO: Record<IgPart, ReactNode> = {
  fab: <><b>Fab</b> (fragmento de unión al antígeno): cada brazo, formado por una cadena ligera completa y la mitad de una pesada. Hay <b>dos sitios idénticos</b> de unión por monómero.</>,
  fc: <><b>Fc</b> (fragmento cristalizable): el tallo, formado por las regiones constantes de las dos pesadas. Es la parte que «habla» con el resto del sistema: receptores Fc de los fagocitos, NK y mastocitos, C1q y el FcRn de la placenta. La <b>clase</b> (isotipo) la define la cadena pesada del Fc.</>,
  v: <><b>Regiones variables</b> (VH + VL, en color claro): las puntas de la Y, donde los lazos hipervariables (CDR) forman el sitio que encaja con el epítopo. Son distintas en cada clon.</>,
  bisagra: <><b>Bisagra</b>: segmento flexible entre Fab y Fc que permite abrir los brazos para unir dos antígenos separados.</>,
  pesada: <><b>Cadenas pesadas (H)</b> (azul): dos idénticas, unidas por puentes disulfuro. Su región constante (γ, μ, α, ε o δ) decide la clase: IgG, IgM, IgA, IgE o IgD.</>,
  ligera: <><b>Cadenas ligeras (L)</b> (naranja): dos idénticas, de tipo κ o λ, cada una unida a una pesada por un puente disulfuro.</>,
}

export function AntibodyExplorer() {
  const [cls, setCls] = useState<IgClass>('IgG')
  const [part, setPart] = useState<IgPart>('fab')
  const d = IG_DATA[cls]
  const hl = (p: IgPart) => (cls === 'IgG' && part === p)

  return (
    <div>
      <div className="seg" role="group" aria-label="Clase de inmunoglobulina" style={{ marginBottom: 8 }}>
        {(Object.keys(IG_DATA) as IgClass[]).map((c) => <button key={c} className={cls === c ? 'on' : ''} onClick={() => setCls(c)}>{c}</button>)}
      </div>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <svg viewBox="0 0 360 300" style={{ width: '100%', maxHeight: 340, background: 'var(--bg-sunken)', borderRadius: 12 }} role="img" aria-label={`Estructura de ${cls}`}>
          {cls === 'IgG' && <>
            <IgMono x={180} y={140} s={2} />
            {/* resaltados clicables */}
            <g style={{ cursor: 'pointer' }} fill="none" strokeWidth={2.5}>
              <ellipse cx={128} cy={88} rx={76} ry={30} transform="rotate(46.5 128 88)" stroke={hl('fab') ? '#c0392b' : 'transparent'} onClick={() => setPart('fab')} pointerEvents="all" />
              <ellipse cx={232} cy={88} rx={76} ry={30} transform="rotate(-46.5 232 88)" stroke={hl('fab') ? '#c0392b' : 'transparent'} onClick={() => setPart('fab')} pointerEvents="all" />
              <rect x={160} y={150} width={40} height={112} rx={12} stroke={hl('fc') ? '#c0392b' : 'transparent'} onClick={() => setPart('fc')} pointerEvents="all" />
              <circle cx={180} cy={140} r={14} stroke={hl('bisagra') ? '#c0392b' : 'transparent'} onClick={() => setPart('bisagra')} pointerEvents="all" />
              <circle cx={84} cy={42} r={24} stroke={hl('v') ? '#c0392b' : 'transparent'} onClick={() => setPart('v')} pointerEvents="all" />
              <circle cx={276} cy={42} r={24} stroke={hl('v') ? '#c0392b' : 'transparent'} onClick={() => setPart('v')} pointerEvents="all" />
            </g>
            {/* antígenos en las puntas */}
            <polygon points="72,14 86,32 58,32" fill="#2f8a4e" /><polygon points="288,14 302,32 274,32" fill="#2f8a4e" />
            <g fontSize={12} className="svg-text">
              <text x={40} y={130}>Fab</text><text x={300} y={130}>Fab</text>
              <text x={212} y={235}>Fc</text>
              <text x={200} y={146} fontSize={11}>bisagra</text>
              <text x={100} y={22} fontSize={11}>sitio de unión</text>
            </g>
          </>}
          {cls === 'IgM' && <>
            {[0, 72, 144, 216, 288].map((r) => {
              const a = ((r - 90) * Math.PI) / 180
              return <IgMono key={r} x={180 + 34 * Math.cos(a)} y={150 + 34 * Math.sin(a)} s={0.95} rot={r + 180} />
            })}
            <circle cx={180} cy={150} r={9} fill="#8b54c9" /><text x={180} y={290} fontSize={12} textAnchor="middle" className="svg-text">pentámero · cadena J (violeta) · 10 sitios de unión</text>
          </>}
          {cls === 'IgA' && <>
            <IgMono x={150} y={150} s={1.2} rot={90} />
            <IgMono x={210} y={150} s={1.2} rot={-90} />
            <circle cx={180} cy={150} r={8} fill="#8b54c9" />
            <path d="M120 128 Q180 100 240 128" stroke="#2f8a4e" strokeWidth={8} fill="none" strokeLinecap="round" />
            <text x={180} y={98} fontSize={11.5} textAnchor="middle" className="svg-text">componente secretor</text>
            <text x={180} y={290} fontSize={12} textAnchor="middle" className="svg-text">IgA secretora: dímero + cadena J + componente secretor</text>
          </>}
          {(cls === 'IgE' || cls === 'IgD') && <>
            <rect x={0} y={236} width={360} height={64} fill={cls === 'IgE' ? '#d6cbe6' : '#c7d4ef'} />
            <line x1={0} y1={236} x2={360} y2={236} stroke="#5b4a85" strokeWidth={4} />
            <text x={180} y={276} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={600}>{cls === 'IgE' ? 'membrana de un mastocito o basófilo' : 'membrana de un linfocito B virgen'}</text>
            <IgMono x={cls === 'IgE' ? 180 : 130} y={160} s={1.3} />
            {cls === 'IgE' && <><rect x={168} y={228} width={24} height={22} rx={4} fill="#a33b52" /><text x={218} y={226} fontSize={11.5} className="svg-text">FcεRI</text>
              <polygon points="110,64 124,84 96,84" fill="#2f8a4e" /><text x={60} y={60} fontSize={11.5} className="svg-text">alérgeno o helminto</text></>}
            {cls === 'IgD' && <><IgMono x={240} y={160} s={1.3} /><text x={130} y={84} fontSize={12} textAnchor="middle" className="svg-text">IgD</text><text x={240} y={84} fontSize={12} textAnchor="middle" className="svg-text">IgM</text>
              <text x={185} y={30} fontSize={11.5} textAnchor="middle" className="svg-text">BCR del B virgen: misma región variable</text></>}
          </>}
          <g fontSize={11}>
            <rect x={10} y={10} width={10} height={10} fill={HEAVY} /><text x={24} y={19} className="svg-text">pesada</text>
            <rect x={10} y={26} width={10} height={10} fill={LIGHT} /><text x={24} y={35} className="svg-text">ligera</text>
            <rect x={10} y={42} width={10} height={10} fill={HEAVY_V} /><text x={24} y={51} className="svg-text">variable</text>
          </g>
        </svg>
        <div>
          <div className="table-wrap" style={{ marginTop: 0 }}>
            <table className="data">
              <tbody>
                <tr><th>Forma</th><td>{d.form}</td></tr>
                <tr><th>Suero (adulto humano)</th><td>{d.serum}</td></tr>
                <tr><th>Vida media</th><td>{d.half}</td></tr>
                <tr><th>Atraviesa la placenta</th><td>{d.placenta}</td></tr>
                <tr><th>Activa el complemento</th><td>{d.complement}</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '.92rem', marginTop: 8 }}>{d.role}</p>
        </div>
      </div>
      {cls === 'IgG' && (
        <div className="card" style={{ marginTop: 10 }}>
          <div className="btn-row" style={{ gap: 6, marginBottom: 6 }}>
            {(Object.keys(PART_INFO) as IgPart[]).map((p) => (
              <button key={p} className={`btn sm ${part === p ? 'on' : ''}`} onClick={() => setPart(p)}>{({ fab: 'Fab', fc: 'Fc', v: 'Variables', bisagra: 'Bisagra', pesada: 'Cadenas pesadas', ligera: 'Cadenas ligeras' } as Record<IgPart, string>)[p]}</button>
            ))}
          </div>
          <p style={{ fontSize: '.92rem', margin: 0 }}>{PART_INFO[part]}</p>
        </div>
      )}
      <p className="muted small" style={{ marginTop: 8 }}>Concentraciones y vidas medias orientativas del adulto humano (Janeway); los intervalos de referencia de cada laboratorio varían.</p>
    </div>
  )
}

/* ───────────────────────── 3 · Las dos vías de presentación ───────────────────────── */

const MHC_STEPS: { name: string; i: ReactNode; ii: ReactNode }[] = [
  { name: 'Origen del antígeno',
    i: <>Proteína <b>endógena</b>, sintetizada en el citosol de la propia célula: viral (célula infectada), tumoral mutada o propia normal.</>,
    ii: <>Proteína <b>exógena</b>, captada desde fuera por fagocitosis, macropinocitosis o, en el B, por endocitosis mediada por el BCR.</> },
  { name: 'Degradación',
    i: <>El <b>proteasoma</b> la corta en péptidos de ~8–10 aminoácidos.</>,
    ii: <>Las proteasas ácidas del endosoma y el lisosoma (catepsinas) la cortan en péptidos más largos (~13–25 aminoácidos).</> },
  { name: 'Encuentro con el MHC',
    i: <>El transportador <b>TAP</b> bombea los péptidos al retículo endoplásmico, donde se ensamblan la cadena α del MHC I y la β2-microglobulina.</>,
    ii: <>El MHC II sale del RE con la <b>cadena invariante</b> (Ii) tapando su hendidura (así no carga péptidos del RE) y viaja hasta el compartimento endosómico.</> },
  { name: 'Carga del péptido',
    i: <>El péptido se acomoda en la hendidura del MHC I dentro del RE (complejo de carga con tapasina).</>,
    ii: <>La Ii se degrada y queda un trozo, <b>CLIP</b>; la molécula HLA-DM lo cambia por un péptido exógeno.</> },
  { name: 'Presentación',
    i: <>El complejo péptido-MHC I llega a la superficie. Lo reconoce el <b>TCR</b> de un linfocito <b>T CD8⁺</b> (CD8 se une al MHC I).</>,
    ii: <>El complejo péptido-MHC II llega a la superficie de la APC. Lo reconoce el <b>TCR</b> de un linfocito <b>T CD4⁺</b> (CD4 se une al MHC II).</> },
  { name: 'Efecto',
    i: <>El T CD8⁺ citotóxico libera <b>perforina</b> (abre poros) y <b>granzimas</b> (activan las caspasas): la célula diana muere por <b>apoptosis</b>, sin inflamar.</>,
    ii: <>El T CD4⁺ ayudador secreta <b>citocinas</b> (IL-2, IFN-γ, IL-4, IL-21…) y expresa CD40L: activa macrófagos y ayuda a los B a producir anticuerpos.</> },
]

function MhcI({ x, y, pep, up = true }: { x: number; y: number; pep?: string; up?: boolean }) {
  const s = up ? 1 : -1
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - 22 * s} stroke="#16806e" strokeWidth={5} />
      <path d={`M${x - 10} ${y - 22 * s} h20`} stroke="#16806e" strokeWidth={5} />
      <circle cx={x + 10} cy={y - 10 * s} r={4.5} fill="#7cc7b6" />
      {pep && <rect x={x - 6} y={y - 28 * s - (up ? 0 : 4)} width={12} height={4} fill={pep} />}
    </g>
  )
}
function MhcII({ x, y, pep, clip }: { x: number; y: number; pep?: string; clip?: boolean }) {
  return (
    <g>
      <line x1={x - 4} y1={y} x2={x - 4} y2={y - 22} stroke="#8b54c9" strokeWidth={5} />
      <line x1={x + 4} y1={y} x2={x + 4} y2={y - 22} stroke="#b98be8" strokeWidth={5} />
      {pep && <rect x={x - 6} y={y - 28} width={12} height={4} fill={pep} />}
      {clip && <rect x={x - 6} y={y - 28} width={12} height={4} fill="#888" />}
    </g>
  )
}

export function MhcPathways() {
  const [step, setStep] = useState(5)
  const on = (s: number) => (step >= s ? 1 : 0.15)
  const cur = (s: number) => step === s
  const PEP_V = '#c0392b'
  const PEP_B = '#2f6fb7'

  return (
    <div>
      <div className="stepper" style={{ marginBottom: 8 }}>
        {MHC_STEPS.map((s, i) => <button key={i} className={step === i + 1 ? 'on' : step > i + 1 ? 'past' : ''} onClick={() => setStep(i + 1)}>{i + 1}. {s.name}</button>)}
      </div>
      <svg viewBox="0 0 760 400" style={{ width: '100%', maxHeight: 460 }} role="img" aria-label="Vías de presentación por MHC I y MHC II">
        <text x={190} y={20} fontSize={14} textAnchor="middle" className="svg-text" fontWeight={700}>MHC I · vía endógena (citosólica)</text>
        <text x={570} y={20} fontSize={14} textAnchor="middle" className="svg-text" fontWeight={700}>MHC II · vía exógena (endocítica)</text>
        <line x1={380} y1={30} x2={380} y2={390} stroke="var(--border)" strokeDasharray="4 4" />

        {/* ── Célula izquierda: cualquier célula nucleada ── */}
        <rect x={30} y={34} width={320} height={250} rx={40} fill="#eef5f2" stroke="#16806e" strokeWidth={3} />
        <text x={46} y={56} fontSize={11.5} fill={DARK}>cualquier célula nucleada (aquí, infectada por un virus)</text>
        <ellipse cx={95} cy={120} rx={45} ry={34} fill="#d9cdee" stroke="#7a62ad" />
        <text x={95} y={124} fontSize={11.5} textAnchor="middle" fill={DARK}>núcleo</text>
        {/* RE */}
        <path d="M150 90 q 40 -20 80 0 t 80 0 v 34 q -40 20 -80 0 t -80 0 z" fill="#f6e1b8" stroke="#c9a55a" />
        <text x={230} y={86} fontSize={11} textAnchor="middle" fill={DARK}>retículo endoplásmico</text>
        {/* paso 1: proteína viral */}
        <g opacity={on(1)}>
          <path d="M70 200 q 10 -12 20 0 t 20 0 t 20 0 t 20 0" stroke={PEP_V} strokeWidth={4} fill="none" />
          <text x={110} y={222} fontSize={11} textAnchor="middle" fill={DARK} fontWeight={cur(1) ? 700 : 400}>proteína viral</text>
        </g>
        {/* paso 2: proteasoma */}
        <g opacity={on(2)}>
          <rect x={170} y={180} width={38} height={44} rx={8} fill="#9aa5b8" stroke="#5b6b8a" />
          {[0, 1, 2].map((k) => <line key={k} x1={170} x2={208} y1={190 + k * 12} y2={190 + k * 12} stroke="#5b6b8a" />)}
          <text x={189} y={240} fontSize={11} textAnchor="middle" fill={DARK} fontWeight={cur(2) ? 700 : 400}>proteasoma</text>
          {[0, 1, 2].map((k) => <rect key={k} x={218 + k * 10} y={196 + (k % 2) * 8} width={8} height={4} fill={PEP_V} />)}
        </g>
        {/* paso 3: TAP */}
        <g opacity={on(3)}>
          <rect x={248} y={120} width={14} height={22} fill="#e08a00" />
          <text x={276} y={150} fontSize={11} fill={DARK} fontWeight={cur(3) ? 700 : 400}>TAP</text>
          <path d="M245 196 Q 255 170 255 146" stroke="#e08a00" strokeWidth={2} fill="none" strokeDasharray="3 3" />
        </g>
        {/* paso 4: carga en el RE */}
        <g opacity={on(4)}>
          <MhcI x={200} y={118} pep={PEP_V} />
          <text x={200} y={156} fontSize={10.5} textAnchor="middle" fill={DARK} fontWeight={cur(4) ? 700 : 400}>MHC I + péptido</text>
        </g>
        {/* paso 5: superficie */}
        <g opacity={on(5)}>
          <MhcI x={250} y={284} pep={PEP_V} up={false} />
          <path d="M215 140 Q 270 220 250 280" stroke="#16806e" strokeWidth={2} fill="none" strokeDasharray="4 3" />
        </g>
        {/* T CD8 */}
        <g opacity={on(5)}>
          <CellGlyph spec={CELLS['linfocito-t'].spec} cx={250} cy={350} r={30} seed={3} />
          <rect x={244} y={312} width={12} height={10} fill="#2f6fb7" />
          <text x={300} y={350} fontSize={12} className="svg-text" fontWeight={700}>T CD8⁺</text>
          <text x={300} y={366} fontSize={11} className="svg-muted">TCR + CD8</text>
        </g>
        {/* paso 6: perforina / granzimas */}
        <g opacity={on(6)}>
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={150 + k * 22} cy={300 + (k % 2) * 10} r={5} fill="#c0392b" className={cur(6) ? 'pulse' : undefined} />)}
          <text x={36} y={340} fontSize={11.5} className="svg-text" fontWeight={cur(6) ? 700 : 400}>perforina + granzimas</text>
          <text x={36} y={356} fontSize={11.5} className="svg-text">→ apoptosis de la célula diana</text>
        </g>

        {/* ── Célula derecha: APC ── */}
        <rect x={410} y={34} width={320} height={250} rx={40} fill="#f3eefb" stroke="#8b54c9" strokeWidth={3} />
        <text x={426} y={56} fontSize={11.5} fill={DARK}>APC: dendrítica, macrófago o linfocito B</text>
        <ellipse cx={655} cy={110} rx={45} ry={32} fill="#d9cdee" stroke="#7a62ad" />
        <text x={655} y={114} fontSize={11.5} textAnchor="middle" fill={DARK}>núcleo</text>
        <path d="M560 160 q 30 -14 60 0 t 60 0 v 26 q -30 14 -60 0 t -60 0 z" fill="#f6e1b8" stroke="#c9a55a" />
        <text x={620} y={206} fontSize={10.5} textAnchor="middle" fill={DARK}>RE</text>
        {/* paso 1: bacteria fagocitada */}
        <g opacity={on(1)}>
          <circle cx={470} cy={98} r={20} fill="#fff" stroke="#8b54c9" strokeWidth={2} />
          <rect x={458} y={92} width={24} height={11} rx={5.5} fill="#3f8f3f" />
          <text x={470} y={134} fontSize={11} textAnchor="middle" fill={DARK} fontWeight={cur(1) ? 700 : 400}>fagosoma</text>
        </g>
        {/* paso 2: lisosoma y péptidos */}
        <g opacity={on(2)}>
          <circle cx={500} cy={180} r={24} fill="#fbe1e5" stroke="#b3263e" strokeWidth={2} />
          {[0, 1, 2].map((k) => <rect key={k} x={488 + k * 8} y={172 + (k % 2) * 8} width={10} height={4} fill={PEP_B} />)}
          <text x={500} y={218} fontSize={11} textAnchor="middle" fill={DARK} fontWeight={cur(2) ? 700 : 400}>endosoma/lisosoma</text>
        </g>
        {/* paso 3: MHC II con Ii sale del RE */}
        <g opacity={on(3)}>
          <MhcII x={600} y={240} clip />
          <text x={616} y={244} fontSize={10.5} fill={DARK} fontWeight={cur(3) ? 700 : 400}>MHC II + Ii/CLIP</text>
          <path d="M605 190 L 600 216" stroke="#8b54c9" strokeWidth={2} strokeDasharray="3 3" />
        </g>
        {/* paso 4: intercambio */}
        <g opacity={on(4)}>
          <MhcII x={540} y={258} pep={PEP_B} />
          <path d="M590 244 Q 565 250 552 248" stroke="#8b54c9" strokeWidth={2} fill="none" markerEnd="" />
          <text x={482} y={274} fontSize={10.5} fill={DARK} fontWeight={cur(4) ? 700 : 400}>HLA-DM: CLIP → péptido</text>
        </g>
        {/* paso 5: superficie + CD4 */}
        <g opacity={on(5)}>
          <g transform="translate(0 0)">
            <line x1={566} y1={284} x2={566} y2={306} stroke="#8b54c9" strokeWidth={5} />
            <line x1={574} y1={284} x2={574} y2={306} stroke="#b98be8" strokeWidth={5} />
            <rect x={564} y={306} width={12} height={4} fill={PEP_B} />
          </g>
          <CellGlyph spec={CELLS['linfocito-t'].spec} cx={570} cy={350} r={30} seed={8} />
          <rect x={564} y={312} width={12} height={8} fill="#2f6fb7" />
          <text x={620} y={350} fontSize={12} className="svg-text" fontWeight={700}>T CD4⁺</text>
          <text x={620} y={366} fontSize={11} className="svg-muted">TCR + CD4</text>
        </g>
        {/* paso 6: citocinas */}
        <g opacity={on(6)}>
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={470 + k * 14} cy={330 + (k % 2) * 12} r={4} fill="#e08a00" className={cur(6) ? 'pulse' : undefined} />)}
          <text x={418} y={378} fontSize={11.5} className="svg-text" fontWeight={cur(6) ? 700 : 400}>citocinas + CD40L</text>
          <text x={418} y={394} fontSize={11.5} className="svg-text">→ ayuda a B y macrófagos</text>
        </g>
      </svg>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <div className="card"><h4>MHC I · paso {step}</h4><p style={{ fontSize: '.9rem' }}>{MHC_STEPS[step - 1].i}</p></div>
        <div className="card"><h4>MHC II · paso {step}</h4><p style={{ fontSize: '.9rem' }}>{MHC_STEPS[step - 1].ii}</p></div>
      </div>
    </div>
  )
}

/* ───────────────────────── 4 · Activación del linfocito B ───────────────────────── */

const B_STEPS: { name: string; text: ReactNode }[] = [
  { name: 'Reconocimiento', text: <>El <b>BCR</b> (IgM + IgD de membrana, con Igα/Igβ para señalizar) une el antígeno <b>nativo</b>, sin procesar, en el folículo. Primera señal.</> },
  { name: 'Endocitosis', text: <>El B internaliza el complejo BCR-antígeno y lo degrada en sus endosomas: el B es una APC muy eficiente <b>para su propio antígeno</b>.</> },
  { name: 'Presentación', text: <>Expone los péptidos en <b>MHC II</b> y migra al borde entre el folículo y la zona T.</> },
  { name: 'Ayuda T', text: <>Un T CD4⁺ (activado antes por una dendrítica con el mismo antígeno) reconoce el péptido-MHC II y le da la segunda señal: <b>CD40L → CD40</b> y citocinas (IL-21, IL-4…). Es el «reconocimiento enlazado»: B y T reconocen el mismo antígeno, aunque no el mismo epítopo.</> },
  { name: 'Expansión y centro germinal', text: <>El clon prolifera. Una parte forma un foco extrafolicular de plasmablastos que producen <b>IgM</b> rápidamente; otra forma un <b>centro germinal</b>: hipermutación somática y selección por afinidad (<b>maduración de la afinidad</b>) y <b>cambio de clase</b> (enzima AID).</> },
  { name: 'Diferenciación', text: <>Salen <b>células plasmáticas</b> (las de vida larga se alojan en la MO y mantienen los anticuerpos durante años) y <b>linfocitos B de memoria</b>, base de la respuesta secundaria.</> },
]

export function BCellActivation() {
  const [step, setStep] = useState(0)
  const P = 760 / 6
  return (
    <div>
      <svg viewBox="0 0 760 170" style={{ width: '100%', maxHeight: 210 }} role="img" aria-label="Activación del linfocito B">
        {B_STEPS.map((s, i) => {
          const cx = P * i + P / 2
          const on = i === step
          return (
            <g key={i} onClick={() => setStep(i)} style={{ cursor: 'pointer' }} opacity={i <= step ? 1 : 0.4}>
              <rect x={P * i + 4} y={6} width={P - 8} height={158} rx={12} fill={on ? 'var(--accent-soft)' : 'var(--bg-sunken)'} stroke={on ? 'var(--accent)' : 'var(--border)'} strokeWidth={on ? 2 : 1} />
              {i < 5 && <CellGlyph spec={CELLS['linfocito-b'].spec} cx={cx} cy={76} r={24} seed={i + 2} />}
              {i === 0 && <><line x1={cx} y1={52} x2={cx} y2={40} stroke="#2f6fb7" strokeWidth={3} /><polygon points={`${cx},${26} ${cx + 8},${38} ${cx - 8},${38}`} fill="#2f8a4e" /></>}
              {i === 1 && <><circle cx={cx + 6} cy={70} r={7} fill="#fff" stroke="#2f6fb7" /><polygon points={`${cx + 6},${65} ${cx + 10},${72} ${cx + 2},${72}`} fill="#2f8a4e" /></>}
              {i === 2 && <><line x1={cx - 4} y1={52} x2={cx - 4} y2={40} stroke="#8b54c9" strokeWidth={3} /><line x1={cx + 4} y1={52} x2={cx + 4} y2={40} stroke="#b98be8" strokeWidth={3} /><rect x={cx - 6} y={35} width={12} height={4} fill="#2f8a4e" /></>}
              {i === 3 && <><CellGlyph spec={CELLS['linfocito-t'].spec} cx={cx + 22} cy={40} r={16} seed={7} /><line x1={cx + 8} y1={52} x2={cx + 12} y2={48} stroke="#c0392b" strokeWidth={3} /><text x={cx - 30} y={36} fontSize={10.5} className="svg-text">CD40L</text></>}
              {i === 4 && [[-26, -20], [24, -24], [-30, 22], [28, 20]].map(([dx, dy], k) => <CellGlyph key={k} spec={CELLS['linfocito-b'].spec} cx={cx + dx} cy={76 + dy} r={11} seed={k + 20} />)}
              {i === 5 && <><CellGlyph spec={CELLS['celula-plasmatica'].spec} cx={cx - 22} cy={70} r={20} seed={4} /><CellGlyph spec={CELLS['linfocito-b'].spec} cx={cx + 26} cy={74} r={13} seed={6} />
                <text x={cx - 22} y={104} fontSize={10} textAnchor="middle" className="svg-muted">plasmática</text><text x={cx + 26} y={104} fontSize={10} textAnchor="middle" className="svg-muted">memoria</text></>}
              <text x={cx} y={128} fontSize={11.5} textAnchor="middle" className="svg-text" fontWeight={on ? 700 : 500}>{i + 1}. {s.name.length > 16 ? s.name.split(' ')[0] : s.name}</text>
              {s.name.length > 16 && <text x={cx} y={144} fontSize={11.5} textAnchor="middle" className="svg-text" fontWeight={on ? 700 : 500}>{s.name.split(' ').slice(1).join(' ')}</text>}
            </g>
          )
        })}
      </svg>
      <div className="card" style={{ marginTop: 8 }}>
        <h4>{step + 1}. {B_STEPS[step].name}</h4>
        <p style={{ fontSize: '.92rem', margin: 0 }}>{B_STEPS[step].text}</p>
      </div>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <button className="btn sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>← Anterior</button>
        <button className="btn sm primary" disabled={step === 5} onClick={() => setStep((s) => s + 1)}>Siguiente →</button>
      </div>
    </div>
  )
}
