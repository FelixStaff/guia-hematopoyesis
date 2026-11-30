// Módulo 2 · Ampliación: el nicho de la médula ósea según la investigación actual (sobre todo en ratón)
// y la movilización de CMHem con G-CSF y antagonistas de CXCR4.

import { useMemo, useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph, rng } from './CellGlyph'

type Part = 'car' | 'sinusoide' | 'arteriola' | 'osteoblasto' | 'mega' | 'macro' | 'nervio' | 'adipo' | 'hsc'
type Mode = 'basal' | 'gcsf' | 'plerix'

const PARTS: { k: Part; name: string; text: ReactNode }[] = [
  { k: 'car', name: 'Células CAR / LepR+ (reticulares perivasculares)', text: <>Células reticulares de prolongaciones largas pegadas sobre todo a la cara externa de los <b>sinusoides</b>. Son la principal fuente de <b>CXCL12</b> (amarillo, retiene y atrae a las CMHem) y de <b>SCF</b> (verde azulado, las mantiene vivas). Son además progenitoras de <b>adipocitos</b> y <b>osteoblastos</b>. Equivalen en gran parte a las «células reticulares adventicias» del capítulo.</> },
  { k: 'hsc', name: 'CMHem y su receptor CXCR4', text: <>La mayoría de las CMHem del ratón están a menos de 10 µm de un sinusoide, en contacto con células CAR/LepR+. Las rayitas de su borde representan el receptor <b>CXCR4</b>, que «lee» el CXCL12: mientras haya mucho CXCL12 alrededor, la célula se queda en el nicho.</> },
  { k: 'sinusoide', name: 'Endotelio sinusoidal', text: <>Además de ser la «puerta de salida» (módulo 2), el endotelio aporta pequeñas cantidades de SCF y CXCL12 y forma parte del nicho. El nicho perivascular es, sobre todo, <b>perisinusoidal</b>.</> },
  { k: 'arteriola', name: 'Arteriola y pericitos NG2+', text: <>Las arteriolas, más frecuentes cerca del endostio, están rodeadas por pericitos NG2+. Un estudio propuso que las CMHem más quiescentes se asocian a ellas (nicho periarteriolar); otro, con imágenes de médula completa, encontró que la mayoría de las CMHem, en reposo o en división, son perisinusoidales. Es un punto todavía debatido.</> },
  { k: 'osteoblasto', name: 'Osteoblastos (endostio)', text: <>Fueron el primer nicho propuesto (el «nicho endostal» clásico). Hoy se considera que los osteoblastos maduros no regulan directamente a las CMHem, aunque sí sostienen a algunos progenitores linfoides.</> },
  { k: 'mega', name: 'Megacariocito', text: <>Una parte de las CMHem está adosada a megacariocitos, que secretan <b>CXCL4</b> (PF4) y <b>TGF-β1</b>: señales que las mantienen quiescentes y ayudan a restablecer el reposo tras una mielopoyesis de emergencia.</> },
  { k: 'macro', name: 'Macrófago de la MO', text: <>Además de su papel en los islotes eritroides, los macrófagos favorecen la <b>retención</b> de las CMHem actuando sobre el estroma; su depleción reduce el CXCL12 y moviliza CMHem.</> },
  { k: 'nervio', name: 'Fibra nerviosa simpática', text: <>Las fibras simpáticas acompañan a las arteriolas. Su señal adrenérgica (ritmo circadiano) baja el CXCL12 del estroma, por eso las CMHem circulantes oscilan a lo largo del día. La movilización por G-CSF depende de esta inervación.</> },
  { k: 'adipo', name: 'Adipocito', text: <>En la MO adulta, la mayoría de los adipocitos proceden de las células LepR+. Es la versión moderna de lo que dice el capítulo: las adventicias se diferencian a adipocitos cuando la MO roja se vuelve amarilla.</> },
]

const MODES: Record<Mode, { label: string; text: ReactNode }> = {
  basal: { label: 'Estado basal', text: <>Mucho CXCL12 alrededor de los sinusoides: las CMHem, que tienen CXCR4, quedan <b>retenidas</b> en el nicho. Unas pocas salen de forma natural, con un ritmo circadiano.</> },
  gcsf: { label: 'Con G-CSF', text: <>El G-CSF (vía neutrófilos, macrófagos y nervios simpáticos) <b>reduce el CXCL12</b> de la MO: el gradiente que las retenía se aplana y las CMHem pasan a la sangre. Tras unos días se pueden recolectar por aféresis.</> },
  plerix: { label: 'G-CSF + antagonista de CXCR4', text: <>Un antagonista de CXCR4 (p. ej., plerixafor) <b>bloquea el receptor</b>: aunque haya CXCL12, la CMHem ya no lo «lee» y se suelta. Combinado con G-CSF aumenta el rendimiento de la recolección.</> },
}

export function MarrowNicheDiagram() {
  const [sel, setSel] = useState<Part>('car')
  const [mode, setMode] = useState<Mode>('basal')
  const hv = (k: Part) => ({ onMouseEnter: () => setSel(k), onClick: () => setSel(k), style: { cursor: 'help' } as const })
  const ring = (k: Part) => (sel === k ? '#d97706' : 'none')
  const W = 860, H = 440
  const sinY = 330 // borde superior del sinusoide

  // puntos de CXCL12 / SCF alrededor de las células CAR (posiciones fijas)
  const dots = useMemo(() => {
    const rand = rng(23)
    return Array.from({ length: 70 }, () => ({ x: 120 + rand() * 640, y: 150 + rand() * 170, scf: rand() < 0.35 }))
  }, [])
  const cxclOpacity = mode === 'basal' ? 0.95 : 0.18
  const out = mode !== 'basal'
  // posición de la CMHem perisinusoidal: en el nicho o ya dentro de la luz del sinusoide
  const hsc = out ? { x: 470, y: 392 } : { x: 400, y: 300 }

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          {(Object.keys(MODES) as Mode[]).map((m) => (
            <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{MODES[m].label}</button>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Esquema del nicho de la médula ósea">
        <defs>
          <marker id="nch-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b45309" /></marker>
        </defs>
        {/* fondo: estroma de la MO */}
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#f8f0f4" />

        {/* hueso + osteoblastos del endostio */}
        <g {...hv('osteoblasto')}>
          <rect x={0} y={0} width={W} height={52} fill="#ece6dc" />
          {[70, 250, 470, 690].map((x) => <ellipse key={x} cx={x} cy={24} rx={10} ry={5} fill="#a89f92" />)}
          {Array.from({ length: 22 }).map((_, i) => (
            <rect key={i} x={8 + i * 39} y={52} width={33} height={14} rx={5} fill="#86a9d9" stroke={sel === 'osteoblasto' ? '#d97706' : '#4f72a8'} strokeWidth={sel === 'osteoblasto' ? 2.5 : 1} />
          ))}
          <text x={12} y={20} fontSize={12} fontWeight={700} fill="#5e564c">Hueso (trabécula)</text>
          <text x={12} y={84} fontSize={11.5} fontWeight={700} fill="#33517f">osteoblastos del endostio</text>
        </g>

        {/* arteriola con pericitos NG2+ */}
        <g {...hv('arteriola')}>
          <rect x={300} y={98} width={420} height={26} rx={13} fill="#f4c7cc" stroke={ring('arteriola') === 'none' ? '#c0392b' : '#d97706'} strokeWidth={sel === 'arteriola' ? 4 : 3} />
          {[330, 400, 470, 540, 610, 680].map((x) => <ellipse key={x} cx={x} cy={96} rx={14} ry={4.5} fill="#b45309" opacity={0.85} />)}
          <text x={712} y={146} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#8a2236">arteriola + pericitos NG2+</text>
        </g>
        {/* fibra nerviosa simpática con varicosidades */}
        <g {...hv('nervio')}>
          <path d="M 300 136 C 380 128, 430 146, 500 136 S 640 128, 720 140" stroke={sel === 'nervio' ? '#d97706' : '#4d7c0f'} strokeWidth={2.4} fill="none" />
          {[330, 390, 450, 510, 570, 630, 690].map((x, i) => <circle key={x} cx={x} cy={136 + (i % 2 ? 2 : -3)} r={3.2} fill="#65a30d" className={mode === 'gcsf' ? 'pulse' : undefined} />)}
          <text x={300} y={158} fontSize={11} fontWeight={700} fill="#3f6212">fibra simpática</text>
        </g>

        {/* CMHem quiescente junto a la arteriola */}
        <g {...hv('hsc')}>
          <CellGlyph spec={CELLS.cmhem.spec} cx={250} cy={128} r={16} seed={3} highlight={sel === 'hsc'} />
        </g>

        {/* señales CXCL12 (amarillo) y SCF (verde azulado) */}
        <g pointerEvents="none">
          {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={2.6} fill={d.scf ? '#0f9488' : '#eab308'} opacity={d.scf ? 0.9 : cxclOpacity} style={{ transition: 'opacity .8s' }} />)}
        </g>

        {/* sinusoide */}
        <g {...hv('sinusoide')}>
          <path d={`M0 ${sinY} C 220 ${sinY - 16}, 520 ${sinY + 18}, ${W} ${sinY - 6} L ${W} ${H} L 0 ${H} Z`} fill="#fde6e8" stroke={sel === 'sinusoide' ? '#d97706' : '#e9b04a'} strokeWidth={sel === 'sinusoide' ? 5 : 3.5} />
          {[60, 170, 290, 560, 660, 780].map((x, i) => <CellGlyph key={x} spec={CELLS.eritrocito.spec} cx={x} cy={385 + (i % 2) * 22} r={11} seed={i} />)}
          <text x={14} y={H - 12} fontSize={12} fontWeight={700} fill="#8a2236">luz del sinusoide (sangre)</text>
        </g>

        {/* células CAR / LepR+ abrazando el sinusoide y extendiendo prolongaciones */}
        <g {...hv('car')}>
          {[[190, 300], [430, 318], [640, 300]].map(([x, y], k) => (
            <g key={k}>
              {[-2.6, -2.0, -1.2, -0.6, 0.2, Math.PI].map((a, i) => (
                <path key={i} d={`M ${x} ${y} q ${30 * Math.cos(a + 0.4)} ${30 * Math.sin(a + 0.4)} ${(i === 5 || i === 4 ? 70 : 110) * Math.cos(a)} ${(i === 5 || i === 4 ? 12 : 110) * Math.sin(a)}`}
                  stroke="#9d6bc0" strokeWidth={4} strokeLinecap="round" fill="none" />
              ))}
              <ellipse cx={x} cy={y} rx={20} ry={9} fill="#9d6bc0" stroke={ring('car')} strokeWidth={3} />
              <ellipse cx={x} cy={y} rx={10} ry={4.5} fill="#4b2a6b" />
            </g>
          ))}
          <text x={640} y={276} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#5a3f72" stroke="#f8f0f4" strokeWidth={4} paintOrder="stroke">célula CAR / LepR+</text>
        </g>

        {/* megacariocito y macrófago cerca de la CMHem perisinusoidal */}
        <g {...hv('mega')}>
          <CellGlyph spec={CELLS.megacariocito.spec} cx={300} cy={262} r={30} seed={50} highlight={sel === 'mega'} />
          <text x={300} y={218} textAnchor="middle" fontSize={11} fontWeight={700} fill="#5b2f7a" stroke="#f8f0f4" strokeWidth={4} paintOrder="stroke">megacariocito (CXCL4, TGF-β1)</text>
        </g>
        <g {...hv('macro')}>
          <CellGlyph spec={CELLS.macrofago.spec} cx={530} cy={256} r={24} seed={9} highlight={sel === 'macro'} />
          <text x={530} y={218} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1f5f55" stroke="#f8f0f4" strokeWidth={4} paintOrder="stroke">macrófago</text>
        </g>
        {/* adipocito */}
        <g {...hv('adipo')}>
          <circle cx={790} cy={215} r={42} fill="#fff8de" stroke={sel === 'adipo' ? '#d97706' : '#d8bb5c'} strokeWidth={2.5} />
          <path d="M 752 232 a 42 42 0 0 0 26 23" stroke="#6b4a1a" strokeWidth={5} fill="none" />
          <text x={790} y={168} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6b4a1a" stroke="#f8f0f4" strokeWidth={4} paintOrder="stroke">adipocito</text>
        </g>

        {/* CMHem perisinusoidal: se mueve a la luz con la movilización */}
        <g {...hv('hsc')} style={{ cursor: 'help', transition: 'transform 1.4s ease-in-out', transform: `translate(${hsc.x}px, ${hsc.y}px)` }}>
          <CellGlyph spec={CELLS.cmhem.spec} cx={0} cy={0} r={18} seed={1} highlight={sel === 'hsc'} />
          {/* receptores CXCR4 */}
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2
            return <line key={i} x1={19 * Math.cos(a)} y1={19 * Math.sin(a)} x2={25 * Math.cos(a)} y2={25 * Math.sin(a)} stroke={mode === 'plerix' ? '#9ca3af' : '#b45309'} strokeWidth={2} />
          })}
          {mode === 'plerix' && Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2
            return <circle key={'b' + i} cx={27 * Math.cos(a)} cy={27 * Math.sin(a)} r={2.6} fill="#1d4ed8" />
          })}
          <text x={0} y={-30} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#2a2230" stroke="#f8f0f4" strokeWidth={4} paintOrder="stroke">CMHem</text>
        </g>
        {out && <path d="M 400 300 Q 440 330 452 372" stroke="#b45309" strokeWidth={2.4} strokeDasharray="5 4" fill="none" markerEnd="url(#nch-arr)" className="flow" />}

        {/* leyenda de señales */}
        <g fontSize={11} fontWeight={600}>
          <circle cx={30} cy={186} r={4} fill="#eab308" /><text x={40} y={190} fill="#4a3b14">CXCL12</text>
          <circle cx={30} cy={204} r={4} fill="#0f9488" /><text x={40} y={208} fill="#0b4f49">SCF</text>
          <line x1={24} y1={222} x2={34} y2={222} stroke="#b45309" strokeWidth={2.4} /><text x={40} y={226} fill="#6b3a0a">CXCR4</text>
          {mode === 'plerix' && <><circle cx={30} cy={240} r={3.5} fill="#1d4ed8" /><text x={40} y={244} fill="#1e3a8a">antagonista</text></>}
        </g>
      </svg>
      <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', alignItems: 'start', marginTop: 8 }}>
        <div className="card" style={{ minHeight: 120 }}>
          <h4>{PARTS.find((p) => p.k === sel)!.name}</h4>
          <p>{PARTS.find((p) => p.k === sel)!.text}</p>
        </div>
        <div className="card" style={{ minHeight: 120 }}>
          <h4>{MODES[mode].label}</h4>
          <p>{MODES[mode].text}</p>
        </div>
      </div>
      <div className="btn-row" style={{ marginTop: 8, flexWrap: 'wrap' }}>
        {PARTS.map((p) => (
          <button key={p.k} className={`btn sm ${sel === p.k ? 'on' : ''}`} onClick={() => setSel(p.k)}>{p.name.split(' (')[0]}</button>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Esquema propio, no a escala, basado sobre todo en estudios en ratón. Pasa el cursor o toca cada elemento; cambia el estado para ver la movilización.
      </p>
    </div>
  )
}
