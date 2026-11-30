// Fármacos antitrombóticos: tabla interactiva que señala la diana sobre un esquema
// de la plaqueta y de la cascada. Diagrama propio.

import { useState } from 'react'

interface Drug {
  id: string
  clase: string
  ejemplos: string
  diana: string[]
  mec: string
  control: string
}

const DRUGS: Drug[] = [
  {
    id: 'avk', clase: 'Anti-vitamina K', ejemplos: 'warfarina, acenocumarol',
    diana: ['vkor'], control: 'TP → INR (objetivo habitual 2–3)',
    mec: 'Inhibe la VKOR (VKORC1), la enzima que recicla la vitamina K. Sin vitamina K reducida el hepatocito libera los factores II, VII, IX y X —y también las proteínas C y S— sin γ-carboxilar: no se anclan a la membrana. El efecto tarda días porque primero hay que consumir los factores ya circulantes; el primero en caer es el VII (vida media corta), por eso se alarga antes el TP.',
  },
  {
    id: 'hnf', clase: 'Heparina no fraccionada (HNF)', ejemplos: 'heparina sódica i.v.',
    diana: ['at', 'iia', 'xa'], control: 'TTPa (o actividad anti-Xa)',
    mec: 'No es anticoagulante por sí misma: es un catalizador. Se une a la antitrombina y le cambia la conformación, multiplicando por mil su velocidad de inhibición. Sus cadenas son largas, así que puede unir a la vez la antitrombina y la trombina (hace de «andamio»): inhibe IIa y Xa por igual. Se revierte con protamina.',
  },
  {
    id: 'hbpm', clase: 'Heparina de bajo peso molecular (HBPM)', ejemplos: 'enoxaparina, dalteparina; fondaparinux (pentasacárido)',
    diana: ['at', 'xa'], control: 'dosis fija; actividad anti-Xa si se mide',
    mec: 'Cadenas cortas (≈ 4–5 kDa): conservan el pentasacárido que activa la antitrombina, pero son demasiado cortas para abrazar también a la trombina. Resultado: actividad sobre todo anti-Xa, con poca acción anti-IIa, farmacocinética predecible y administración subcutánea sin control de rutina. El fondaparinux es el pentasacárido puro: 100 % anti-Xa.',
  },
  {
    id: 'acod-xa', clase: 'ACOD anti-Xa', ejemplos: 'rivaroxabán, apixabán, edoxabán',
    diana: ['xa'], control: 'no requiere control sistemático',
    mec: 'Inhiben directamente el sitio activo del factor Xa, libre o dentro de la protrombinasa, sin necesitar antitrombina. Son orales y de efecto rápido.',
  },
  {
    id: 'acod-iia', clase: 'Inhibidores directos de la trombina', ejemplos: 'dabigatrán (oral); argatrobán, bivalirudina (i.v.)',
    diana: ['iia'], control: 'no sistemático (argatrobán: TTPa)',
    mec: 'Se unen directamente a la trombina y bloquean todas sus funciones a la vez: fibrinógeno → fibrina, activación de V, VIII, XI, XIII y activación plaquetaria por PAR.',
  },
  {
    id: 'aas', clase: 'Aspirina (AAS)', ejemplos: 'ácido acetilsalicílico a dosis baja',
    diana: ['cox1'], control: '—',
    mec: 'Acetila de forma irreversible la COX-1 de la plaqueta: sin COX-1 no hay prostaglandina H₂ ni tromboxano A₂. Como la plaqueta no tiene núcleo, no puede sintetizar más enzima: el efecto dura toda la vida de esa plaqueta (7–10 días) y solo se recupera al renovarse el pool.',
  },
  {
    id: 'p2y12', clase: 'Inhibidores de P2Y₁₂', ejemplos: 'clopidogrel, prasugrel (profármacos), ticagrelor, cangrelor',
    diana: ['p2y12'], control: '—',
    mec: 'Bloquean el receptor del ADP liberado por los gránulos densos, el principal amplificador de la activación plaquetaria. El clopidogrel es un profármaco que depende del CYP2C19; el ticagrelor y el cangrelor actúan directamente y de forma reversible.',
  },
  {
    id: 'gp2b3a', clase: 'Inhibidores de GPIIb/IIIa', ejemplos: 'abciximab, tirofibán, eptifibatida',
    diana: ['gp2b3a'], control: '—',
    mec: 'Bloquean la integrina αIIbβ₃, el paso FINAL y común de la agregación: aunque la plaqueta se active por cualquier vía, sin GPIIb/IIIa no puede unir fibrinógeno ni pegarse a otra plaqueta. Son los antiplaquetarios más potentes, de uso intravenoso.',
  },
  {
    id: 'pde', clase: 'Inhibidores de fosfodiesterasa', ejemplos: 'dipiridamol, cilostazol',
    diana: ['pde'], control: '—',
    mec: 'Impiden que la fosfodiesterasa degrade el AMPc. Al subir el AMPc se cae el Ca²⁺ citosólico y la plaqueta queda «apagada»: es el mismo mensajero que usan la prostaciclina y el NO del endotelio sano. El dipiridamol además bloquea la recaptación de adenosina.',
  },
  {
    id: 'par', clase: 'Antagonista de PAR-1', ejemplos: 'vorapaxar',
    diana: ['par1'], control: '—',
    mec: 'Bloquea el receptor PAR-1, por el que la trombina activa la plaqueta humana a concentraciones bajas. Deja intacta la conversión de fibrinógeno en fibrina: separa el papel de la trombina como activador plaquetario del de enzima de la coagulación.',
  },
]

/** puntos de acción marcados en el esquema */
const SPOTS: Record<string, { x: number; y: number; label: string }> = {
  cox1: { x: 204, y: 190, label: 'COX-1 → TXA₂' },
  pde: { x: 204, y: 238, label: 'fosfodiesterasa (AMPc)' },
  p2y12: { x: 114, y: 94, label: 'P2Y₁₂' },
  par1: { x: 196, y: 60, label: 'PAR-1' },
  gp2b3a: { x: 278, y: 94, label: 'GPIIb/IIIa' },
  vkor: { x: 638, y: 78, label: 'VKOR (hígado)' },
  at: { x: 700, y: 76, label: 'antitrombina' },
  xa: { x: 470, y: 186, label: 'factor Xa' },
  iia: { x: 470, y: 254, label: 'trombina (IIa)' },
}

export function DrugTargets() {
  const [sel, setSel] = useState<string | null>(null)
  const drug = DRUGS.find((d) => d.id === sel)
  const hit = (id: string) => !drug || drug.diana.includes(id)
  const marked = (id: string) => !!drug && drug.diana.includes(id)
  const W = 880, H = 330

  const spot = (id: string) => {
    if (!marked(id)) return null
    const s = SPOTS[id]
    return (
      <g key={id} className="pulse">
        <circle cx={s.x} cy={s.y} r={16} fill="var(--bad)" stroke="#fff" strokeWidth={2} />
        <text x={s.x} y={s.y + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">✕</text>
      </g>
    )
  }

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Dianas de los fármacos antitrombóticos">
        <defs>
          <marker id="dt-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--text-3)" /></marker>
        </defs>

        {/* ───── plaqueta ───── */}
        <rect x={16} y={34} width={380} height={282} rx={16} fill="#8b54c9" opacity={0.07} />
        <text x={30} y={56} fontSize={13.5} fontWeight={700} fill="#6a2fa0">Hemostasia primaria · la plaqueta</text>
        <circle cx={196} cy={176} r={116} fill="var(--meg-soft)" stroke="#8b54c9" strokeWidth={2.5} />
        {([
          ['p2y12', 'P2Y₁₂ · ADP', 92, 82, 'end'],
          ['par1', 'PAR-1 · trombina', 196, 42, 'middle'],
          ['gp2b3a', 'GPIIb/IIIa · fibrinógeno', 388, 82, 'end'],
        ] as const).map(([id, lab, x, y, anchor]) => (
          <text key={id} x={x} y={y} textAnchor={anchor} fontSize={11.5} fontWeight={700} fill="#5e2d8f" opacity={hit(id) ? 1 : 0.3}>{lab}</text>
        ))}
        <text x={224} y={194} fontSize={11.5} fontWeight={700} fill="#5e2d8f" opacity={hit('cox1') ? 1 : 0.3}>COX-1 → TXA₂</text>
        <text x={224} y={242} fontSize={11.5} fontWeight={700} fill="#5e2d8f" opacity={hit('pde') ? 1 : 0.3}>PDE ↓AMPc</text>
        {['p2y12', 'par1', 'gp2b3a', 'cox1', 'pde'].map(spot)}

        {/* ───── cascada ───── */}
        <rect x={412} y={34} width={452} height={282} rx={16} fill="#7a3fb0" opacity={0.07} />
        <text x={426} y={56} fontSize={13.5} fontWeight={700} fill="#6a2fa0">Hemostasia secundaria · la cascada</text>

        <rect x={426} y={60} width={196} height={34} rx={9} fill="var(--bg-elev)" stroke="var(--border-strong)" opacity={hit('vkor') ? 1 : 0.3} />
        <text x={524} y={82} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text" opacity={hit('vkor') ? 1 : 0.3}>hígado: vit. K → II, VII, IX, X</text>
        <path d="M 524 98 L 548 162" stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#dt-arr)" opacity={0.6} />

        {[['xa', 'Xa', 186], ['iia', 'trombina (IIa)', 254]].map(([id, lab, y]) => (
          <g key={id as string} opacity={hit(id as string) ? 1 : 0.3}>
            <rect x={470} y={(y as number) - 20} width={180} height={40} rx={10} fill="#7a3fb0" />
            <text x={560} y={(y as number) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{lab as string}</text>
          </g>
        ))}
        <path d="M 560 206 L 560 232" stroke="var(--text-3)" strokeWidth={2.5} markerEnd="url(#dt-arr)" opacity={0.7} />
        <text x={560} y={298} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">→ fibrina</text>

        <g opacity={hit('at') ? 1 : 0.3}>
          <circle cx={700} cy={110} r={34} fill="var(--bg-elev)" stroke="#0e7f6e" strokeWidth={2.5} />
          <text x={700} y={106} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0b7f6e">anti-</text>
          <text x={700} y={120} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0b7f6e">trombina</text>
          <path d="M 686 142 C 660 170, 640 176, 652 186" stroke="#0e7f6e" strokeWidth={2.5} markerEnd="url(#dt-arr)" fill="none" />
          <path d="M 710 144 C 720 210, 680 240, 654 252" stroke="#0e7f6e" strokeWidth={2.5} markerEnd="url(#dt-arr)" fill="none" />
          <text x={742} y={158} fontSize={11} className="svg-muted">inhibe</text>
        </g>
        {['vkor', 'at', 'xa', 'iia'].map(spot)}
      </svg>

      <div className="table-wrap" style={{ marginTop: 14 }}>
        <table className="data">
          <thead>
            <tr><th style={{ width: 210 }}>Clase</th><th>Ejemplos</th><th style={{ width: 190 }}>Diana</th><th style={{ width: 200 }}>Cómo se controla</th></tr>
          </thead>
          <tbody>
            {DRUGS.map((d) => (
              <tr key={d.id} onClick={() => setSel(sel === d.id ? null : d.id)}
                style={{ cursor: 'pointer', background: sel === d.id ? 'var(--accent-soft)' : undefined }}>
                <td><b>{d.clase}</b></td>
                <td>{d.ejemplos}</td>
                <td>{d.diana.map((x) => SPOTS[x].label).join(' · ')}</td>
                <td>{d.control}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        {drug
          ? <><h4>{drug.clase} <span className="muted" style={{ fontWeight: 400 }}>— {drug.ejemplos}</span></h4><p>{drug.mec}</p></>
          : <p className="muted" style={{ margin: 0 }}>Haz clic en una fila de la tabla para ver dónde actúa sobre el esquema y cómo funciona.</p>}
      </div>
    </div>
  )
}
