// Plaqueta humana: anatomía rotulada (gránulos, sistemas de membranas, citoesqueleto, receptores)
// y máquina de estados de su función básica (adhesión → activación → agregación). Fuentes: src/content/sources/m10.ts.

import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Part = 'membrana' | 'gpib' | 'gpiib' | 'gpvi' | 'banda' | 'alfa' | 'densos' | 'lisosomas' | 'mito' | 'sca' | 'std'

const PARTS: Record<Part, { name: string; what: ReactNode; num?: string }> = {
  membrana: { name: 'Membrana y glucocáliz', what: <>Bicapa con una capa gruesa de glucoproteínas (glucocáliz). En reposo, la fosfatidilserina queda en la cara interna; al activarse la plaqueta se expone fuera y sirve de superficie para la coagulación.</> },
  gpib: { name: 'GPIb-IX-V', what: <>Receptor del <b>factor de von Willebrand</b> (vWF) unido al colágeno expuesto: es el primer «gancho» de la <b>adhesión</b>, sobre todo con el flujo rápido de las arterias.</> },
  gpiib: { name: 'GPIIb/IIIa (integrina αIIbβ3)', what: <>Receptor más abundante (~80 000 copias en reposo, y más que suben desde las membranas de los gránulos α al activarse). En reposo no une ligandos; una señal interna («de dentro afuera») lo activa y entonces une <b>fibrinógeno</b>, que hace de puente entre plaquetas: la <b>agregación</b>.</>, num: '~80 000 copias' },
  gpvi: { name: 'GPVI y α2β1', what: <>Receptores del <b>colágeno</b>: GPVI transmite la señal de activación y α2β1 (GPIa/IIa) refuerza el anclaje.</> },
  banda: { name: 'Banda marginal de microtúbulos', what: <>Un haz de microtúbulos enrollado (8–12 vueltas) bajo la membrana, en el ecuador: mantiene la forma de <b>disco</b>. Al activarse se reorganiza y la plaqueta se vuelve esférica y emite filopodios.</> },
  alfa: { name: 'Gránulos α', what: <>Los más abundantes (~10 % del volumen). Contienen proteínas grandes: <b>fibrinógeno, vWF, fibronectina</b>, factor plaquetario 4 (PF4), factores de coagulación y factores de crecimiento (PDGF…); su membrana lleva P-selectina, que aparece en la superficie al secretarse.</>, num: '40–80 por plaqueta (curso; 50–80 en las revisiones) · 200–500 nm' },
  densos: { name: 'Gránulos densos (δ)', what: <>Opacos al microscopio electrónico. Guardan moléculas pequeñas: <b>ADP, ATP, serotonina, Ca²⁺</b> (y polifosfato, histamina). El ADP y la serotonina liberados reclutan y activan más plaquetas.</>, num: '4–6 por plaqueta (curso; 3–8 en las revisiones) · 200–300 nm' },
  lisosomas: { name: 'Lisosomas', what: <>Pocos (1–3) y con hidrolasas ácidas; también hay peroxisomas.</>, num: '1–3 por plaqueta' },
  mito: { name: 'Mitocondrias y glucógeno', what: <>La plaqueta no tiene núcleo, pero sí mitocondrias y gránulos de glucógeno: produce el ATP que necesita para contraerse y secretar durante sus 7–10 días de vida.</> },
  sca: { name: 'Sistema canalicular abierto (SCA)', what: <>Invaginaciones de la membrana que <b>comunican con el exterior</b>: multiplican la superficie al menos 2–3 veces (reserva de membrana para extenderse) y son la vía de salida de los gránulos.</> },
  std: { name: 'Sistema tubular denso (STD)', what: <>Restos de <b>retículo endoplasmático liso</b>, cerrados al exterior. Almacenan <b>Ca²⁺</b> (que liberan por IP3 al activarse) y en ellos se sintetizan las prostaglandinas y el <b>tromboxano A2</b>.</> },
}

export function PlateletAnatomy() {
  const [sel, setSel] = useState<Part>('alfa')
  const cx = 300, cy = 180, rx = 250, ry = 120
  const on = (p: Part) => sel === p
  const g = (p: Part) => ({ style: { cursor: 'pointer' }, onClick: () => setSel(p), opacity: on(p) ? 1 : 0.85 })
  const hl = (p: Part) => (on(p) ? 'var(--accent)' : undefined)
  const alpha = [[180, 140], [235, 210], [300, 120], [350, 205], [410, 150], [150, 205], [460, 200], [270, 165]]
  const dense = [[205, 170], [385, 115], [330, 250], [440, 245]]
  return (
    <div className="grid-2" style={{ alignItems: 'center', gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,1fr)' }}>
      <svg viewBox="0 0 600 376" style={{ width: '100%' }} role="img" aria-label="Estructura de la plaqueta">
        {/* cuerpo */}
        <g {...g('membrana')}>
          <ellipse cx={cx} cy={cy} rx={rx + 7} ry={ry + 7} fill="#eadcf3" stroke={hl('membrana') ?? '#b69ccc'} strokeWidth={on('membrana') ? 4 : 2} strokeDasharray="3 3" />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#e3cfe9" stroke={hl('membrana') ?? '#7b5a96'} strokeWidth={on('membrana') ? 4 : 2.2} />
        </g>
        {/* banda marginal */}
        <g {...g('banda')}>
          {[0, 5, 10].map((d) => <ellipse key={d} cx={cx} cy={cy} rx={rx - 14 - d} ry={ry - 12 - d * 0.5} fill="none" stroke={hl('banda') ?? '#4b7ea8'} strokeWidth={on('banda') ? 3 : 2} />)}
        </g>
        {/* SCA: canales abiertos a la superficie */}
        <g {...g('sca')}>
          {[[cx - 120, cy - ry + 12, 'M 0 0 q 10 30 -6 55 q -14 25 8 48'], [cx + 70, cy + ry - 12, 'M 0 0 q -12 -30 6 -55 q 16 -22 -4 -45'], [cx + 180, cy - 75, 'M 0 0 q -28 18 -30 50 q 2 26 -26 40']].map(([x, y, d], i) => (
            <path key={i} d={d as string} transform={`translate(${x}, ${y})`} fill="none" stroke={hl('sca') ?? '#f7f2fa'} strokeWidth={9} strokeLinecap="round" />
          ))}
          {[[cx - 120, cy - ry + 12, 'M 0 0 q 10 30 -6 55 q -14 25 8 48'], [cx + 70, cy + ry - 12, 'M 0 0 q -12 -30 6 -55 q 16 -22 -4 -45'], [cx + 180, cy - 75, 'M 0 0 q -28 18 -30 50 q 2 26 -26 40']].map(([x, y, d], i) => (
            <path key={'b' + i} d={d as string} transform={`translate(${x}, ${y})`} fill="none" stroke="#7b5a96" strokeWidth={1.2} strokeDasharray="2 3" />
          ))}
        </g>
        {/* STD */}
        <g {...g('std')}>
          {[[cx - 205, cy - 10, 'M 0 0 q 12 -16 24 -4 q 12 12 26 -2'], [cx + 150, cy + 60, 'M 0 0 q 14 -10 26 2 q 12 12 24 -2'], [cx - 30, cy + 85, 'M 0 0 q 12 -12 24 0 q 12 12 24 0']].map(([x, y, d], i) => (
            <path key={i} d={d as string} transform={`translate(${x}, ${y})`} fill="none" stroke={hl('std') ?? '#2f2a55'} strokeWidth={4.5} strokeLinecap="round" />
          ))}
        </g>
        {/* mitocondrias y glucógeno */}
        <g {...g('mito')}>
          {[[cx + 20, cy - 70, 15], [cx - 160, cy + 50, -20]].map(([x, y, r], i) => (
            <g key={i} transform={`rotate(${r} ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={20} ry={9} fill="#e7a66b" stroke={hl('mito') ?? '#a8642c'} strokeWidth={on('mito') ? 3 : 1.4} />
              <path d={`M ${x - 12} ${y} l 4 -5 l 4 10 l 4 -10 l 4 10 l 4 -5`} fill="none" stroke="#a8642c" strokeWidth={1.1} />
            </g>
          ))}
          {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={cx + 110 + (i % 5) * 6} cy={cy - 30 + Math.floor(i / 5) * 6} r={2} fill="#6e5a7e" />)}
        </g>
        {/* lisosomas */}
        <g {...g('lisosomas')}>
          {[[cx - 60, cy + 35], [cx + 120, cy + 25]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#9bc79a" stroke={hl('lisosomas') ?? '#4d7d4c'} strokeWidth={on('lisosomas') ? 3 : 1.4} />)}
        </g>
        {/* gránulos α */}
        <g {...g('alfa')}>
          {alpha.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16} ry={12} fill="#c99ad6" stroke={hl('alfa') ?? '#7b4a8f'} strokeWidth={on('alfa') ? 3 : 1.4} />)}
          {alpha.map(([x, y], i) => <circle key={'c' + i} cx={x + 4} cy={y - 2} r={4} fill="#8d5aa3" opacity={0.6} />)}
        </g>
        {/* gránulos densos */}
        <g {...g('densos')}>
          {dense.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={10} fill="#f4eef7" stroke={hl('densos') ?? '#5a4a66'} strokeWidth={on('densos') ? 3 : 1.2} />
              <circle cx={x} cy={y} r={5.5} fill="#1f1a24" />
            </g>
          ))}
        </g>
        {/* receptores en la membrana */}
        <g {...g('gpib')}>
          {[[-0.95], [-0.62], [0.2]].map(([t], i) => {
            const a = Math.PI * (1 + t * 0.5)
            const x = cx + (rx + 7) * Math.cos(a), y = cy + (ry + 7) * Math.sin(a)
            return <path key={i} d={`M ${x} ${y} l 0 -16 l -7 -9 M ${x} ${y - 16} l 7 -9`} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} stroke={hl('gpib') ?? '#2563a8'} strokeWidth={3} fill="none" strokeLinecap="round" />
          })}
        </g>
        <g {...g('gpiib')}>
          {[[-0.3], [0.05], [0.45], [0.75]].map(([t], i) => {
            const a = Math.PI * (1.0 + t)
            const x = cx + (rx + 7) * Math.cos(a), y = cy + (ry + 7) * Math.sin(a)
            return <path key={i} d={`M ${x - 4} ${y} l 0 -16 M ${x + 4} ${y} l 0 -16 M ${x - 7} ${y - 19} l 6 3 M ${x + 7} ${y - 19} l -6 3`} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} stroke={hl('gpiib') ?? '#b3263e'} strokeWidth={3} fill="none" strokeLinecap="round" />
          })}
        </g>
        <g {...g('gpvi')}>
          {[[-0.15], [0.62]].map(([t], i) => {
            const a = Math.PI * (1.0 + t)
            const x = cx + (rx + 7) * Math.cos(a), y = cy + (ry + 7) * Math.sin(a)
            return <path key={i} d={`M ${x} ${y} l 0 -18`} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} stroke={hl('gpvi') ?? '#2f8a4e'} strokeWidth={4} fill="none" strokeLinecap="round" />
          })}
        </g>
        {([['gránulo α', 130, 24, 180, 140, 'alfa'], ['gránulo denso', 300, 24, 385, 115, 'densos'], ['canal del SCA', 480, 24, 476, 110, 'sca'],
          ['GPIIb/IIIa', 140, 334, 149, 290, 'gpiib'], ['banda marginal', 330, 334, 330, 286, 'banda'], ['STD', 500, 334, 462, 238, 'std']] as const).map(([t, tx, ty, px, py, part]) => (
          <g key={t} style={{ cursor: 'pointer' }} onClick={() => setSel(part)}>
            <line x1={tx} y1={ty < 100 ? ty + 5 : ty - 14} x2={px} y2={py} stroke="var(--text-3)" strokeWidth={1} />
            <text x={tx} y={ty} textAnchor="middle" fontSize={14} fontWeight={on(part) ? 700 : 500} fill={on(part) ? 'var(--accent)' : 'var(--text-2)'}>{t}</text>
          </g>
        ))}
        <text x={cx} y={366} textAnchor="middle" fontSize={13} className="svg-muted">corte de una plaqueta en reposo (disco de 2–3 µm; esquema, no a escala)</text>
      </svg>
      <div>
        <div className="btn-row" style={{ marginBottom: 10 }}>
          {(Object.keys(PARTS) as Part[]).map((p) => <button key={p} className={`btn sm ${sel === p ? 'on' : ''}`} onClick={() => setSel(p)}>{PARTS[p].name.split(' (')[0]}</button>)}
        </div>
        <h4 style={{ margin: '4px 0', textTransform: 'none', letterSpacing: 0, fontSize: '1.05rem', color: 'var(--text)' }}>{PARTS[sel].name}</h4>
        {PARTS[sel].num && <div className="mono small" style={{ color: 'var(--accent)', marginBottom: 4 }}>{PARTS[sel].num}</div>}
        <p style={{ margin: 0 }}>{PARTS[sel].what}</p>
        <p className="small muted" style={{ marginTop: 8 }}>Haz clic en el dibujo o en los botones. Colores de los receptores: azul GPIb-IX-V, rojo GPIIb/IIIa, verde GPVI.</p>
      </div>
    </div>
  )
}

/* ───────── Función básica: una máquina de estados ───────── */

const STEPS: { t: string; d: ReactNode }[] = [
  { t: 'Reposo', d: <>Disco liso que circula sin pegarse: el endotelio sano libera óxido nítrico y prostaciclina, y la GPIIb/IIIa está inactiva.</> },
  { t: '1 · Adhesión', d: <>Una lesión expone el <b>colágeno</b> del subendotelio. El <b>vWF</b> se une al colágeno y la <b>GPIb-IX-V</b> de la plaqueta se engancha al vWF; la <b>GPVI</b> y la α2β1 se unen directamente al colágeno.</> },
  { t: '2 · Activación', d: <>La señal de la GPVI (y la trombina, vía receptores PAR) libera <b>Ca²⁺</b> del sistema tubular denso: la plaqueta cambia de forma (esfera con <b>filopodios</b>), <b>secreta</b> sus gránulos (ADP, serotonina, fibrinógeno, vWF) y fabrica <b>tromboxano A2</b>. ADP (vía P2Y1/P2Y12) y TXA2 activan a las plaquetas vecinas: realimentación positiva. Por dentro, se activa la GPIIb/IIIa.</> },
  { t: '3 · Agregación', d: <>La GPIIb/IIIa activa une <b>fibrinógeno</b>, una molécula con dos extremos: cada una puentea dos plaquetas. Así se forma el <b>tapón plaquetario</b> (hemostasia primaria).</> },
  { t: '4 · Superficie procoagulante', d: <>Algunas plaquetas exponen <b>fosfatidilserina</b> en su cara externa: sobre ella se ensamblan los complejos de la coagulación, que generan trombina y fibrina. Eso ya es la hemostasia secundaria (ver <Link to="/m/hemostasia">hemostasia</Link>).</> },
]

function Platelet({ x, y, s, active, seed }: { x: number; y: number; s: number; active: boolean; seed: number }) {
  if (!active) return <ellipse cx={x} cy={y} rx={22 * s} ry={8 * s} fill="#d9b9e6" stroke="#7b5a96" strokeWidth={1.5} />
  const n = 7
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + seed
        const L = 18 + ((i * 7 + seed * 3) % 9)
        return <line key={i} x1={x} y1={y} x2={x + L * s * Math.cos(a)} y2={y + L * s * Math.sin(a)} stroke="#7b5a96" strokeWidth={2} strokeLinecap="round" />
      })}
      <circle cx={x} cy={y} r={12 * s} fill="#d9b9e6" stroke="#7b5a96" strokeWidth={1.5} />
    </g>
  )
}

export function PlateletFunction() {
  const [s, setS] = useState(0)
  const W = 760, H = 230, wallY = 175
  return (
    <div>
      <div className="stepper" style={{ marginBottom: 8 }}>
        {STEPS.map((st, k) => <button key={k} className={k === s ? 'on' : k < s ? 'past' : ''} onClick={() => setS(k)}>{st.t}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Función de la plaqueta paso a paso">
        {/* luz del vaso y pared */}
        <rect x={0} y={0} width={W} height={wallY} fill="#fbeff1" />
        <text x={12} y={20} fontSize={12} fill="#7a3a46">luz del vaso (sangre) →</text>
        <rect x={0} y={wallY} width={W} height={H - wallY} fill="#f3e3c8" />
        {/* endotelio con lesión */}
        {Array.from({ length: 12 }).map((_, i) => {
          const x0 = i * 66
          const gap = s > 0 && i >= 4 && i <= 7
          return gap ? null : <rect key={i} x={x0 + 2} y={wallY} width={62} height={12} rx={5} fill="#e9a6b1" stroke="#b0566a" />
        })}
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 90} ${wallY + 26} q 30 -10 60 0 t 60 0`} stroke="#c49a52" strokeWidth={3} fill="none" opacity={s > 0 ? 1 : 0.5} />)}
        <text x={W - 12} y={H - 8} fontSize={12} textAnchor="end" fill="#7a5a20">subendotelio: colágeno</text>
        {s === 0 && [[120, 70], [330, 110], [560, 60], [680, 120]].map(([x, y], i) => <Platelet key={i} x={x} y={y} s={1} active={false} seed={i} />)}
        {s >= 1 && (
          <g>
            {/* vWF */}
            {[300, 360, 420].map((x, i) => <path key={i} d={`M ${x} ${wallY + 4} q 6 -14 -2 -26`} stroke="#2563a8" strokeWidth={3} fill="none" />)}
            <text x={470} y={wallY - 4} fontSize={11.5} fill="#2563a8">vWF</text>
            {s === 1 && <><Platelet x={340} y={wallY - 32} s={1.1} active={false} seed={1} /><Platelet x={150} y={70} s={1} active={false} seed={2} /><Platelet x={600} y={90} s={1} active={false} seed={3} /></>}
            {s >= 2 && <Platelet x={340} y={wallY - 34} s={1.2} active seed={1} />}
            {s === 2 && (
              <g>
                {[[-40, -60, 'ADP'], [10, -75, 'TXA₂'], [50, -55, 'serotonina']].map(([dx, dy, t], i) => (
                  <g key={i}>
                    <line x1={340} y1={wallY - 40} x2={340 + (dx as number)} y2={wallY - 34 + (dy as number) + 10} stroke="#b47d10" strokeWidth={2} strokeDasharray="3 3" />
                    <text x={340 + (dx as number)} y={wallY - 34 + (dy as number)} fontSize={12} textAnchor="middle" fill="#8a5a00" fontWeight={700}>{t as string}</text>
                  </g>
                ))}
                <Platelet x={470} y={70} s={1} active={false} seed={4} />
                <text x={500} y={45} fontSize={11.5} fill="#8a5a00">la vecina recibe la señal</text>
              </g>
            )}
            {s >= 3 && [[270, wallY - 30], [410, wallY - 30], [300, wallY - 80], [380, wallY - 82], [340, wallY - 120]].map(([x, y], i) => <Platelet key={i} x={x} y={y} s={1.05} active seed={i + 2} />)}
            {s >= 3 && [[[270, wallY - 30], [340, wallY - 34]], [[340, wallY - 34], [410, wallY - 30]], [[300, wallY - 80], [380, wallY - 82]], [[300, wallY - 80], [340, wallY - 34]], [[380, wallY - 82], [340, wallY - 120]], [[380, wallY - 82], [410, wallY - 30]]].map(([a, b], i) => (
              <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#b3263e" strokeWidth={3} strokeDasharray="7 4" />
            ))}
            {s >= 3 && <text x={470} y={wallY - 100} fontSize={12} fill="#b3263e" fontWeight={700}>fibrinógeno: puentes GPIIb/IIIa–GPIIb/IIIa</text>}
            {s === 4 && [[270, wallY - 30], [410, wallY - 30], [340, wallY - 34]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="none" stroke="#2f8a4e" strokeWidth={3} strokeDasharray="2 3" />)}
            {s === 4 && <text x={80} y={wallY - 40} fontSize={12} fill="#2f8a4e" fontWeight={700}>fosfatidilserina expuesta → coagulación</text>}
          </g>
        )}
      </svg>
      <p style={{ marginTop: 8, minHeight: 72 }}><b>{STEPS[s].t}.</b> {STEPS[s].d}</p>
      <div className="btn-row">
        <button className="btn sm" onClick={() => setS((v) => Math.max(0, v - 1))} disabled={s === 0}>← Anterior</button>
        <button className="btn sm" onClick={() => setS((v) => Math.min(STEPS.length - 1, v + 1))} disabled={s === STEPS.length - 1}>Siguiente →</button>
      </div>
    </div>
  )
}
