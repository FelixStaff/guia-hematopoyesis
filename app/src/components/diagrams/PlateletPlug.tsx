// Hemostasia primaria: vasoconstricción → adhesión → activación → agregación, paso a paso.
// Diagrama propio (no reproduce ninguna figura del curso).

import { useState } from 'react'

const STEPS = [
  {
    id: 0, name: 'Vaso intacto',
    title: 'Estado basal: el endotelio es antitrombótico',
    text: 'El endotelio sano no deja que las plaquetas se peguen: libera prostaciclina (PGI₂) y óxido nítrico (que suben el AMPc/GMPc plaquetario y las mantienen «apagadas»), expone heparán sulfato (activa la antitrombina) y trombomodulina (desvía la trombina hacia la proteína C). El colágeno y el factor tisular quedan escondidos debajo.',
    receptors: [] as string[],
  },
  {
    id: 1, name: '1 · Vasoconstricción',
    title: 'Vasoconstricción: cerrar el grifo',
    text: 'La lesión produce un espasmo del músculo liso por reflejo nervioso local y por mediadores: endotelina del endotelio dañado, y después tromboxano A₂ y serotonina de las propias plaquetas. Baja el flujo y la pérdida de sangre, y aumenta el tiempo de contacto entre las plaquetas y la pared. Dura desde minutos hasta horas.',
    receptors: [],
  },
  {
    id: 2, name: '2 · Adhesión',
    title: 'Adhesión: la plaqueta se ancla al colágeno expuesto',
    text: 'Al romperse el endotelio queda expuesto el colágeno subendotelial. Con flujo rápido (cizalla alta) la plaqueta no puede agarrarse sola: el factor de von Willebrand (vWF) se despliega sobre el colágeno y hace de puente hacia el complejo GPIb-IX-V. Ese primer contacto frena la plaqueta («rueda») y permite que GPVI y la integrina GPIa/IIa (α₂β₁) se unan directamente al colágeno: GPVI es el receptor que manda la señal de activación.',
    receptors: ['gp1b', 'gpvi'],
  },
  {
    id: 3, name: '3 · Activación',
    title: 'Activación: cambio de forma, gránulos y amplificación',
    text: 'La plaqueta pasa de disco a esfera con filopodios (más superficie), expone fosfatidilserina en la cara externa (plataforma para la coagulación) y vacía sus gránulos: los δ (densos) sueltan ADP, ATP, Ca²⁺ y serotonina, y los α sueltan vWF, fibrinógeno, factor V, fibronectina y PF4. Además fabrica tromboxano A₂ a partir del ácido araquidónico por la COX-1. ADP (P2Y₁ y P2Y₁₂), TXA₂ (receptor TP) y trombina (PAR-1 y PAR-4) actúan sobre las plaquetas vecinas: es un lazo de realimentación positiva que recluta más plaquetas.',
    receptors: ['p2y12', 'tp', 'par'],
  },
  {
    id: 4, name: '4 · Agregación',
    title: 'Agregación: el tapón plaquetario',
    text: 'La señal interna activa la integrina GPIIb/IIIa (αₐᴵᵇβ₃, «de dentro afuera»): cambia de conformación y pasa a unir fibrinógeno con alta afinidad. Cada molécula de fibrinógeno (bivalente) une dos plaquetas, y así se forma el tapón plaquetario, inestable pero inmediato. Sobre la fosfatidilserina de esas mismas plaquetas se montará la coagulación (hemostasia secundaria) que lo convertirá en un coágulo con fibrina.',
    receptors: ['gp2b3a'],
  },
]

const RECEPTORS = [
  { id: 'gp1b', label: 'GPIb-IX-V', lig: 'vWF (sobre colágeno)', color: '#2f6fbf' },
  { id: 'gpvi', label: 'GPVI · GPIa/IIa', lig: 'colágeno (señal de activación)', color: '#8a6d1f' },
  { id: 'p2y12', label: 'P2Y₁₂ · P2Y₁', lig: 'ADP de los gránulos δ', color: '#b3263e' },
  { id: 'tp', label: 'TP', lig: 'tromboxano A₂ (COX-1)', color: '#9c4bbd' },
  { id: 'par', label: 'PAR-1 · PAR-4', lig: 'trombina', color: '#0e7f6e' },
  { id: 'gp2b3a', label: 'GPIIb/IIIa', lig: 'fibrinógeno (puente entre plaquetas)', color: '#c2690f' },
]

// Colores fijos (van sobre el fondo claro del vaso, no deben cambiar en modo oscuro)
const INK = '#43161c'
const LUMEN = '#f7dcdd'
const WALL = '#e49f9f'
const ENDO = '#cf93a6'
const COLLAGEN = '#c9a227'
const PLT = '#8b54c9'

/** Plaqueta: disco en reposo, esfera con filopodios al activarse. */
function Platelet({ x, y, on, r = 11, seed = 0 }: { x: number; y: number; on: boolean; r?: number; seed?: number }) {
  const spikes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + seed
    return `M ${Math.cos(a) * r * 0.8} ${Math.sin(a) * r * 0.8} L ${Math.cos(a) * r * 1.75} ${Math.sin(a) * r * 1.75}`
  }).join(' ')
  return (
    <g style={{ transform: `translate(${x}px, ${y}px)`, transition: 'transform .6s ease' }}>
      {on && <path d={spikes} stroke={PLT} strokeWidth={2.2} fill="none" strokeLinecap="round" />}
      {on
        ? <circle r={r} fill={PLT} opacity={0.92} />
        : <ellipse rx={r * 1.25} ry={r * 0.52} fill={PLT} opacity={0.85} />}
    </g>
  )
}

export function PlateletPlugSteps() {
  const [s, setS] = useState(0)
  const step = STEPS[s]
  const W = 880, H = 330
  // el lumen se estrecha a partir de la vasoconstricción
  const narrow = s >= 1 ? 34 : 0
  const topY = 86 + narrow, botY = 244 - narrow

  // posiciones de las plaquetas en cada paso
  const flow = [120, 260, 400, 560, 700, 820]
  const adher: [number, number][] = [[392, 232], [432, 240], [472, 236], [512, 230]]
  const agg: [number, number][] = [[380, 226], [412, 238], [448, 243], [484, 238], [516, 226], [404, 206], [450, 212], [496, 206], [452, 182]]

  return (
    <div>
      <div className="stepper" style={{ marginBottom: 12 }}>
        {STEPS.map((x) => (
          <button key={x.id} className={s === x.id ? 'on' : s > x.id ? 'past' : ''} onClick={() => setS(x.id)}>{x.name}</button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label={step.title}>
        <defs>
          <marker id="pp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={INK} />
          </marker>
        </defs>

        {/* pared y luz del vaso */}
        <rect x={0} y={0} width={W} height={H} rx={10} fill={WALL} />
        <rect x={0} y={topY} width={W} height={botY - topY} fill={LUMEN} style={{ transition: 'y .6s ease, height .6s ease' }} />
        {/* endotelio superior */}
        <rect x={0} y={topY - 12} width={W} height={12} fill={ENDO} style={{ transition: 'y .6s ease' }} />
        {/* endotelio inferior: íntegro en reposo, roto (x 350–550) desde la lesión */}
        <rect x={0} y={botY} width={s === 0 ? W : 350} height={12} fill={ENDO} style={{ transition: 'y .6s ease' }} />
        {s > 0 && <rect x={550} y={botY} width={W - 550} height={12} fill={ENDO} style={{ transition: 'y .6s ease' }} />}

        {/* colágeno subendotelial expuesto en la herida (visible desde el paso 1) */}
        {s >= 1 && (
          <g className={s === 2 ? 'pulse' : undefined}>
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M ${356 + i * 40} ${botY + 16} q 20 ${i % 2 ? -14 : 14} 40 0`} stroke={COLLAGEN} strokeWidth={5} fill="none" strokeLinecap="round" />
            ))}
            <text x={30} y={botY + 48} fontSize={13} fontWeight={700} fill="#6b4f00">colágeno subendotelial + factor tisular, al descubierto</text>
          </g>
        )}

        {/* flujo */}
        <line x1={40} y1={(topY + botY) / 2} x2={200} y2={(topY + botY) / 2} stroke={INK} strokeWidth={s >= 1 ? 2 : 4} markerEnd="url(#pp-arr)" opacity={0.5} className="flow" />
        <text x={120} y={(topY + botY) / 2 - 14} textAnchor="middle" fontSize={12.5} fill={INK} opacity={0.7}>
          {s >= 1 ? 'flujo reducido' : 'flujo normal'}
        </text>

        {/* endotelio sano: moléculas antitrombóticas */}
        {s === 0 && (
          <g>
            {[180, 300, 620, 740].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={botY - 18} r={4} fill="#0e7f6e" />
                <text x={x + 9} y={botY - 14} fontSize={12} fill="#0a5e52">{['PGI₂', 'NO', 'PGI₂', 'NO'][i]}</text>
              </g>
            ))}
            <text x={W / 2} y={topY + 28} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={INK}>las plaquetas pasan de largo: discos lisos que no se pegan</text>
          </g>
        )}

        {/* plaquetas circulantes */}
        {flow.map((x, i) => {
          const circulating = s < 2 || i > 3
          const y = (topY + botY) / 2 + (i % 3 - 1) * 34
          if (circulating) return <Platelet key={'f' + i} x={x} y={y} on={false} seed={i} />
          return null
        })}

        {/* plaquetas adheridas / agregadas */}
        {s === 2 && adher.map(([x, y], i) => (
          <g key={'a' + i}>
            {/* puente de vWF entre el colágeno y GPIb */}
            <path d={`M ${x} ${botY + 14} q 6 -8 0 -16 q -6 -8 0 -14`} stroke="#2f6fbf" strokeWidth={3} fill="none" />
            <Platelet x={x} y={y} on={false} seed={i} />
          </g>
        ))}
        {s === 3 && adher.map(([x, y], i) => (
          <g key={'b' + i}>
            <Platelet x={x} y={y - 4} on seed={i} />
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={x + (k - 1) * 16} cy={y - 34 - k * 7} r={3.4} fill={['#b3263e', '#5e3a00', '#4f1a66'][k]} className="pulse" />
            ))}
          </g>
        ))}
        {s === 3 && (
          <g>
            <text x={30} y={36} fontSize={13} fontWeight={700} fill="#8a1226">● ADP, Ca²⁺, serotonina (gránulos δ)</text>
            <text x={30} y={60} fontSize={13} fontWeight={700} fill="#5e3a00">● vWF, fibrinógeno, FV, PF4 (gránulos α)</text>
            <text x={30} y={84} fontSize={13} fontWeight={700} fill="#4f1a66">● TXA₂ (sintetizado por la COX-1)</text>
          </g>
        )}
        {s === 4 && (
          <g>
            {/* puentes de fibrinógeno */}
            {agg.map(([x, y], i) => agg.slice(i + 1).filter(([x2, y2]) => Math.hypot(x2 - x, y2 - y) < 52).map(([x2, y2], j) => (
              <line key={`l${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#c2690f" strokeWidth={3} opacity={0.85} />
            )))}
            {agg.map(([x, y], i) => <Platelet key={'g' + i} x={x} y={y} on r={10} seed={i} />)}
            <text x={30} y={36} fontSize={13.5} fontWeight={700} fill="#8a4a06">— fibrinógeno unido a GPIIb/IIIa (puente entre plaquetas)</text>
            <text x={30} y={60} fontSize={14} fontWeight={700} fill={INK}>tapón plaquetario (hemostasia primaria)</text>
          </g>
        )}
      </svg>

      <div className="legend-row" style={{ marginTop: 12, gap: 10 }}>
        {RECEPTORS.map((r) => {
          const on = step.receptors.includes(r.id)
          return (
            <span key={r.id} style={{
              border: `1px solid ${on ? r.color : 'var(--border)'}`, borderRadius: 99, padding: '3px 10px',
              background: on ? 'var(--bg-elev)' : 'transparent', opacity: on ? 1 : 0.45, fontSize: '.8rem',
            }}>
              <span className="swatch" style={{ background: r.color }} /> <b style={{ color: on ? r.color : 'inherit' }}>{r.label}</b> · {r.lig}
            </span>
          )
        })}
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h4>{step.title}</h4>
        <p>{step.text}</p>
      </div>
    </div>
  )
}
