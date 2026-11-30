// Vitamina B12, folato y síntesis de ADN (módulo «Hierro, B12 y folato»).
// Fuentes: Quadros 2010 (Br J Haematol), Mucha et al. 2024 (IJMS), Linus Pauling Institute (B12 y folato),
// Ducker y Rabinowitz 2017 (Cell Metab), NYU Medical Biochemistry (tetrahidrofolato), Koury y Ponka 2004 (Annu Rev Nutr).

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CellGlyph } from './CellGlyph'

const halo = { stroke: 'rgba(0,0,0,.4)', strokeWidth: 3, paintOrder: 'stroke' as const }

/* ═════════════════════════ 1 · El viaje de la B12: cambio de «escolta» ═════════════════════════ */

type Carrier = 'food' | 'hc' | 'if' | 'free' | 'tc'
const CARRIER: Record<Carrier, { name: string; c: string }> = {
  food: { name: 'proteína del alimento', c: '#8a8279' },
  hc: { name: 'haptocorrina (proteína R)', c: '#bd6a14' },
  if: { name: 'factor intrínseco (FI)', c: '#2f6fb7' },
  free: { name: 'libre (en el lisosoma)', c: '#8a8279' },
  tc: { name: 'transcobalamina (TC, «TCII»)', c: '#16806e' },
}

const B12_STEPS: { t: string; x: number; carrier: Carrier; text: ReactNode }[] = [
  { t: 'Alimento', x: 70, carrier: 'food',
    text: <>La B12 (cobalamina) solo la sintetizan bacterias y arqueas; el ser humano la obtiene de alimentos de origen animal (carne, pescado, huevos, lácteos), donde viaja <b>unida a proteínas</b>.</> },
  { t: 'Estómago', x: 235, carrier: 'hc',
    text: <>El <b>ácido</b> y las enzimas gástricas la liberan; enseguida se une a la <b>haptocorrina</b> (proteína R, de la saliva y el jugo gástrico), que la protege del ácido. Las <b>células parietales</b> secretan a la vez el <b>factor intrínseco</b>, que de momento queda libre.</> },
  { t: 'Duodeno', x: 400, carrier: 'if',
    text: <>En el medio alcalino del duodeno, las <b>proteasas pancreáticas</b> (tripsina, quimotripsina, elastasa) degradan la haptocorrina; la B12 queda libre y se une al <b>factor intrínseco</b>, resistente a esas proteasas.</> },
  { t: 'Íleon terminal', x: 565, carrier: 'if',
    text: <>El complejo FI–B12 se une al receptor <b>cubam</b> (<b>cubilina</b> + <b>amnionless</b>) del <b>íleon terminal</b>, que necesita Ca²⁺, y entra por endocitosis.</> },
  { t: 'Enterocito → sangre', x: 730, carrier: 'tc',
    text: <>En el lisosoma se degrada el FI; la B12 sale por la cara basolateral y viaja en la sangre unida a la <b>transcobalamina</b> (TC). Aunque ~80 % de la B12 plasmática va unida a haptocorrina, <b>solo la unida a TC</b> (holotranscobalamina) entra en las células.</> },
  { t: 'Tejidos e hígado', x: 880, carrier: 'tc',
    text: <>Las células captan el complejo TC–B12 por endocitosis mediada por receptor. El <b>hígado</b> es el gran depósito (≈ 1–1,5 mg de un total de ~2–5 mg): como el recambio diario es muy pequeño, las reservas duran <b>años</b>.</> },
]

export function B12Journey() {
  const [i, setI] = useState(1)
  const [auto, setAuto] = useState(false)
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setI((v) => (v + 1) % B12_STEPS.length), 2800)
    return () => clearInterval(t)
  }, [auto])
  const s = B12_STEPS[i]
  const car = CARRIER[s.carrier]
  const W = 940, H = 250, y = 120
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {B12_STEPS.map((st, k) => (
          <button key={st.t} className={`btn sm ${k === i ? 'on' : ''}`} onClick={() => { setAuto(false); setI(k) }}>{k + 1} · {st.t}</button>
        ))}
        <button className="btn sm" onClick={() => setAuto((a) => !a)}>{auto ? '⏸ Pausar' : '▶ Reproducir'}</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Absorción y transporte de la vitamina B12">
        {/* tubo digestivo y sangre */}
        <rect x={20} y={y - 34} width={620} height={68} rx={34} fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth={2} />
        <rect x={650} y={y - 34} width={280} height={68} rx={34} fill="var(--acido-soft)" stroke="var(--border-strong)" strokeWidth={2} />
        <text x={30} y={y - 46} fontSize={12.5} fontWeight={700} className="svg-muted">TUBO DIGESTIVO</text>
        <text x={660} y={y - 46} fontSize={12.5} fontWeight={700} className="svg-muted">SANGRE Y TEJIDOS</text>
        {B12_STEPS.map((st, k) => (
          <g key={st.t} onClick={() => { setAuto(false); setI(k) }} style={{ cursor: 'pointer' }}>
            <line x1={st.x} y1={y + 36} x2={st.x} y2={y + 52} stroke="var(--border-strong)" strokeWidth={2} />
            <text x={st.x} y={y + 70} textAnchor="middle" fontSize={13} fontWeight={k === i ? 800 : 500} className={k === i ? 'svg-text' : 'svg-muted'}>{st.t}</text>
          </g>
        ))}
        {/* células parietales → FI */}
        <g opacity={i === 1 || i === 2 ? 1 : 0.4}>
          <rect x={205} y={y + 82} width={60} height={26} rx={6} fill="var(--bg-elev)" stroke="#2f6fb7" strokeWidth={1.8} />
          <text x={235} y={y + 100} textAnchor="middle" fontSize={11} fontWeight={700} className="svg-text">parietal</text>
          <text x={275} y={y + 100} fontSize={11} fill="#2f6fb7" fontWeight={700}>→ FI (+ HCl)</text>
        </g>
        <g opacity={i === 2 ? 1 : 0.4}>
          <text x={400} y={y - 46} textAnchor="middle" fontSize={11} fill="var(--l-gran)" fontWeight={700}>páncreas: proteasas ✂ haptocorrina</text>
        </g>
        <g opacity={i === 3 ? 1 : 0.4}>
          <rect x={545} y={y + 28} width={40} height={12} rx={4} fill="#6d4bc4" />
          <text x={565} y={y + 102} textAnchor="middle" fontSize={11} fill="#6d4bc4" fontWeight={700}>cubam + Ca²⁺ (íleon)</text>
        </g>
        {/* el «paquete» B12 + escolta */}
        <g style={{ transform: `translate(${s.x}px, ${y}px)`, transition: 'transform .7s ease' }}>
          <circle r={24} fill="none" stroke={car.c} strokeWidth={8} strokeDasharray={s.carrier === 'food' ? '6 4' : undefined} />
          <circle r={13} fill="#c0392b" />
          <text y={4} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#fff" {...halo}>Co</text>
        </g>
        <text x={W / 2} y={30} textAnchor="middle" fontSize={14} fontWeight={700} fill={car.c}>escolta actual: {car.name}</text>
      </svg>
      <p className="small" style={{ marginTop: 6, minHeight: 64 }}><b>{i + 1} · {s.t}.</b> {s.text}</p>
    </div>
  )
}

/* ═════════════════════════ 2 · Ciclo de un carbono y trampa del metilfolato ═════════════════════════ */

// Compartimentos de folato (unidades arbitrarias; el total se conserva).
interface Pools { M: number; T: number; C: number; D: number; F: number }
const K = { ms: 0.5, shmt: 0.4, ts: 0.25, dhfr: 1.0, mthfr: 0.12, f: 0.2, p: 0.4 }

function step(p: Pools, b12: boolean, dt: number): Pools {
  const ms = b12 ? K.ms * p.M : 0
  const shmt = K.shmt * p.T
  const ts = K.ts * p.C
  const dhfr = K.dhfr * p.D
  const mthfr = K.mthfr * p.C
  const f = K.f * p.T
  const pu = K.p * p.F
  return {
    M: p.M + dt * (mthfr - ms),
    T: p.T + dt * (ms + dhfr + pu - shmt - f),
    C: p.C + dt * (shmt - ts - mthfr),
    D: p.D + dt * (ts - dhfr),
    F: p.F + dt * (f - pu),
  }
}

function steady(): Pools {
  let p: Pools = { M: 0.2, T: 0.2, C: 0.2, D: 0.2, F: 0.2 }
  for (let k = 0; k < 6000; k++) p = step(p, true, 0.05)
  return p
}
const SS = steady()
const TS_REF = K.ts * SS.C
const MS_REF = K.ms * SS.M

const NODE_POS: Record<keyof Pools, { x: number; y: number; label: string; c: string }> = {
  T: { x: 470, y: 82, label: 'THF', c: '#2f6fb7' },
  C: { x: 740, y: 230, label: '5,10-metileno-THF', c: '#16806e' },
  D: { x: 470, y: 372, label: 'DHF', c: '#8a6a2a' },
  M: { x: 200, y: 230, label: '5-metil-THF', c: '#b3263e' },
  F: { x: 760, y: 70, label: '10-formil-THF', c: '#6d4bc4' },
}

export function OneCarbonCycle() {
  const [b12, setB12] = useState(true)
  const [fol, setFol] = useState(1)
  const [run, setRun] = useState(true)
  const [p, setP] = useState<Pools>(SS)
  const [hist, setHist] = useState<number[]>(() => Array(120).fill(1))
  const ref = useRef({ b12, fol, p: SS })
  ref.current.b12 = b12
  ref.current.fol = fol

  useEffect(() => {
    if (!run) return
    const id = setInterval(() => {
      let q = ref.current.p
      for (let k = 0; k < 5; k++) q = step(q, ref.current.b12, 0.05)
      // el folato total tiende al valor elegido (aporte de la dieta → entra como 5-metil-THF)
      const tot = q.M + q.T + q.C + q.D + q.F
      q = { ...q, M: Math.max(0, q.M + 0.02 * (ref.current.fol - tot)) }
      ref.current.p = q
      const ts = (K.ts * q.C) / TS_REF
      setP(q)
      setHist((h) => [...h.slice(1), ts])
    }, 60)
    return () => clearInterval(id)
  }, [run])

  const reset = () => { setB12(true); setFol(1); ref.current.p = SS; setP(SS); setHist(Array(120).fill(1)) }
  const tsRel = (K.ts * p.C) / TS_REF
  const msRel = b12 ? (K.ms * p.M) / MS_REF : 0
  const tot = p.M + p.T + p.C + p.D + p.F
  const W = 940, H = 470
  const rad = (v: number) => 16 + 46 * Math.sqrt(Math.max(0, v))
  const edge = (flux: number) => 1.5 + 9 * Math.min(1.6, flux / 0.12)
  const fl = {
    shmt: K.shmt * p.T, ts: K.ts * p.C, dhfr: K.dhfr * p.D, mthfr: K.mthfr * p.C, ms: b12 ? K.ms * p.M : 0, f: K.f * p.T,
  }
  const arrow = (d: string, flux: number, c: string, key: string, dashed = false) => (
    <path key={key} d={d} fill="none" stroke={c} strokeWidth={edge(flux)} strokeOpacity={0.75} markerEnd={`url(#oc-${key})`}
      strokeDasharray={dashed ? '8 6' : undefined} style={{ transition: 'stroke-width .2s' }} />
  )
  const markers = ['shmt', 'ts', 'dhfr', 'mthfr', 'ms', 'f', 'p', 'in']
  const spark = hist.map((v, k) => `${k === 0 ? 'M' : 'L'}${700 + k * 1.8} ${452 - Math.min(1.3, v) * 46}`).join(' ')
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={b12 ? 'on' : ''} onClick={() => setB12(true)}>B12 presente</button>
          <button className={!b12 ? 'on' : ''} onClick={() => setB12(false)}>B12 ausente</button>
        </div>
        <button className="btn sm" onClick={() => setRun((r) => !r)}>{run ? '⏸ Pausar' : '▶ Seguir'}</button>
        <button className="btn sm" onClick={reset}>↺ Reiniciar</button>
      </div>
      <div className="range-row"><span>Folato disponible</span><input type="range" min={0.2} max={1} step={0.05} value={fol} onChange={(e) => setFol(+e.target.value)} aria-label="Folato disponible" /><output>{Math.round(fol * 100)} %</output></div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Ciclo del folato y síntesis de timidilato">
        <defs>
          {markers.map((m) => (
            <marker key={m} id={`oc-${m}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
            </marker>
          ))}
        </defs>
        {/* aristas */}
        {arrow('M540 104 Q 680 120 712 176', fl.shmt, '#16806e', 'shmt')}
        {arrow('M726 292 Q 690 372 540 376', fl.ts, '#16806e', 'ts')}
        {arrow('M410 360 Q 300 300 414 140', fl.dhfr, '#8a6a2a', 'dhfr')}
        {arrow('M676 238 L 268 238', fl.mthfr, '#b3263e', 'mthfr')}
        {arrow('M236 182 Q 300 96 402 84', fl.ms, '#b3263e', 'ms', !b12)}
        {arrow('M540 66 L 694 62', fl.f, '#6d4bc4', 'f')}
        {arrow('M700 86 Q 620 120 540 98', K.p * p.F, '#6d4bc4', 'p')}
        {arrow('M40 300 L 150 262', 0.06, '#b3263e', 'in')}
        <text x={36} y={322} fontSize={12} className="svg-muted">entra del plasma</text>
        <text x={36} y={337} fontSize={12} className="svg-muted">como 5-metil-THF</text>

        {/* etiquetas de enzimas */}
        <text x={790} y={128} fontSize={12.5} fontWeight={700} fill="#16806e">SHMT</text>
        <text x={790} y={143} fontSize={11.5} className="svg-muted">serina → glicina</text>
        <text x={690} y={352} fontSize={12.5} fontWeight={700} fill="#16806e">timidilato sintasa</text>
        <text x={690} y={367} fontSize={12} fontWeight={700} className="svg-text">dUMP → dTMP (ADN)</text>
        <text x={262} y={300} fontSize={12.5} fontWeight={700} fill="#8a6a2a">DHFR</text>
        <text x={262} y={315} fontSize={11.5} className="svg-muted">NADPH</text>
        <text x={470} y={228} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#b3263e">MTHFR (irreversible)</text>
        <text x={40} y={130} fontSize={12.5} fontWeight={700} fill="#b3263e">metionina sintasa (B12)</text>
        <text x={40} y={145} fontSize={11.5} className="svg-muted">homocisteína → metionina</text>
        <text x={612} y={40} fontSize={12} fontWeight={700} fill="#6d4bc4">→ purinas (A, G)</text>
        {!b12 && (
          <g>
            <text x={318} y={170} fontSize={26} fontWeight={900} fill="var(--bad)">✕</text>
            <text x={60} y={420} fontSize={13} fontWeight={750} fill="var(--bad)">TRAMPA: el folato entra y queda como 5-metil-THF</text>
          </g>
        )}
        {/* nodos */}
        {(Object.keys(NODE_POS) as (keyof Pools)[]).map((k) => {
          const n = NODE_POS[k]
          const v = p[k]
          return (
            <g key={k}>
              <circle cx={n.x} cy={n.y} r={rad(v)} fill={n.c} opacity={0.18} style={{ transition: 'r .2s' }} />
              <circle cx={n.x} cy={n.y} r={rad(v)} fill="none" stroke={n.c} strokeWidth={2.4} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={k === 'C' || k === 'F' ? 13 : 15} fontWeight={800} className="svg-text">{n.label}</text>
              <text x={n.x} y={n.y + 22} textAnchor="middle" fontSize={11.5} className="svg-muted">{Math.round((v / Math.max(tot, 1e-6)) * 100)} %</text>
            </g>
          )
        })}
        {/* indicadores */}
        <g>
          <text x={700} y={396} fontSize={12.5} fontWeight={700} className="svg-text">dTMP (síntesis de ADN): {Math.round(tsRel * 100)} %</text>
          <rect x={700} y={400} width={216} height={56} fill="var(--bg-sunken)" stroke="var(--border)" />
          <line x1={700} y1={406} x2={916} y2={406} stroke="var(--border-strong)" strokeDasharray="3 3" />
          <path d={spark} fill="none" stroke="#16806e" strokeWidth={2} />
        </g>
        <text x={W - 10} y={22} textAnchor="end" fontSize={12.5} fontWeight={700} className="svg-text">metionina: {Math.round(msRel * 100)} %</text>
      </svg>
      <p className="small" style={{ marginTop: 6 }}>
        El tamaño de cada círculo es la fracción del folato celular en esa forma, y el grosor de cada flecha, el flujo. Pulsa <b>B12 ausente</b>:
        la metionina sintasa se detiene, el 5-metil-THF ya no puede volver a THF (la MTHFR no tiene marcha atrás) y todo el folato acaba
        «atrapado» en esa forma. Cae el 5,10-metileno-THF y con él la síntesis de <b>dTMP</b>: hay folato, pero en la forma equivocada.
        Modelo cualitativo con constantes arbitrarias.
      </p>
    </div>
  )
}

/* ═════════════════════════ 3 · Asincronía núcleo-citoplasma ═════════════════════════ */

export function NuclearAsynchrony() {
  const [t, setT] = useState(0.6)
  const normal = {
    cyto: t,
    nucleus: { shape: (t > 0.85 ? 'pyknotic' : 'round') as 'pyknotic' | 'round', r: 0.62 - 0.3 * t, density: 0.2 + 0.78 * t, nucleoli: t < 0.15 ? 2 : 0, dx: t > 0.85 ? 0.25 : 0 },
  }
  const mega = {
    cyto: t,
    nucleus: { shape: 'round' as const, r: 0.64 - 0.1 * t, density: 0.12 + 0.3 * t, nucleoli: t < 0.3 ? 2 : 0 },
  }
  const W = 760, H = 300
  const bars = (x: number, nuc: number, hb: number) => (
    <g>
      <text x={x} y={238} fontSize={12} className="svg-muted">maduración del núcleo (ADN)</text>
      <rect x={x} y={244} width={200} height={10} rx={5} fill="var(--bg-sunken)" />
      <rect x={x} y={244} width={200 * nuc} height={10} rx={5} fill="var(--nucleus)" />
      <text x={x} y={274} fontSize={12} className="svg-muted">hemoglobina (citoplasma)</text>
      <rect x={x} y={280} width={200} height={10} rx={5} fill="var(--bg-sunken)" />
      <rect x={x} y={280} width={200 * hb} height={10} rx={5} fill="var(--hb)" />
    </g>
  )
  return (
    <div>
      <div className="range-row"><span>Avance de la maduración</span><input type="range" min={0} max={1} step={0.01} value={t} onChange={(e) => setT(+e.target.value)} aria-label="Avance de la maduración" /><output>{Math.round(t * 100)} %</output></div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Comparación entre un eritroblasto normal y un megaloblasto">
        <text x={190} y={24} textAnchor="middle" fontSize={15} fontWeight={750} className="svg-text">Eritroblasto normal</text>
        <text x={570} y={24} textAnchor="middle" fontSize={15} fontWeight={750} className="svg-text">Megaloblasto (falta B12 o folato)</text>
        <CellGlyph spec={{ cyto: normal.cyto, shape: 'round', nucleus: normal.nucleus }} cx={190} cy={120} r={78 - 30 * t} seed={3} />
        <CellGlyph spec={{ cyto: mega.cyto, shape: 'round', nucleus: mega.nucleus }} cx={570} cy={120} r={92 - 16 * t} seed={5} />
        {bars(90, 0.1 + 0.9 * t, t)}
        {bars(470, 0.1 + 0.35 * t, t)}
      </svg>
      <p className="small" style={{ marginTop: 6 }}>
        La síntesis de hemoglobina (citoplasma) avanza igual en los dos: no depende de la B12 ni del folato. Lo que se retrasa es la
        <b> replicación del ADN</b>: el núcleo del megaloblasto sigue grande, con cromatina laxa, mientras el citoplasma ya se vuelve rosado.
        Dibujo esquemático.
      </p>
    </div>
  )
}
