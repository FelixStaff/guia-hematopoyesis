// Hemostasia secundaria: cascada clásica interactiva (se puede "apagar" un factor),
// modelo celular en tres fases y polimerización de la fibrina. Diagramas propios.

import { useState } from 'react'

/* ════════════════════ 1. Cascada clásica interactiva ════════════════════ */

type NodeKind = 'zym' | 'cof' | 'cplx' | 'trig'

interface FNode {
  id: string
  roman: string
  name: string
  x: number
  y: number
  kind: NodeKind
  w?: number
}

const NODES: FNode[] = [
  { id: 'xii', roman: 'XII', name: 'Hageman (contacto)', x: 104, y: 64, kind: 'zym' },
  { id: 'xi', roman: 'XI', name: 'antecedente tromboplastínico', x: 104, y: 136, kind: 'zym' },
  { id: 'ix', roman: 'IX', name: 'Christmas (hemofilia B)', x: 104, y: 208, kind: 'zym' },
  { id: 'viii', roman: 'VIII', name: 'antihemofílico (hemofilia A)', x: 246, y: 208, kind: 'cof' },
  { id: 'tenasa', roman: 'tenasa', name: 'IXa + VIIIa + Ca²⁺ + fosfolípido', x: 176, y: 272, kind: 'cplx', w: 150 },
  { id: 'iii', roman: 'FT (III)', name: 'factor tisular, en la pared lesionada', x: 760, y: 64, kind: 'trig', w: 110 },
  { id: 'vii', roman: 'VII', name: 'proconvertina', x: 620, y: 64, kind: 'zym' },
  { id: 'ftviia', roman: 'FT–VIIa', name: 'complejo de la vía extrínseca', x: 690, y: 140, kind: 'cplx', w: 130 },
  { id: 'x', roman: 'X', name: 'Stuart-Prower', x: 436, y: 272, kind: 'zym' },
  { id: 'v', roman: 'V', name: 'proacelerina (lábil)', x: 300, y: 340, kind: 'cof' },
  { id: 'protr', roman: 'protrombinasa', name: 'Xa + Va + Ca²⁺ + fosfatidilserina', x: 436, y: 340, kind: 'cplx', w: 170 },
  { id: 'ii', roman: 'II', name: 'protrombina → trombina (IIa)', x: 436, y: 408, kind: 'zym' },
  { id: 'i', roman: 'I', name: 'fibrinógeno → fibrina', x: 436, y: 472, kind: 'zym' },
  { id: 'xiii', roman: 'XIII', name: 'estabilizador de la fibrina', x: 650, y: 472, kind: 'zym' },
]

const NOTE: Record<string, string> = {
  xii: 'Sin FXII el TTPa se alarga mucho… pero el paciente no sangra: la vía de contacto no hace falta para la hemostasia in vivo. Es la prueba más citada de que la cascada clásica describe el tubo de ensayo, no el organismo.',
  xi: 'El FXI amplifica (la trombina lo reactiva). Su déficit alarga el TTPa y da una tendencia hemorrágica leve y variable.',
  ix: 'Sin FIX no se monta el complejo tenasa: se alarga el TTPa y el TP queda normal (hemofilia B).',
  viii: 'El VIIIa es el cofactor de la tenasa: multiplica por ~10⁵ la activación del X por el IXa. Su falta alarga el TTPa con TP normal (hemofilia A).',
  vii: 'El VII es el único factor exclusivo de la vía extrínseca: su déficit alarga solo el TP. Es además el de vida media más corta, por eso el TP (el INR) es lo primero que se altera con la warfarina o con la falta de vitamina K.',
  x: 'El X está en la vía común: su falta alarga las dos pruebas, el TP y el TTPa.',
  v: 'El Va es el cofactor de la protrombinasa. Al estar en la vía común, su déficit alarga el TP y el TTPa.',
  ii: 'La protrombina está en la vía común: sin trombina no hay fibrina ni activación de V, VIII, XI, XIII ni plaquetas. Se alargan las dos pruebas.',
  i: 'Sin fibrinógeno no hay coágulo por ninguna vía: se alargan el TP y el TTPa (y el tiempo de trombina).',
  xiii: 'Caso especial: el XIIIa entrecruza la fibrina ya formada. El coágulo se forma, así que el TP y el TTPa son NORMALES aunque el paciente sangre (el coágulo se deshace). Se diagnostica con pruebas de solubilidad del coágulo, no con el TP/TTPa.',
  iii: 'Sin factor tisular expuesto no arranca la coagulación in vivo: es el «interruptor» fisiológico de todo el sistema.',
}

const COL = {
  intr: '#3b6fd8',
  extr: '#c2690f',
  com: '#7a3fb0',
  off: '#c0392b',
}

function nodeColor(n: FNode) {
  if (['xii', 'xi', 'ix', 'viii', 'tenasa'].includes(n.id)) return COL.intr
  if (['iii', 'vii', 'ftviia'].includes(n.id)) return COL.extr
  return COL.com
}

export function CascadeExplorer() {
  const [off, setOff] = useState<string[]>([])
  const on = (id: string) => !off.includes(id)
  const toggle = (id: string) => setOff((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  // propagación de la señal (in vivo, con las dos vías disponibles)
  const viia = on('vii') && on('iii')
  const xiia = on('xii')
  const xia = xiia && on('xi')
  const ixa = on('ix') && (xia || viia)
  const tenasa = ixa && on('viii')
  const xa = on('x') && (tenasa || viia)
  const protr = xa && on('v')
  const iia = on('ii') && protr
  const fibrina = on('i') && iia
  const estable = fibrina && on('xiii')

  // pruebas de laboratorio (in vitro: el TTPa usa un activador de contacto; el TP, factor tisular)
  const tpFactors = ['vii', 'x', 'v', 'ii', 'i']
  const ttpaFactors = ['xii', 'xi', 'ix', 'viii', 'x', 'v', 'ii', 'i']
  const tpLong = tpFactors.some((f) => !on(f))
  const ttpaLong = ttpaFactors.some((f) => !on(f))

  const live: Record<string, boolean> = {
    xii: xiia, xi: xia, ix: ixa, viii: on('viii'), tenasa,
    iii: on('iii'), vii: on('vii'), ftviia: viia,
    x: xa, v: on('v'), protr, ii: iia, i: fibrina, xiii: estable,
  }

  const W = 900, H = 540
  const node = (n: FNode) => {
    const w = n.w ?? 76
    const h = n.kind === 'cplx' ? 34 : 40
    const c = nodeColor(n)
    const isOff = !on(n.id)
    const dim = !isOff && !live[n.id]
    const clickable = n.kind !== 'cplx'
    return (
      <g
        key={n.id}
        onClick={clickable ? () => toggle(n.id) : undefined}
        style={{ cursor: clickable ? 'pointer' : 'default', opacity: dim ? 0.32 : 1 }}
      >
        <title>{clickable ? `${n.name} — clic para apagarlo` : n.name}</title>
        <rect
          x={n.x - w / 2} y={n.y - h / 2} width={w} height={h} rx={n.kind === 'cplx' ? 17 : 9}
          fill={isOff ? 'var(--bad-soft)' : n.kind === 'cof' ? 'var(--bg-elev)' : c}
          stroke={isOff ? COL.off : c} strokeWidth={n.kind === 'cof' ? 2.5 : 1.5}
          strokeDasharray={n.kind === 'cof' ? '5 3' : undefined}
        />
        <text
          x={n.x} y={n.y + (n.kind === 'cplx' ? 4.5 : 1)} textAnchor="middle"
          fontSize={n.kind === 'cplx' ? 12.5 : 15} fontWeight={700}
          fill={isOff ? COL.off : n.kind === 'cof' ? c : '#fff'}
          stroke={!isOff && n.kind !== 'cof' ? 'rgba(0,0,0,.4)' : undefined} strokeWidth={!isOff && n.kind !== 'cof' ? 3 : undefined} paintOrder="stroke"
        >
          {n.roman}
        </text>
        {n.kind !== 'cplx' && (
          <text x={n.x} y={n.y + 15} textAnchor="middle" fontSize={9.5} fill={isOff ? COL.off : n.kind === 'cof' ? c : '#fff'}
            stroke={!isOff && n.kind !== 'cof' ? 'rgba(0,0,0,.4)' : undefined} strokeWidth={!isOff && n.kind !== 'cof' ? 2.5 : undefined} paintOrder="stroke">
            {n.kind === 'cof' ? 'cofactor' : n.kind === 'trig' ? 'disparador' : 'zimógeno'}
          </text>
        )}
        {isOff && (
          <line x1={n.x - w / 2 + 6} y1={n.y + h / 2 - 5} x2={n.x + w / 2 - 6} y2={n.y - h / 2 + 5} stroke={COL.off} strokeWidth={3} />
        )}
      </g>
    )
  }

  const N = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<string, FNode>
  const edge = (a: string, b: string, okKey: string, color: string, path?: string) => {
    const A = N[a], B = N[b]
    const d = path ?? `M ${A.x} ${A.y + 21} L ${B.x} ${B.y - 22}`
    const ok = live[okKey]
    return (
      <path key={`${a}-${b}`} d={d} fill="none" stroke={ok ? color : 'var(--border-strong)'} strokeWidth={ok ? 2.6 : 2}
        strokeDasharray={ok ? undefined : '5 4'} markerEnd={`url(#cas-${ok ? color === COL.intr ? 'i' : color === COL.extr ? 'e' : 'c' : 'off'})`} opacity={ok ? 1 : 0.5} />
    )
  }

  return (
    <div>
      <p className="small muted" style={{ marginTop: 0 }}>
        <b>Haz clic en un factor para «apagarlo»</b> (deficiencia o inhibidor) y mira qué complejos dejan de montarse y qué prueba se alarga.
        Los recuadros de borde discontinuo son <b>cofactores</b> (no cortan a nadie: aceleran a la proteasa que tienen al lado).
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Cascada de la coagulación interactiva">
        <defs>
          {([['i', COL.intr], ['e', COL.extr], ['c', COL.com], ['off', '#9a9a9a']] as const).map(([k, c]) => (
            <marker key={k} id={`cas-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill={c} />
            </marker>
          ))}
        </defs>

        {/* bandas de las vías */}
        <rect x={16} y={26} width={330} height={290} rx={14} fill={COL.intr} opacity={0.07} />
        <text x={30} y={46} fontSize={13.5} fontWeight={700} fill={COL.intr}>Vía intrínseca (de contacto) · TTPa</text>
        <rect x={548} y={26} width={336} height={158} rx={14} fill={COL.extr} opacity={0.08} />
        <text x={564} y={46} fontSize={13.5} fontWeight={700} fill={COL.extr}>Vía extrínseca (factor tisular) · TP</text>
        <rect x={210} y={318} width={470} height={200} rx={14} fill={COL.com} opacity={0.07} />
        <text x={666} y={338} textAnchor="end" fontSize={13.5} fontWeight={700} fill={COL.com}>Vía común</text>

        {/* aristas */}
        {edge('xii', 'xi', 'xi', COL.intr)}
        {edge('xi', 'ix', 'ix', COL.intr)}
        {edge('ix', 'tenasa', 'tenasa', COL.intr, `M 104 229 L 140 252`)}
        {edge('viii', 'tenasa', 'tenasa', COL.intr, `M 246 229 L 212 252`)}
        {edge('tenasa', 'x', 'x', COL.intr, `M 251 272 L 396 272`)}
        {edge('vii', 'ftviia', 'ftviia', COL.extr, `M 620 85 L 666 122`)}
        {edge('iii', 'ftviia', 'ftviia', COL.extr, `M 760 85 L 718 122`)}
        {edge('ftviia', 'x', 'x', COL.extr, `M 690 158 L 560 258 L 478 268`)}
        {edge('ftviia', 'ix', 'ix', COL.extr, `M 628 155 C 420 200, 300 120, 136 192`)}
        {edge('x', 'protr', 'protr', COL.com, `M 436 293 L 436 321`)}
        {edge('v', 'protr', 'protr', COL.com, `M 300 361 C 300 400, 380 380, 380 352`)}
        {edge('protr', 'ii', 'ii', COL.com, `M 436 358 L 436 386`)}
        {edge('ii', 'i', 'i', COL.com)}
        {edge('ii', 'xiii', 'xiii', COL.com, `M 474 412 C 560 418, 600 430, 630 450`)}
        {edge('xiii', 'i', 'xiii', COL.com, `M 612 478 L 478 478`)}

        {/* puente FT-VIIa → IX: etiqueta */}
        <text x={452} y={214} textAnchor="middle" fontSize={11.5} fill={COL.extr} fontWeight={650}>el FT–VIIa también activa el IX (puente entre las dos vías)</text>

        {/* retroalimentación de la trombina */}
        <path d="M 398 408 C 300 404, 70 380, 66 236" fill="none" stroke={live.ii ? '#0e7f6e' : 'var(--border-strong)'} strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#cas-c)" opacity={live.ii ? 0.9 : 0.4} />
        <text x={28} y={300} fontSize={11.5} fontWeight={650} fill="#0b7f6e">la trombina</text>
        <text x={28} y={314} fontSize={11.5} fontWeight={650} fill="#0b7f6e">reactiva V, VIII, XI</text>

        {/* productos */}
        <text x={436} y={508} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={estable ? COL.com : 'var(--text-3)'}>
          {estable ? 'red de fibrina entrecruzada ✓' : fibrina ? 'fibrina sin entrecruzar (coágulo frágil)' : 'no se forma el coágulo ✗'}
        </text>
        {NODES.map(node)}
      </svg>

      <div className="grid-2" style={{ marginTop: 14 }}>
        <div className="card" style={{ borderLeft: `4px solid ${tpLong ? 'var(--bad)' : 'var(--ok)'}` }}>
          <h4>TP · tiempo de protrombina <span className="muted" style={{ fontWeight: 400 }}>(extrínseca + común)</span></h4>
          <p><b style={{ color: tpLong ? 'var(--bad)' : 'var(--ok)' }}>{tpLong ? 'ALARGADO' : 'normal (≈ 11–13,5 s)'}</b> · evalúa VII, X, V, II y fibrinógeno.</p>
        </div>
        <div className="card" style={{ borderLeft: `4px solid ${ttpaLong ? 'var(--bad)' : 'var(--ok)'}` }}>
          <h4>TTPa <span className="muted" style={{ fontWeight: 400 }}>(intrínseca + común)</span></h4>
          <p><b style={{ color: ttpaLong ? 'var(--bad)' : 'var(--ok)' }}>{ttpaLong ? 'ALARGADO' : 'normal: 25–30 s (curso; 25–35 s según el laboratorio)'}</b> · evalúa XII, XI, IX, VIII, X, V, II y fibrinógeno.</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        {off.length === 0
          ? <p>Todo el sistema está íntegro: el factor tisular dispara la cascada, el IXa/VIIIa y el Xa/Va amplifican, y la trombina convierte el fibrinógeno en fibrina que el XIIIa entrecruza.</p>
          : <ul style={{ margin: 0, paddingLeft: '1.1em' }}>{off.map((f) => <li key={f} style={{ marginBottom: 6 }}><b>{N[f].roman}</b> apagado: {NOTE[f]}</li>)}</ul>}
        {off.length > 0 && <button className="btn sm" style={{ marginTop: 10 }} onClick={() => setOff([])}>Restablecer todos los factores</button>}
      </div>
    </div>
  )
}

/* ════════════════════ 2. Modelo celular (Hoffman y Monroe) ════════════════════ */

const PHASES = [
  {
    name: 'Iniciación',
    where: 'sobre la célula portadora de factor tisular (fibroblasto, célula muscular lisa, monocito)',
    text: 'La lesión pone en contacto la sangre con el factor tisular. El FT une al VIIa que ya circula activo (≈ 1 % del VII) y ese complejo activa pequeñas cantidades de IX y de X. El Xa con el Va genera unas pocas moléculas de trombina. Es una chispa, no un incendio: el TFPI y la antitrombina apagan enseguida lo que se escape al plasma.',
    thrombin: 0.04,
  },
  {
    name: 'Amplificación',
    where: 'sobre la plaqueta que se acaba de adherir',
    text: 'Esa trombina traza no alcanza para hacer fibrina, pero sí para preparar el terreno: activa la plaqueta por PAR-1/PAR-4, corta el vWF para liberar el VIII y activa los cofactores V y VIII, y también el XI, todo sobre la superficie de la plaqueta. La plaqueta activada expone fosfatidilserina, el «suelo» cargado negativamente donde se anclan los dominios Gla por puentes de Ca²⁺.',
    thrombin: 0.12,
  },
  {
    name: 'Propagación',
    where: 'sobre la superficie de la plaqueta activada',
    text: 'Ya con cofactores activos y plataforma de fosfolípidos, se montan los dos complejos: la tenasa (IXa + VIIIa) fabrica Xa a gran velocidad, y la protrombinasa (Xa + Va) dispara el estallido de trombina (thrombin burst). Solo entonces hay trombina suficiente para convertir el fibrinógeno en fibrina, activar el XIII y el TAFI y consolidar el tapón.',
    thrombin: 1,
  },
]

export function CellBasedModel() {
  const [p, setP] = useState(0)
  const ph = PHASES[p]
  const W = 860, H = 300
  const INK = '#2b2520'
  return (
    <div>
      <div className="stepper" style={{ marginBottom: 12 }}>
        {PHASES.map((x, i) => (
          <button key={x.name} className={p === i ? 'on' : p > i ? 'past' : ''} onClick={() => setP(i)}>{i + 1} · {x.name}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Modelo celular de la coagulación">
        <defs>
          <marker id="cbm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#7a3fb0" />
          </marker>
        </defs>

        {/* célula con FT */}
        <g opacity={p === 0 ? 1 : 0.4}>
          <rect x={30} y={120} width={250} height={140} rx={18} fill="#f3d9c2" stroke="#b9792f" strokeWidth={2} />
          <text x={155} y={150} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#7a4a10">célula con factor tisular</text>
          <text x={155} y={168} textAnchor="middle" fontSize={11.5} fill="#7a4a10">(fuera del vaso: solo se expone si hay lesión)</text>
          {[70, 110, 150, 190, 230].map((x) => <rect key={x} x={x - 7} y={110} width={14} height={16} rx={3} fill="#c2690f" />)}
          <text x={155} y={200} textAnchor="middle" fontSize={13} fontWeight={700} fill="#8a1227">FT–VIIa → IXa y Xa</text>
          <text x={155} y={222} textAnchor="middle" fontSize={13} fontWeight={700} fill="#8a1227">Xa + Va → trombina (traza)</text>
          <text x={155} y={244} textAnchor="middle" fontSize={11.5} fill="#7a4a10">frenada por TFPI y antitrombina</text>
        </g>

        {/* plaqueta */}
        <g opacity={p === 0 ? 0.35 : 1}>
          <circle cx={600} cy={190} r={100} fill="#ead6f6" stroke="#8b54c9" strokeWidth={2.5} />
          <text x={600} y={110} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#5e2d90">plaqueta {p === 0 ? 'en reposo' : 'activada'}</text>
          {p > 0 && Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2
            return <circle key={i} cx={600 + Math.cos(a) * 100} cy={190 + Math.sin(a) * 100} r={5} fill="#c0392b" />
          })}
          {p > 0 && <text x={600} y={296} textAnchor="middle" fontSize={11.5} fill="#5e2d8f">● fosfatidilserina expuesta (carga −) + Ca²⁺ → ancla los dominios Gla</text>}
          {p === 1 && (
            <g>
              <text x={600} y={170} textAnchor="middle" fontSize={13} fontWeight={700} fill="#5e2d8f">PAR-1/4 · V → Va · VIII → VIIIa · XI → XIa</text>
              <text x={600} y={196} textAnchor="middle" fontSize={12} fill="#5e2d8f">(la trombina traza prepara los cofactores)</text>
            </g>
          )}
          {p === 2 && (
            <g>
              <text x={600} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill="#5e2d8f">tenasa IXa + VIIIa → Xa</text>
              <text x={600} y={186} textAnchor="middle" fontSize={13} fontWeight={700} fill="#5e2d8f">protrombinasa Xa + Va</text>
              <text x={600} y={212} textAnchor="middle" fontSize={14} fontWeight={700} fill="#8a1226">⇒ estallido de trombina</text>
              <text x={600} y={234} textAnchor="middle" fontSize={12.5} fill="#5e2d8f">fibrinógeno → fibrina, XIII → XIIIa</text>
            </g>
          )}
        </g>

        {p > 0 && <line x1={290} y1={170} x2={488} y2={178} stroke="#7a3fb0" strokeWidth={2.5} strokeDasharray="6 4" className="flow" markerEnd="url(#cbm-arr)" />}
        {p > 0 && <text x={390} y={160} textAnchor="middle" fontSize={12} fontWeight={650} fill="#6a2fa0">la chispa viaja</text>}

        {/* barra de trombina generada */}
        <g transform="translate(30, 40)">
          <text x={0} y={-10} fontSize={12.5} fontWeight={700} fill={INK} className="svg-text">trombina generada (escala relativa)</text>
          <rect x={0} y={0} width={800} height={16} rx={8} fill="var(--bg-sunken)" stroke="var(--border)" />
          <rect x={0} y={0} width={800 * ph.thrombin} height={16} rx={8} fill="#b3263e" style={{ transition: 'width .5s ease' }} />
          <text x={810} y={13} fontSize={12} className="svg-muted">{Math.round(ph.thrombin * 100)} %</text>
        </g>
      </svg>
      <div className="card" style={{ marginTop: 12 }}>
        <h4>{p + 1} · {ph.name} <span className="muted" style={{ fontWeight: 400 }}>— {ph.where}</span></h4>
        <p>{ph.text}</p>
      </div>
    </div>
  )
}

/* ════════════════════ 3. Fibrinógeno → fibrina ════════════════════ */

const FIB_STEPS = [
  {
    name: 'Fibrinógeno',
    text: 'El fibrinógeno es una molécula alargada (~45 nm) formada por seis cadenas (2 Aα, 2 Bβ, 2 γ): una región central E y dos regiones D en los extremos. En el dominio E sobresalen los fibrinopéptidos A y B, que actúan como «tapas»: mientras están puestas, las moléculas se repelen y el fibrinógeno queda soluble en el plasma (2–4 g/L).',
  },
  {
    name: 'Trombina corta',
    text: 'La trombina corta primero el fibrinopéptido A y luego el B. Al quitar las tapas quedan al descubierto unos «pomos» (knobs A y B) en la región central E, que encajan en los «huecos» (holes a y b) que las regiones D tienen siempre abiertos. Un monómero se une así al siguiente desplazado medio cuerpo: nace una protofibrilla de dos hebras medio escalonadas.',
  },
  {
    name: 'Polimerización',
    text: 'Las protofibrillas se agregan lateralmente hasta formar fibras gruesas que se ramifican y tejen una red tridimensional que atrapa plaquetas y eritrocitos. Hasta aquí todo son uniones no covalentes: el coágulo ya existe, pero se podría deshacer.',
  },
  {
    name: 'XIIIa entrecruza',
    text: 'La trombina activa el factor XIII (con Ca²⁺). El XIIIa es una transglutaminasa: forma enlaces covalentes isopeptídicos entre lisina y glutamina de cadenas γ vecinas (y luego entre cadenas α). La red pasa a ser mecánicamente resistente y mucho más difícil de digerir por la plasmina. Por eso, cuando la plasmina acaba cortándola, lo que queda es el fragmento dímero D: dos regiones D soldadas.',
  },
]

export function FibrinPolymerization() {
  const [s, setS] = useState(0)
  const W = 860, H = 240
  // una molécula: D — E — D
  const mol = (x: number, y: number, cut: boolean, k: string, op = 1) => (
    <g key={k} opacity={op}>
      <line x1={x - 62} y1={y} x2={x + 62} y2={y} stroke="#6b4aa0" strokeWidth={5} />
      <rect x={x - 80} y={y - 13} width={36} height={26} rx={7} fill="#8b54c9" />
      <rect x={x + 44} y={y - 13} width={36} height={26} rx={7} fill="#8b54c9" />
      <rect x={x - 20} y={y - 15} width={40} height={30} rx={8} fill="#5e2d8f" />
      <text x={x - 62} y={y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">D</text>
      <text x={x + 62} y={y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">D</text>
      <text x={x} y={y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">E</text>
      {!cut
        ? <>
          <circle cx={x - 9} cy={y - 24} r={6} fill="#c0392b" />
          <circle cx={x + 9} cy={y - 24} r={6} fill="#e08a1e" />
          <text x={x + 26} y={y - 22} fontSize={10.5} className="svg-muted">FpA · FpB</text>
        </>
        : <>
          <path d={`M ${x - 10} ${y - 16} l 0 -8 l 7 4 z`} fill="#c0392b" />
          <path d={`M ${x + 10} ${y - 16} l 0 -8 l -7 4 z`} fill="#e08a1e" />
        </>}
    </g>
  )
  return (
    <div>
      <div className="stepper" style={{ marginBottom: 12 }}>
        {FIB_STEPS.map((x, i) => (
          <button key={x.name} className={s === i ? 'on' : s > i ? 'past' : ''} onClick={() => setS(i)}>{i + 1} · {x.name}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Polimerización de la fibrina">
        {s === 0 && (
          <g>
            <g transform="translate(430 110) scale(1.7) translate(-430 -110)">{mol(430, 110, false, 'm0')}</g>
            <text x={430} y={178} textAnchor="middle" fontSize={12.5} className="svg-muted">fibrinógeno soluble · 340 kDa · ~45 nm · regiones D–E–D</text>
          </g>
        )}
        {s === 1 && (
          <g>
            {mol(250, 86, true, 'm1')}
            {mol(430, 134, true, 'm2')}
            {mol(610, 86, true, 'm3')}
            <text x={430} y={196} textAnchor="middle" fontSize={12.5} className="svg-muted">pomo del dominio E → hueco del dominio D: protofibrilla de dos hebras medio escalonadas</text>
          </g>
        )}
        {s >= 2 && (
          <g>
            {[0, 1, 2].map((row) => (
              <g key={row}>
                {[0, 1, 2, 3].map((i) => mol(140 + i * 180 + (row % 2 ? 90 : 0), 70 + row * 44, true, `p${row}-${i}`, 0.95))}
              </g>
            ))}
            {s === 3 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <g key={'x' + i}>
                <line
                  x1={120 + i * 100} y1={74} x2={120 + i * 100} y2={162}
                  stroke="#0e7f6e" strokeWidth={3} strokeDasharray="2 5" strokeLinecap="round"
                />
              </g>
            ))}
            <text x={430} y={214} textAnchor="middle" fontSize={12.5} className="svg-muted">
              {s === 3 ? 'enlaces covalentes γ–γ del factor XIIIa (verde): red estable y resistente a la plasmina' : 'las protofibrillas se agregan lateralmente y ramifican: red tridimensional'}
            </text>
          </g>
        )}
      </svg>
      <div className="card" style={{ marginTop: 10 }}>
        <h4>{s + 1} · {FIB_STEPS[s].name}</h4>
        <p>{FIB_STEPS[s].text}</p>
      </div>
    </div>
  )
}
