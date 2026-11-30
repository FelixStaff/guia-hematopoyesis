// Medicina transfusional (módulo 18): sensibilización Rh animada, placa de tipificación, matriz de compatibilidad
// y fraccionamiento de una donación en hemocomponentes.
// Fuentes: Dean 2005 (caps. 3, 4 y 7), OpenStax A&P 2e §18.6, StatPearls (ABO, Rh, Coombs, transfusión), MSD Manual (Blood Products).

import { useEffect, useMemo, useState, type ReactNode } from 'react'

/* ───────────────────────── Tipos sanguíneos ───────────────────────── */

type Abo = 'O' | 'A' | 'B' | 'AB'
interface BT { abo: Abo; rh: boolean }
const ABO_AG: Record<Abo, string[]> = { O: [], A: ['A'], B: ['B'], AB: ['A', 'B'] }
const ABO_AB: Record<Abo, string[]> = { O: ['A', 'B'], A: ['B'], B: ['A'], AB: [] }
// Orden del cuadro de los apuntes del curso
const TYPES: BT[] = [
  { abo: 'O', rh: true }, { abo: 'O', rh: false }, { abo: 'A', rh: true }, { abo: 'A', rh: false },
  { abo: 'B', rh: true }, { abo: 'B', rh: false }, { abo: 'AB', rh: true }, { abo: 'AB', rh: false },
]
const lbl = (t: BT) => `${t.abo}${t.rh ? '⁺' : '⁻'}`
const ags = (t: BT) => [...ABO_AG[t.abo], ...(t.rh ? ['D'] : [])]
const setTxt = (s: string[]) => (s.length ? `{${s.join(', ')}}` : '∅')

/* ───────────────────── 1. Sensibilización Rh paso a paso (animada) ───────────────────── */

function Rbc({ d = false, coat = 0, coatColor = 'var(--l-lymph)', lysed = false }: { d?: boolean; coat?: number; coatColor?: string; lysed?: boolean }) {
  const knobs = [0, 60, 120, 180, 240, 300]
  return (
    <g opacity={lysed ? 0.35 : 1}>
      <circle r={15} fill="var(--l-ery)" stroke="#7a1020" strokeWidth={1.4} strokeDasharray={lysed ? '4 3' : undefined} />
      <circle r={6} fill="rgba(255,255,255,.28)" />
      {d && knobs.map((a) => {
        const r = (a * Math.PI) / 180
        return <rect key={a} x={Math.cos(r) * 15 - 3} y={Math.sin(r) * 15 - 3} width={6} height={6} rx={1.5} fill="var(--text)" transform={`rotate(${a} ${Math.cos(r) * 15} ${Math.sin(r) * 15})`} />
      })}
      {Array.from({ length: coat }, (_, i) => {
        const a = (-90 + i * 120) * (Math.PI / 180)
        const x = Math.cos(a) * 19, y = Math.sin(a) * 19
        return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}><YAb color={coatColor} s={0.8} /></g>
      })}
    </g>
  )
}

/** Anticuerpo IgG (una Y). */
function YAb({ color = 'var(--l-lymph)', s = 1 }: { color?: string; s?: number }) {
  return <path d={`M0 ${10 * s} L0 0 M0 0 L${-6 * s} ${-8 * s} M0 0 L${6 * s} ${-8 * s}`} stroke={color} strokeWidth={2.6} fill="none" strokeLinecap="round" />
}
/** IgM pentamérica. */
function Igm() {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a}) translate(0 -9)`}><YAb color="var(--l-meg)" s={0.7} /></g>)}
      <circle r={3} fill="var(--l-meg)" />
    </g>
  )
}
function CellIcon({ label, color, nucleus = true }: { label: string; color: string; nucleus?: boolean }) {
  return (
    <g>
      <circle r={20} fill="var(--bg-elev)" stroke={color} strokeWidth={2.4} />
      {nucleus && <circle r={9} cx={-3} cy={-2} fill={color} opacity={0.75} />}
      <text y={36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={color}>{label}</text>
    </g>
  )
}
function Moving({ x, y, op = 1, children }: { x: number; y: number; op?: number; children: ReactNode }) {
  return <g style={{ transform: `translate(${x}px, ${y}px)`, opacity: op, transition: 'transform 1.2s ease-in-out, opacity .9s' }}>{children}</g>
}

const RH_STEPS = [
  'Embarazo: madre Rh⁻, feto Rh⁺',
  'Evento sensibilizante',
  'Sensibilización (respuesta primaria)',
  'Embarazo siguiente',
  'La IgG anti-D cruza la placenta',
  'Enfermedad hemolítica del feto y del RN',
]
const RH_TEXT: [string, string][] = [
  ['La madre es Rh⁻ (dd: sus eritrocitos no tienen proteína RhD) y el feto heredó un alelo D del padre (Dd: Rh⁺). La placenta mantiene separadas las dos circulaciones, y la madre todavía no tiene anti-D: a diferencia del anti-A y el anti-B, no es un anticuerpo natural.',
    'Mismo punto de partida. La prevención consiste en dar inmunoglobulina anti-D (RhIG) a la madre Rh⁻ no sensibilizada: hacia la semana 28 y otra vez en las 72 h siguientes al parto de un hijo Rh⁺ (y tras cualquier evento sensibilizante).'],
  ['Sobre todo en el parto (también en abortos, procedimientos invasivos, traumatismos o con una transfusión de sangre Rh⁺) pasa a la circulación materna una pequeña cantidad de eritrocitos fetales D⁺. Para el sistema inmunitario materno, la proteína RhD es un antígeno extraño.',
    'Los mismos eritrocitos fetales D⁺ pasan a la madre, pero ella tiene en su plasma anti-D IgG ya fabricada (de donantes): la RhIG.'],
  ['Los linfocitos B maternos que reconocen D se activan con ayuda de los T: primero se produce IgM (que no cruza la placenta), después IgG anti-D, y quedan linfocitos B de memoria. La respuesta primaria es lenta (semanas): el primer hijo ya nació y casi nunca se afecta. La madre queda sensibilizada de por vida.',
    'La anti-D pasiva recubre los pocos eritrocitos D⁺ y los macrófagos maternos los retiran antes de que los linfocitos B respondan (el mecanismo exacto no se conoce del todo). No hay respuesta primaria ni memoria, y la RhIG se elimina en unas semanas.'],
  ['En un embarazo posterior con otro feto Rh⁺, basta un paso mínimo de eritrocitos fetales para que los linfocitos de memoria desencadenen una respuesta secundaria rápida y potente: mucha IgG anti-D de alta afinidad.',
    'Sin memoria inmunitaria, el nuevo paso de eritrocitos fetales no desencadena una respuesta secundaria, pero podría sensibilizar a la madre por primera vez. Por eso la RhIG se repite en cada embarazo con feto Rh⁺ o de Rh desconocido.'],
  ['La IgG es la única clase de inmunoglobulina que cruza la placenta: el sincitiotrofoblasto la transporta activamente con el receptor FcRn (el mismo mecanismo que da al recién nacido los anticuerpos protectores de la madre). La IgM, un pentámero enorme, no pasa.',
    'No hay IgG anti-D fabricada por la madre que pueda cruzar la placenta.'],
  ['La IgG anti-D recubre (opsoniza) los eritrocitos fetales D⁺ y los macrófagos del bazo y del hígado fetales los destruyen (hemólisis extravascular). El feto se vuelve anémico, sube la bilirrubina, y su médula y su hígado aceleran la eritropoyesis y lanzan eritroblastos a la sangre (el nombre clásico es «eritroblastosis fetal»).',
    'El feto no sufre hemólisis por anti-D. Desde la introducción de la RhIG (1968), la enfermedad hemolítica por Rh se ha vuelto rara (OpenStax: ~0,1 % de los embarazos en EE. UU.).'],
]

export function RhSensitization() {
  const [step, setStep] = useState(0)
  const [rhig, setRhig] = useState(false)
  const [play, setPlay] = useState(false)
  useEffect(() => {
    if (!play) return
    if (step >= RH_STEPS.length - 1) { setPlay(false); return }
    const t = setTimeout(() => setStep((s) => s + 1), 3600)
    return () => clearTimeout(t)
  }, [play, step])

  const W = 900, H = 350
  const maternal = [[60, 92], [215, 82], [320, 98], [55, 215], [190, 305], [60, 305]]
  const fetal = [[560, 100], [660, 160], [780, 95], [600, 262], [720, 285], [830, 200]]
  // eritrocitos fetales que pasan a la madre
  const tFrom = [[530, 170], [548, 222], [528, 300]]
  const tTo = [[392, 140], [402, 200], [385, 262]]
  const macroM = [270, 272]
  const igm = [[205, 170], [255, 215]]
  const igg = [[245, 140], [275, 245], [348, 182], [110, 128], [80, 160], [232, 300], [372, 232], [300, 60]]
  const iggFetal = [[578, 132], [684, 195], [804, 126], [622, 232]]
  const mem = step >= 2 && !rhig
  const hit = step >= 5 && !rhig

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <button className="btn sm" onClick={() => { setPlay(false); setStep((s) => Math.max(0, s - 1)) }} disabled={step === 0}>← Anterior</button>
        <button className="btn sm primary" onClick={() => { if (step >= RH_STEPS.length - 1) setStep(0); setPlay(!play) }}>{play ? '❚❚ Pausa' : '▶ Reproducir'}</button>
        <button className="btn sm" onClick={() => { setPlay(false); setStep((s) => Math.min(RH_STEPS.length - 1, s + 1)) }} disabled={step === RH_STEPS.length - 1}>Siguiente →</button>
        <span style={{ flex: 1 }} />
        <div className="seg">
          <button className={!rhig ? 'on' : ''} onClick={() => setRhig(false)}>Sin prevención</button>
          <button className={rhig ? 'on' : ''} onClick={() => setRhig(true)}>Con RhIG</button>
        </div>
      </div>
      <div className="btn-row" style={{ marginBottom: 8, gap: 6 }}>
        {RH_STEPS.map((s, i) => (
          <button key={i} className={`btn sm ${i === step ? 'on' : ''}`} onClick={() => { setPlay(false); setStep(i) }}>{i + 1}. {s}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Secuencia de sensibilización Rh y enfermedad hemolítica del feto">
        <rect x={14} y={34} width={420} height={300} rx={16} fill="var(--info-soft)" stroke="var(--info)" strokeWidth={1.6} />
        <text x={24} y={24} fontSize={13.5} fontWeight={700} className="svg-text">Circulación materna · Rh⁻ (dd)</text>
        <rect x={440} y={34} width={40} height={300} rx={8} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth={1.6} />
        <text x={460} y={184} fontSize={12} fontWeight={700} fill="var(--warn)" textAnchor="middle" transform="rotate(-90 460 184)">placenta (FcRn: solo pasa IgG)</text>
        <rect x={486} y={34} width={400} height={300} rx={16} fill="var(--acido-soft)" stroke="var(--acido)" strokeWidth={1.6} />
        <text x={496} y={24} fontSize={13.5} fontWeight={700} className="svg-text">{step >= 3 ? 'Feto del embarazo siguiente · Rh⁺' : 'Feto · Rh⁺ (Dd)'}</text>

        {maternal.map(([x, y], i) => <g key={`m${i}`} transform={`translate(${x} ${y})`}><Rbc /></g>)}
        {fetal.map(([x, y], i) => (
          <g key={`f${i}`} transform={`translate(${x} ${y})`}><Rbc d coat={hit ? (i % 2 === 0 ? 3 : 2) : 0} lysed={hit && i % 2 === 0} /></g>
        ))}

        {/* eritrocitos fetales transferidos */}
        {tFrom.map((p, i) => {
          const there = step >= 1
          const toMac = rhig && step >= 2
          const x = toMac ? macroM[0] + 20 + i * 8 : there ? tTo[i][0] : p[0]
          const y = toMac ? macroM[1] - 34 + i * 6 : there ? tTo[i][1] : p[1]
          const op = step >= 3 ? 0 : 1
          return <Moving key={`t${i}`} x={x} y={y} op={op}><Rbc d coat={rhig && step >= 1 ? 2 : 0} coatColor="var(--ok)" /></Moving>
        })}
        {/* nuevo paso en el embarazo siguiente */}
        <Moving x={step >= 3 ? 398 : 528} y={300} op={step === 3 ? 1 : 0}><Rbc d /></Moving>

        {/* respuesta inmunitaria materna */}
        <Moving x={130} y={170} op={!rhig && step >= 2 ? 1 : 0}><CellIcon label="plasmocito" color="var(--l-lymph)" /></Moving>
        <Moving x={140} y={255} op={mem ? 1 : 0}><CellIcon label="B de memoria" color="var(--l-lymph)" /></Moving>
        {igm.map(([x, y], i) => <Moving key={`igm${i}`} x={x} y={y} op={!rhig && step === 2 ? 1 : 0}><Igm /></Moving>)}
        {igg.map(([x, y], i) => {
          const vis = !rhig && ((step === 2 && i < 3) || step >= 3)
          const cross = !rhig && step >= 4 && i < 4
          const px = cross ? iggFetal[i][0] : x
          const py = cross ? iggFetal[i][1] : y
          return <Moving key={`igg${i}`} x={px} y={py} op={vis && !(step >= 5 && i < 4) ? 1 : 0}><YAb /></Moving>
        })}
        {/* RhIG y macrófagos */}
        <Moving x={macroM[0]} y={macroM[1]} op={(rhig && step >= 2 && step <= 3) ? 1 : 0}><CellIcon label="macrófago" color="var(--l-mono)" /></Moving>
        <Moving x={815} y={288} op={hit ? 1 : 0}><CellIcon label="macrófago fetal" color="var(--l-mono)" /></Moving>
        <g opacity={rhig && step >= 1 && step <= 3 ? 1 : 0} style={{ transition: 'opacity .6s' }}>
          <rect x={250} y={44} width={150} height={26} rx={13} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={1.6} />
          <text x={325} y={62} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--ok)">RhIG (anti-D pasiva)</text>
        </g>
        <g opacity={hit ? 1 : 0} style={{ transition: 'opacity .6s' }}>
          <text x={686} y={58} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--bad)">hemólisis → anemia, bilirrubina ↑, eritroblastos</text>
        </g>
      </svg>
      <div className="btn-row small" style={{ gap: 16, marginTop: 4 }}>
        <span><svg width={22} height={22} viewBox="-11 -11 22 22" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><g transform="scale(.6)"><Rbc d /></g></svg> eritrocito D⁺</span>
        <span><svg width={22} height={22} viewBox="-11 -11 22 22" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><g transform="scale(.6)"><Rbc /></g></svg> eritrocito D⁻</span>
        <span><svg width={18} height={22} viewBox="-9 -11 18 22" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><YAb /></svg> IgG anti-D materna</span>
        <span><svg width={18} height={22} viewBox="-9 -11 18 22" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><YAb color="var(--ok)" /></svg> RhIG</span>
        <span><svg width={26} height={26} viewBox="-13 -13 26 26" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><Igm /></svg> IgM</span>
      </div>
      <p className="small" style={{ marginTop: 8, minHeight: 84 }}><b>{step + 1}. {RH_STEPS[step]}{rhig ? ' (con RhIG)' : ''}.</b> {RH_TEXT[step][rhig ? 1 : 0]}</p>
    </div>
  )
}

/* ───────────────────── 2. Placa de tipificación ───────────────────── */

const DIRECT = ['Anti-A', 'Anti-B', 'Anti-A,B', 'Anti-D'] as const
const REVERSE = ['Células A₁', 'Células B'] as const

function wellResults(t: BT) {
  const A = t.abo === 'A' || t.abo === 'AB'
  const B = t.abo === 'B' || t.abo === 'AB'
  return {
    direct: [A, B, A || B, t.rh],
    reverse: [ABO_AB[t.abo].includes('A'), ABO_AB[t.abo].includes('B')],
  }
}

function rand(seed: number) {
  let s = seed
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
}

function Well({ x, y, agg, seed }: { x: number; y: number; agg: boolean; seed: number }) {
  const clumps = useMemo(() => {
    const r = rand(seed)
    return Array.from({ length: 13 }, () => {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 26
      return { x: Math.cos(a) * d, y: Math.sin(a) * d, r: 3 + r() * 5, k: Math.floor(r() * 3) }
    })
  }, [seed])
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={44} fill="#fff" stroke="#222" strokeWidth={3} />
      {agg ? (
        <g>
          <circle r={35} fill="#f6dede" />
          {clumps.map((c, i) => (
            <g key={i} transform={`translate(${c.x} ${c.y})`}>
              <circle r={c.r} fill="#8e0f1f" />
              {c.k > 0 && <circle cx={c.r * 0.8} cy={-c.r * 0.5} r={c.r * 0.6} fill="#8e0f1f" />}
              {c.k > 1 && <circle cx={-c.r * 0.7} cy={c.r * 0.6} r={c.r * 0.5} fill="#8e0f1f" />}
            </g>
          ))}
        </g>
      ) : (
        <g>
          <circle r={35} fill="#c62839" />
          <ellipse cx={-10} cy={-12} rx={12} ry={7} fill="rgba(255,255,255,.22)" />
        </g>
      )}
    </g>
  )
}

export function TypingPlate() {
  const [mode, setMode] = useState<'elige' | 'deduce'>('elige')
  const [sel, setSel] = useState(2)
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 8))
  const [answer, setAnswer] = useState<number | null>(null)
  const [score, setScore] = useState({ ok: 0, n: 0 })
  const shown = TYPES[mode === 'elige' ? sel : target]
  const res = wellResults(shown)
  const reveal = mode === 'elige' || answer !== null
  const W = 900, H = 236
  const dx = [90, 210, 330, 450], rx = [640, 780]
  const sign = (b: boolean) => (b ? '+ aglutina' : '− no aglutina')
  const next = () => {
    let n = target
    while (n === target) n = Math.floor(Math.random() * 8)
    setTarget(n); setAnswer(null)
  }
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={mode === 'elige' ? 'on' : ''} onClick={() => setMode('elige')}>Elige el grupo → mira la placa</button>
        <button className={mode === 'deduce' ? 'on' : ''} onClick={() => { setMode('deduce'); setAnswer(null) }}>Lee la placa → deduce el grupo</button>
      </div>
      {mode === 'elige' && (
        <div className="btn-row" style={{ marginBottom: 8 }}>
          {TYPES.map((t, i) => <button key={i} className={`btn sm ${sel === i ? 'on' : ''}`} onClick={() => setSel(i)}>{lbl(t)}</button>)}
        </div>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Placa de tipificación ABO y Rh">
        <rect x={8} y={8} width={W - 16} height={H - 16} rx={18} fill="#efedea" stroke="#b9b4ad" strokeWidth={1.5} />
        <text x={270} y={34} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#2b2b2b">Prueba directa (globular): eritrocitos del paciente + reactivo</text>
        <text x={710} y={34} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#2b2b2b">Prueba inversa (sérica): plasma del paciente +</text>
        <line x1={540} y1={46} x2={540} y2={212} stroke="#b9b4ad" strokeWidth={2} strokeDasharray="6 5" />
        {DIRECT.map((n, i) => (
          <g key={n}>
            <Well x={dx[i]} y={110} agg={res.direct[i]} seed={(i + 1) * 97 + (res.direct[i] ? 7 : 0)} />
            <text x={dx[i]} y={180} textAnchor="middle" fontSize={14} fontWeight={700} fill="#2b2b2b">{n}</text>
            {reveal && <text x={dx[i]} y={200} textAnchor="middle" fontSize={12} fill={res.direct[i] ? '#9b1c2c' : '#555'}>{sign(res.direct[i])}</text>}
          </g>
        ))}
        {REVERSE.map((n, i) => (
          <g key={n}>
            <Well x={rx[i]} y={110} agg={res.reverse[i]} seed={(i + 7) * 131} />
            <text x={rx[i]} y={180} textAnchor="middle" fontSize={14} fontWeight={700} fill="#2b2b2b">{n}</text>
            {reveal && <text x={rx[i]} y={200} textAnchor="middle" fontSize={12} fill={res.reverse[i] ? '#9b1c2c' : '#555'}>{sign(res.reverse[i])}</text>}
          </g>
        ))}
      </svg>
      {mode === 'elige' ? (
        <p className="small" style={{ marginTop: 8 }}>
          <b>{lbl(shown)}</b>: antígenos en sus eritrocitos <b>{setTxt(ags(shown))}</b> → aglutinan los reactivos dirigidos contra ellos. Anticuerpos en su plasma{' '}
          <b>{ABO_AB[shown.abo].length ? ABO_AB[shown.abo].map((a) => `anti-${a}`).join(' y ') : 'ninguno'}</b> → aglutinan las células reactivo que llevan esos antígenos.
          La prueba inversa no incluye D: el anti-D no es un anticuerpo natural.
        </p>
      ) : (
        <div style={{ marginTop: 8 }}>
          <div className="btn-row">
            {TYPES.map((t, i) => (
              <button key={i} className={`btn sm ${answer === i ? 'on' : ''}`} disabled={answer !== null}
                onClick={() => { setAnswer(i); setScore((s) => ({ ok: s.ok + (i === target ? 1 : 0), n: s.n + 1 })) }}>{lbl(t)}</button>
            ))}
            <button className="btn sm primary" onClick={next}>Otra placa</button>
            <span className="small muted">Aciertos: {score.ok}/{score.n}</span>
          </div>
          {answer !== null && (
            <p className="small" style={{ marginTop: 8 }}>
              {answer === target ? <b style={{ color: 'var(--ok)' }}>¡Correcto! </b> : <b style={{ color: 'var(--bad)' }}>No: es {lbl(shown)}. </b>}
              Directa: aglutinan {DIRECT.filter((_, i) => res.direct[i]).join(', ') || 'ninguno'} → antígenos {setTxt(ags(shown))}. Inversa: aglutinan{' '}
              {REVERSE.filter((_, i) => res.reverse[i]).join(' y ') || 'ninguna'} → plasma con {ABO_AB[shown.abo].map((a) => `anti-${a}`).join(' y ') || 'ningún anti-A/B'}. Las dos pruebas concuerdan.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

/* ───────────────────── 3. Matriz de compatibilidad ───────────────────── */

export function CompatibilityMatrix() {
  const [mode, setMode] = useState<'rbc' | 'plasma'>('rbc')
  const [cell, setCell] = useState<{ r: number; d: number } | null>({ r: 0, d: 2 })
  const list: BT[] = mode === 'rbc' ? TYPES : (['O', 'A', 'B', 'AB'] as Abo[]).map((abo) => ({ abo, rh: true }))
  const name = (t: BT) => (mode === 'rbc' ? lbl(t) : t.abo)
  const agOf = (t: BT) => (mode === 'rbc' ? ags(t) : ABO_AG[t.abo])
  const ok = (r: BT, d: BT) => (mode === 'rbc'
    ? agOf(d).every((a) => agOf(r).includes(a))
    : ABO_AB[d.abo].every((ab) => !ABO_AG[r.abo].includes(ab)))
  const sel = cell && cell.r < list.length && cell.d < list.length ? cell : null

  let explain: ReactNode = 'Pulsa una casilla para ver el razonamiento.'
  if (sel) {
    const R = list[sel.r], D = list[sel.d]
    if (mode === 'rbc') {
      const bad = agOf(D).filter((a) => !agOf(R).includes(a))
      explain = (
        <>
          Eritrocitos de <b>{name(D)}</b> → receptor <b>{name(R)}</b>. Antígenos del donador {setTxt(agOf(D))}; antígenos del receptor {setTxt(agOf(R))}.{' '}
          {bad.length === 0
            ? <><b style={{ color: 'var(--ok)' }}>Compatible</b>: {setTxt(agOf(D))} ⊆ {setTxt(agOf(R))}; el receptor no tiene (ni puede fabricar) anticuerpos contra nada de lo que recibe.</>
            : <><b style={{ color: 'var(--bad)' }}>Incompatible</b>: sobra {setTxt(bad)}.{' '}
              {bad.some((a) => a !== 'D') && <>El receptor tiene anti-{bad.filter((a) => a !== 'D').join(' y anti-')} natural (IgM): aglutinación, activación del complemento y hemólisis intravascular inmediata. </>}
              {bad.includes('D') && <>El receptor Rh⁻ no tiene anti-D de entrada, pero se sensibilizaría (y si ya lo está, destruiría las células).</>}</>}
        </>
      )
    } else {
      const abs = ABO_AB[D.abo]
      const bad = abs.filter((ab) => ABO_AG[R.abo].includes(ab))
      explain = (
        <>
          Plasma de <b>{D.abo}</b> → receptor <b>{R.abo}</b>. El plasma donado {abs.length ? `lleva ${abs.map((a) => `anti-${a}`).join(' y ')}` : 'no lleva anti-A ni anti-B'}; los eritrocitos del receptor tienen {setTxt(ABO_AG[R.abo])}.{' '}
          {bad.length === 0
            ? <><b style={{ color: 'var(--ok)' }}>Compatible</b>: ningún anticuerpo donado encuentra su antígeno (equivale a {setTxt(ABO_AG[R.abo])} ⊆ {setTxt(ABO_AG[D.abo])}).</>
            : <><b style={{ color: 'var(--bad)' }}>Incompatible</b>: el anti-{bad.join(' y anti-')} del plasma donado atacaría los eritrocitos del receptor.</>}
        </>
      )
    }
  }
  const cellSize = mode === 'rbc' ? 40 : 56
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={mode === 'rbc' ? 'on' : ''} onClick={() => { setMode('rbc'); setCell({ r: 0, d: 2 }) }}>Eritrocitos (paquete globular)</button>
        <button className={mode === 'plasma' ? 'on' : ''} onClick={() => { setMode('plasma'); setCell({ r: 0, d: 3 }) }}>Plasma (PFC)</button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'separate', borderSpacing: 3, margin: '0 auto' }}>
          <thead>
            <tr>
              <th />
              <th colSpan={list.length} style={{ fontSize: '.8rem', color: 'var(--text-2)', paddingBottom: 4 }}>DONADOR →</th>
            </tr>
            <tr>
              <th style={{ fontSize: '.8rem', color: 'var(--text-2)', textAlign: 'right', paddingRight: 6 }}>RECEPTOR ↓</th>
              {list.map((d, j) => (
                <th key={j} style={{ width: cellSize, fontFamily: 'var(--font-mono)', color: sel?.d === j ? 'var(--accent)' : 'var(--text)', background: (mode === 'rbc' && j === 1) || (mode === 'plasma' && j === 3) ? 'var(--info-soft)' : undefined, borderRadius: 6 }}>{name(d)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((r, i) => (
              <tr key={i}>
                <th style={{ fontFamily: 'var(--font-mono)', textAlign: 'right', paddingRight: 8, color: sel?.r === i ? 'var(--accent)' : 'var(--text)', background: (mode === 'rbc' && i === 6) || (mode === 'plasma' && i === 0) ? 'var(--warn-soft)' : undefined, borderRadius: 6 }}>{name(r)}</th>
                {list.map((d, j) => {
                  const c = ok(r, d)
                  const isSel = sel?.r === i && sel?.d === j
                  return (
                    <td key={j} style={{ padding: 0 }}>
                      <button aria-label={`${name(d)} a ${name(r)}: ${c ? 'compatible' : 'incompatible'}`} onClick={() => setCell({ r: i, d: j })}
                        style={{
                          width: cellSize, height: mode === 'rbc' ? 30 : 38, border: isSel ? '3px solid var(--accent)' : '1px solid var(--border)', borderRadius: 6, cursor: 'pointer',
                          background: c ? 'var(--ok)' : 'var(--bg-sunken)', color: c ? '#fff' : 'var(--text-3)', fontWeight: 700, textShadow: c ? '0 0 3px rgba(0,0,0,.45)' : undefined,
                          opacity: sel && !isSel && sel.r !== i && sel.d !== j ? 0.75 : 1,
                        }}>{c ? '✓' : '·'}</button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="small" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
        <span><span style={{ background: 'var(--info-soft)', padding: '0 6px', borderRadius: 4 }}>columna</span> {mode === 'rbc' ? 'O⁻: donador universal de eritrocitos (dona a 8/8)' : 'AB: donador universal de plasma (dona a 4/4)'}</span>
        <span><span style={{ background: 'var(--warn-soft)', padding: '0 6px', borderRadius: 4 }}>fila</span> {mode === 'rbc' ? 'AB⁺: receptor universal de eritrocitos (recibe de 8/8)' : 'O: receptor universal de plasma (recibe de 4/4)'}</span>
      </div>
      <p className="small" style={{ marginTop: 10, minHeight: 64 }}>{explain}</p>
      {mode === 'plasma' && <p className="small muted" style={{ marginTop: 0 }}>En plasma solo cuenta ABO: el plasma no lleva eritrocitos (no hay antígeno D que transferir) y nadie tiene anti-D natural.</p>}
    </div>
  )
}

/* ───────────────────── 4. De una donación a los hemocomponentes ───────────────────── */

function Bag({ x, y, w, h, layers, label, sub, frozen = false }: {
  x: number; y: number; w: number; h: number; layers: { f: number; c: string }[]; label: string; sub: string; frozen?: boolean
}) {
  let acc = 0
  const id = `bag-${x}-${y}`
  return (
    <g>
      <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={14} /></clipPath></defs>
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y - 18} Q ${x + w / 2} ${y - 30} ${x + w / 2 + 14} ${y - 30}`} stroke="var(--text-3)" strokeWidth={3} fill="none" />
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="var(--bg-elev)" />
        {[...layers].reverse().map((l, i) => {
          const hh = l.f * h
          const r = <rect key={i} x={x} y={y + h - acc - hh} width={w} height={hh} fill={l.c} style={{ transition: 'all .6s' }} />
          acc += hh
          return r
        })}
      </g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke="var(--text-2)" strokeWidth={2} />
      {frozen && <text x={x + w / 2} y={y + 28} textAnchor="middle" fontSize={20} fill="#1f5f99">❄</text>}
      <text x={x + w / 2} y={y + h + 20} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">{label}</text>
      <text x={x + w / 2} y={y + h + 37} textAnchor="middle" fontSize={11.5} className="svg-muted">{sub}</text>
    </g>
  )
}

const RBC_C = '#8b1424', PLASMA_C = '#f0cf5e', BUFFY_C = '#f3efe2', PLT_C = '#f3c04a', CRYO_C = '#efe6c8'

export function ComponentSeparation() {
  const [step, setStep] = useState(0)
  const steps = ['1. Donación', '2. Centrifugación', '3. Separación', '4. Crioprecipitado']
  const texts = [
    'Se extraen ~450–500 mL de sangre en una bolsa con anticoagulante y conservador (citrato-fosfato-dextrosa). La sangre total contiene eritrocitos, plasma y plaquetas, pero hoy casi siempre se fracciona: cada paciente recibe solo lo que le falta.',
    'Al centrifugar, los componentes se separan por densidad: abajo los eritrocitos (los más densos), en medio una capa fina de leucocitos y plaquetas (capa leucoplaquetaria o «buffy coat») y arriba el plasma. Es el mismo principio que el hematocrito.',
    'Cada fracción se exprime a una bolsa satélite: el paquete globular (eritrocitos + solución aditiva, 1–6 °C), el concentrado plaquetario (a 20–24 °C en agitación continua, porque el frío activa y daña las plaquetas) y el plasma, que se congela pronto (≤ −18 °C) para conservar los factores lábiles (V y VIII): plasma fresco congelado.',
    'Si el PFC se descongela lentamente en frío (1–6 °C), queda un precipitado insoluble rico en fibrinógeno, factor VIII, factor de von Willebrand, factor XIII y fibronectina: el crioprecipitado, en un volumen muy pequeño (~15 mL por unidad). El resto es plasma «pobre en crioprecipitado».',
  ]
  const W = 900, H = 300
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {steps.map((s, i) => <button key={s} className={`btn sm ${step === i ? 'on' : ''}`} onClick={() => setStep(i)}>{s}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Fraccionamiento de una donación de sangre total">
        {step === 0 && <Bag x={380} y={50} w={140} h={180} layers={[{ f: 0.92, c: RBC_C }]} label="Sangre total" sub="~450–500 mL" />}
        {step === 1 && (
          <g>
            <Bag x={380} y={50} w={140} h={180} layers={[{ f: 0.5, c: PLASMA_C }, { f: 0.04, c: BUFFY_C }, { f: 0.42, c: RBC_C }]} label="Tras centrifugar" sub="3 capas por densidad" />
            <line x1={526} y1={90} x2={600} y2={90} stroke="var(--text-2)" strokeWidth={1.5} />
            <text x={606} y={94} fontSize={13} className="svg-text">plasma (~55 %)</text>
            <line x1={526} y1={142} x2={600} y2={142} stroke="var(--text-2)" strokeWidth={1.5} />
            <text x={606} y={146} fontSize={13} className="svg-text">capa leucoplaquetaria (&lt;1 %)</text>
            <line x1={526} y1={190} x2={600} y2={190} stroke="var(--text-2)" strokeWidth={1.5} />
            <text x={606} y={194} fontSize={13} className="svg-text">eritrocitos (~45 % = hematocrito)</text>
          </g>
        )}
        {step === 2 && (
          <g>
            <Bag x={110} y={70} w={130} h={150} layers={[{ f: 0.92, c: RBC_C }]} label="Paquete globular" sub="~250–300 mL · 1–6 °C · hasta 42 d" />
            <Bag x={385} y={130} w={130} h={90} layers={[{ f: 0.8, c: PLT_C }]} label="Concentrado plaquetario" sub="20–24 °C en agitación · 5–7 d" />
            <Bag x={660} y={90} w={130} h={130} layers={[{ f: 0.88, c: PLASMA_C }]} label="Plasma fresco congelado" sub="~200 mL · ≤ −18 °C · 1 año" frozen />
          </g>
        )}
        {step === 3 && (
          <g>
            <Bag x={200} y={90} w={130} h={130} layers={[{ f: 0.88, c: PLASMA_C }]} label="PFC descongelado a 1–6 °C" sub="se separa el sobrenadante" />
            <line x1={350} y1={155} x2={520} y2={155} stroke="var(--text-2)" strokeWidth={2.4} markerEnd="url(#cs-arr)" />
            <defs>
              <marker id="cs-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--text-2)" /></marker>
            </defs>
            <Bag x={560} y={160} w={90} h={60} layers={[{ f: 0.35, c: CRYO_C }]} label="Crioprecipitado" sub="~15 mL/unidad · ≤ −18 °C" />
            <text x={435} y={145} textAnchor="middle" fontSize={12} className="svg-muted">fibrinógeno, FVIII, FvW, FXIII</text>
          </g>
        )}
      </svg>
      <p className="small" style={{ marginTop: 4, minHeight: 64 }}>{texts[step]}</p>
    </div>
  )
}

/* ───────────────────── 5. Prueba de Coombs (antiglobulina) ───────────────────── */

/** Antiglobulina humana (anti-IgG) dibujada como una Y naranja horizontal que une dos IgG. */
function Ahg({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-9 0 L9 0 M-9 0 L-14 -6 M-9 0 L-14 6 M9 0 L14 -6 M9 0 L14 6" stroke="var(--l-gran)" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  )
}

export function CoombsTest() {
  const [mode, setMode] = useState<'directa' | 'indirecta'>('directa')
  const W = 900, H = 250
  const cluster = [[-32, -18], [12, -30], [36, 10], [-10, 22], [-44, 22]]
  const panels = mode === 'directa'
    ? [
      { t: 'Eritrocitos del paciente', s: 'la IgG ya se unió in vivo' },
      { t: 'Lavado', s: 'se elimina la IgG libre del plasma' },
      { t: '+ antiglobulina (AHG)', s: 'puentes entre IgG → aglutinación' },
    ]
    : [
      { t: 'Suero del paciente + eritrocitos reactivo', s: 'IgG libre y antígenos conocidos' },
      { t: 'Incubación a 37 °C y lavado', s: 'la IgG que reconoce su antígeno queda unida' },
      { t: '+ antiglobulina (AHG)', s: 'puentes entre IgG → aglutinación' },
    ]
  const txt = mode === 'directa'
    ? 'Coombs directo (DAT): ¿hay anticuerpos (o complemento) pegados YA a los eritrocitos del paciente? Se lavan sus eritrocitos y se añade la antiglobulina. Sirve para demostrar que la hemólisis tiene causa inmunitaria: el recién nacido con EHFRN, una reacción transfusional o una anemia hemolítica autoinmune.'
    : 'Coombs indirecto (IAT): ¿hay anticuerpos LIBRES en el suero del paciente? Primero se sensibilizan in vitro eritrocitos reactivo de antígenos conocidos y luego se añade la antiglobulina. Es la base del rastreo de anticuerpos irregulares antes de transfundir, de la prueba cruzada y del control de anti-D en las embarazadas Rh⁻.'
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={mode === 'directa' ? 'on' : ''} onClick={() => setMode('directa')}>Coombs directo</button>
        <button className={mode === 'indirecta' ? 'on' : ''} onClick={() => setMode('indirecta')}>Coombs indirecto</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Fundamento de la prueba de antiglobulina">
        <defs>
          <marker id="co-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--text-2)" /></marker>
        </defs>
        {panels.map((p, i) => (
          <g key={i}>
            <rect x={14 + i * 300} y={14} width={272} height={222} rx={14} fill="var(--bg-sunken)" stroke="var(--border-strong)" />
            <text x={150 + i * 300} y={38} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">{p.t}</text>
            <text x={150 + i * 300} y={222} textAnchor="middle" fontSize={11.5} className="svg-muted">{p.s}</text>
            {i < 2 && <line x1={270 + i * 300} y1={125} x2={318 + i * 300} y2={125} stroke="var(--text-2)" strokeWidth={2.4} markerEnd="url(#co-arr)" />}
          </g>
        ))}
        {/* panel 1 */}
        {[[90, 100], [190, 90], [140, 160]].map(([x, y], k) => (
          <g key={k} transform={`translate(${x} ${y})`}><Rbc coat={mode === 'directa' ? 3 : 0} /></g>
        ))}
        {mode === 'directa'
          ? [[60, 170], [215, 150]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k * 40 - 20})`} opacity={0.6}><YAb /></g>)
          : [[60, 170], [215, 150], [110, 60], [235, 190], [55, 75]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k * 50})`}><YAb /></g>)}
        {/* panel 2 */}
        {[[390, 100], [490, 90], [440, 160]].map(([x, y], k) => (
          <g key={k} transform={`translate(${x} ${y})`}><Rbc coat={3} /></g>
        ))}
        <text x={450} y={200} textAnchor="middle" fontSize={11.5} className="svg-muted">la IgG sola no aglutina: es demasiado pequeña</text>
        {/* panel 3: aglutinado */}
        {cluster.map(([dx, dy], k) => <g key={k} transform={`translate(${750 + dx} ${120 + dy})`}><Rbc coat={2} /></g>)}
        {cluster.slice(0, 4).map(([dx, dy], k) => {
          const [nx, ny] = cluster[k + 1]
          return <Ahg key={k} x={750 + (dx + nx) / 2} y={120 + (dy + ny) / 2} rot={(Math.atan2(ny - dy, nx - dx) * 180) / Math.PI} />
        })}
      </svg>
      <div className="btn-row small" style={{ gap: 16, marginTop: 4 }}>
        <span><svg width={18} height={22} viewBox="-9 -11 18 22" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><YAb /></svg> IgG del paciente</span>
        <span><svg width={34} height={16} viewBox="-17 -8 34 16" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 4 }} aria-hidden><Ahg x={0} y={0} /></svg> antiglobulina humana (anti-IgG)</span>
      </div>
      <p className="small" style={{ marginTop: 8, minHeight: 64 }}>{txt}</p>
    </div>
  )
}
