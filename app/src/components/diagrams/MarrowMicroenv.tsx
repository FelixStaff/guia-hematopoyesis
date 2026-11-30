// Módulo 2 · Microambiente medular: nicho endostal frente a nicho vascular, componente mesenquimal
// (matriz y citocinas), osteoblastos, adipocitos e islote eritroide. Vista de «quién produce qué»
// en las dos direcciones: célula → moléculas y molécula → células productoras.

import { useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

type CellK = 'osteoblasto' | 'reticular' | 'musculo' | 'endotelio' | 'adipocito' | 'macrofago'
type View = 'todo' | 'endostal' | 'vascular'

const ECM = ['Fibronectina', 'Colágeno I', 'Colágeno III', 'Heparán sulfato', 'Ácido hialurónico']
const MES_IL = ['IL-1', 'IL-6', 'IL-7', 'IL-8', 'IL-11', 'IFN-β']

const CELLINFO: Record<CellK, { name: string; niche: 'endostal' | 'vascular' | 'ambos'; color: string; products: string[]; text: ReactNode }> = {
  osteoblasto: {
    name: 'Osteoblastos (endostio)', niche: 'endostal', color: '#3b7dd8',
    products: ['IL-1', 'IL-6', 'VEGF', 'Ang-1', 'CXCL12', 'G-CSF', 'Colágeno I', 'Osteopontina'],
    text: <>Recubren la superficie del hueso que mira a la MO. En el modelo clásico forman el <b>nicho endostal</b>: con citocinas y matriz retienen a las CMHem y las mantienen en <b>reposo</b>. La angiopoyetina-1 (Ang-1) se une al receptor Tie2 de la CMHem y favorece su quiescencia y adhesión; el CXCL12 (SDF-1) la retiene; el G-CSF y la IL-6 estimulan a los progenitores de granulocitos; el VEGF acopla el hueso con los vasos.</>,
  },
  reticular: {
    name: 'Células reticulares (estromales, CAR/adventicias)', niche: 'vascular', color: '#9d6bc0',
    products: ['CXCL12', 'SCF', ...ECM, ...MES_IL],
    text: <>Son el núcleo del <b>componente mesenquimal</b>. Fabrican la matriz <b>estructural</b> (fibronectina, colágeno I y III; el III forma las fibras reticulares) y la <b>reguladora</b> (heparán sulfato y ácido hialurónico), y sintetizan interleucinas, factores de crecimiento e IFN-β. Las que rodean los sinusoides (CAR/LepR+ en el ratón) son la principal fuente de CXCL12 y SCF.</>,
  },
  musculo: {
    name: 'Músculo liso vascular (arteriola)', niche: 'vascular', color: '#d0568f',
    products: [...ECM, ...MES_IL],
    text: <>Las células musculares lisas y los pericitos de las arteriolas forman parte del componente mesenquimal: secretan la misma matriz y las mismas citocinas que las células reticulares. Alrededor de las arteriolas, cerca del hueso, se describe un nicho de CMHem muy quiescentes.</>,
  },
  endotelio: {
    name: 'Endotelio sinusoidal', niche: 'vascular', color: '#c48a14',
    products: ['SCF', 'CXCL12', 'G-CSF', 'GM-CSF', 'M-CSF'],
    text: <>El endotelio es la otra mitad del <b>nicho vascular</b>: aporta SCF y CXCL12, produce factores estimulantes de colonias (G-CSF, GM-CSF, M-CSF) y es la puerta de <b>salida</b> de las células maduras a la sangre. Por eso al nicho vascular se le atribuyen la proliferación, la diferenciación y el transporte.</>,
  },
  adipocito: {
    name: 'Adipocito medular', niche: 'ambos', color: '#b8962e',
    products: ['Inhibidores', 'SCF', 'Adiponectina'],
    text: <>En el modelo del curso, los adipocitos <b>inhiben</b> la hematopoyesis: donde hay más grasa (MO amarilla) hay menos producción. En el ratón, la MO rica en adipocitos tiene 2–3 veces menos progenitores. Matiz moderno: en la regeneración tras una lesión, los adipocitos de los huesos largos también secretan SCF. Además, la grasa medular es endocrina (adiponectina).</>,
  },
  macrofago: {
    name: 'Macrófago central del islote eritroide', niche: 'vascular', color: '#7a4b2c',
    products: ['M-CSF', 'G-CSF', 'GM-CSF', 'IL-1', 'IL-3', 'IL-6', 'TNF-α'],
    text: <>Es el <b>componente hematopoyético</b> del microambiente: un macrófago rodeado de eritroblastos, cerca del sinusoide. Sujeta a los eritroblastos, regula su proliferación, fagocita los núcleos expulsados y, según los apuntes del curso, produce factores estimulantes de colonias (de macrófagos, granulocitos y monocitos) e IL-1, IL-3, IL-6 y TNF-α.</>,
  },
}

const MOLS: { group: string; items: { k: string; text: string; eff: '+' | '−' | '±' }[] }[] = [
  { group: 'Matriz estructural', items: [
    { k: 'Fibronectina', eff: '+', text: 'Glicoproteína adhesiva: las CMHem y los progenitores se fijan a ella con integrinas (α4β1, α5β1).' },
    { k: 'Colágeno I', eff: '+', text: 'El colágeno más abundante; en la MO lo producen sobre todo los osteoblastos y el estroma. Andamio, en especial junto al endostio y los vasos.' },
    { k: 'Colágeno III', eff: '+', text: 'Forma las fibras reticulares, el andamio fino entre los sinusoides.' },
  ] },
  { group: 'Matriz reguladora', items: [
    { k: 'Heparán sulfato', eff: '+', text: 'Proteoglicano que fija citocinas y quimiocinas (p. ej., el CXCL12) y media la adhesión de los progenitores tempranos.' },
    { k: 'Ácido hialurónico', eff: '+', text: 'Glicosaminoglicano que participa en la retención y el anidamiento (homing) de las CMHem.' },
  ] },
  { group: 'Retención y reposo', items: [
    { k: 'CXCL12', eff: '+', text: 'Quimiocina (SDF-1) que retiene a las CMHem a través de su receptor CXCR4.' },
    { k: 'SCF', eff: '+', text: 'Factor de células madre (ligando de KIT): supervivencia y mantenimiento de la CMHem.' },
    { k: 'Ang-1', eff: '+', text: 'Angiopoyetina-1: se une a Tie2 en la CMHem, favorece su adhesión y la mantiene en reposo (G0).' },
    { k: 'Osteopontina', eff: '−', text: 'Proteína de la matriz ósea que limita la expansión del conjunto de CMHem.' },
  ] },
  { group: 'Interleucinas e interferón', items: [
    { k: 'IL-1', eff: '+', text: 'Citocina proinflamatoria que induce a otras células a producir factores de crecimiento.' },
    { k: 'IL-3', eff: '+', text: 'Factor multilinaje temprano (progenitores de varias líneas).' },
    { k: 'IL-6', eff: '+', text: 'Actúa sobre progenitores tempranos, en sinergia con otros factores.' },
    { k: 'IL-7', eff: '+', text: 'Factor clave de la linfopoyesis (precursores B y T).' },
    { k: 'IL-8', eff: '+', text: 'Quimiocina (CXCL8) que atrae neutrófilos.' },
    { k: 'IL-11', eff: '+', text: 'Actúa sobre progenitores tempranos y la megacariopoyesis.' },
    { k: 'IFN-β', eff: '−', text: 'Interferón: los interferones frenan la proliferación hematopoyética (inhibidores).' },
    { k: 'TNF-α', eff: '−', text: 'Inhibidor de la hematopoyesis cuando está elevado (inflamación).' },
  ] },
  { group: 'Factores de crecimiento', items: [
    { k: 'G-CSF', eff: '+', text: 'Factor estimulante de colonias de granulocitos: neutrófilos.' },
    { k: 'GM-CSF', eff: '+', text: 'Factor estimulante de colonias de granulocitos y monocitos.' },
    { k: 'M-CSF', eff: '+', text: 'Factor estimulante de colonias de macrófagos: monocitos y macrófagos.' },
    { k: 'VEGF', eff: '+', text: 'Factor de crecimiento del endotelio vascular: acopla la formación de hueso y de vasos.' },
  ] },
  { group: 'Grasa medular', items: [
    { k: 'Inhibidores', eff: '−', text: 'Factores difusibles de los adipocitos que reducen la expansión de las células hematopoyéticas (ratón).' },
    { k: 'Adiponectina', eff: '±', text: 'Hormona del tejido adiposo que la grasa medular vierte a la sangre (acción sistémica).' },
  ] },
]
const MOLINFO = Object.fromEntries(MOLS.flatMap((g) => g.items.map((i) => [i.k, i])))

// posiciones en el SVG
const POS: Record<CellK, { x: number; y: number }> = {
  osteoblasto: { x: 250, y: 74 },
  reticular: { x: 560, y: 268 },
  musculo: { x: 352, y: 210 },
  endotelio: { x: 640, y: 372 },
  adipocito: { x: 730, y: 170 },
  macrofago: { x: 150, y: 318 },
}
const HSC_END = { x: 190, y: 128 }
const HSC_VAS = { x: 470, y: 318 }

export function MarrowMicroenvDiagram() {
  const [view, setView] = useState<View>('todo')
  const [sel, setSel] = useState<CellK | null>('osteoblasto')
  const [mol, setMol] = useState<string | null>(null)
  const producers = mol ? (Object.keys(CELLINFO) as CellK[]).filter((k) => CELLINFO[k].products.includes(mol)) : []
  const lit = (k: CellK) => (mol ? producers.includes(k) : sel === k)
  const dimNiche = (k: CellK) => (view === 'todo' || CELLINFO[k].niche === view || CELLINFO[k].niche === 'ambos' ? 1 : 0.3)
  const pick = (k: CellK) => () => { setSel(k); setMol(null) }
  const W = 820, H = 440

  const arrowsFrom = (k: CellK) => {
    const p = POS[k]
    const eff = k === 'adipocito' ? '−' : '+'
    const color = eff === '+' ? '#2f8f4e' : '#c0392b'
    const targets = CELLINFO[k].niche === 'endostal' ? [HSC_END] : CELLINFO[k].niche === 'vascular' ? [HSC_VAS] : [HSC_END, HSC_VAS]
    return targets.map((t, i) => {
      const mx = (p.x + t.x) / 2, my = Math.min(p.y, t.y) - 30
      return <path key={k + i} d={`M${p.x} ${p.y} Q ${mx} ${my} ${t.x} ${t.y}`} stroke={color} strokeWidth={2.4} fill="none" strokeDasharray="6 4" className="flow" markerEnd={eff === '+' ? 'url(#me-plus)' : 'url(#me-minus)'} />
    })
  }
  const shownArrows: CellK[] = mol ? producers : sel ? [sel] : []

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={view === 'todo' ? 'on' : ''} onClick={() => setView('todo')}>Todo el microambiente</button>
          <button className={view === 'endostal' ? 'on' : ''} onClick={() => setView('endostal')}>Nicho endostal</button>
          <button className={view === 'vascular' ? 'on' : ''} onClick={() => setView('vascular')}>Nicho vascular</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Microambiente de la médula ósea: nichos endostal y vascular">
        <defs>
          <marker id="me-plus" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f8f4e" /></marker>
          <marker id="me-minus" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto"><rect x={3} y={0} width={4} height={10} fill="#c0392b" /></marker>
        </defs>
        {/* fondo de la MO */}
        <rect x={0} y={0} width={W} height={H} fill="#f6eef3" />
        {/* zonas de nicho */}
        {view !== 'vascular' && <rect x={0} y={52} width={W} height={120} fill="#3b7dd8" opacity={view === 'endostal' ? 0.16 : 0.07} />}
        {view !== 'endostal' && (
          <g opacity={view === 'vascular' ? 0.18 : 0.08}>
            <rect x={300} y={60} width={110} height={300} fill="#c48a14" />
            <rect x={0} y={296} width={W} height={144} fill="#c48a14" />
          </g>
        )}
        <text x={W - 12} y={112} textAnchor="end" fontSize={12.5} fontWeight={800} fill="#1f4f99" opacity={view === 'vascular' ? 0.3 : 1}>NICHO ENDOSTAL</text>
        <text x={W - 12} y={312} textAnchor="end" fontSize={12.5} fontWeight={800} fill="#4a3000" opacity={view === 'endostal' ? 0.3 : 1}>NICHO VASCULAR</text>
        {/* hueso (trabécula) */}
        <path d="M0 0 H820 V44 C 700 56, 600 40, 480 50 C 360 58, 220 42, 0 52 Z" fill="#d9d0c3" stroke="#8d8579" strokeWidth={1.5} />
        <text x={14} y={26} fontSize={12} fontWeight={700} fill="#5e564c">Trabécula ósea</text>
        {/* osteoblastos en el endostio */}
        <g opacity={dimNiche('osteoblasto')} onMouseEnter={pick('osteoblasto')} onClick={pick('osteoblasto')} style={{ cursor: 'pointer' }}>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 30 + i * 48
            const y = 56 + 4 * Math.sin(i * 0.9)
            return <rect key={i} x={x} y={y} width={34} height={18} rx={7} fill={lit('osteoblasto') ? '#7fb0ee' : '#a9c6ec'} stroke="#3b7dd8" strokeWidth={lit('osteoblasto') ? 2.4 : 1} />
          })}
          {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={47 + i * 48} cy={65 + 4 * Math.sin(i * 0.9)} r={4.5} fill="#24508f" />)}
          <text x={14} y={92} fontSize={11.5} fontWeight={700} fill="#1f4f99">osteoblastos (endostio)</text>
        </g>
        {/* arteriola con músculo liso */}
        <g opacity={dimNiche('musculo')} onMouseEnter={pick('musculo')} onClick={pick('musculo')} style={{ cursor: 'pointer' }}>
          <rect x={336} y={60} width={32} height={262} rx={14} fill="#f3b6b6" stroke="#c0392b" strokeWidth={1.5} />
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              <ellipse cx={331} cy={76 + i * 28} rx={6} ry={12} fill={lit('musculo') ? '#e07bab' : '#eba3c3'} stroke="#d0568f" strokeWidth={lit('musculo') ? 2 : 1} />
              <ellipse cx={373} cy={88 + i * 28} rx={6} ry={12} fill={lit('musculo') ? '#e07bab' : '#eba3c3'} stroke="#d0568f" strokeWidth={lit('musculo') ? 2 : 1} />
            </g>
          ))}
          <text x={382} y={124} fontSize={11.5} fontWeight={700} fill="#9b2f63" stroke="#f6eef3" strokeWidth={3} paintOrder="stroke">arteriola + músculo liso</text>
        </g>
        {/* sinusoide */}
        <g opacity={dimNiche('endotelio')} onMouseEnter={pick('endotelio')} onClick={pick('endotelio')} style={{ cursor: 'pointer' }}>
          <path d="M0 350 C 200 336, 420 360, 820 346 V 430 C 420 440, 200 420, 0 432 Z" fill="#fde0e4" />
          <path d="M0 350 C 200 336, 420 360, 820 346" fill="none" stroke="#e9b04a" strokeWidth={lit('endotelio') ? 6 : 4} />
          {[60, 170, 290, 410, 530, 650, 760].map((x, i) => <CellGlyph key={x} spec={CELLS.eritrocito.spec} cx={x} cy={392 + (i % 2) * 14} r={11} seed={i} />)}
          <text x={14} y={425} fontSize={11.5} fontWeight={700} fill="#8a2236">sinusoide (endotelio amarillo) → salida a la sangre</text>
        </g>
        {/* células reticulares (CAR) */}
        <g opacity={dimNiche('reticular')} onMouseEnter={pick('reticular')} onClick={pick('reticular')} style={{ cursor: 'pointer' }}>
          {[[560, 268], [470, 230], [640, 250]].map(([x, y], i) => (
            <g key={i}>
              {[0, 1, 2, 3, 4].map((j) => {
                const a = (j / 5) * Math.PI * 2 + i
                return <path key={j} d={`M${x} ${y} Q ${x + 30 * Math.cos(a + 0.4)} ${y + 30 * Math.sin(a + 0.4)} ${x + 52 * Math.cos(a)} ${y + 46 * Math.sin(a)}`} stroke="#9d6bc0" strokeWidth={lit('reticular') ? 3.2 : 2.2} fill="none" />
              })}
              <ellipse cx={x} cy={y} rx={13} ry={9} fill={lit('reticular') ? '#b48ad6' : '#c9aee0'} stroke="#6b3f90" strokeWidth={lit('reticular') ? 2 : 1} />
              <ellipse cx={x} cy={y} rx={6} ry={4} fill="#4b2a6b" />
            </g>
          ))}
          <text x={580} y={216} fontSize={11.5} fontWeight={700} fill="#5a2f80" stroke="#f6eef3" strokeWidth={3} paintOrder="stroke">células reticulares (CAR)</text>
        </g>
        {/* adipocito */}
        <g opacity={dimNiche('adipocito')} onMouseEnter={pick('adipocito')} onClick={pick('adipocito')} style={{ cursor: 'pointer' }}>
          <circle cx={730} cy={170} r={44} fill="#fffbea" stroke={lit('adipocito') ? '#8a6d14' : '#d9c27a'} strokeWidth={lit('adipocito') ? 3 : 1.6} />
          <ellipse cx={766} cy={186} rx={8} ry={4} fill="#8a6d14" />
          <text x={730} y={174} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#7a5f10">adipocito</text>
        </g>
        {/* islote eritroide */}
        <g opacity={dimNiche('macrofago')} onMouseEnter={pick('macrofago')} onClick={pick('macrofago')} style={{ cursor: 'pointer' }}>
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2
            const ids = ['proeritroblasto', 'eritroblasto-basofilo', 'eritroblasto-policromatofilo', 'eritroblasto-ortocromatico']
            return <CellGlyph key={i} spec={CELLS[ids[i % 4]].spec} cx={150 + 44 * Math.cos(a)} cy={318 + 40 * Math.sin(a)} r={13} seed={i + 9} />
          })}
          <CellGlyph spec={CELLS.macrofago.spec} cx={150} cy={318} r={22} seed={5} highlight={lit('macrofago')} />
          <text x={150} y={384} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#5a3418" stroke="#f6eef3" strokeWidth={3} paintOrder="stroke">islote eritroide</text>
        </g>
        {/* CMHem */}
        <CellGlyph spec={CELLS.cmhem.spec} cx={HSC_END.x} cy={HSC_END.y} r={17} seed={3} highlight />
        <text x={HSC_END.x + 24} y={HSC_END.y + 4} fontSize={11.5} fontWeight={800} fill="#2b2b2b" stroke="#f6eef3" strokeWidth={3} paintOrder="stroke">CMHem en reposo</text>
        <CellGlyph spec={CELLS.cmhem.spec} cx={HSC_VAS.x} cy={HSC_VAS.y} r={17} seed={4} highlight />
        <text x={HSC_VAS.x - 22} y={HSC_VAS.y - 24} fontSize={11.5} fontWeight={800} fill="#2b2b2b" stroke="#f6eef3" strokeWidth={3} paintOrder="stroke">CMHem activa</text>
        {/* flechas de efecto */}
        {shownArrows.flatMap((k) => arrowsFrom(k))}
      </svg>

      <div className="grid-2" style={{ marginTop: 8, alignItems: 'start' }}>
        <div className="card" style={{ minHeight: 170 }}>
          {mol ? (
            <>
              <h4>{mol} <span className="muted" style={{ fontWeight: 500 }}>({MOLINFO[mol].eff === '+' ? 'estimula o sostiene' : MOLINFO[mol].eff === '−' ? 'inhibe o frena' : 'acción sistémica'})</span></h4>
              <p>{MOLINFO[mol].text}</p>
              <p className="small"><b>La producen</b>: {producers.map((k) => CELLINFO[k].name).join(' · ') || '—'}</p>
            </>
          ) : sel ? (
            <>
              <h4 style={{ color: CELLINFO[sel].color }}>{CELLINFO[sel].name}</h4>
              <p>{CELLINFO[sel].text}</p>
              <div className="btn-row" style={{ gap: 4, marginTop: 6 }}>
                {CELLINFO[sel].products.map((p) => <button key={p} className="btn sm" onClick={() => setMol(p)}>{p}</button>)}
              </div>
            </>
          ) : <p className="muted">Pasa el cursor sobre una célula.</p>}
        </div>
        <div className="card">
          <h4>Índice inverso: ¿quién produce cada molécula?</h4>
          {MOLS.map((g) => (
            <div key={g.group} style={{ marginBottom: 4 }}>
              <div className="small muted" style={{ fontWeight: 700 }}>{g.group}</div>
              <div className="btn-row" style={{ gap: 4 }}>
                {g.items.map((i) => (
                  <button key={i.k} className={`btn sm${mol === i.k ? ' primary' : ''}`} onClick={() => setMol(mol === i.k ? null : i.k)}>
                    {i.k}{i.eff === '−' ? ' (−)' : ''}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="legend-row" style={{ marginTop: 8 }}>
        <span><span className="swatch" style={{ background: '#2f8f4e' }} /> flecha: estimula o sostiene a la CMHem</span>
        <span><span className="swatch" style={{ background: '#c0392b' }} /> barra: inhibe</span>
        <span><span className="swatch" style={{ background: '#3b7dd8', opacity: 0.4 }} /> zona endostal</span>
        <span><span className="swatch" style={{ background: '#c48a14', opacity: 0.4 }} /> zona vascular</span>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Esquema propio, no a escala, organizado como en los apuntes del curso. Las listas de moléculas combinan los apuntes con revisiones
        (ver el texto); varias se establecieron en el ratón o en cultivos.
      </p>
    </div>
  )
}
