// Linfopoyesis humana (módulo 9, Medicina).
// 1) Linfopoyesis B como pipeline con checkpoints (Melchers 2015; Janeway 5.ª ed.; marcadores humanos habituales en citometría).
// 2) Involución del timo humano (Palmer 2013: ≈ 3 %/año hasta la mediana edad y ≈ 1 %/año después) y dilución de los TREC.

import { useState } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

/* ───────────────────────── 1 · Linfopoyesis B: etapas y checkpoints ───────────────────────── */

const BSTAGES = [
  { key: 'clp', name: 'Progenitor (CLP)', where: 'MO', cell: 'progenitor',
    markers: ['CD34⁺', 'CD10⁺', 'CD19⁻'],
    event: 'Compromiso con el linaje B: factores de transcripción como E2A, EBF1 y PAX5 encienden el programa B y apagan las alternativas.',
    check: null },
  { key: 'prob', name: 'Pro-B', where: 'MO', cell: 'linfoblasto',
    markers: ['CD34⁺', 'CD10⁺', 'CD19⁺', 'TdT⁺', 'CD20⁻'],
    event: 'Reordena la cadena PESADA (IgH) con RAG-1/RAG-2: primero D→J y después V→DJ. La TdT añade nucleótidos al azar en las uniones.',
    check: '¿El reordenamiento quedó en marco de lectura? Una unión aleatoria acierta el marco 1 de cada 3 veces; si falla, la célula prueba el otro alelo.' },
  { key: 'preb', name: 'Pre-B', where: 'MO', cell: 'linfoblasto',
    markers: ['CD34⁻', 'TdT⁻', 'CD10⁺', 'CD19⁺', 'μ citoplasmática', 'CD20 bajo'],
    event: 'La cadena μ recién hecha se une a la cadena ligera SUSTITUTA (VpreB + λ5) y forma el pre-BCR. Su señal ordena proliferar (expansión clonal), frena el reordenamiento del otro alelo pesado (exclusión alélica) y, después, la célula reordena la cadena LIGERA (κ y, si falla, λ).',
    check: 'Checkpoint 1: ¿la cadena μ se acopla a la cadena ligera sustituta? En el ratón, un 50–70 % de las cadenas μ nuevas no lo consigue y esas células mueren.' },
  { key: 'inm', name: 'B inmadura', where: 'MO', cell: 'linfocito-b',
    markers: ['IgM de superficie', 'IgD⁻', 'CD10⁺', 'CD19⁺', 'CD20⁺'],
    event: 'Ya tiene un BCR completo (IgM). Si reconoce con fuerza algo propio en la MO, puede EDITAR el receptor (reordenar otra cadena ligera); si no lo logra, muere por apoptosis (deleción). Ante un autoantígeno débil o soluble puede quedar ANÉRGICA (inactiva). Es la tolerancia central B.',
    check: 'Checkpoint de tolerancia central: más del 85 % de las B inmaduras recién formadas muere en la MO; sale ≈ 15 %.' },
  { key: 'trans', name: 'B transicional', where: 'Sangre → bazo', cell: 'linfocito-b',
    markers: ['IgM alta', 'CD24 alto', 'CD38 alto', 'CD10⁺'],
    event: 'Sale de la MO, viaja por la sangre y termina de madurar en el bazo. Allí recibe señales de supervivencia (como BAFF) o es eliminada.',
    check: 'Checkpoint periférico: en humanos, la fracción de B autorreactivas baja de ≈ 40 % a ≈ 20 % durante esta transición.' },
  { key: 'mad', name: 'B madura naive', where: 'Folículos (bazo, ganglios)', cell: 'linfocito-b',
    markers: ['IgM⁺', 'IgD⁺', 'CD19⁺', 'CD20⁺', 'CD10⁻'],
    event: 'Coexpresa IgM e IgD con la misma especificidad (procesamiento alternativo del mismo ARN). Recircula entre sangre, linfa y folículos hasta encontrar su antígeno; entonces puede convertirse en célula plasmática.',
    check: null },
]

export function BCellPipeline() {
  const [sel, setSel] = useState(2)
  const [pPair, setPPair] = useState(0.4)
  const [expand, setExpand] = useState(30)
  const [pTol, setPTol] = useState(0.15)
  const W = 900, H = 200
  const x = (i: number) => 75 + i * 150
  const s = BSTAGES[sel]
  // embudo (por cada 1000 pro-B)
  const pInFrame = 1 - (2 / 3) ** 2          // dos alelos, 1/3 de acierto en cada intento
  const pLight = 1 - (2 / 3) ** 4            // κ y λ, dos alelos cada una (simplificación)
  const f0 = 1000
  const f1 = f0 * pInFrame
  const f2 = f1 * pPair
  const f3 = f2 * expand
  const f4 = f3 * pLight
  const f5 = f4 * pTol
  const funnel = [
    { t: 'Pro-B que reordenan IgH', v: f0 },
    { t: 'con cadena μ en marco (2 alelos)', v: f1 },
    { t: 'con pre-BCR funcional', v: f2 },
    { t: 'tras la expansión clonal (pre-B pequeñas)', v: f3 },
    { t: 'con cadena ligera funcional → B inmaduras', v: f4 },
    { t: 'superan la tolerancia central y salen', v: f5 },
  ]
  const lmax = Math.log10(Math.max(...funnel.map((f) => f.v)) * 1.2)
  const bar = (v: number) => (Math.log10(Math.max(1, v)) / lmax) * 420
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Etapas de la linfopoyesis B humana">
        <defs>
          <marker id="arr-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
        </defs>
        <rect x={10} y={8} width={x(3) + 70} height={150} rx={12} fill="var(--baso-soft)" opacity={0.55} />
        <text x={20} y={26} fontSize={12} fontWeight={700} className="svg-muted">MÉDULA ÓSEA</text>
        <rect x={x(4) - 70} y={8} width={W - x(4) + 60} height={150} rx={12} fill="var(--ok-soft)" opacity={0.6} />
        <text x={x(4) - 60} y={26} fontSize={12} fontWeight={700} className="svg-muted">SANGRE → BAZO / FOLÍCULOS</text>
        {BSTAGES.slice(0, -1).map((_, i) => (
          <line key={i} x1={x(i) + 32} y1={85} x2={x(i + 1) - 36} y2={85} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-b)" />
        ))}
        {BSTAGES.map((b, i) => (
          <g key={b.key} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
            <CellGlyph spec={CELLS[b.cell].spec} cx={x(i)} cy={85} r={b.cell === 'progenitor' ? 26 : 28 - i * 1.2} seed={i + 30} highlight={sel === i} />
            {b.check && <g>
              <circle cx={x(i) + 75} cy={50} r={11} fill="#fff4d6" stroke="#b7791f" strokeWidth={1.6} />
              <text x={x(i) + 75} y={55} textAnchor="middle" fontSize={13} fontWeight={800} fill="#7a4a00">✓</text>
            </g>}
            <text x={x(i)} y={136} textAnchor="middle" fontSize={13.5} fontWeight={sel === i ? 800 : 600} className="svg-text">{b.name}</text>
            <text x={x(i)} y={152} textAnchor="middle" fontSize={11} className="svg-muted">{b.where}</text>
          </g>
        ))}
        <text x={10} y={186} fontSize={11.5} className="svg-muted">Los círculos amarillos (✓) marcan los puntos de control que descartan receptores no funcionales o autorreactivos. Haz clic en cada etapa.</text>
      </svg>
      <div className="panel" style={{ margin: '6px 0 0' }}>
        <div className="panel-title">{s.name} · {s.where}</div>
        <p style={{ margin: '0 0 6px' }}>{s.markers.map((m) => <span key={m} className="chip" style={{ marginRight: 4 }}>{m}</span>)}</p>
        <p className="small" style={{ margin: '0 0 4px' }}><b>Qué ocurre:</b> {s.event}</p>
        {s.check && <p className="small" style={{ margin: 0 }}><b>Punto de control:</b> {s.check}</p>}
      </div>
      <h4 style={{ margin: '16px 0 6px' }}>Embudo: cuántas células sobreviven por cada 1000 pro-B</h4>
      <div className="range-row"><span>Acoplan con la cadena sustituta</span><input type="range" min={0.1} max={0.9} step={0.05} value={pPair} onChange={(e) => setPPair(+e.target.value)} /><output>{Math.round(pPair * 100)} %</output></div>
      <div className="range-row"><span>Expansión clonal del pre-B</span><input type="range" min={1} max={100} step={1} value={expand} onChange={(e) => setExpand(+e.target.value)} /><output>× {expand}</output></div>
      <div className="range-row"><span>Superan la tolerancia central</span><input type="range" min={0.05} max={0.6} step={0.01} value={pTol} onChange={(e) => setPTol(+e.target.value)} /><output>{Math.round(pTol * 100)} %</output></div>
      <svg viewBox="0 0 900 214" style={{ width: '100%', marginTop: 6 }} role="img" aria-label="Embudo de supervivencia de la linfopoyesis B">
        {funnel.map((f, i) => (
          <g key={i}>
            <text x={0} y={22 + i * 34} fontSize={12.5} className="svg-text">{f.t}</text>
            <rect x={330} y={8 + i * 34} width={bar(f.v)} height={22} rx={4} fill={i === funnel.length - 1 ? 'var(--ok)' : 'var(--l-lymph)'} opacity={0.85} />
            <text x={336 + bar(f.v)} y={24 + i * 34} fontSize={12.5} fontWeight={700} className="svg-text">{Math.round(f.v).toLocaleString('es')}</text>
          </g>
        ))}
      </svg>
      <p className="muted small" style={{ marginTop: 4 }}>
        Escala logarítmica. Fijos: 1 − (2/3)² ≈ 56 % de cadenas pesadas en marco (dos alelos) y 1 − (2/3)⁴ ≈ 80 % de éxito con la cadena ligera
        (κ y λ, dos alelos cada una). Los valores por defecto de los deslizadores siguen las cifras de Melchers (2015), en su mayoría de ratón; la
        expansión (hasta ≈ 100×) es ilustrativa. El modelo ignora la edición del receptor, que «recicla» parte de las autorreactivas.
      </p>
    </div>
  )
}

/* ───────────────────────── 2 · Involución del timo humano ───────────────────────── */

const MID = 45  // «mediana edad» (ilustrativo)
const thymus = (a: number) => (a <= MID ? 0.97 ** a : 0.97 ** MID * 0.99 ** (a - MID))

export function ThymusInvolution() {
  const [age, setAge] = useState(30)
  const [div, setDiv] = useState(3)
  const W = 460, H = 260, pl = 46, pb = 40, pt = 14, pr = 14
  const X = (a: number) => pl + (a / 90) * (W - pl - pr)
  const Y = (v: number) => pt + (1 - v) * (H - pt - pb)
  const path = Array.from({ length: 91 }, (_, a) => `${a ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(thymus(a)).toFixed(1)}`).join(' ')
  const N = 32
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Involución del timo humano con la edad">
          {[0, 0.25, 0.5, 0.75, 1].map((v) => (
            <g key={v}>
              <line x1={pl} x2={W - pr} y1={Y(v)} y2={Y(v)} stroke="var(--border)" />
              <text x={pl - 6} y={Y(v) + 4} fontSize={11} textAnchor="end" className="svg-muted">{Math.round(v * 100)} %</text>
            </g>
          ))}
          {[0, 15, 30, 45, 60, 75, 90].map((a) => <text key={a} x={X(a)} y={H - pb + 16} fontSize={11} textAnchor="middle" className="svg-muted">{a}</text>)}
          <text x={(W + pl) / 2} y={H - 4} fontSize={11.5} textAnchor="middle" className="svg-muted">edad (años)</text>
          <rect x={X(0)} y={pt} width={X(MID) - X(0)} height={H - pt - pb} fill="var(--l-lymph)" opacity={0.06} />
          <text x={X(MID / 2)} y={pt + 14} fontSize={11} textAnchor="middle" className="svg-muted">≈ 3 % por año</text>
          <text x={X((MID + 90) / 2)} y={pt + 14} fontSize={11} textAnchor="middle" className="svg-muted">≈ 1 % por año</text>
          <path d={path} fill="none" stroke="var(--l-lymph)" strokeWidth={3} />
          <line x1={X(age)} x2={X(age)} y1={pt} y2={H - pb} stroke="var(--text-3)" strokeDasharray="3 3" />
          <circle cx={X(age)} cy={Y(thymus(age))} r={6} fill="var(--l-lymph)" stroke="#fff" strokeWidth={2} />
        </svg>
        <div className="range-row"><span>Edad</span><input type="range" min={0} max={90} value={age} onChange={(e) => setAge(+e.target.value)} /><output>{age} años</output></div>
        <p className="small" style={{ margin: '4px 0 0' }}>
          Tejido tímico funcional restante (modelo): <b>{Math.round(thymus(age) * 100)} %</b> del inicial. Curva ilustrativa construida con las
          tasas citadas (≈ 3 %/año hasta la mediana edad, aquí 45 años, y ≈ 1 %/año después), interpretadas como pérdidas proporcionales.
        </p>
      </div>
      <div>
        <svg viewBox="0 0 400 230" style={{ width: '100%', background: 'var(--bg-sunken)', borderRadius: 10 }} role="img" aria-label="Dilución de los TREC con las divisiones">
          <text x={12} y={20} fontSize={12.5} fontWeight={700} className="svg-text">Clon de un linfocito T recién salido del timo</text>
          {Array.from({ length: N }).map((_, i) => {
            const cx = 40 + (i % 8) * 46, cy = 58 + Math.floor(i / 8) * 44
            const shown = i < 2 ** div
            const has = i === 0 && shown
            return (
              <g key={i} opacity={shown ? 1 : 0.12}>
                <CellGlyph spec={CELLS['linfocito-t'].spec} cx={cx} cy={cy} r={16} seed={i + 2} />
                {has && <circle cx={cx + 11} cy={cy - 11} r={6} fill="none" stroke="#d9822b" strokeWidth={3} />}
              </g>
            )
          })}
          <text x={12} y={222} fontSize={11.5} className="svg-muted">○ naranja = célula que conserva el círculo de ADN (TREC)</text>
        </svg>
        <div className="range-row"><span>Divisiones en la periferia</span><input type="range" min={0} max={5} value={div} onChange={(e) => setDiv(+e.target.value)} /><output>{div}</output></div>
        <p className="small" style={{ margin: '4px 0 0' }}>
          {2 ** div} {div ? 'células' : 'célula'}, 1 con TREC: fracción = 1/2<sup>{div}</sup> = <b>{(100 / 2 ** div).toFixed(div > 2 ? 1 : 0).replace('.', ',')} %</b>.
          El TREC es el trozo de ADN que se corta al reordenar el receptor; queda como un círculo que <b>no se replica</b>, así que en cada
          división pasa a una sola hija. Analogía: una variable que no se copia en el <code>fork()</code>. Por eso abunda en los T que acaban
          de salir del timo y se diluye con la proliferación periférica.
        </p>
      </div>
    </div>
  )
}
