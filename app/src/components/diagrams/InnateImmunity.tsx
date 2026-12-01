// Diagramas del módulo «Sistema inmunitario» (3/4): complemento y extravasación leucocitaria.
// La extravasación incluye el experimento de «quitar una pieza» (antes en NeutroFunction.tsx, módulo de granulopoyesis).

import { useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'
import { useClock } from './LymphoidOrgans'

const DARK = '#1d2433'

/* ───────────────────────── 1 · Cascada del complemento ───────────────────────── */

type Path = 'clasica' | 'lectinas' | 'alternativa'
type Effect = 'todas' | 'opsonizacion' | 'inflamacion' | 'lisis'

const PATH_INFO: Record<Path, { name: string; trigger: string; detail: ReactNode }> = {
  clasica: { name: 'Vía clásica', trigger: 'C1q + anticuerpo (IgM, IgG) unido al microbio',
    detail: <>C1q reconoce anticuerpos ya unidos a un antígeno (también la PCR unida a la fosfocolina bacteriana). Sus proteasas C1r y C1s cortan C4 y C2 → <b>C3 convertasa C4b2a</b>. Es la vía que conecta el complemento con la inmunidad <b>adaptativa</b>.</> },
  lectinas: { name: 'Vía de las lectinas', trigger: 'MBL o ficolinas + azúcares del microbio',
    detail: <>La lectina de unión a manosa (MBL) y las ficolinas reconocen patrones de azúcares microbianos (un PRR soluble). Sus proteasas (MASP-2) cortan C4 y C2 como C1s → la misma <b>C4b2a</b>. Innata: no necesita anticuerpos.</> },
  alternativa: { name: 'Vía alternativa', trigger: 'C3 se hidroliza sola y se fija a superficies sin reguladores',
    detail: <>El C3 plasmático se hidroliza espontáneamente a bajo ritmo (<i>tickover</i>); el C3b que cae sobre un microbio (sin proteínas reguladoras) une factor B, que el factor D corta → <b>C3 convertasa C3bBb</b>, estabilizada por la properdina. Además <b>amplifica</b> el C3b generado por las otras dos vías.</> },
}

const STEPS: { title: string; text: ReactNode }[] = [
  { title: '1 · Reconocimiento', text: <>Cada vía empieza con un «sensor» distinto (anticuerpo + C1q, lectinas o C3 espontáneo). Elige una vía arriba.</> },
  { title: '2 · C3 convertasa', text: <>Las tres vías convergen en una enzima pegada a la superficie del microbio: la <b>C3 convertasa</b> (C4b2a en la clásica y la de lectinas; C3bBb en la alternativa). En textos recientes el fragmento grande de C2 se llama C2b, y la enzima, C4b2b.</> },
  { title: '3 · C3 → C3a + C3b', text: <>La convertasa corta miles de moléculas de C3: <b>C3b</b> se pega covalentemente al microbio (<b>opsonina</b>, reconocida por el receptor CR1 de los fagocitos) y alimenta el bucle de amplificación; <b>C3a</b> difunde (<b>anafilotoxina</b>).</> },
  { title: '4 · C5 convertasa → C5a + C5b', text: <>Un C3b más se suma a la C3 convertasa y la convierte en <b>C5 convertasa</b>. Corta C5: <b>C5a</b>, la anafilotoxina más potente y un fuerte <b>quimioatrayente</b> de neutrófilos, y <b>C5b</b>, que inicia la vía terminal.</> },
  { title: '5 · Complejo de ataque a la membrana', text: <>C5b recluta C6, C7, C8 y varias C9, que forman un <b>poro</b> en la membrana (C5b-9, MAC). Es decisivo contra bacterias de pared delgada como <i>Neisseria</i>. Las células propias se protegen con reguladores (CD59, DAF/CD55, factor H, factor I).</> },
]

export function ComplementCascade() {
  const [path, setPath] = useState<Path>('clasica')
  const [step, setStep] = useState(5)
  const [eff, setEff] = useState<Effect>('todas')

  const show = (s: number) => step >= s
  const effOn = (e: Effect) => eff === 'todas' || eff === e
  const op = (s: number, e?: Effect) => (show(s) && (!e || effOn(e)) ? 1 : 0.18)

  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, o: number, children: ReactNode, key?: string) => (
    <g key={key} opacity={o} style={{ transition: 'opacity .3s' }}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={2} />
      {children}
    </g>
  )
  const arrow = (x1: number, y1: number, x2: number, y2: number, o: number, dashed = false, color = '#5b4a85') => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2.5} markerEnd="url(#cp-arr)" opacity={o} strokeDasharray={dashed ? '6 4' : undefined} style={{ transition: 'opacity .3s' }} />
  )

  const PX: Record<Path, number> = { clasica: 20, lectinas: 270, alternativa: 520 }

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg" role="group" aria-label="Vía de activación">
          {(Object.keys(PATH_INFO) as Path[]).map((p) => (
            <button key={p} className={path === p ? 'on' : ''} onClick={() => setPath(p)}>{PATH_INFO[p].name}</button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Efecto">
          {([['todas', 'Todos los efectos'], ['opsonizacion', 'Opsonización'], ['inflamacion', 'Inflamación'], ['lisis', 'Lisis']] as [Effect, string][]).map(([e, l]) => (
            <button key={e} className={eff === e ? 'on' : ''} onClick={() => { setEff(e); setStep(5) }}>{l}</button>
          ))}
        </div>
      </div>
      <div className="stepper" style={{ marginBottom: 8 }}>
        {STEPS.map((s, i) => (
          <button key={i} className={step === i + 1 ? 'on' : step > i + 1 ? 'past' : ''} onClick={() => setStep(i + 1)}>{s.title}</button>
        ))}
      </div>
      <svg viewBox="0 0 760 480" style={{ width: '100%', maxHeight: 520 }} role="img" aria-label="Cascada del complemento">
        <defs>
          <marker id="cp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5b4a85" /></marker>
        </defs>
        {/* vías */}
        {(Object.keys(PATH_INFO) as Path[]).map((p) => {
          const on = p === path
          return box(PX[p], 14, 220, 78, on ? '#e8e0fa' : '#f1eef6', on ? '#6d4bc4' : '#c8bfdc', on ? 1 : 0.35,
            <>
              <text x={PX[p] + 110} y={38} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>{PATH_INFO[p].name}</text>
              {PATH_INFO[p].trigger.match(/.{1,34}(\s|$)/g)!.map((ln, i) => (
                <text key={i} x={PX[p] + 110} y={58 + i * 15} fontSize={11.5} textAnchor="middle" fill={DARK}>{ln.trim()}</text>
              ))}
            </>, p)
        })}
        {/* flechas a la convertasa */}
        {(Object.keys(PATH_INFO) as Path[]).map((p) => (
          <g key={'a' + p}>{arrow(PX[p] + 110, 94, 380 + (PX[p] - 270) * 0.25, 132, p === path && show(2) ? 1 : 0.15)}</g>
        ))}
        {/* C3 convertasa */}
        {box(250, 134, 260, 50, '#fff1c9', '#c9a227', op(2),
          <>
            <text x={380} y={156} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C3 convertasa</text>
            <text x={380} y={174} fontSize={12} textAnchor="middle" fill={DARK}>{path === 'alternativa' ? 'C3bBb (+ properdina)' : 'C4b2a'}</text>
          </>)}
        {/* C3 se corta */}
        {arrow(380, 186, 380, 214, op(3))}
        {box(330, 216, 100, 36, '#fde6d0', '#c0752b', op(3), <text x={380} y={240} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C3</text>)}
        {arrow(330, 236, 214, 236, op(3, 'inflamacion'))}
        {arrow(430, 236, 546, 236, op(3, 'opsonizacion'))}
        {box(110, 214, 100, 44, '#fbd5db', '#b3263e', op(3, 'inflamacion'),
          <><text x={160} y={234} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C3a</text><text x={160} y={250} fontSize={10.5} textAnchor="middle" fill={DARK}>anafilotoxina</text></>)}
        {box(550, 214, 100, 44, '#d6e6fb', '#2f6fb7', op(3, 'opsonizacion'),
          <><text x={600} y={234} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C3b</text><text x={600} y={250} fontSize={10.5} textAnchor="middle" fill={DARK}>opsonina</text></>)}
        {/* bucle de amplificación */}
        <path d="M650 224 C 735 190, 735 110, 742 92" stroke="#2f6fb7" strokeWidth={2.2} fill="none" strokeDasharray="6 4" markerEnd="url(#cp-arr)" opacity={op(3)} />
        <text x={748} y={170} fontSize={11} fill="#2f6fb7" textAnchor="end" opacity={op(3)} transform="rotate(-90 748 170)">amplificación</text>
        {/* C5 convertasa */}
        {arrow(600, 260, 470, 300, op(4))}
        {box(250, 296, 260, 44, '#fff1c9', '#c9a227', op(4),
          <><text x={380} y={316} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C5 convertasa</text><text x={380} y={332} fontSize={11.5} textAnchor="middle" fill={DARK}>(C3 convertasa + C3b) corta C5</text></>)}
        {arrow(320, 342, 232, 368, op(4, 'inflamacion'))}
        {arrow(440, 342, 520, 370, op(4, 'lisis'))}
        {box(80, 366, 150, 44, '#fbd5db', '#b3263e', op(4, 'inflamacion'),
          <><text x={155} y={386} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C5a</text><text x={155} y={402} fontSize={10.5} textAnchor="middle" fill={DARK}>anafilotoxina + quimiotaxis</text></>)}
        {box(470, 366, 100, 44, '#e3ddf5', '#6d4bc4', op(4, 'lisis'), <text x={520} y={393} fontSize={14} textAnchor="middle" fontWeight={700} fill={DARK}>C5b</text>)}
        {arrow(572, 388, 610, 388, op(5, 'lisis'))}
        {/* MAC: poro */}
        <g opacity={op(5, 'lisis')} style={{ transition: 'opacity .3s' }}>
          <rect x={612} y={356} width={140} height={64} rx={10} fill="#e3ddf5" stroke="#6d4bc4" strokeWidth={2} />
          <text x={682} y={376} fontSize={13} textAnchor="middle" fontWeight={700} fill={DARK}>MAC (C5b-9)</text>
          <rect x={630} y={392} width={104} height={12} fill="#e8c9a0" />
          <rect x={672} y={386} width={8} height={24} fill="#6d4bc4" /><rect x={686} y={386} width={8} height={24} fill="#6d4bc4" />
          <text x={682} y={433} fontSize={11} textAnchor="middle" className="svg-text">poro en la membrana</text>
        </g>
        {/* efectos */}
        <g fontSize={12.5} fontWeight={700}>
          <text x={20} y={300} fill="#b3263e" opacity={op(3, 'inflamacion')}>INFLAMACIÓN</text>
          <text x={20} y={316} fontSize={11} fontWeight={400} className="svg-text" opacity={op(3, 'inflamacion')}>mastocitos desgranulan,</text>
          <text x={20} y={330} fontSize={11} fontWeight={400} className="svg-text" opacity={op(3, 'inflamacion')}>vasodilatación, permeabilidad,</text>
          <text x={20} y={344} fontSize={11} fontWeight={400} className="svg-text" opacity={op(3, 'inflamacion')}>llegada de neutrófilos</text>
          <text x={560} y={290} fill="#2f6fb7" opacity={op(3, 'opsonizacion')}>OPSONIZACIÓN</text>
          <text x={560} y={305} fontSize={11} fontWeight={400} className="svg-text" opacity={op(3, 'opsonizacion')}>el fagocito lo ingiere vía CR1</text>
          <text x={612} y={460} fill="#6d4bc4" opacity={op(5, 'lisis')}>LISIS</text>
        </g>
      </svg>
      <div className="card" style={{ marginTop: 8 }}>
        <h4 style={{ fontSize: '1.02rem' }}>{STEPS[step - 1].title}</h4>
        <p style={{ fontSize: '.92rem', margin: '0 0 8px' }}>{STEPS[step - 1].text}</p>
        <p style={{ fontSize: '.92rem', margin: 0 }}><b>{PATH_INFO[path].name}:</b> {PATH_INFO[path].detail}</p>
      </div>
    </div>
  )
}

/* ───────────────────────── 2 · Extravasación leucocitaria ───────────────────────── */

const PHASES: { name: string; mol: string; text: ReactNode }[] = [
  { name: 'Marginación', mol: 'Flujo sanguíneo',
    text: <>En las vénulas poscapilares de la zona inflamada la sangre se enlentece (vasodilatación) y los leucocitos se desplazan desde el centro del vaso hacia la pared. Es la <b>reserva marginal</b> del módulo de granulopoyesis.</> },
  { name: 'Rodamiento', mol: 'Selectinas P y E (endotelio) · L-selectina (leucocito) ↔ ligandos glucídicos (sialil-Lewis X en PSGL-1)',
    text: <>El endotelio activado expone <b>selectinas</b>: la P en minutos (sale de los cuerpos de Weibel-Palade por la histamina o la trombina) y la E en horas (síntesis inducida por <b>TNF-α e IL-1</b>). Son uniones débiles que se forman y se rompen sin parar: el leucocito <b>rueda</b> sobre la pared.</> },
  { name: 'Activación', mol: 'Quimiocinas (p. ej., CXCL8/IL-8) en el glucocáliz ↔ receptores acoplados a proteína G (en el neutrófilo, CXCR1 y sobre todo CXCR2)',
    text: <>Mientras rueda, el leucocito «lee» las <b>quimiocinas</b> que el endotelio exhibe en su superficie. La señal viaja <b>de dentro afuera</b> y cambia la forma de sus <b>integrinas</b>: de plegadas (baja afinidad) a extendidas (alta afinidad). El neutrófilo lee la CXCL8 con <b>CXCR2</b>, el mismo receptor que usa para salir de la médula ósea.</> },
  { name: 'Adhesión firme', mol: 'Integrinas LFA-1 (CD11a/CD18) y Mac-1 (CD11b/CD18) ↔ ICAM-1 · VLA-4 ↔ VCAM-1',
    text: <>Las integrinas activadas se unen con fuerza a <b>ICAM-1</b> (y VCAM-1), cuya expresión aumentan TNF-α e IL-1. El leucocito se <b>detiene</b>, se aplana y repta (Mac-1) hasta una unión entre células endoteliales. Si faltan las integrinas β2 (deficiencia de adhesión leucocitaria de tipo I), los neutrófilos no salen del vaso.</> },
  { name: 'Diapédesis', mol: 'PECAM-1 (CD31), JAM, CD99 en las uniones endoteliales',
    text: <>El leucocito atraviesa el endotelio, sobre todo <b>entre</b> dos células (vía paracelular, ~90 % de los eventos en estudios <i>in vivo</i>) y a veces a través de una célula (transcelular); después cruza la membrana basal por zonas de menor densidad y entre los pericitos.</> },
  { name: 'Quimiotaxis', mol: 'C5a, CXCL8, leucotrieno B4, péptidos bacterianos formilados (fMLP, que solo fabrican las bacterias)',
    text: <>Ya en el tejido, el leucocito se orienta y avanza a favor de un <b>gradiente</b> de quimioatrayentes, cuya concentración es máxima en el foco infeccioso. Allí fagocita, libera gránulos y amplifica la inflamación.</> },
]

type KO = { sel: boolean; qui: boolean; int: boolean }
const KO_LABEL: Record<keyof KO, string> = { sel: 'selectinas', qui: 'quimiocinas y quimioatrayentes', int: 'integrinas β2' }
// guarda de cada transición: el par receptor–ligando que hace falta para ENTRAR en esa fase
const NEED: (keyof KO | null)[] = [null, 'sel', 'qui', 'int', 'int', 'qui']
const KO_NOTE: Record<keyof KO, string> = {
  sel: 'Sin selectinas no hay captura: el leucocito pasa de largo arrastrado por el flujo.',
  qui: 'Sin quimiocinas las integrinas siguen plegadas (baja afinidad): el leucocito rueda pero no se detiene.',
  int: 'Sin integrinas β2 (como en la deficiencia de adhesión leucocitaria de tipo I) el leucocito rueda y se activa, pero no logra detenerse ni salir: los neutrófilos se acumulan en la sangre y no llegan al foco.',
}

export function ExtravasationDiagram() {
  const [playing, setPlaying] = useState(true)
  const [t, setT] = useClock(playing)
  const [fixed, setFixed] = useState<number | null>(null)
  const [ko, setKo] = useState<KO>({ sel: false, qui: false, int: false })

  // primera transición bloqueada por una pieza ausente (6 = ninguna)
  let blockAt = 6
  for (let k = 1; k <= 5; k++) { const n = NEED[k]; if (n && ko[n]) { blockAt = k; break } }
  const maxPhase = blockAt - 1

  const pRaw = fixed != null ? fixed + 0.55 : (t * 0.55) % 6
  const wanted = Math.min(5, Math.floor(pRaw))
  const blocked = wanted > maxPhase
  const blockedBy = blockAt <= 5 ? NEED[blockAt]! : null
  const p = blocked ? maxPhase + 0.999 : pRaw
  const phase = Math.min(5, Math.floor(p))
  const f = p - phase

  // Posición, forma y rotación del leucocito
  let x = 0, y = 0, sx = 1, sy = 1, rot = 0
  const R = 17
  if (phase === 0) { x = 20 + f * 120; y = 80 + f * 51 }
  else if (phase === 1) { x = 140 + f * 190; y = 131; rot = f * 540 }
  else if (phase === 2) { x = 330 + f * 70; y = 131; rot = 540 + f * 60 }
  else if (phase === 3) { x = 400 + f * 70; y = 135; sx = 1.2; sy = 0.78 }
  else if (phase === 4) { x = 470; y = 135 + f * 70; const d = Math.abs(y - 160); sx = d < 20 ? 0.55 + 0.45 * (d / 20) : 1; sy = 1 / Math.max(0.7, sx) }
  else { x = 470 + f * 170; y = 205 + f * 70 + Math.sin(f * 12) * 5 }
  // sin selectinas: no hay captura, sigue con el flujo junto a la pared
  if (blocked && blockAt === 1) { x = 140 + ((pRaw - 1) / 5) * 600; y = 112; rot = 0 }
  // sin quimiocinas: sigue rodando sobre las selectinas
  if (blocked && blockAt === 2) { x = 140 + ((pRaw - 1) / 5) * 600; y = 131; rot = pRaw * 300 }
  const integrinUp = !ko.int && !ko.qui && phase >= 2 && !(phase === 2 && f < 0.5)

  // Eritrocitos que fluyen por el centro del vaso
  const rbcs = Array.from({ length: 9 }, (_, i) => ((t * 140 + i * 90) % 800) - 30)

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <button className="btn sm" onClick={() => { if (fixed != null) { setFixed(null); setT(0); setPlaying(true) } else setPlaying((v) => !v) }}>
          {playing && fixed == null ? <Pause size={14} /> : <Play size={14} />} {playing && fixed == null ? 'Pausa' : 'Reproducir'}
        </button>
        <div className="stepper">
          {PHASES.map((ph, i) => (
            <button key={i} className={phase === i ? 'on' : phase > i ? 'past' : ''} onClick={() => setFixed(i)}>{i}. {ph.name}</button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 760 320" style={{ width: '100%', maxHeight: 380 }} role="img" aria-label="Extravasación de un neutrófilo">
        <defs>
          <radialGradient id="ex-grad" cx="660" cy="285" r="260" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f2b04a" stopOpacity={0.55} />
            <stop offset="1" stopColor="#f2b04a" stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* luz del vaso */}
        <rect x={0} y={20} width={760} height={128} fill="#fbe1e5" />
        <text x={14} y={40} fontSize={12} fill={DARK} fontWeight={600}>LUZ DE LA VÉNULA · flujo →</text>
        {rbcs.map((rx, i) => <ellipse key={i} cx={rx} cy={60 + (i % 3) * 22} rx={11} ry={5} fill="#d23a4e" opacity={0.7} />)}
        {/* tejido */}
        <rect x={0} y={172} width={760} height={148} fill="#f3ece2" />
        {!ko.qui && <rect x={0} y={172} width={760} height={148} fill="url(#ex-grad)" />}
        <text x={14} y={312} fontSize={12} fill={DARK} fontWeight={600}>TEJIDO (gradiente de quimioatrayentes)</text>
        {/* foco: bacterias */}
        {[[650, 280], [668, 270], [676, 290], [640, 296], [660, 300]].map(([bx, by], i) => (
          <rect key={i} x={bx - 7} y={by - 3.5} width={14} height={7} rx={3.5} fill="#3f8f3f" transform={`rotate(${i * 37} ${bx} ${by})`} />
        ))}
        {/* endotelio */}
        {Array.from({ length: 10 }).map((_, i) => {
          // la unión entre las células 5 y 6 queda en x ≈ 468, justo donde pasa el leucocito
          return <rect key={i} x={i * 80 - 10} y={148} width={i === 5 ? 74 : 78} height={20} rx={6} fill="#c98a6a" stroke="#8a5238" strokeWidth={1} />
        })}
        <line x1={0} y1={171} x2={760} y2={171} stroke="#8a7766" strokeWidth={2} strokeDasharray="5 3" />
        <text x={752} y={186} fontSize={10.5} textAnchor="end" fill={DARK}>membrana basal</text>
        {/* selectinas */}
        {!ko.sel && Array.from({ length: 9 }).map((_, i) => {
          const sx0 = 130 + i * 24
          return <g key={i} opacity={phase === 1 ? 1 : 0.55}><line x1={sx0} y1={148} x2={sx0} y2={139} stroke="#8a3b9e" strokeWidth={2} /><circle cx={sx0} cy={137} r={3} fill="#8a3b9e" /></g>
        })}
        {/* quimiocinas */}
        {!ko.qui && Array.from({ length: 6 }).map((_, i) => (
          <circle key={i} cx={335 + i * 14} cy={144} r={3.2} fill="#e08a00" className={phase === 2 ? 'pulse' : undefined} />
        ))}
        {/* ICAM-1 */}
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x={404 + i * 14} y={137} width={4} height={11} fill="#2f6fb7" opacity={phase >= 3 ? 1 : 0.5} />
        ))}
        {/* leucocito */}
        <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} ${sy}) translate(${-x} ${-y})`}>
          <CellGlyph spec={CELLS.neutrofilo.spec} cx={x} cy={y} r={R} seed={5} />
        </g>
        {/* integrinas del leucocito (dibujadas sin rotar) */}
        {!ko.int && phase >= 1 && phase <= 3 && [-8, 0, 8].map((dx, i) => (
          integrinUp
            ? <line key={i} x1={x + dx} y1={y + R * sy - 2} x2={x + dx} y2={y + R * sy + 6} stroke="#2f6fb7" strokeWidth={2.5} />
            : <path key={i} d={`M${x + dx} ${y + R - 2} l 4 4 l -4 2`} stroke="#2f6fb7" strokeWidth={2} fill="none" />
        ))}
        {/* etiquetas */}
        <g fontSize={11} fill={DARK}>
          <text x={150} y={126} fontWeight={600}>selectinas</text>
          <text x={332} y={126} fontWeight={600} fill="#9a5b00">quimiocinas</text>
          <text x={404} y={126} fontWeight={600} fill="#1d4f8f">ICAM-1</text>
          <text x={485} y={200} fontWeight={600}>unión endotelial</text>
        </g>
        {blocked && blockedBy && (
          <g>
            <rect x={180} y={228} width={400} height={30} rx={8} fill="#fde2e2" stroke="#b42318" />
            <text x={380} y={248} textAnchor="middle" fontSize={13} fontWeight={700} fill="#7a1010">
              Bloqueado: sin {KO_LABEL[blockedBy]} no hay {PHASES[blockAt].name.toLowerCase()}
            </text>
          </g>
        )}
      </svg>
      <div className="card" style={{ marginTop: 8 }}>
        <div className="muted small">Paso {phase} de 5</div>
        <h4 style={{ fontSize: '1.05rem' }}>{PHASES[phase].name}</h4>
        <p className="small" style={{ margin: '0 0 6px', color: 'var(--text-2)' }}><b>Moléculas:</b> {PHASES[phase].mol}</p>
        <p style={{ fontSize: '.92rem', margin: 0 }}>{PHASES[phase].text}</p>
        {blocked && blockedBy && <p style={{ fontSize: '.92rem', margin: '6px 0 0', color: 'var(--bad)' }}><b>Pieza ausente:</b> {KO_NOTE[blockedBy]}</p>}
      </div>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <span className="small muted">Quitar una pieza (experimento mental):</span>
        {(Object.keys(KO_LABEL) as (keyof KO)[]).map((k) => (
          <label key={k} className="check"><input type="checkbox" checked={ko[k]} onChange={(e) => setKo({ ...ko, [k]: e.target.checked })} /> sin {KO_LABEL[k]}</label>
        ))}
      </div>
      <p className="muted small" style={{ marginTop: 6 }}>
        Cada transición tiene una «guarda»: un par receptor–ligando que debe estar presente. Si falta, la célula se queda en el último estado
        alcanzado. Esquema propio, simplificado.
      </p>
    </div>
  )
}
