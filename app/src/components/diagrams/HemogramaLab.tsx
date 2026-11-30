// Diagramas del módulo «Valores e índices del hemograma humano» (2.ª parte):
// variación con la edad, el sexo y la altitud; cómo mide el analizador (Coulter, dispersión de luz, Hb);
// y el algoritmo de lectura del curso como árbol de decisión. Fuentes: src/content/sources/m16.ts.

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { rng } from './CellGlyph'
import { Tex } from '../ui/Tex'
import { COURSE_REF, fmt } from './Hemograma'

/* ───────── 1 · Variación con la edad, el sexo y la altitud ───────── */

type AgeTab = 'hb' | 'leuco' | 'altitud'

// Eje de edad: log10(días + 1), de 0 a 20 años
const AGE_TICKS: [number, string][] = [[0, 'nacer'], [7, '1 sem'], [30, '1 mes'], [90, '3 m'], [180, '6 m'], [365, '1 a'], [5 * 365, '5 a'], [12 * 365, '12 a'], [20 * 365, '20 a']]
// Curva esquemática de Hb (g/dL); puntos con fuente marcados con `src`
const HB_CURVE: { d: number; v: number; src?: string }[] = [
  { d: 0, v: 16.5, src: 'Hb al nacer a término ≈ 16,5 g/dL' }, { d: 2, v: 18.5, src: '1–3 días: ≈ 18,5 g/dL' }, { d: 14, v: 16 },
  { d: 45, v: 12 }, { d: 70, v: 10.2, src: 'Nadir fisiológico a los 2–3 meses: 9–11 g/dL' }, { d: 150, v: 11.5 }, { d: 365, v: 12 },
  { d: 5 * 365, v: 12.5 }, { d: 12 * 365, v: 13.5 },
]
const NEU: [number, number][] = [[0, 11], [3, 8], [7, 5], [30, 4], [180, 3.5], [730, 3.5], [5 * 365, 4], [10 * 365, 4.3], [20 * 365, 4.4]]
const LIN: [number, number][] = [[0, 5], [3, 5], [7, 5.5], [30, 6.5], [180, 7.2], [730, 6], [5 * 365, 4], [10 * 365, 3], [20 * 365, 2.5]]
const ALT = [
  { pop: 'EE. UU. (nivel del mar)', h: 15.3, m: 13.4 },
  { pop: 'Andes (Bolivia)', h: 17.9, m: 16.8 },
  { pop: 'Tíbet', h: 16.7, m: 15.0 },
  { pop: 'Etiopía', h: 15.9, m: 15.0 },
]

export function AgeSexAltitude() {
  const [tab, setTab] = useState<AgeTab>('hb')
  const [hover, setHover] = useState<string | null>(null)
  const W = 860, H = 300, pl = 56, pr = 30, pt = 20, pb = 46
  const xa = (d: number) => pl + (Math.log10(d + 1) / Math.log10(20 * 365 + 1)) * (W - pl - pr)
  const smooth = (pts: [number, number][], y: (v: number) => number) => pts.map(([d, v], i) => `${i ? 'L' : 'M'}${xa(d)} ${y(v)}`).join(' ')
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={tab === 'hb' ? 'on' : ''} onClick={() => setTab('hb')}>Hb con la edad y el sexo</button>
        <button className={tab === 'leuco' ? 'on' : ''} onClick={() => setTab('leuco')}>Neutrófilos y linfocitos en la infancia</button>
        <button className={tab === 'altitud' ? 'on' : ''} onClick={() => setTab('altitud')}>Altitud</button>
      </div>
      {tab !== 'altitud' ? (() => {
        const yMax = tab === 'hb' ? 20 : 12, yMin = tab === 'hb' ? 8 : 0
        const y = (v: number) => pt + (1 - (v - yMin) / (yMax - yMin)) * (H - pt - pb)
        const yt = tab === 'hb' ? [8, 10, 12, 14, 16, 18, 20] : [0, 2, 4, 6, 8, 10, 12]
        const hbPts = HB_CURVE.map((p) => [p.d, p.v] as [number, number])
        return (
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Variación con la edad">
            {yt.map((v) => (
              <g key={v}>
                <line x1={pl} x2={W - pr} y1={y(v)} y2={y(v)} stroke="var(--border)" />
                <text x={pl - 6} y={y(v) + 4} fontSize={11} textAnchor="end" className="svg-muted">{v}</text>
              </g>
            ))}
            {AGE_TICKS.map(([d, l]) => (
              <g key={d}>
                <line x1={xa(d)} x2={xa(d)} y1={H - pb} y2={H - pb + 5} stroke="var(--text-3)" />
                <text x={xa(d)} y={H - pb + 18} fontSize={11} textAnchor="middle" className="svg-muted">{l}</text>
              </g>
            ))}
            <text x={(W + pl) / 2} y={H - 4} fontSize={12} textAnchor="middle" className="svg-muted">edad (escala logarítmica)</text>
            <text x={14} y={(H - pb + pt) / 2} fontSize={11.5} className="svg-muted" textAnchor="middle" transform={`rotate(-90 14 ${(H - pb + pt) / 2})`}>{tab === 'hb' ? 'Hb (g/dL)' : '× 10³/µL'}</text>
            {tab === 'hb' ? (
              <g>
                <rect x={xa(55)} y={y(11)} width={xa(95) - xa(55)} height={y(9) - y(11)} fill="var(--info-soft)" />
                <path d={smooth(hbPts, y)} fill="none" stroke="var(--l-ery)" strokeWidth={3} />
                <path d={`M ${xa(12 * 365)} ${y(13.5)} L ${xa(20 * 365)} ${y(15.5)}`} stroke="var(--info)" strokeWidth={3} fill="none" />
                <path d={`M ${xa(12 * 365)} ${y(13.5)} L ${xa(20 * 365)} ${y(13.5)}`} stroke="var(--acido)" strokeWidth={3} fill="none" />
                <rect x={W - pr - 8} y={y(COURSE_REF.hb.H[1])} width={7} height={y(COURSE_REF.hb.H[0]) - y(COURSE_REF.hb.H[1])} fill="var(--info)" opacity={0.35} />
                <rect x={W - pr - 1} y={y(COURSE_REF.hb.M[1])} width={7} height={y(COURSE_REF.hb.M[0]) - y(COURSE_REF.hb.M[1])} fill="var(--acido)" opacity={0.35} />
                <text x={xa(20 * 365) - 6} y={y(15.5) - 8} fontSize={12} textAnchor="end" fill="var(--info)" fontWeight={700}>hombre (andrógenos)</text>
                <text x={xa(20 * 365) - 6} y={y(13.5) + 18} fontSize={12} textAnchor="end" fill="var(--acido)" fontWeight={700}>mujer</text>
                <text x={xa(75)} y={y(9) + 16} fontSize={11.5} textAnchor="middle" fill="var(--info)">nadir fisiológico</text>
                {HB_CURVE.filter((p) => p.src).map((p) => (
                  <circle key={p.d} cx={xa(p.d)} cy={y(p.v)} r={6} fill="var(--l-ery)" stroke="var(--bg-elev)" strokeWidth={2} style={{ cursor: 'help' }}
                    onMouseEnter={() => setHover(p.src!)} onMouseLeave={() => setHover(null)} />
                ))}
                <text x={xa(0) + 10} y={y(19.2)} fontSize={11.5} className="svg-muted">HbF alta al nacer (cambio a HbA en los primeros meses)</text>
              </g>
            ) : (
              <g>
                <path d={smooth(NEU, y)} fill="none" stroke="var(--l-gran)" strokeWidth={3} />
                <path d={smooth(LIN, y)} fill="none" stroke="var(--l-lymph)" strokeWidth={3} />
                <circle cx={xa(6)} cy={y(5.3)} r={6} fill="none" stroke="var(--text)" strokeWidth={2} />
                <circle cx={xa(5 * 365)} cy={y(4)} r={6} fill="none" stroke="var(--text)" strokeWidth={2} />
                <text x={xa(6)} y={y(5.3) - 12} fontSize={11.5} textAnchor="middle" className="svg-text">1.er cruce</text>
                <text x={xa(5 * 365)} y={y(4) - 12} fontSize={11.5} textAnchor="middle" className="svg-text">2.º cruce (~5 años)</text>
                <text x={xa(180)} y={y(7.2) - 10} fontSize={12} textAnchor="middle" fill="var(--l-lymph)" fontWeight={700}>linfocitos (máximo ~6 meses)</text>
                <text x={xa(0) + 6} y={y(11) - 8} fontSize={12} fill="var(--l-gran)" fontWeight={700}>neutrófilos (máximos al nacer)</text>
                <rect x={xa(7)} y={pt} width={xa(5 * 365) - xa(7)} height={H - pt - pb} fill="var(--l-lymph)" opacity={0.06} />
                <text x={(xa(7) + xa(5 * 365)) / 2} y={pt + 14} fontSize={11.5} textAnchor="middle" fill="var(--l-lymph)">predominan los linfocitos</text>
              </g>
            )}
          </svg>
        )
      })() : (() => {
        const Wb = 860, Hb = 280, plb = 190, prb = 30
        const xv = (v: number) => plb + ((v - 10) / (20 - 10)) * (Wb - plb - prb)
        return (
          <svg viewBox={`0 0 ${Wb} ${Hb}`} style={{ width: '100%' }} role="img" aria-label="Hemoglobina según la altitud">
            {[10, 12, 14, 16, 18, 20].map((v) => (
              <g key={v}>
                <line x1={xv(v)} x2={xv(v)} y1={14} y2={Hb - 40} stroke="var(--border)" />
                <text x={xv(v)} y={Hb - 24} fontSize={11} textAnchor="middle" className="svg-muted">{v}</text>
              </g>
            ))}
            <text x={(Wb + plb) / 2} y={Hb - 6} fontSize={12} textAnchor="middle" className="svg-muted">Hb media (g/dL); residentes a 3500–4000 m salvo la referencia</text>
            {ALT.map((a, i) => {
              const yy = 22 + i * 54
              return (
                <g key={a.pop}>
                  <text x={plb - 10} y={yy + 20} fontSize={13} textAnchor="end" fontWeight={650} className="svg-text">{a.pop}</text>
                  <rect x={xv(10)} y={yy} width={xv(a.h) - xv(10)} height={18} rx={4} fill="var(--info)" opacity={0.8} />
                  <rect x={xv(10)} y={yy + 21} width={xv(a.m) - xv(10)} height={18} rx={4} fill="var(--acido)" opacity={0.8} />
                  <text x={xv(a.h) + 5} y={yy + 14} fontSize={11.5} className="svg-text" fontFamily="var(--font-mono)">{fmt(a.h, 1)}</text>
                  <text x={xv(a.m) + 5} y={yy + 35} fontSize={11.5} className="svg-text" fontFamily="var(--font-mono)">{fmt(a.m, 1)}</text>
                </g>
              )
            })}
          </svg>
        )
      })()}
      <div className="legend-row" style={{ marginTop: 4 }}>
        {tab === 'altitud'
          ? <><span><span className="swatch" style={{ background: 'var(--info)' }} />hombres</span><span><span className="swatch" style={{ background: 'var(--acido)' }} />mujeres</span><span className="muted">Andinos con más Hb; tibetanos y etíopes, adaptados genéticamente, con menos aumento.</span></>
          : tab === 'hb'
            ? <span className="muted">{hover ?? 'Curva esquemática: los puntos gruesos tienen fuente (pasa el cursor). Barras de la derecha: intervalos del curso para adultos.'}</span>
            : <span className="muted">Curvas esquemáticas: reproducen los dos cruces y el máximo de linfocitos descritos en niños, no valores exactos.</span>}
      </div>
    </div>
  )
}

/* ───────── 2 · Cómo mide el analizador ───────── */

type LabTab = 'coulter' | 'luz' | 'hb'

function randn(r: () => number) {
  const u = Math.max(1e-9, r()), v = r()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

interface Pulse { v: number; t: number }

function CoulterSim() {
  const [play, setPlay] = useState(true)
  const [mcv, setMcv] = useState(90)
  const [pulses, setPulses] = useState<Pulse[]>([])
  const [hist, setHist] = useState<number[]>(() => Array(60).fill(0))
  const tick = useRef(0)
  const rand = useRef(rng(11))
  const LO = Math.log10(1), HI = Math.log10(250)
  const bin = (v: number) => Math.max(0, Math.min(59, Math.floor(((Math.log10(v) - LO) / (HI - LO)) * 60)))
  useEffect(() => {
    if (!play) return
    const id = setInterval(() => {
      tick.current += 1
      const r = rand.current
      const isPlt = r() < 0.07
      const v = isPlt ? Math.exp(Math.log(9) + 0.35 * randn(r)) : Math.max(30, mcv * (1 + 0.125 * randn(r)))
      setPulses((p) => [...p.slice(-34), { v, t: tick.current }])
      setHist((h) => { const n = h.slice(); n[bin(v)] += 1; return n })
    }, 90)
    return () => clearInterval(id)
  }, [play, mcv])
  const reset = () => { setPulses([]); setHist(Array(60).fill(0)) }
  const W = 860, H = 170
  const nRbc = hist.reduce((a, c, i) => a + (10 ** (LO + ((i + 0.5) / 60) * (HI - LO)) >= 20 ? c : 0), 0)
  const nPlt = hist.reduce((a, c) => a + c, 0) - nRbc
  const isPltBin = (i: number) => 10 ** (LO + ((i + 0.5) / 60) * (HI - LO)) < 20
  const maxPlt = Math.max(1, ...hist.filter((_, i) => isPltBin(i)))
  const maxRbc = Math.max(1, ...hist.filter((_, i) => !isPltBin(i)))
  const last = pulses[pulses.length - 1]
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 6 }}>
        <button className="btn sm" onClick={() => setPlay((p) => !p)}>{play ? <Pause size={14} /> : <Play size={14} />} {play ? 'Pausa' : 'Reanudar'}</button>
        <button className="btn sm" onClick={reset}><RotateCcw size={14} /> Reiniciar</button>
        <span className="small muted">Eritrocitos: {nRbc} · plaquetas: {nPlt} (umbral 20 fL)</span>
      </div>
      <div className="range-row" style={{ gridTemplateColumns: '210px 1fr 70px' }}>
        <span>VCM real de la muestra</span>
        <input type="range" min={65} max={120} value={mcv} onChange={(e) => { setMcv(+e.target.value); reset() }} aria-label="VCM de la muestra" />
        <output>{mcv} fL</output>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Principio de Coulter">
        {/* abertura */}
        <rect x={20} y={20} width={230} height={130} rx={10} fill="var(--bg-sunken)" />
        <rect x={120} y={20} width={30} height={52} fill="var(--text-3)" />
        <rect x={120} y={98} width={30} height={52} fill="var(--text-3)" />
        <text x={135} y={16} fontSize={11} textAnchor="middle" className="svg-muted">abertura (~100 µm)</text>
        <text x={40} y={142} fontSize={18} fontWeight={800} fill="var(--info)">−</text>
        <text x={222} y={142} fontSize={18} fontWeight={800} fill="var(--bad)">+</text>
        {last && <circle key={last.t} cx={135} cy={85} r={Math.max(2.5, Math.cbrt(last.v) * 2.6)} fill={last.v < 20 ? 'var(--l-meg)' : 'var(--l-ery)'} className="pulse" />}
        <text x={70} y={60} fontSize={11.5} textAnchor="middle" className="svg-muted">células en</text>
        <text x={70} y={74} fontSize={11.5} textAnchor="middle" className="svg-muted">solución salina</text>
        {/* traza de pulsos */}
        <text x={270} y={16} fontSize={12} fontWeight={700} className="svg-text">Pulsos de resistencia (altura ∝ volumen)</text>
        <line x1={270} x2={W - 10} y1={140} y2={140} stroke="var(--text-3)" />
        {pulses.map((p, i) => {
          const x = 280 + i * 16.5
          const h = Math.min(100, (p.v / 140) * 100)
          return <path key={p.t} d={`M ${x - 6} 140 Q ${x} ${140 - h * 1.9} ${x + 6} 140`} fill="none" stroke={p.v < 20 ? 'var(--l-meg)' : 'var(--l-ery)'} strokeWidth={2} />
        })}
      </svg>
      <svg viewBox={`0 0 ${W} 150`} style={{ width: '100%' }} role="img" aria-label="Histograma de volúmenes">
        <text x={20} y={14} fontSize={12} fontWeight={700} className="svg-text">Histograma acumulado (eje de volumen logarítmico)</text>
        {hist.map((c, i) => {
          const hh = (c / (isPltBin(i) ? maxPlt : maxRbc)) * 90
          return <rect key={i} x={40 + i * 13.3} y={124 - hh} width={12} height={hh} fill={isPltBin(i) ? 'var(--l-meg)' : 'var(--l-ery)'} opacity={0.8} />
        })}
        <text x={300} y={30} fontSize={11.5} fill="var(--l-meg)">plaquetas (escala propia)</text>
        <text x={W - 20} y={30} fontSize={11.5} textAnchor="end" fill="var(--l-ery)">eritrocitos</text>
        <line x1={40} x2={40 + 60 * 13.3} y1={124} y2={124} stroke="var(--text-3)" />
        {[2, 5, 10, 20, 50, 100, 200].map((v) => {
          const x = 40 + ((Math.log10(v) - LO) / (HI - LO)) * 60 * 13.3
          return <g key={v}><line x1={x} x2={x} y1={124} y2={129} stroke="var(--text-3)" /><text x={x} y={142} fontSize={10.5} textAnchor="middle" className="svg-muted">{v} fL</text></g>
        })}
      </svg>
      <p className="small muted" style={{ marginTop: 2 }}>
        Cada partícula que cruza la abertura desplaza electrolito y sube la resistencia un instante: el número de pulsos es el recuento y su altura,
        el volumen. Las plaquetas (morado) y los eritrocitos (rojo) se separan por tamaño. Del histograma salen el VCM (media), el RDW (dispersión) y el
        VPM; el Hto se <b>calcula</b>: <Tex>{String.raw`\text{Hto}=\text{VCM}\times\text{eritrocitos}/10`}</Tex>.
      </p>
    </div>
  )
}

const SCATTER = [
  { id: 'lin', name: 'Linfocitos', color: 'var(--l-lymph)', fsc: 0.25, ssc: 0.12, sx: 0.05, sy: 0.04, n: 60, d: 'Pequeños y sin gránulos: poca dispersión frontal y lateral.' },
  { id: 'mon', name: 'Monocitos', color: 'var(--l-mono)', fsc: 0.5, ssc: 0.3, sx: 0.06, sy: 0.05, n: 18, d: 'Los más grandes, con pocos gránulos finos: FSC alta, SSC intermedia.' },
  { id: 'neu', name: 'Neutrófilos', color: 'var(--l-gran)', fsc: 0.58, ssc: 0.62, sx: 0.07, sy: 0.07, n: 90, d: 'Núcleo lobulado y muchos gránulos: SSC alta.' },
  { id: 'eos', name: 'Eosinófilos', color: 'var(--acido)', fsc: 0.6, ssc: 0.86, sx: 0.05, sy: 0.04, n: 10, d: 'Gránulos grandes y cristalinos: la SSC más alta (algunos equipos los separan además por despolarización de la luz).' },
]

function LightScatter() {
  const [sel, setSel] = useState<string | null>(null)
  const pts = useMemo(() => {
    const r = rng(5)
    return SCATTER.flatMap((c) => Array.from({ length: c.n }, () => ({ c, x: c.fsc + c.sx * randn(r), y: c.ssc + c.sy * randn(r) })))
  }, [])
  const W = 520, H = 330, p = 44
  const xs = (v: number) => p + v * (W - p - 14), ys = (v: number) => H - p - v * (H - p - 14)
  const cur = SCATTER.find((c) => c.id === sel)
  return (
    <div className="grid-2" style={{ alignItems: 'center', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Citograma de dispersión de luz">
        <rect x={p} y={14} width={W - p - 14} height={H - p - 14} fill="var(--bg-sunken)" />
        {pts.map((q, i) => (
          <circle key={i} cx={xs(Math.max(0.02, Math.min(0.98, q.x)))} cy={ys(Math.max(0.02, Math.min(0.98, q.y)))} r={2.8} fill={q.c.color}
            opacity={sel === null || sel === q.c.id ? 0.85 : 0.15} />
        ))}
        {SCATTER.map((c) => (
          <text key={c.id} x={xs(c.fsc) + 62} y={ys(c.ssc) + 4} fontSize={13} fontWeight={700} fill={c.color} stroke="var(--bg-sunken)" strokeWidth={4} paintOrder="stroke" style={{ cursor: 'pointer' }}
            onMouseEnter={() => setSel(c.id)} onMouseLeave={() => setSel(null)} onClick={() => setSel(c.id)}>{c.name}</text>
        ))}
        <text x={(W + p) / 2} y={H - 14} fontSize={12} textAnchor="middle" className="svg-muted">dispersión frontal (FSC) → tamaño</text>
        <text x={14} y={(H - p) / 2} fontSize={12} textAnchor="middle" className="svg-muted" transform={`rotate(-90 14 ${(H - p) / 2})`}>dispersión lateral (SSC) → complejidad</text>
      </svg>
      <div>
        <div className="btn-row" style={{ marginBottom: 8 }}>
          {SCATTER.map((c) => <button key={c.id} className={`btn sm ${sel === c.id ? 'on' : ''}`} onClick={() => setSel(sel === c.id ? null : c.id)}>{c.name}</button>)}
        </div>
        <p style={{ margin: 0 }}>{cur ? <><b>{cur.name}.</b> {cur.d}</> : <>Un láser ilumina las células de una en una. La luz desviada hacia delante (FSC) crece con el tamaño; la desviada a 90° (SSC), con la granularidad y la forma del núcleo. Cada leucocito es un punto; cada población, una nube.</>}</p>
        <p className="small muted" style={{ marginTop: 8 }}>Esquema cualitativo (posiciones relativas, no un equipo concreto). Los basófilos son tan escasos que muchos equipos los cuentan con otro canal.</p>
      </div>
    </div>
  )
}

function HbMethod() {
  const [c, setC] = useState(15)
  const eps = 11 // mM⁻¹·cm⁻¹ por hemo (HiCN, 540 nm)
  const mM = (c * 10) / 16.114 // g/dL → mmol/L de hemo (monómero 16 114 g/mol)
  const A = (eps * mM) / 251 // dilución 1:251 en reactivo de Drabkin, cubeta de 1 cm
  return (
    <div>
      <ol style={{ marginTop: 0 }}>
        <li><b>Lisis</b>: se rompen los eritrocitos para liberar toda la Hb.</li>
        <li><b>Conversión</b>: todas las formas (oxi-, desoxi-, carboxi-, metahemoglobina…) se transforman en un único derivado estable: la <b>cianmetahemoglobina</b> (HiCN; reactivo de Drabkin con ferricianuro y cianuro, método de referencia) o un complejo con <b>laurilsulfato de sodio</b> (SLS-Hb, sin cianuro, el habitual en los analizadores).</li>
        <li><b>Fotometría</b>: se mide la absorbancia (HiCN a 540 nm; SLS-Hb a 555 nm) y se aplica la ley de Beer-Lambert.</li>
      </ol>
      <Tex block>{String.raw`A=\varepsilon\,\ell\,c \quad\Rightarrow\quad c=\frac{A}{\varepsilon\,\ell}`}</Tex>
      <div className="range-row" style={{ gridTemplateColumns: '210px 1fr 90px' }}>
        <span>Hb de la muestra</span>
        <input type="range" min={5} max={20} step={0.5} value={c} onChange={(e) => setC(+e.target.value)} aria-label="Hemoglobina" />
        <output>{fmt(c, 1)} g/dL</output>
      </div>
      <p className="small" style={{ margin: '4px 0 0' }}>
        Absorbancia esperada a 540 nm (HiCN, dilución 1:251, cubeta de 1 cm, ε ≈ 11 mM⁻¹·cm⁻¹ por hemo): <b className="mono">A ≈ {fmt(A, 3)}</b>. La relación es lineal:
        si la Hb se duplica, la absorbancia también.
      </p>
      <p className="small muted" style={{ marginTop: 6 }}>Coeficiente y dilución: valores clásicos del método de Drabkin, incluidos aquí solo para mostrar la linealidad.</p>
    </div>
  )
}

export function AnalyzerLab() {
  const [tab, setTab] = useState<LabTab>('coulter')
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={tab === 'coulter' ? 'on' : ''} onClick={() => setTab('coulter')}>Impedancia (Coulter)</button>
        <button className={tab === 'luz' ? 'on' : ''} onClick={() => setTab('luz')}>Dispersión de luz</button>
        <button className={tab === 'hb' ? 'on' : ''} onClick={() => setTab('hb')}>Hemoglobina</button>
      </div>
      {tab === 'coulter' ? <CoulterSim /> : tab === 'luz' ? <LightScatter /> : <HbMethod />}
    </div>
  )
}

/* ───────── 3 · El algoritmo de lectura del curso como árbol de decisión ───────── */

type Leaf = 'ferropenia' | 'talasemia' | 'cronica' | 'hemolisis' | 'hemorragia' | 'b12' | 'aplasia'
const LEAF: Record<Leaf, { t: string; mech: ReactNode }> = {
  ferropenia: { t: 'Falta de hierro', mech: <>Sin hierro no hay hemo: el eritroblasto acumula Hb más despacio y sigue dividiéndose → células <b>más pequeñas y pálidas</b>. La ferritina (el almacén) está baja. Las células nuevas, cada vez más pequeñas, se mezclan con las viejas: el RDW sube. Ver <Link to="/m/hierro-b12-folato">hierro, B12 y folato</Link>.</> },
  talasemia: { t: 'Talasemia (rasgo)', mech: <>Defecto genético en la síntesis de una cadena de globina (α o β): menos Hb por célula <b>desde siempre</b>. Las células son pequeñas pero uniformes (RDW normal) y el hierro sobra (ferritina normal). Ver <Link to="/m/hemoglobina">hemoglobina</Link>.</> },
  cronica: { t: 'Anemia de la inflamación (crónica)', mech: <>La inflamación eleva la <b>hepcidina</b>, que bloquea la ferroportina: el hierro queda atrapado en los macrófagos (ferritina normal o alta) y no llega al eritroblasto. Suele ser normocítica y a veces microcítica.</> },
  hemolisis: { t: 'Hemólisis', mech: <>Los eritrocitos se destruyen en la periferia antes de los 120 días. La médula está sana: la hipoxia renal sube la <b>EPO</b> y la producción se multiplica → reticulocitos altos (productiva). Ver <Link to="/m/fisiologia-eritrocito">fisiología del eritrocito</Link>.</> },
  hemorragia: { t: 'Hemorragia', mech: <>Se pierden eritrocitos hacia fuera. Igual que en la hemólisis, la EPO sube y la médula responde a los pocos días con más reticulocitos.</> },
  b12: { t: 'Déficit de B12 o folato', mech: <>Sin B12 o folato no se sintetiza bien la timidina y el ADN se replica despacio: el núcleo madura tarde, el citoplasma no (<b>asincronía</b>), las células son grandes (macrocíticas) y muchas mueren en la propia médula → pocos reticulocitos. La falta de factor intrínseco (anemia perniciosa) es una causa de déficit de B12.</> },
  aplasia: { t: 'Aplasia medular', mech: <>Faltan las células troncales: la médula está «vacía» y bajan todas las series (eritrocitos, leucocitos y plaquetas). Sin fábrica no hay reticulocitos.</> },
}

export function ReadingAlgorithm() {
  const [sex, setSex] = useState<'H' | 'M'>('M')
  const [hb, setHb] = useState(10)
  const [vcm, setVcm] = useState(72)
  const [ferr, setFerr] = useState<'baja' | 'normal'>('baja')
  const [rdw, setRdw] = useState<'normal' | 'alto'>('alto')
  const [prod, setProd] = useState<'si' | 'no'>('si')
  const [sub, setSub] = useState<0 | 1>(0)
  const anemia = hb < COURSE_REF.hb[sex][0]
  const cls = vcm < 80 ? 'micro' : vcm > 100 ? 'macro' : 'normo'
  let leaf: Leaf | null = null
  if (anemia) {
    if (cls === 'micro') leaf = ferr === 'baja' ? 'ferropenia' : rdw === 'normal' ? 'talasemia' : 'cronica'
    else leaf = prod === 'si' ? (sub === 0 ? 'hemolisis' : 'hemorragia') : (sub === 0 ? 'b12' : 'aplasia')
  }
  // nodos del árbol (coordenadas)
  const N = {
    root: [430, 26], vcm: [430, 96], micro: [160, 166], normo: [430, 166], macro: [700, 166], ferr: [160, 236], ret: [580, 236],
    ferropenia: [60, 306], talasemia: [175, 306], cronica: [290, 306], prod: [458, 306], noprod: [700, 306],
    hemolisis: [400, 376], hemorragia: [515, 376], b12: [642, 376], aplasia: [770, 376],
  } as const
  type K = keyof typeof N
  const label: Record<K, string> = {
    root: anemia ? `1. ¿Anemia? Sí (Hb ${fmt(hb, 1)} g/dL)` : `1. ¿Anemia? No (Hb ${fmt(hb, 1)} g/dL)`, vcm: '2. VCM', micro: 'Microcítica < 80', normo: 'Normocítica 80–100', macro: 'Macrocítica > 100',
    ferr: '3. Ferritina', ret: '3. Reticulocitos (CCR)', ferropenia: 'Ferropenia', talasemia: 'Talasemia', cronica: 'Crónica', prod: 'Productiva', noprod: 'No productiva',
    hemolisis: 'Hemólisis', hemorragia: 'Hemorragia', b12: 'B12 / folato', aplasia: 'Aplasia',
  }
  const edges: [K, K][] = [['root', 'vcm'], ['vcm', 'micro'], ['vcm', 'normo'], ['vcm', 'macro'], ['micro', 'ferr'], ['normo', 'ret'], ['macro', 'ret'],
    ['ferr', 'ferropenia'], ['ferr', 'talasemia'], ['ferr', 'cronica'], ['ret', 'prod'], ['ret', 'noprod'], ['prod', 'hemolisis'], ['prod', 'hemorragia'], ['noprod', 'b12'], ['noprod', 'aplasia']]
  const active = new Set<K>(['root'])
  if (anemia) {
    active.add('vcm'); active.add(cls)
    if (cls === 'micro') { active.add('ferr') } else { active.add('ret'); active.add(prod === 'si' ? 'prod' : 'noprod') }
    if (leaf) active.add(leaf)
  }
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 6 }}>
        <div className="seg">
          <button className={sex === 'H' ? 'on' : ''} onClick={() => setSex('H')}>Hombre (Hb 13–18)</button>
          <button className={sex === 'M' ? 'on' : ''} onClick={() => setSex('M')}>Mujer (Hb 12–15)</button>
        </div>
      </div>
      <div className="range-row" style={{ gridTemplateColumns: '170px 1fr 90px' }}>
        <span>Hemoglobina</span><input type="range" min={6} max={18} step={0.1} value={hb} onChange={(e) => setHb(+e.target.value)} aria-label="Hb" /><output>{fmt(hb, 1)} g/dL</output>
      </div>
      <div className="range-row" style={{ gridTemplateColumns: '170px 1fr 90px' }}>
        <span>VCM</span><input type="range" min={60} max={125} step={1} value={vcm} onChange={(e) => setVcm(+e.target.value)} aria-label="VCM" /><output>{vcm} fL</output>
      </div>
      {anemia && cls === 'micro' && (
        <div className="btn-row" style={{ margin: '6px 0' }}>
          <span className="small muted">Ferritina:</span>
          <div className="seg"><button className={ferr === 'baja' ? 'on' : ''} onClick={() => setFerr('baja')}>baja</button><button className={ferr === 'normal' ? 'on' : ''} onClick={() => setFerr('normal')}>normal o alta</button></div>
          {ferr === 'normal' && <><span className="small muted">RDW:</span><div className="seg"><button className={rdw === 'normal' ? 'on' : ''} onClick={() => setRdw('normal')}>normal</button><button className={rdw === 'alto' ? 'on' : ''} onClick={() => setRdw('alto')}>alto o no decisivo</button></div></>}
        </div>
      )}
      {anemia && cls !== 'micro' && (
        <div className="btn-row" style={{ margin: '6px 0' }}>
          <span className="small muted">Cuenta corregida de reticulocitos:</span>
          <div className="seg"><button className={prod === 'si' ? 'on' : ''} onClick={() => setProd('si')}>alta (productiva)</button><button className={prod === 'no' ? 'on' : ''} onClick={() => setProd('no')}>no aumenta (no productiva)</button></div>
          <div className="seg">
            <button className={sub === 0 ? 'on' : ''} onClick={() => setSub(0)}>{prod === 'si' ? 'Hemólisis' : 'B12/folato'}</button>
            <button className={sub === 1 ? 'on' : ''} onClick={() => setSub(1)}>{prod === 'si' ? 'Hemorragia' : 'Aplasia'}</button>
          </div>
        </div>
      )}
      <svg viewBox="0 0 860 400" style={{ width: '100%' }} role="img" aria-label="Árbol de lectura de la serie roja">
        {edges.map(([a, b]) => {
          const on = active.has(a) && active.has(b)
          return <line key={a + b} x1={N[a][0]} y1={N[a][1] + 13} x2={N[b][0]} y2={N[b][1] - 13} stroke={on ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth={on ? 3 : 1.5} />
        })}
        {(Object.keys(N) as K[]).map((k) => {
          const on = active.has(k)
          const w = k === 'root' ? 250 : Math.max(96, label[k].length * 7.4 + 16)
          return (
            <g key={k}>
              <rect x={N[k][0] - w / 2} y={N[k][1] - 13} width={w} height={26} rx={8} fill={on ? 'var(--accent)' : 'var(--bg-elev)'} stroke={on ? 'var(--accent)' : 'var(--border-strong)'} />
              <text x={N[k][0]} y={N[k][1] + 4.5} textAnchor="middle" fontSize={12} fontWeight={on ? 700 : 500} fill={on ? '#fff' : 'var(--text-2)'}>{label[k]}</text>
            </g>
          )
        })}
      </svg>
      <div className="card" style={{ marginTop: 4 }}>
        {!anemia ? <p style={{ margin: 0 }}>Con Hb ≥ {COURSE_REF.hb[sex][0]} g/dL ({sex === 'H' ? 'hombre' : 'mujer'}, intervalo del curso) no hay anemia: el árbol se detiene en el primer paso.</p>
          : leaf ? <p style={{ margin: 0 }}><b>{LEAF[leaf].t}.</b> {LEAF[leaf].mech}</p> : null}
      </div>
    </div>
  )
}
