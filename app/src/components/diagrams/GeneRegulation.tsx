// Diagramas del módulo «Regulación genética y señalización» (Medicina, ciencias básicas).
// - TFLineageMap: factores de transcripción maestros sobre una jerarquía simplificada y fenotipo del ratón knockout.
// - ToggleSwitch: simulador ODE del interruptor PU.1–GATA1 (autoactivación + represión mutua), modelo de Huang et al. 2007.
// - ReceptorPathways: receptor → vía → efecto (tipo I/JAK-STAT, tirosina cinasa, acoplado a proteína G, Notch).
// - FlowGating: citometría de flujo como clasificación por umbrales en un espacio de alta dimensión (humano frente a ratón).

import { useMemo, useState, type ReactNode } from 'react'
import { rng } from './CellGlyph'
import { Cite } from '../ui/Lesson'

/* ═════════════════════ 1 · Factores de transcripción sobre la jerarquía ═════════════════════ */

interface HNode { id: string; x: number; y: number; label: string; sub?: string; color: string }
const HN: HNode[] = [
  { id: 'hsc', x: 380, y: 38, label: 'HSC', sub: 'troncal', color: 'var(--l-stem)' },
  { id: 'mpp', x: 380, y: 104, label: 'MPP', sub: 'multipotente', color: 'var(--l-stem)' },
  { id: 'mep', x: 160, y: 184, label: 'MEP', sub: 'Meg-Eri', color: 'var(--l-ery)' },
  { id: 'gmp', x: 380, y: 184, label: 'GMP', sub: 'gran.-mono.', color: 'var(--l-gran)' },
  { id: 'clp', x: 610, y: 184, label: 'CLP', sub: 'linfoide', color: 'var(--l-lymph)' },
  { id: 'ery', x: 90, y: 280, label: 'Eritrocito', color: 'var(--l-ery)' },
  { id: 'meg', x: 220, y: 280, label: 'Megacariocito', color: 'var(--l-meg)' },
  { id: 'gra', x: 330, y: 280, label: 'Granulocito', color: 'var(--l-gran)' },
  { id: 'mon', x: 445, y: 280, label: 'Monocito', color: 'var(--l-mono)' },
  { id: 'lb', x: 560, y: 280, label: 'Linfocito B', color: 'var(--l-lymph)' },
  { id: 'lt', x: 680, y: 280, label: 'Linfocito T', color: 'var(--l-lymph)' },
]
const HE: [string, string][] = [
  ['hsc', 'mpp'], ['mpp', 'mep'], ['mpp', 'gmp'], ['mpp', 'clp'], ['mep', 'ery'], ['mep', 'meg'],
  ['gmp', 'gra'], ['gmp', 'mon'], ['clp', 'lb'], ['clp', 'lt'],
]
const HNM = new Map(HN.map((n) => [n.id, n]))

export interface TF {
  id: string
  name: string
  family: 'HSC' | 'Eritroide/Meg' | 'Mieloide' | 'B' | 'T'
  nodes: string[]
  role: ReactNode
  ko: ReactNode
  cite: string
  also?: string[]
}

export const TFS: TF[] = [
  { id: 'runx1', name: 'RUNX1 (AML1)', family: 'HSC', nodes: ['hsc'], cite: 'okuda-1996', also: ['orkin-zon-2008'],
    role: <>Necesario para que <b>emerjan</b> las HSC definitivas a partir del endotelio hemogénico de la aorta (sin él no se forman los cúmulos hematopoyéticos aórticos).</>,
    ko: <>Embriones con saco vitelino y eritropoyesis <b>primitiva</b> normales, pero <b>sin hematopoyesis hepática fetal</b> de ningún linaje; mueren hacia el <b>día E12,5</b>. El defecto es intrínseco de las células madre.</> },
  { id: 'gata2', name: 'GATA2', family: 'HSC', nodes: ['hsc', 'mpp'], cite: 'tsai-1994', also: ['crispino-2017'],
    role: <>Mantiene y hace proliferar a las HSC y a los progenitores tempranos. Luego activa a GATA1, que lo desplaza de la cromatina («cambio GATA»).</>,
    ko: <><b>Letal en el embrión</b> por fallo de la hematopoyesis definitiva. Los heterocigotos tienen HSC menos longevas y menos progenitores.</> },
  { id: 'gata1', name: 'GATA1', family: 'Eritroide/Meg', nodes: ['mep', 'ery', 'meg'], cite: 'crispino-2017',
    role: <>Programa eritroide y megacariocítico (también eosinófilos y mastocitos). Reprime a <b>PU.1</b> y se autoactiva.</>,
    ko: <>Los embriones mueren de <b>anemia</b> en <b>E10,5–E11,5</b>; los progenitores eritroides mueren por apoptosis (en parte por falta de BCL-XL).</> },
  { id: 'fog1', name: 'FOG1', family: 'Eritroide/Meg', nodes: ['mep', 'ery', 'meg'], cite: 'crispino-2017', also: ['orkin-zon-2008'],
    role: <>Cofactor de GATA1 («<i>friend of GATA</i>»): sin la interacción GATA1–FOG1 no hay desarrollo eritroide ni megacariocítico.</>,
    ko: <>Anemia letal en el útero en un estadio parecido al de GATA1, y además <b>ausencia completa de megacariocitos</b>.</> },
  { id: 'klf1', name: 'KLF1 (EKLF)', family: 'Eritroide/Meg', nodes: ['ery'], cite: 'perkins-1995',
    role: <>Factor eritroide tardío: activa el gen de la <b>β-globina</b> (secuencias CACCC) y otros genes eritroides.</>,
    ko: <>Mueren de anemia durante la eritropoyesis del <b>hígado fetal</b>, con déficit de β-globina (como en una β-talasemia). No hace falta para el saco vitelino ni para el compromiso eritroide.</> },
  { id: 'pu1', name: 'PU.1 (gen SPI1)', family: 'Mieloide', nodes: ['mpp', 'gmp', 'mon', 'gra', 'clp', 'lb', 'lt'], cite: 'scott-1994', also: ['boller-2014', 'rosenbauer-2005'],
    role: <>Factor ETS mieloide y linfoide. Su <b>dosis</b> importa: los niveles más altos llevan a macrófago; los más bajos, a granulocito y linfocito B. Reprime a <b>GATA1</b>.</>,
    ko: <>Muerte al final de la gestación o al nacer. Faltan los progenitores de <b>linfocitos B y T, monocitos y granulocitos</b>; megacariocitos y progenitores eritroides en número normal.</> },
  { id: 'cebpa', name: 'C/EBPα', family: 'Mieloide', nodes: ['gmp', 'gra'], cite: 'zhang-1997', also: ['rosenbauer-2005'],
    role: <>Paso CMP → GMP y compromiso <b>granulocítico</b>; induce el receptor del G-CSF.</>,
    ko: <><b>Sin neutrófilos ni eosinófilos maduros</b> (la sangre tiene blastos mieloides); los monocitos no se afectan. Faltan los GMP y el receptor del G-CSF.</> },
  { id: 'cebpe', name: 'C/EBPε', family: 'Mieloide', nodes: ['gra'], cite: 'yamanaka-1997',
    role: <>Diferenciación terminal del granulocito (transición promielocito → mielocito, la de los gránulos específicos).</>,
    ko: <>Neutrófilos y eosinófilos <b>no funcionales</b>; mueren de infecciones oportunistas a los <b>3–5 meses</b>.</> },
  { id: 'ikaros', name: 'Ikaros (IKZF1)', family: 'B', nodes: ['mpp', 'clp', 'lb', 'lt'], cite: 'boller-2014',
    role: <>Necesario en los progenitores linfoides-mieloides (LMPP) para expresar <b>Flt3</b> y pasar a CLP.</>,
    ko: <>Arresto en el estadio de LMPP: no se forman CLP ni linfocitos B.</> },
  { id: 'e2a', name: 'E2A (TCF3)', family: 'B', nodes: ['clp', 'lb'], cite: 'boller-2014',
    role: <>Proteína E que, con EBF1, inicia el programa B.</>,
    ko: <>Sin linfocitos B: bloqueo en el estadio <b>pre-pro-B</b>.</> },
  { id: 'ebf1', name: 'EBF1', family: 'B', nodes: ['clp', 'lb'], cite: 'boller-2014',
    role: <>Especifica el linaje B; reprime los factores de los destinos alternativos (primer «cerrojo»).</>,
    ko: <>Bloqueo completo de la linfopoyesis B entre pre-pro-B y pro-B.</> },
  { id: 'pax5', name: 'Pax5', family: 'B', nodes: ['lb'], cite: 'boller-2014', also: ['orkin-zon-2008'],
    role: <><b>Compromiso</b> B: reprime receptores de otros linajes (segundo «cerrojo»).</>,
    ko: <>Bloqueo en el pro-B tardío. Las pro-B sin Pax5 producen <i>in vitro</i> casi todos los linajes salvo B: recuperan <b>plasticidad</b>.</> },
  { id: 'notch1', name: 'Notch1 (+ ligando DLL4)', family: 'T', nodes: ['clp', 'lt'], cite: 'hosokawa-2021',
    role: <>Señal de contacto que da el epitelio del timo; enciende <b>Gata3</b>, <b>Tcf7</b> (TCF-1) y <b>Hes1</b>.</>,
    ko: <>Al eliminar Notch1 (o DLL4 del epitelio tímico) se bloquea por completo la producción de linfocitos T y <b>aparecen linfocitos B en el timo</b>.</> },
  { id: 'gata3', name: 'GATA3', family: 'T', nodes: ['lt'], cite: 'hosokawa-2021',
    role: <>Programa T temprano; sensible a la dosis (tanto su exceso como su falta dañan a los progenitores tímicos).</>,
    ko: <>Menor supervivencia y diferenciación de los progenitores tímicos más tempranos (ETP).</> },
  { id: 'tcf1', name: 'TCF-1 (gen Tcf7)', family: 'T', nodes: ['lt'], cite: 'hosokawa-2021',
    role: <>Inicia la identidad T junto con GATA3; después BCL11B «sella» el compromiso.</>,
    ko: <>Defectos de supervivencia y diferenciación desde el primer estadio intratímico.</> },
]

export function TFLineageMap() {
  const [sel, setSel] = useState('pu1')
  const tf = TFS.find((t) => t.id === sel)!
  const on = new Set(tf.nodes)
  const fams = ['HSC', 'Eritroide/Meg', 'Mieloide', 'B', 'T'] as const
  return (
    <div>
      {fams.map((f) => (
        <div key={f} className="btn-row" style={{ marginBottom: 6 }}>
          <span className="small muted" style={{ width: 110 }}>{f}</span>
          {TFS.filter((t) => t.family === f).map((t) => (
            <button key={t.id} className={`btn sm ${sel === t.id ? 'on' : ''}`} onClick={() => setSel(t.id)}>{t.name}</button>
          ))}
        </div>
      ))}
      <svg viewBox="0 0 760 330" style={{ width: '100%', marginTop: 6 }} role="img" aria-label="Jerarquía hematopoyética con los factores de transcripción">
        {HE.map(([a, b]) => {
          const A = HNM.get(a)!, B = HNM.get(b)!
          const lit = on.has(a) && on.has(b)
          return <line key={a + b} x1={A.x} y1={A.y + 18} x2={B.x} y2={B.y - 18} stroke={lit ? B.color : 'var(--border-strong)'} strokeWidth={lit ? 3.5 : 2} />
        })}
        {HN.map((n) => {
          const lit = on.has(n.id)
          const w = n.label.length > 6 ? 118 : 76
          return (
            <g key={n.id} opacity={lit ? 1 : 0.42} style={{ transition: 'opacity .3s' }}>
              <rect x={n.x - w / 2} y={n.y - 18} width={w} height={36} rx={18} fill={lit ? n.color : 'var(--bg-elev)'} stroke={n.color} strokeWidth={2.2} />
              <text x={n.x} y={n.y + (n.sub ? -1 : 5)} textAnchor="middle" fontSize={14} fontWeight={700}
                fill={lit ? '#fff' : 'var(--text)'} stroke={lit ? 'rgba(0,0,0,.4)' : 'none'} strokeWidth={lit ? 3 : 0} paintOrder="stroke">{n.label}</text>
              {n.sub && <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize={10.5}
                fill={lit ? '#fff' : 'var(--text-2)'} stroke={lit ? 'rgba(0,0,0,.35)' : 'none'} strokeWidth={lit ? 2.5 : 0} paintOrder="stroke">{n.sub}</text>}
            </g>
          )
        })}
        <text x={18} y={324} fontSize={12} className="svg-muted">Nodos coloreados: células en las que el factor es necesario (datos de ratón knockout salvo que se indique).</text>
      </svg>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <div className="card"><h4>{tf.name}: qué hace</h4><p>{tf.role}</p></div>
        <div className="card"><h4>Ratón knockout <Cite id={tf.cite} also={tf.also} /></h4><p>{tf.ko}</p></div>
      </div>
    </div>
  )
}

/* ═════════════════════ 2 · Interruptor PU.1–GATA1 (ODE) ═════════════════════ */

const NH = 4, TH = 0.5
const hAct = (u: number) => u ** NH / (TH ** NH + u ** NH)
const hRep = (u: number) => TH ** NH / (TH ** NH + u ** NH)
interface P { a: number; b: number; sG: number; sP: number }
// x = PU.1, y = GATA1 (unidades arbitrarias)
const field = (x: number, y: number, p: P): [number, number] => [
  p.a * hAct(x) + p.b * hRep(y) - x + p.sP,
  p.a * hAct(y) + p.b * hRep(x) - y + p.sG,
]
type Fate = 'mie' | 'eri' | 'cebado'
const fateOf = (x: number, y: number): Fate => (x > y + 0.35 ? 'mie' : y > x + 0.35 ? 'eri' : 'cebado')
const FATE_COLOR: Record<Fate, string> = { mie: 'var(--l-gran)', eri: 'var(--l-ery)', cebado: 'var(--l-stem)' }
const FATE_LABEL: Record<Fate, string> = { mie: 'Mieloide (PU.1 alto)', eri: 'Eritroide/Meg (GATA1 alto)', cebado: 'Cebado: ambos a la vez' }

function attractors(p: P) {
  const out: { x: number; y: number; f: Fate }[] = []
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    if (i === j) continue
    let x = i * 0.33 + 0.011, y = j * 0.33
    for (let s = 0; s < 4000; s++) { const [dx, dy] = field(x, y, p); x += 0.02 * dx; y += 0.02 * dy }
    if (!out.some((o) => Math.hypot(o.x - x, o.y - y) < 0.05)) out.push({ x, y, f: fateOf(x, y) })
  }
  return out
}

const PRESETS: { id: string; label: string; p: P; noise: number }[] = [
  { id: 'cebado', label: 'Progenitor cebado (a = 1)', p: { a: 1, b: 1, sG: 0, sP: 0 }, noise: 0.12 },
  { id: 'decide', label: 'Decisión (a baja a 0,6)', p: { a: 0.6, b: 1, sG: 0, sP: 0 }, noise: 0.12 },
  { id: 'epo', label: 'Señal eritroide (sG = 0,25)', p: { a: 0.6, b: 1, sG: 0.25, sP: 0 }, noise: 0.12 },
  { id: 'mcsf', label: 'M-CSF «instruye» (sP = 0,25)', p: { a: 0.6, b: 1, sG: 0, sP: 0.25 }, noise: 0.12 },
  { id: 'sinrep', label: 'Sin represión mutua (b = 0,3)', p: { a: 0, b: 0.3, sG: 0, sP: 0 }, noise: 0.12 },
]

export function ToggleSwitch() {
  const [p, setP] = useState<P>(PRESETS[1].p)
  const [noise, setNoise] = useState(0.12)
  const [trajs, setTrajs] = useState<{ pts: [number, number][]; f: Fate }[]>([])
  const [seed, setSeed] = useState(7)
  const set = (k: keyof P) => (e: React.ChangeEvent<HTMLInputElement>) => { setP({ ...p, [k]: +e.target.value }); setTrajs([]) }

  const att = useMemo(() => attractors(p), [p])

  const simulate = (starts: [number, number][], s: number) => {
    const R = rng(s)
    const gauss = () => Math.sqrt(-2 * Math.log(R() + 1e-12)) * Math.cos(2 * Math.PI * R())
    const dt = 0.02, steps = 1500, sq = Math.sqrt(dt)
    return starts.map(([x0, y0]) => {
      let x = x0, y = y0
      const pts: [number, number][] = [[x, y]]
      for (let k = 1; k <= steps; k++) {
        const [dx, dy] = field(x, y, p)
        x = Math.max(0, x + dt * dx + noise * sq * gauss())
        y = Math.max(0, y + dt * dy + noise * sq * gauss())
        if (k % 10 === 0) pts.push([x, y])
      }
      return { pts, f: fateOf(x, y) }
    })
  }
  const launch = () => {
    const R = rng(seed * 31 + 1)
    const starts: [number, number][] = Array.from({ length: 40 }, () => [0.85 + 0.3 * R(), 0.85 + 0.3 * R()])
    setTrajs(simulate(starts, seed))
    setSeed(seed + 1)
  }

  // Geometría del retrato de fase
  const X0 = 52, Y0 = 18, S = 360, MAX = 3
  const px = (v: number) => X0 + (v / MAX) * S
  const py = (v: number) => Y0 + S - (v / MAX) * S
  const onClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY
    const q = pt.matrixTransform(svg.getScreenCTM()!.inverse())
    const x = ((q.x - X0) / S) * MAX, y = ((Y0 + S - q.y) / S) * MAX
    if (x < 0 || y < 0 || x > MAX || y > MAX) return
    setTrajs(simulate([[x, y]], seed)); setSeed(seed + 1)
  }

  // Nulclinas analíticas: dx/dt = 0 → hRep(y) = (x − sP − a·hAct(x)) / b
  const inv = (r: number) => TH * Math.pow(1 / r - 1, 1 / NH)
  const nullX: string[] = [], nullY: string[] = []
  let cur: string[] = []
  for (let x = 0; x <= MAX; x += 0.01) {
    const r = (x - p.sP - p.a * hAct(x)) / p.b
    if (r > 0 && r < 1 && inv(r) <= MAX) cur.push(`${px(x).toFixed(1)},${py(inv(r)).toFixed(1)}`)
    else if (cur.length) { nullX.push(cur.join(' ')); cur = [] }
  }
  if (cur.length) nullX.push(cur.join(' ')); cur = []
  for (let y = 0; y <= MAX; y += 0.01) {
    const r = (y - p.sG - p.a * hAct(y)) / p.b
    if (r > 0 && r < 1 && inv(r) <= MAX) cur.push(`${px(inv(r)).toFixed(1)},${py(y).toFixed(1)}`)
    else if (cur.length) { nullY.push(cur.join(' ')); cur = [] }
  }
  if (cur.length) nullY.push(cur.join(' '))

  const arrows: ReactNode[] = []
  for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) {
    const x = (i + 0.5) * MAX / 13, y = (j + 0.5) * MAX / 13
    const [dx, dy] = field(x, y, p)
    const m = Math.hypot(dx, dy) || 1
    const L = 9
    const x1 = px(x), y1 = py(y), x2 = x1 + (dx / m) * L, y2 = y1 - (dy / m) * L
    arrows.push(<line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-3)" strokeWidth={1.2} markerEnd="url(#ts-arr)" opacity={0.35 + 0.5 * Math.min(1, m)} />)
  }
  const census = { mie: 0, eri: 0, cebado: 0 } as Record<Fate, number>
  trajs.forEach((t) => census[t.f]++)
  const regime = att.length === 1 ? 'monoestable (no hay decisión)' : att.length === 2 ? 'biestable (dos atractores: hay que elegir)' : att.length === 3 ? 'triestable (el estado cebado también es estable)' : `${att.length} atractores`

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {PRESETS.map((pr) => (
          <button key={pr.id} className="btn sm" onClick={() => { setP(pr.p); setNoise(pr.noise); setTrajs([]) }}>{pr.label}</button>
        ))}
      </div>
      <div className="range-row"><span>Autoactivación (a)</span><input type="range" min={0} max={1.5} step={0.05} value={p.a} onChange={set('a')} /><output>{p.a.toFixed(2)}</output></div>
      <div className="range-row"><span>Represión mutua (b)</span><input type="range" min={0} max={1.5} step={0.05} value={p.b} onChange={set('b')} /><output>{p.b.toFixed(2)}</output></div>
      <div className="range-row"><span>Estímulo a GATA1 (sG)</span><input type="range" min={0} max={0.5} step={0.01} value={p.sG} onChange={set('sG')} /><output>{p.sG.toFixed(2)}</output></div>
      <div className="range-row"><span>Estímulo a PU.1 (sP)</span><input type="range" min={0} max={0.5} step={0.01} value={p.sP} onChange={set('sP')} /><output>{p.sP.toFixed(2)}</output></div>
      <div className="range-row"><span>Ruido (σ)</span><input type="range" min={0} max={0.35} step={0.01} value={noise} onChange={(e) => setNoise(+e.target.value)} /><output>{noise.toFixed(2)}</output></div>
      <div className="btn-row" style={{ margin: '6px 0 8px' }}>
        <button className="btn sm primary" onClick={launch}>▶ Lanzar 40 progenitores desde (1, 1)</button>
        <button className="btn sm ghost" onClick={() => setTrajs([])}>Borrar trayectorias</button>
        <span className="small muted">o haz clic en el plano para lanzar una célula desde ese punto</span>
      </div>
      <svg viewBox="0 0 760 420" style={{ width: '100%', cursor: 'crosshair' }} role="img" aria-label="Retrato de fase del interruptor PU.1–GATA1" onClick={onClick}>
        <defs>
          <marker id="ts-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--text-3)" /></marker>
        </defs>
        <rect x={X0} y={Y0} width={S} height={S} fill="var(--bg-sunken)" stroke="var(--border-strong)" />
        {[0, 1, 2, 3].map((v) => (
          <g key={v}>
            <text x={px(v)} y={Y0 + S + 16} textAnchor="middle" fontSize={12} className="svg-muted">{v}</text>
            <text x={X0 - 8} y={py(v) + 4} textAnchor="end" fontSize={12} className="svg-muted">{v}</text>
          </g>
        ))}
        <text x={X0 + S / 2} y={Y0 + S + 34} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--l-gran)">PU.1 →</text>
        <text x={16} y={Y0 + S / 2} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--l-ery)" transform={`rotate(-90 16 ${Y0 + S / 2})`}>GATA1 →</text>
        {arrows}
        {nullX.map((d, i) => <polyline key={'nx' + i} points={d} fill="none" stroke="var(--l-gran)" strokeWidth={2.4} strokeDasharray="7 4" />)}
        {nullY.map((d, i) => <polyline key={'ny' + i} points={d} fill="none" stroke="var(--l-ery)" strokeWidth={2.4} strokeDasharray="7 4" />)}
        {trajs.map((t, i) => (
          <polyline key={'t' + i} points={t.pts.map(([x, y]) => `${px(Math.min(x, MAX)).toFixed(1)},${py(Math.min(y, MAX)).toFixed(1)}`).join(' ')}
            fill="none" stroke={FATE_COLOR[t.f]} strokeWidth={1.3} opacity={trajs.length > 1 ? 0.55 : 0.95} />
        ))}
        {att.map((a, i) => (
          <g key={'a' + i}>
            <circle cx={px(Math.min(a.x, MAX))} cy={py(Math.min(a.y, MAX))} r={9} fill={FATE_COLOR[a.f]} stroke="var(--bg-elev)" strokeWidth={2.5} />
          </g>
        ))}
        {/* Panel derecho: leyenda y censo */}
        <g transform="translate(450 18)">
          <text x={0} y={0} fontSize={14} fontWeight={700} className="svg-text">Régimen: </text>
          <text x={0} y={20} fontSize={13} className="svg-text">{regime}</text>
          <line x1={0} x2={34} y1={46} y2={46} stroke="var(--l-gran)" strokeWidth={2.4} strokeDasharray="7 4" />
          <text x={42} y={50} fontSize={12.5} className="svg-muted">nulclina de PU.1 (dPU.1/dt = 0)</text>
          <line x1={0} x2={34} y1={68} y2={68} stroke="var(--l-ery)" strokeWidth={2.4} strokeDasharray="7 4" />
          <text x={42} y={72} fontSize={12.5} className="svg-muted">nulclina de GATA1 (dGATA1/dt = 0)</text>
          <circle cx={10} cy={92} r={7} fill="var(--l-stem)" />
          <text x={42} y={96} fontSize={12.5} className="svg-muted">atractor (estado estable)</text>
          <text x={0} y={132} fontSize={14} fontWeight={700} className="svg-text">Destino de las células lanzadas</text>
          {(['mie', 'eri', 'cebado'] as Fate[]).map((f, i) => {
            const n = census[f], tot = trajs.length || 1
            return (
              <g key={f} transform={`translate(0 ${150 + i * 50})`}>
                <text x={0} y={12} fontSize={12.5} className="svg-text">{FATE_LABEL[f]}</text>
                <rect x={0} y={18} width={250} height={16} rx={4} fill="var(--bg-sunken)" stroke="var(--border)" />
                <rect x={0} y={18} width={250 * n / tot} height={16} rx={4} fill={FATE_COLOR[f]} />
                <text x={258} y={31} fontSize={12.5} className="svg-muted">{trajs.length ? n : '—'}</text>
              </g>
            )
          })}
          <text x={0} y={318} fontSize={12} className="svg-muted">Modelo de Huang et al. (2007): n = 4, θ = 0,5,</text>
          <text x={0} y={334} fontSize={12} className="svg-muted">degradación k = 1; unidades arbitrarias.</text>
          <text x={0} y={358} fontSize={12} className="svg-muted">Lectura tipo flip-flop: Q = 1 si GATA1 &gt; PU.1.</text>
        </g>
      </svg>
    </div>
  )
}

/* ═════════════════════ 3 · Receptor → vía → efecto ═════════════════════ */

type RClass = 'tipo1' | 'gc' | 'rtk' | 'gpcr' | 'notch'
interface Rec {
  id: string; name: string; cls: RClass; ligand: string; source: string
  kin: [string, string]; path: string[]; target: string; effect: ReactNode; cite: string; also?: string[]
}
export const RECEPTORS: Rec[] = [
  { id: 'epor', name: 'EPO-R', cls: 'tipo1', ligand: 'EPO', source: 'riñón (fibroblastos intersticiales)', kin: ['JAK2', 'JAK2'],
    path: ['STAT5', 'PI3K/AKT', 'MAPK'], target: 'BFU-E tardía, CFU-E y eritroblastos tempranos',
    effect: <>Sobre todo <b>supervivencia</b> (BCL-XL ↑) y proliferación del progenitor eritroide.</>, cite: 'morris-2018', also: ['haase-2013'] },
  { id: 'mpl', name: 'c-Mpl (CD110, receptor de TPO)', cls: 'tipo1', ligand: 'TPO', source: 'hígado', kin: ['JAK2', 'JAK2'],
    path: ['STAT', 'PI3K/AKT', 'MAPK'], target: 'HSC, progenitores y megacariocitos; también plaquetas',
    effect: <>Proliferación y maduración megacariocítica y <b>mantenimiento de las HSC</b>. Las plaquetas captan y destruyen la TPO a través de c-Mpl.</>, cite: 'kaushansky-2005', also: ['morris-2018'] },
  { id: 'gcsfr', name: 'G-CSF-R (CD114)', cls: 'tipo1', ligand: 'G-CSF', source: 'endotelio, macrófagos, fibroblastos', kin: ['JAK', 'JAK'],
    path: ['STAT3', 'PI3K/AKT', 'MAPK'], target: 'progenitores granulocíticos y neutrófilos',
    effect: <>Proliferación y diferenciación neutrofílica y salida de neutrófilos. Su gen lo activa <b>C/EBPα</b>: sin C/EBPα no hay receptor ni respuesta al G-CSF.</>, cite: 'morris-2018', also: ['zhang-1997'] },
  { id: 'il7r', name: 'IL-7R (IL-7Rα + γc)', cls: 'gc', ligand: 'IL-7', source: 'estroma medular y tímico', kin: ['JAK1', 'JAK3'],
    path: ['STAT5', 'PI3K/AKT'], target: 'progenitores linfoides (CLP, pro-B, timocitos tempranos)',
    effect: <>Supervivencia y proliferación linfoide. Sin IL-7R, la línea B se detiene en pre-pro-B y no se expresa bien <b>EBF1</b>.</>, cite: 'morris-2018', also: ['boller-2014'] },
  { id: 'kit', name: 'c-Kit (CD117)', cls: 'rtk', ligand: 'SCF (dímero)', source: 'células CAR/LepR⁺ y endotelio', kin: ['cinasa', 'cinasa'],
    path: ['PI3K/AKT', 'RAS–MAPK', 'proteínas con SH2/PTB'], target: 'HSC, progenitores tempranos y mastocitos',
    effect: <>Supervivencia, proliferación y migración; actúa <b>en sinergia</b> con citocinas de receptor tipo I (IL-3, TPO, EPO).</>, cite: 'lennartsson-2012', also: ['metcalf-2008'] },
  { id: 'flt3', name: 'Flt3 (CD135)', cls: 'rtk', ligand: 'Flt3L', source: 'estroma y otras células', kin: ['cinasa', 'cinasa'],
    path: ['PI3K/AKT', 'RAS–MAPK', 'STAT5'], target: 'progenitores linfoides-mieloides (LMPP) y células dendríticas',
    effect: <>Expansión de los progenitores tempranos; potencia a otras citocinas. Su expresión marca a los LMPP, que ya no producen eritrocitos ni plaquetas.</>, cite: 'metcalf-2008', also: ['adolfsson-2005'] },
  { id: 'cxcr4', name: 'CXCR4 (CD184)', cls: 'gpcr', ligand: 'CXCL12 (SDF-1)', source: 'células CAR (reticulares) y osteoblastos', kin: ['Gαi', 'Gβγ'],
    path: ['↓ AMPc', 'PI3K', 'integrinas activadas'], target: 'HSC y progenitores del nicho',
    effect: <><b>Retención</b> en el nicho y <b>quiescencia</b>: al eliminar CXCR4 en el ratón adulto caen mucho las HSC. Bloquearlo «moviliza» las HSC a la sangre.</>, cite: 'sugiyama-2006' },
  { id: 'notch1', name: 'Notch1', cls: 'notch', ligand: 'DLL4 (en la célula vecina)', source: 'epitelio del timo', kin: ['ADAM', 'γ-secretasa'],
    path: ['NICD → núcleo', 'RBPJ (CSL)', 'Hes1, Gata3, Tcf7'], target: 'progenitores que llegan al timo',
    effect: <>Especificación <b>T</b>: sin Notch1 no hay linfocitos T y aparecen linfocitos B en el timo.</>, cite: 'hosokawa-2021' },
]

const CLS_INFO: Record<RClass, { title: string; steps: string[] }> = {
  tipo1: { title: 'Receptor de citocinas de tipo I (homodímero) + JAK', steps: [
    'El ligando une dos cadenas idénticas del receptor (a menudo ya pre-dimerizadas) y las reorienta.',
    'Las JAK asociadas a cada cadena se acercan y se transfosforilan (el receptor no tiene actividad cinasa propia).',
    'Las JAK fosforilan tirosinas de la cola del receptor: sitios de anclaje.',
    'Las STAT se anclan por su dominio SH2, son fosforiladas, se liberan y dimerizan.',
    'El dímero de STAT entra al núcleo y activa genes (supervivencia, proliferación). SOCS/CIS apagan la señal (retroalimentación negativa).',
  ] },
  gc: { title: 'Receptor tipo I heterodímero con cadena γ común (γc)', steps: [
    'La IL-7 une la cadena IL-7Rα y recluta la cadena γc (compartida con IL-2, IL-4, IL-9, IL-15 e IL-21).',
    'JAK1 (en IL-7Rα) y JAK3 (en γc) se transfosforilan.',
    'Fosforilan tirosinas de IL-7Rα, donde se anclan STAT5 y PI3K.',
    'STAT5 fosforilada dimeriza.',
    'En el núcleo activa genes de supervivencia y, en la línea B, contribuye a expresar EBF1.',
  ] },
  rtk: { title: 'Receptor tirosina cinasa (clase III)', steps: [
    'El ligando (dimérico en el caso del SCF) junta dos receptores.',
    'El dominio cinasa intracelular de cada receptor fosforila al otro (autofosforilación): aquí la cinasa es parte del receptor.',
    'Las fosfotirosinas reclutan proteínas con dominios SH2 o PTB.',
    'Se activan PI3K/AKT (supervivencia) y RAS–MAPK (proliferación).',
    'Efecto: supervivencia, proliferación y migración; sinergia con citocinas de receptor tipo I.',
  ] },
  gpcr: { title: 'Receptor de quimiocina acoplado a proteína G (7 segmentos transmembrana)', steps: [
    'CXCL12 se une al receptor de siete hélices transmembrana.',
    'El receptor activa la proteína G heterotrimérica: Gαi cambia GDP por GTP y se separa de Gβγ.',
    'Gαi baja el AMPc; Gβγ activa PI3K y otras vías.',
    'Se activan integrinas y el citoesqueleto: adhesión y migración hacia el gradiente de CXCL12.',
    'Efecto: la HSC queda retenida en el nicho y en reposo (G0).',
  ] },
  notch: { title: 'Notch: señal por contacto célula–célula y proteólisis', steps: [
    'El ligando DLL4 está anclado en la membrana de la célula vecina (epitelio tímico): hace falta contacto.',
    'La unión «tira» de Notch y expone un sitio de corte para la proteasa ADAM.',
    'La γ-secretasa corta dentro de la membrana y libera el dominio intracelular (NICD).',
    'NICD entra al núcleo y se une a RBPJ (CSL), que pasa de represor a activador.',
    'Se encienden Hes1, Gata3 y Tcf7: comienza el programa T.',
  ] },
}

function ReceptorArt({ r, step }: { r: Rec; step: number }) {
  const hi = (s: number) => (step >= s ? 1 : 0.25)
  const M = 150 // membrana (y)
  const lig = 'var(--warn)', rec = 'var(--info)', kin = 'var(--l-meg)', sig = 'var(--ok)'
  const nucleus = (
    <g opacity={hi(4)}>
      <ellipse cx={600} cy={300} rx={140} ry={52} fill="var(--bg-sunken)" stroke="var(--nucleus-light)" strokeWidth={2} strokeDasharray="6 4" />
      <text x={600} y={268} textAnchor="middle" fontSize={12.5} className="svg-muted">núcleo</text>
      <text x={600} y={300} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">{r.path[r.path.length - 1].includes('Hes') ? r.path[2] : 'genes diana'}</text>
      <text x={600} y={320} textAnchor="middle" fontSize={12} className="svg-muted">{r.target.length > 40 ? r.target.slice(0, 40) + '…' : r.target}</text>
    </g>
  )
  const membrane = (
    <g>
      <rect x={10} y={M - 14} width={740} height={28} fill="var(--warn-soft)" opacity={0.7} />
      <line x1={10} x2={750} y1={M - 14} y2={M - 14} stroke="var(--border-strong)" />
      <line x1={10} x2={750} y1={M + 14} y2={M + 14} stroke="var(--border-strong)" />
      <text x={20} y={M - 22} fontSize={12} className="svg-muted">exterior</text>
      <text x={20} y={M + 32} fontSize={12} className="svg-muted">citoplasma</text>
    </g>
  )
  if (r.cls === 'tipo1' || r.cls === 'gc') {
    const c2 = r.cls === 'gc' ? 'var(--l-lymph)' : rec
    return (
      <g>
        {membrane}
        <g opacity={hi(0)}>
          <ellipse cx={230} cy={58} rx={34} ry={22} fill={lig} />
          <text x={230} y={63} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{r.ligand}</text>
          <rect x={196} y={80} width={20} height={110} rx={8} fill={rec} />
          <rect x={244} y={80} width={20} height={110} rx={8} fill={c2} />
          {r.cls === 'gc' && <text x={290} y={100} fontSize={12} className="svg-muted">IL-7Rα + γc</text>}
        </g>
        <g opacity={hi(1)}>
          <ellipse cx={192} cy={210} rx={30} ry={18} fill={kin} />
          <ellipse cx={268} cy={210} rx={30} ry={18} fill={kin} />
          <text x={192} y={215} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{r.kin[0]}</text>
          <text x={268} y={215} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{r.kin[1]}</text>
          <path d="M210 200 Q230 186 250 200" fill="none" stroke={kin} strokeWidth={2} markerEnd="url(#rp-arr)" />
        </g>
        <g opacity={hi(2)}>
          {[170, 182].map((y) => <g key={y}><circle cx={206} cy={y} r={7} fill={sig} /><text x={206} y={y + 4} textAnchor="middle" fontSize={9} fill="#fff" fontWeight={700}>P</text></g>)}
          {[170, 182].map((y) => <g key={'b' + y}><circle cx={254} cy={y} r={7} fill={sig} /><text x={254} y={y + 4} textAnchor="middle" fontSize={9} fill="#fff" fontWeight={700}>P</text></g>)}
        </g>
        <g opacity={hi(3)}>
          <rect x={300} y={222} width={74} height={26} rx={13} fill={sig} />
          <text x={337} y={240} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth={3} paintOrder="stroke">{r.path[0]}</text>
          <rect x={300} y={252} width={74} height={26} rx={13} fill={sig} />
          <text x={337} y={270} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth={3} paintOrder="stroke">{r.path[0]}</text>
          <line x1={378} y1={258} x2={456} y2={290} stroke={sig} strokeWidth={2.4} markerEnd="url(#rp-arr)" />
          <text x={300} y={300} fontSize={12} className="svg-muted">otras vías: {r.path.slice(1).join(', ')}</text>
          <rect x={60} y={260} width={84} height={24} rx={12} fill="var(--bad-soft)" stroke="var(--bad)" />
          <text x={102} y={276} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--bad)">SOCS/CIS</text>
          <line x1={146} y1={266} x2={176} y2={226} stroke="var(--bad)" strokeWidth={2} />
          <line x1={168} y1={222} x2={184} y2={230} stroke="var(--bad)" strokeWidth={3} />
        </g>
        {nucleus}
      </g>
    )
  }
  if (r.cls === 'rtk') {
    return (
      <g>
        {membrane}
        <g opacity={hi(0)}>
          <ellipse cx={215} cy={52} rx={26} ry={18} fill={lig} /><ellipse cx={255} cy={52} rx={26} ry={18} fill={lig} />
          <text x={235} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={lig}>{r.ligand}</text>
          {[198, 252].map((x) => <g key={x}>
            {[76, 96, 116].map((y) => <ellipse key={y} cx={x + 10} cy={y} rx={14} ry={9} fill={rec} />)}
            <rect x={x} y={124} width={20} height={56} rx={8} fill={rec} />
          </g>)}
          <text x={300} y={96} fontSize={12} className="svg-muted">dominios tipo Ig (extracelulares)</text>
        </g>
        <g opacity={hi(1)}>
          <rect x={186} y={182} width={44} height={44} rx={8} fill={kin} />
          <rect x={240} y={182} width={44} height={44} rx={8} fill={kin} />
          <text x={235} y={244} textAnchor="middle" fontSize={12} className="svg-muted">dominio cinasa propio</text>
        </g>
        <g opacity={hi(2)}>
          {[196, 220, 250, 274].map((x) => <g key={x}><circle cx={x} cy={204} r={7} fill={sig} /><text x={x} y={208} textAnchor="middle" fontSize={9} fill="#fff" fontWeight={700}>P</text></g>)}
        </g>
        <g opacity={hi(3)}>
          {r.path.slice(0, 2).map((t, i) => <g key={t}>
            <rect x={320} y={196 + i * 34} width={110} height={26} rx={13} fill={sig} />
            <text x={375} y={214 + i * 34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth={3} paintOrder="stroke">{t}</text>
          </g>)}
          <line x1={434} y1={230} x2={462} y2={280} stroke={sig} strokeWidth={2.4} markerEnd="url(#rp-arr)" />
        </g>
        {nucleus}
      </g>
    )
  }
  if (r.cls === 'gpcr') {
    const xs = [170, 192, 214, 236, 258, 280, 302]
    return (
      <g>
        {membrane}
        <g opacity={hi(0)}>
          <circle cx={236} cy={66} r={22} fill={lig} />
          <text x={236} y={40} textAnchor="middle" fontSize={13} fontWeight={700} fill={lig}>{r.ligand}</text>
          <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${i % 2 ? M + 22 : M - 22} L${x + 11} ${i % 2 ? M - 22 : M + 22}`).join(' ')} fill="none" stroke={rec} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
          <text x={340} y={M - 30} fontSize={12} className="svg-muted">7 hélices transmembrana</text>
        </g>
        <g opacity={hi(1)}>
          <ellipse cx={226} cy={210} rx={28} ry={18} fill={kin} /><text x={226} y={215} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{r.kin[0]}</text>
          <ellipse cx={286} cy={210} rx={28} ry={18} fill="var(--analogy)" /><text x={286} y={215} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{r.kin[1]}</text>
          <text x={256} y={244} textAnchor="middle" fontSize={12} className="svg-muted">proteína G heterotrimérica</text>
        </g>
        <g opacity={hi(2)}>
          {r.path.map((t, i) => <g key={t}>
            <rect x={340} y={186 + i * 30} width={150} height={24} rx={12} fill={sig} />
            <text x={415} y={203 + i * 30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth={3} paintOrder="stroke">{t}</text>
          </g>)}
        </g>
        <g opacity={hi(3)}>
          <text x={40} y={290} fontSize={13} fontWeight={700} className="svg-text">adhesión + migración</text>
          <text x={40} y={308} fontSize={12} className="svg-muted">hacia el gradiente de CXCL12</text>
        </g>
        <g opacity={hi(4)}>
          <ellipse cx={600} cy={300} rx={140} ry={52} fill="var(--bg-sunken)" stroke="var(--l-stem)" strokeWidth={2} strokeDasharray="6 4" />
          <text x={600} y={296} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">HSC retenida y quiescente</text>
          <text x={600} y={316} textAnchor="middle" fontSize={12} className="svg-muted">(nicho perivascular)</text>
        </g>
      </g>
    )
  }
  // notch
  return (
    <g>
      <g opacity={hi(0)}>
        <rect x={10} y={10} width={740} height={34} fill="var(--mono-soft, var(--info-soft))" opacity={0.8} />
        <text x={20} y={32} fontSize={12.5} className="svg-text">célula vecina: epitelio tímico</text>
        <rect x={226} y={34} width={18} height={50} rx={7} fill={lig} />
        <text x={276} y={66} fontSize={13} fontWeight={700} fill={lig}>{r.ligand}</text>
      </g>
      {membrane}
      <g opacity={hi(1)}>
        <rect x={226} y={86} width={18} height={50} rx={7} fill={rec} />
        <rect x={226} y={164} width={18} height={40} rx={7} fill={rec} />
        <text x={214} y={120} textAnchor="end" fontSize={12.5} fontWeight={700} fill="var(--bad)">✂ ADAM</text>
      </g>
      <g opacity={hi(2)}>
        <text x={258} y={156} fontSize={12.5} fontWeight={700} fill="var(--bad)">✂ γ-secretasa</text>
        <rect x={300} y={212} width={64} height={26} rx={13} fill={sig} />
        <text x={332} y={230} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.35)" strokeWidth={3} paintOrder="stroke">NICD</text>
        <line x1={250} y1={204} x2={298} y2={222} stroke={sig} strokeWidth={2.2} markerEnd="url(#rp-arr)" />
        <line x1={366} y1={232} x2={466} y2={282} stroke={sig} strokeWidth={2.4} markerEnd="url(#rp-arr)" />
      </g>
      <g opacity={hi(3)}>
        <rect x={520} y={312} width={70} height={24} rx={12} fill={kin} />
        <text x={555} y={329} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">RBPJ</text>
      </g>
      {nucleus}
    </g>
  )
}

export function ReceptorPathways() {
  const [sel, setSel] = useState('epor')
  const [step, setStep] = useState(4)
  const r = RECEPTORS.find((x) => x.id === sel)!
  const info = CLS_INFO[r.cls]
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {RECEPTORS.map((x) => (
          <button key={x.id} className={`btn sm ${sel === x.id ? 'on' : ''}`} onClick={() => { setSel(x.id); setStep(0) }}>{x.name.split(' (')[0]}</button>
        ))}
      </div>
      <div className="btn-row" style={{ marginBottom: 6 }}>
        <span className="small muted">Paso:</span>
        <div className="seg">
          {info.steps.map((_, i) => <button key={i} className={step === i ? 'on' : ''} onClick={() => setStep(i)}>{i + 1}</button>)}
        </div>
        <button className="btn sm" onClick={() => setStep((step + 1) % info.steps.length)}>Siguiente →</button>
      </div>
      <p className="small" style={{ margin: '4px 0 6px', minHeight: 40 }}><b>{info.title}.</b> {step + 1}. {info.steps[step]}</p>
      <svg viewBox="0 0 760 360" style={{ width: '100%' }} role="img" aria-label={`Vía de señalización de ${r.name}`}>
        <defs>
          <marker id="rp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ok)" /></marker>
        </defs>
        <ReceptorArt r={r} step={step} />
      </svg>
      <div className="grid-3" style={{ marginTop: 6 }}>
        <div className="card"><h4>Receptor y ligando</h4><p><b>{r.name}</b> · ligando: {r.ligand} (fuente: {r.source})</p></div>
        <div className="card"><h4>Dónde actúa</h4><p>{r.target}</p></div>
        <div className="card"><h4>Efecto <Cite id={r.cite} also={r.also} /></h4><p>{r.effect}</p></div>
      </div>
    </div>
  )
}

/* ═════════════════════ 4 · Citometría de flujo: compuertas sucesivas ═════════════════════ */

interface Gate {
  xl: string; yl: string; title: string; keep: string
  // clústeres: centro (0–1), dispersión, peso relativo, ¿dentro de la compuerta?
  clusters: { cx: number; cy: number; sx: number; sy: number; w: number; inGate: boolean; label?: string }[]
  box: [number, number, number, number] // x0, y0, x1, y1 en 0–1
  frac: ReactNode
}
const HUMAN: Gate[] = [
  { xl: 'Marcadores de linaje (Lin)', yl: 'CD34', title: 'Médula ósea: células nucleadas', keep: 'Lin⁻ CD34⁺',
    clusters: [{ cx: 0.72, cy: 0.18, sx: 0.12, sy: 0.08, w: 0.85, inGate: false, label: 'maduras y precursoras (Lin⁺)' }, { cx: 0.22, cy: 0.2, sx: 0.08, sy: 0.07, w: 0.08, inGate: false }, { cx: 0.2, cy: 0.75, sx: 0.07, sy: 0.08, w: 0.07, inGate: true }],
    box: [0.04, 0.55, 0.4, 0.97], frac: <>CD34⁺ ≈ <b>1–3 %</b> de las células de la MO humana <Cite id="darena-1996" /></> },
  { xl: 'CD38', yl: 'CD34', title: 'Dentro de Lin⁻ CD34⁺', keep: 'CD38⁻',
    clusters: [{ cx: 0.68, cy: 0.6, sx: 0.12, sy: 0.12, w: 0.85, inGate: false, label: 'progenitoras (CD38⁺)' }, { cx: 0.15, cy: 0.72, sx: 0.06, sy: 0.08, w: 0.15, inGate: true }],
    box: [0.03, 0.5, 0.32, 0.97], frac: <>Solo el <b>1–10 %</b> de las CD34⁺ no expresa CD38 <Cite id="bhatia-1997" /></> },
  { xl: 'CD45RA', yl: 'CD90 (Thy-1)', title: 'Dentro de CD34⁺ CD38⁻', keep: 'CD90⁺ CD45RA⁻ (HSC)',
    clusters: [{ cx: 0.2, cy: 0.75, sx: 0.07, sy: 0.07, w: 0.3, inGate: true, label: 'HSC' }, { cx: 0.2, cy: 0.22, sx: 0.07, sy: 0.07, w: 0.4, inGate: false, label: 'MPP' }, { cx: 0.75, cy: 0.22, sx: 0.08, sy: 0.07, w: 0.3, inGate: false, label: 'MLP' }],
    box: [0.03, 0.52, 0.42, 0.97], frac: <>Subdivisión de Majeti: HSC, MPP (CD90⁻ CD45RA⁻) y MLP (CD90⁻ CD45RA⁺) <Cite id="majeti-2007" /></> },
  { xl: 'CD49f', yl: 'CD90', title: 'Dentro de CD90⁺ CD45RA⁻', keep: 'CD49f⁺ (LT-HSC)',
    clusters: [{ cx: 0.72, cy: 0.7, sx: 0.08, sy: 0.08, w: 0.45, inGate: true, label: 'LT-HSC' }, { cx: 0.25, cy: 0.66, sx: 0.08, sy: 0.08, w: 0.55, inGate: false }],
    box: [0.5, 0.42, 0.97, 0.97], frac: <>CD49f⁺: la fracción con injerto a largo plazo desde <b>una sola célula</b> <Cite id="notta-2011" /></> },
]
const MOUSE: Gate[] = [
  { xl: 'Marcadores de linaje (Lin)', yl: 'c-Kit (CD117)', title: 'Médula ósea de ratón', keep: 'Lin⁻',
    clusters: [{ cx: 0.72, cy: 0.25, sx: 0.12, sy: 0.12, w: 0.85, inGate: false, label: 'Lin⁺' }, { cx: 0.2, cy: 0.55, sx: 0.08, sy: 0.2, w: 0.15, inGate: true }],
    box: [0.03, 0.05, 0.4, 0.97], frac: <>Se descartan las células con marcadores de linaje maduro</> },
  { xl: 'Sca-1', yl: 'c-Kit (CD117)', title: 'Dentro de Lin⁻', keep: 'Sca-1⁺ c-Kit⁺ («LSK»)',
    clusters: [{ cx: 0.25, cy: 0.75, sx: 0.08, sy: 0.07, w: 0.55, inGate: false, label: 'Lin⁻ Sca-1⁻ c-Kit⁺ (CMP, GMP, MEP)' }, { cx: 0.75, cy: 0.75, sx: 0.07, sy: 0.07, w: 0.2, inGate: true, label: 'LSK' }, { cx: 0.35, cy: 0.25, sx: 0.12, sy: 0.08, w: 0.25, inGate: false }],
    box: [0.55, 0.55, 0.97, 0.97], frac: <>Sca-1 no tiene equivalente humano: por eso los paneles no se traducen uno a uno <Cite id="laurenti" /></> },
  { xl: 'CD48', yl: 'CD150', title: 'Dentro de LSK (código SLAM)', keep: 'CD150⁺ CD48⁻ (HSC)',
    clusters: [{ cx: 0.2, cy: 0.75, sx: 0.07, sy: 0.07, w: 0.2, inGate: true, label: 'HSC' }, { cx: 0.2, cy: 0.22, sx: 0.07, sy: 0.07, w: 0.3, inGate: false, label: 'MPP' }, { cx: 0.72, cy: 0.3, sx: 0.1, sy: 0.12, w: 0.5, inGate: false, label: 'restringidos (CD48⁺)' }],
    box: [0.03, 0.52, 0.4, 0.97], frac: <>HSC = CD150⁺ CD48⁻ (CD244⁻); MPP = CD150⁻ CD48⁻; progenitores restringidos = CD48⁺ <Cite id="kiel-2005" /></> },
]

export function FlowGating() {
  const [sp, setSp] = useState<'humano' | 'raton'>('humano')
  const [k, setK] = useState(0)
  const gates = sp === 'humano' ? HUMAN : MOUSE
  const g = gates[Math.min(k, gates.length - 1)]
  const pts = useMemo(() => {
    const R = rng(1234 + k * 17 + (sp === 'humano' ? 0 : 999))
    const gauss = () => Math.sqrt(-2 * Math.log(R() + 1e-12)) * Math.cos(2 * Math.PI * R())
    const out: { x: number; y: number; inG: boolean }[] = []
    g.clusters.forEach((c) => {
      const n = Math.round(c.w * 900)
      for (let i = 0; i < n; i++) out.push({ x: Math.min(0.99, Math.max(0.01, c.cx + c.sx * gauss())), y: Math.min(0.99, Math.max(0.01, c.cy + c.sy * gauss())), inG: c.inGate })
    })
    return out
  }, [g, k, sp])
  const X0 = 60, Y0 = 16, S = 300
  const px = (v: number) => X0 + v * S, py = (v: number) => Y0 + (1 - v) * S
  const [bx0, by0, bx1, by1] = g.box
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={sp === 'humano' ? 'on' : ''} onClick={() => { setSp('humano'); setK(0) }}>Humano</button>
          <button className={sp === 'raton' ? 'on' : ''} onClick={() => { setSp('raton'); setK(0) }}>Ratón</button>
        </div>
        <span className="small muted">Compuerta:</span>
        <div className="seg">
          {gates.map((_, i) => <button key={i} className={k === i ? 'on' : ''} onClick={() => setK(i)}>{i + 1}</button>)}
        </div>
        <button className="btn sm" onClick={() => setK((k + 1) % gates.length)}>Siguiente compuerta →</button>
      </div>
      <svg viewBox="0 0 760 370" style={{ width: '100%' }} role="img" aria-label="Estrategia de compuertas de citometría de flujo">
        <rect x={X0} y={Y0} width={S} height={S} fill="var(--bg-sunken)" stroke="var(--border-strong)" />
        {pts.map((p, i) => <circle key={i} cx={px(p.x)} cy={py(p.y)} r={1.9} fill={p.inG ? 'var(--l-stem)' : 'var(--text-3)'} opacity={p.inG ? 0.85 : 0.45} />)}
        <rect x={px(bx0)} y={py(by1)} width={(bx1 - bx0) * S} height={(by1 - by0) * S} fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeDasharray="7 4" />
        {g.clusters.filter((c) => c.label).map((c) => (
          <text key={c.label} x={px(Math.min(0.9, c.cx))} y={py(c.cy) - (c.sy * S) - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">{c.label}</text>
        ))}
        <text x={X0 + S / 2} y={Y0 + S + 22} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">{g.xl} →</text>
        <text x={22} y={Y0 + S / 2} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text" transform={`rotate(-90 22 ${Y0 + S / 2})`}>{g.yl} →</text>
        <text x={X0} y={Y0 + S + 40} fontSize={11.5} className="svg-muted">ejes en escala logarítmica de fluorescencia (− / +)</text>
        <g transform="translate(400 24)">
          <text x={0} y={0} fontSize={14} fontWeight={700} className="svg-text">{sp === 'humano' ? 'Panel humano' : 'Panel de ratón'}</text>
          {gates.map((gg, i) => (
            <g key={i} transform={`translate(0 ${24 + i * 54})`} opacity={i <= k ? 1 : 0.4}>
              <rect x={0} y={0} width={340} height={44} rx={8} fill={i === k ? 'var(--accent-soft)' : 'var(--bg-elev)'} stroke={i === k ? 'var(--accent)' : 'var(--border)'} />
              <text x={12} y={18} fontSize={12} className="svg-muted">{i + 1}. {gg.title}</text>
              <text x={12} y={36} fontSize={13.5} fontWeight={700} className="svg-text">→ se queda: {gg.keep}</text>
            </g>
          ))}
        </g>
      </svg>
      <p className="small" style={{ marginTop: 4 }}>{g.frac}. Las nubes de puntos son <b>simuladas</b> y sobrerrepresentan la población rara para que se vea.</p>
    </div>
  )
}
