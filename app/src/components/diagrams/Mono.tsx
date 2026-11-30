// Diagramas específicos de la monocitopoyesis (módulo 8).

import { useState } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

const CHAIN = [
  { cell: 'progenitor', label: 'UFC-GEMM', sub: 'multipotente', zone: 0 },
  { cell: 'progenitor', label: 'UFC-GM', sub: 'bipotente', zone: 0 },
  { cell: 'progenitor', label: 'UFC-M', sub: 'unipotente', zone: 0, mcsf: true },
  { cell: 'monoblasto', label: 'Monoblasto', sub: '1–2 nucléolos', zone: 0 },
  { cell: 'promonocito', label: 'Promonocito', sub: 'prolifera mucho', zone: 0 },
  { cell: 'monocito', label: 'Monocito', sub: 'fagocítico', zone: 1 },
  { cell: 'macrofago', label: 'Macrófago', sub: 'prolifera', zone: 2 },
]

const ZONES = [
  { name: 'Médula ósea (compartimento hematopoyético)', color: 'var(--baso-soft)' },
  { name: 'Sangre', color: 'var(--acido-soft)' },
  { name: 'Tejido conectivo', color: 'var(--ok-soft)' },
]

/** Cadena del linaje monocítico con el punto de acción del M-CSF y los tres "lugares" que recorre. */
export function MonoChain() {
  const [sel, setSel] = useState(2)
  const W = 920, H = 290
  const x = (i: number) => 66 + i * 130
  const zoneX = [
    [10, x(4) + 62],
    [x(4) + 62, x(5) + 64],
    [x(5) + 64, W - 10],
  ]
  const info = [
    'Progenitor mieloide común a granulocitos, monocitos, eritrocitos y megacariocitos.',
    'Bipotente: una parte de su descendencia sigue la línea granulocítica y otra la monocítica. Por eso monocitos y granulocitos comparten origen.',
    'Unipotente. Es el blanco del M-CSF (CSF-1), que estimula la producción y diferenciación de los monocitos.',
    'Muy similar al mieloblasto: citoplasma basófilo, núcleo grande con 1–2 nucléolos.',
    'Gran potencial proliferativo. Algo más pequeño; núcleo con una pequeña indentación y cromatina laxa; citoplasma basófilo (polirribosomas) con gránulos inespecíficos.',
    'Monocito maduro con capacidad fagocítica. Sale de la MO, circula por la sangre y migra al tejido conectivo.',
    'Diferenciado en el tejido conectivo. A diferencia de los granulocitos, puede proliferar allí.',
  ]
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="arr-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
        </defs>
        {ZONES.map((z, i) => (
          <g key={i}>
            <rect x={zoneX[i][0]} y={54} width={zoneX[i][1] - zoneX[i][0] - 4} height={226} rx={12} fill={z.color} opacity={0.7} />
            <text x={(zoneX[i][0] + zoneX[i][1]) / 2} y={270} textAnchor="middle" fontSize={13} fontWeight={600} className="svg-muted">{i === 0 ? 'Médula ósea' : z.name}</text>
          </g>
        ))}
        {CHAIN.slice(0, -1).map((_, i) => (
          <line key={i} x1={x(i) + 38} y1={140} x2={x(i + 1) - 42} y2={140} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-m)" />
        ))}
        {CHAIN.map((c, i) => {
          const r = c.cell === 'macrofago' ? 46 : c.cell === 'progenitor' ? 30 : 38
          return (
            <g key={i} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
              <CellGlyph spec={CELLS[c.cell].spec} cx={x(i)} cy={140} r={r} seed={i + 21} highlight={sel === i} />
              <text x={x(i)} y={210} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">{c.label}</text>
              <text x={x(i)} y={228} textAnchor="middle" fontSize={12.5} className="svg-muted">{c.sub}</text>
              {c.mcsf && (
                <g>
                  <rect x={x(i) - 36} y={4} width={72} height={26} rx={13} fill="#f5d27a" stroke="#c58f1d" />
                  <text x={x(i)} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#6b4700">M-CSF</text>
                  <line x1={x(i)} y1={31} x2={x(i)} y2={102} stroke="#c58f1d" strokeWidth={2} markerEnd="url(#arr-m)" />
                </g>
              )}
            </g>
          )
        })}
      </svg>
      <div className="panel" style={{ margin: '6px 0 0' }}>
        <div className="panel-title">{CHAIN[sel].label}</div>
        <p style={{ margin: 0 }}>{info[sel]}</p>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>Haz clic en cada célula. Basado en la Fig. 10.</p>
    </div>
  )
}

/** Comparación del "ciclo de vida" de un granulocito y un monocito: dos carriles con sus etapas. */
export function MonoVsGranulo() {
  const W = 820, H = 270
  const lanes = [
    {
      name: 'Granulocito (neutrófilo)', color: 'var(--l-gran)', cell: 'neutrofilo',
      steps: [
        { w: 0.36, label: 'MO: madura del todo', sub: 'sale ya segmentado' },
        { w: 0.2, label: 'Sangre', sub: 't½ ≈ 7 h (humano)*' },
        { w: 0.3, label: 'Tejido conectivo', sub: 'horas a días; PDF: hasta 2 sem.' },
        { w: 0.14, label: 'Muere', sub: 'no prolifera' },
      ],
    },
    {
      name: 'Monocito → macrófago', color: 'var(--l-mono)', cell: 'monocito',
      steps: [
        { w: 0.26, label: 'MO: hasta monocito', sub: 'reserva pequeña*' },
        { w: 0.2, label: 'Sangre', sub: '≈ 1 día (clásicos)*' },
        { w: 0.38, label: 'Tejido: → macrófago', sub: 'puede proliferar (PDF)' },
        { w: 0.16, label: '…', sub: 'vida más larga*' },
      ],
    },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      {lanes.map((ln, li) => {
        const y0 = 20 + li * 120
        let acc = 110
        const span = W - 120
        return (
          <g key={li}>
            <CellGlyph spec={CELLS[ln.cell].spec} cx={50} cy={y0 + 32} r={26} seed={li + 3} />
            <text x={50} y={y0 + 84} fontSize={14} fontWeight={700} textAnchor="middle" className="svg-text">{ln.name.split(' ')[0]}</text>
            {ln.steps.map((s, si) => {
              const w = s.w * span
              const xx = acc
              acc += w
              return (
                <g key={si}>
                  <rect x={xx} y={y0 + 4} width={w - 6} height={60} rx={8} fill={ln.color} opacity={0.16 + si * 0.08} />
                  <text x={xx + 9} y={y0 + 29} fontSize={14.5} fontWeight={600} className="svg-text">{s.label}</text>
                  <text x={xx + 9} y={y0 + 50} fontSize={13} className="svg-muted">{s.sub}</text>
                </g>
              )
            })}
          </g>
        )
      })}
      <text x={10} y={H - 6} fontSize={13} className="svg-muted">* Datos humanos externos (Summers et al. 2010; Patel et al. 2017), no están en el PDF. Anchos no proporcionales al tiempo.</text>
    </svg>
  )
}

/** Del monocito al macrófago: diapédesis y transformación en el tejido (paso a paso). */
const MM_STEPS = [
  { t: 'Circula', d: 'El monocito maduro, ya con capacidad fagocítica, circula por la sangre.' },
  { t: 'Se adhiere', d: 'Se adhiere al endotelio de una vénula (dato extra: guiado por señales de inflamación).' },
  { t: 'Atraviesa la pared', d: 'Pasa entre las células endoteliales hacia el tejido conectivo (diapédesis; el nombre es un dato extra).' },
  { t: 'Se diferencia', d: 'En el tejido conectivo se diferencia a macrófago: crece, emite prolongaciones y aumenta sus lisosomas.' },
  { t: 'Fagocita y prolifera', d: 'El macrófago fagocita (bacterias, restos celulares) y, a diferencia de los granulocitos, puede proliferar en el tejido conectivo.' },
]

export function MonoToMacrophage() {
  const [s, setS] = useState(0)
  const W = 800, H = 300
  const wallY = 120
  const pos = [
    { x: 120, y: 60, cell: 'monocito', r: 24 },
    { x: 330, y: wallY - 30, cell: 'monocito', r: 24 },
    { x: 452, y: wallY + 16, cell: 'monocito', r: 24 },
    { x: 540, y: 212, cell: 'macrofago', r: 42 },
    { x: 540, y: 212, cell: 'macrofago', r: 46 },
  ][s]
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', background: 'var(--bg-sunken)', borderRadius: 10 }}>
        <rect x={0} y={0} width={W} height={wallY - 10} fill="rgba(222,82,100,.10)" />
        <text x={12} y={20} fontSize={13} className="svg-muted">luz de la vénula (sangre)</text>
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x={i * 82 + 2} y={wallY - 10} width={76} height={14} rx={7} fill="#e9b04a" opacity={i === 5 && s === 2 ? 0.35 : 0.9} />
        ))}
        <text x={12} y={wallY + 24} fontSize={13} className="svg-muted">endotelio</text>
        <text x={12} y={H - 12} fontSize={13} className="svg-muted">tejido conectivo (fibras)</text>
        {[[180, 240], [300, 272], [720, 260], [700, 160]].map(([fx, fy], i) => (
          <path key={i} d={`M${fx - 40} ${fy} q 20 -14 40 0 t 40 0`} stroke="var(--border-strong)" fill="none" strokeWidth={2} />
        ))}
        {[0, 1, 2].map((k) => <CellGlyph key={k} spec={CELLS.eritrocito.spec} cx={240 + k * 170} cy={45 + (k % 2) * 30} r={12} seed={k} />)}
        {s >= 3 && [[610, 186], [628, 236], [592, 258]].map(([bx, by], i) => (
          <rect key={i} x={bx} y={by} width={14} height={6} rx={3} fill="#3f8f4f" opacity={s === 4 && i < 2 ? 0.25 : 1} />
        ))}
        {s >= 3 && <text x={640} y={182} fontSize={10.5} className="svg-muted">bacterias</text>}
        <CellGlyph spec={CELLS[pos.cell].spec} cx={pos.x} cy={pos.y} r={pos.r} seed={8} highlight />
        <text x={pos.x} y={pos.y + pos.r + 22} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">{s < 3 ? 'monocito' : 'macrófago'}</text>
        {s === 4 && <CellGlyph spec={CELLS.macrofago.spec} cx={690} cy={215} r={32} seed={12} />}
        {s === 4 && <text x={690} y={268} textAnchor="middle" fontSize={11} className="svg-text">célula hija (prolifera)</text>}
      </svg>
      <div className="stepper" style={{ marginTop: 8 }}>
        {MM_STEPS.map((st, k) => (
          <button key={k} className={k === s ? 'on' : k < s ? 'past' : ''} onClick={() => setS(k)}>{k + 1}. {st.t}</button>
        ))}
      </div>
      <p style={{ marginTop: 10, minHeight: 44 }}><b>{MM_STEPS[s].t}.</b> {MM_STEPS[s].d}</p>
    </div>
  )
}

/** Origen de los macrófagos tisulares: modelo actual (sobre todo en ratón). Hoeffel y Ginhoux 2015; Bain et al. 2014; Jacome-Galarza et al. 2019. */
const ORIGIN_SRC = [
  { key: 'sv', name: 'Saco vitelino', sub: 'progenitores eritromieloides tempranos', when: 'embrión temprano', color: '#a87516' },
  { key: 'hf', name: 'Hígado fetal', sub: 'monocitos fetales', when: 'embrión tardío', color: '#8b54c9' },
  { key: 'mo', name: 'Médula ósea', sub: 'CMH → UFC-M → monocito', when: 'después del nacimiento (vía del capítulo)', color: 'var(--l-mono)' },
]
const ORIGIN_DST = [
  { key: 'micro', name: 'Microglía (SNC)', from: ['sv'], d: 'Deriva de los macrófagos primitivos del saco vitelino y se mantiene por autorrenovación local, sin aporte de monocitos en condiciones normales.' },
  { key: 'resid', name: 'Residentes: hígado (Kupffer), pulmón…', from: ['hf'], d: 'Según la revisión de Hoeffel y Ginhoux, los monocitos fetales originan la mayoría de los demás macrófagos residentes del adulto, que luego se autorrenuevan en el tejido. Por eso pueden proliferar, como dice el capítulo.' },
  { key: 'lang', name: 'Langerhans (epidermis)', from: ['hf'], d: 'En el ratón derivan sobre todo de monocitos fetales y se autorrenuevan en la piel. En humanos hay pruebas indirectas de esa independencia: las células de Langerhans del donante persisten años en los injertos de extremidades, y las personas con muy pocos monocitos tienen un número normal de células de Langerhans.' },
  { key: 'osteo', name: 'Osteoclastos (hueso)', from: ['sv', 'mo'], d: 'En el ratón, los primeros osteoclastos proceden de progenitores eritromieloides embrionarios; en el adulto se mantienen al fusionarse con células monocíticas derivadas de las CMH de la médula.' },
  { key: 'intest', name: 'Intestino', from: ['mo'], d: 'En el ratón adulto, los macrófagos intestinales se reemplazan continuamente a partir de monocitos de la sangre (Ly6Chi), un proceso impulsado en gran parte por la microbiota.' },
  { key: 'infl', name: 'Focos de inflamación', from: ['mo'], d: 'Cuando hay inflamación llegan muchos monocitos desde la sangre y se diferencian a macrófagos: es la vía monocito → macrófago que describe el capítulo.' },
]

export function MacrophageOrigins() {
  const [sel, setSel] = useState('resid')
  const W = 900, H = 376
  const sx = 24, sw = 250, dx = 520, dw = 356
  const sy = (i: number) => 50 + i * 106
  const dy = (i: number) => 26 + i * 58
  const cur = ORIGIN_DST.find((d) => d.key === sel)!
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="arr-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
        </defs>
        <text x={sx + sw / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-muted">ORIGEN</text>
        <text x={dx + dw / 2} y={16} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-muted">MACRÓFAGOS DEL ADULTO</text>
        {ORIGIN_SRC.map((s, i) => (
          <g key={s.key}>
            <rect x={sx} y={sy(i)} width={sw} height={78} rx={12} fill="var(--bg-elev)" stroke={s.color} strokeWidth={2} />
            <text x={sx + 14} y={sy(i) + 26} fontSize={15} fontWeight={700} className="svg-text">{s.name}</text>
            <text x={sx + 14} y={sy(i) + 46} fontSize={12.5} className="svg-muted">{s.sub}</text>
            <text x={sx + 14} y={sy(i) + 66} fontSize={12} fill={s.color} fontWeight={600}>{s.when}</text>
          </g>
        ))}
        {ORIGIN_DST.map((d, j) =>
          d.from.map((f) => {
            const i = ORIGIN_SRC.findIndex((s) => s.key === f)
            const on = d.key === sel
            const y1 = sy(i) + 39, y2 = dy(j) + 24
            return (
              <path key={d.key + f} d={`M${sx + sw + 2} ${y1} C ${sx + sw + 120} ${y1}, ${dx - 120} ${y2}, ${dx - 6} ${y2}`}
                fill="none" stroke={on ? ORIGIN_SRC[i].color : 'var(--border-strong)'} strokeWidth={on ? 3 : 1.6} markerEnd="url(#arr-o)" />
            )
          }),
        )}
        {ORIGIN_DST.map((d, j) => (
          <g key={d.key} onClick={() => setSel(d.key)} style={{ cursor: 'pointer' }}>
            <rect x={dx} y={dy(j)} width={dw} height={48} rx={10} fill={d.key === sel ? 'var(--ok-soft)' : 'var(--bg-sunken)'} stroke={d.key === sel ? 'var(--ok)' : 'var(--border)'} strokeWidth={d.key === sel ? 2 : 1} />
            <CellGlyph spec={CELLS.macrofago.spec} cx={dx + 26} cy={dy(j) + 24} r={17} seed={j + 60} />
            <text x={dx + 52} y={dy(j) + 29} fontSize={13.5} fontWeight={600} className="svg-text">{d.name}</text>
          </g>
        ))}
      </svg>
      <div className="panel" style={{ margin: '6px 0 0' }}>
        <div className="panel-title">{cur.name}</div>
        <p style={{ margin: 0 }}>{cur.d}</p>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>Haz clic en cada destino. Modelo basado sobre todo en experimentos de trazado de linaje en ratón. En humanos la evidencia es indirecta (trasplantes de órganos y de médula ósea) y en las especies domésticas está mucho menos estudiado.</p>
    </div>
  )
}
