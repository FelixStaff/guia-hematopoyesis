// Diagramas del módulo «Fisiología del eritrocito» (num 15).
// Fuentes: Mohandas y Gallagher 2008 (membrana); Safeukui et al. 2012 y Li et al. 2021 (bazo, superficie/volumen);
// Key et al. 2023 (metabolismo); StatPearls (metahemoglobina, bilirrubina); de Back et al. 2014 (macrófagos, CD47).
// Los valores marcados como «esquema» o «ilustrativo» no son mediciones.

import { useState, type ReactNode } from 'react'

const fmt = (v: number, d = 0) => v.toFixed(d).replace('.', ',')

/* ═══════════════════════════════════════════════════════════════════════════
   1 · Forma: superficie sobrante y paso por la hendidura esplénica
   ═══════════════════════════════════════════════════════════════════════════ */

export function RbcShape() {
  const [loss, setLoss] = useState(0) // % de superficie perdida
  const V = 90 // fL = µm³
  const S0 = 135 // µm² (valor típico; la literatura da ~130–140)
  const S = S0 * (1 - loss / 100)
  const rSph = Math.cbrt((3 * V) / (4 * Math.PI))
  const Ssph = 4 * Math.PI * rSph * rSph
  const excess = (S / Ssph - 1) * 100
  const passes = loss < 18
  // forma dibujada: interpolación entre disco y esfera
  const k = Math.min(1, Math.max(0, (S0 - S) / (S0 - Ssph)))
  const rx = 62 - k * (62 - 44), ry = 18 + k * (44 - 18), dent = 9 * (1 - k)
  const disc = (cx: number, cy: number) =>
    `M${cx - rx} ${cy} C ${cx - rx} ${cy - ry * 1.3}, ${cx - 12} ${cy - ry + dent * 1.4}, ${cx} ${cy - ry + dent} C ${cx + 12} ${cy - ry + dent * 1.4}, ${cx + rx} ${cy - ry * 1.3}, ${cx + rx} ${cy}
     C ${cx + rx} ${cy + ry * 1.3}, ${cx + 12} ${cy + ry - dent * 1.4}, ${cx} ${cy + ry - dent} C ${cx - 12} ${cy + ry - dent * 1.4}, ${cx - rx} ${cy + ry * 1.3}, ${cx - rx} ${cy} Z`
  return (
    <div>
      <div className="range-row" style={{ gridTemplateColumns: '210px 1fr 70px' }}>
        <span>Superficie perdida (vesiculación)</span>
        <input type="range" min={0} max={30} step={1} value={loss} onChange={(e) => setLoss(+e.target.value)} />
        <output>{loss} %</output>
      </div>
      <svg viewBox="0 0 800 300" style={{ width: '100%' }} role="img" aria-label="Relación superficie/volumen del eritrocito y paso por la hendidura esplénica">
        {/* perfil */}
        <text x={130} y={28} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Perfil (corte)</text>
        <path d={disc(130, 120)} fill="var(--l-ery)" opacity={0.85} />
        <text x={130} y={200} textAnchor="middle" fontSize={12} className="svg-text">S = {fmt(S)} µm² · V = {V} fL</text>
        <text x={130} y={220} textAnchor="middle" fontSize={12} className="svg-muted">esfera de 90 fL: {fmt(Ssph)} µm²</text>
        <text x={130} y={240} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={excess > 20 ? 'var(--ok)' : 'var(--bad)'}>superficie sobrante: {fmt(Math.max(0, excess))} %</text>
        {/* hendidura */}
        <text x={530} y={28} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Cordón esplénico → seno venoso</text>
        <rect x={300} y={44} width={460} height={190} rx={12} fill="var(--bg-sunken)" />
        <rect x={510} y={44} width={22} height={86} fill="var(--l-mono)" opacity={0.7} />
        <rect x={510} y={148} width={22} height={86} fill="var(--l-mono)" opacity={0.7} />
        <text x={521} y={250} textAnchor="middle" fontSize={11.5} className="svg-muted">hendidura interendotelial (≲ 1 µm)</text>
        <text x={400} y={66} textAnchor="middle" fontSize={12} className="svg-text">cordón (pulpa roja)</text>
        <text x={660} y={66} textAnchor="middle" fontSize={12} className="svg-text">luz del seno</text>
        {passes ? (
          <g>
            {/* dos esferas unidas por un cuello */}
            <circle cx={470} cy={139} r={26} fill="var(--l-ery)" opacity={0.85} />
            <rect x={490} y={133} width={64} height={12} fill="var(--l-ery)" opacity={0.85} />
            <circle cx={580} cy={139} r={26 - loss * 0.5} fill="var(--l-ery)" opacity={0.85} />
            <text x={660} y={200} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--ok)">pasa ✓</text>
          </g>
        ) : (
          <g>
            <circle cx={478} cy={139} r={36} fill="var(--l-ery)" opacity={0.85} />
            <rect x={505} y={133} width={22} height={12} fill="var(--l-ery)" opacity={0.85} />
            <text x={400} y={210} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--bad)">retenido ✕ → macrófago</text>
          </g>
        )}
      </svg>
      <p className="small" style={{ marginTop: 4 }}>
        {passes
          ? <>Con superficie sobrante, la célula puede adoptar la forma de «dos esferas unidas por un cuello» sin cambiar su volumen y atraviesa la hendidura.</>
          : <>Al perder más del ~18 % de superficie (la relación superficie/volumen cae más de ~27 %), los eritrocitos quedan atrapados en el bazo: ya no tienen membrana suficiente para envolver su volumen en la forma que exige la hendidura.</>}
      </p>
      <p className="small muted">Valores de referencia aproximados (S ≈ 130–140 µm², V ≈ 90 fL). El umbral del 18 % procede de bazos humanos perfundidos; el dibujo es un esquema.</p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   2 · Membrana y citoesqueleto: complejos vertical (anquirina) y horizontal (de unión)
   ═══════════════════════════════════════════════════════════════════════════ */

type MemMode = 'todo' | 'vertical' | 'horizontal' | 'red' | 'lipidos'
const PROT: Record<string, { name: string; text: ReactNode; group: 'v' | 'h' | 'both' | 'surf' }> = {
  b3: { name: 'Banda 3 (AE1)', group: 'both', text: <>Proteína integral más abundante. Intercambia Cl⁻/HCO₃⁻ (transporte de CO₂) y, como dímero o tetrámero, es el gran <b>anclaje</b> de la membrana al citoesqueleto vía anquirina; su extremo citoplasmático une hemoglobina y enzimas glucolíticas.</> },
  gpa: { name: 'Glucoforina A', group: 'surf', text: <>Sialoglucoproteína integral muy glucosilada: el ácido siálico da a la superficie su <b>carga negativa</b>, que hace que los eritrocitos se repelan y no se peguen entre sí. Se asocia a la banda 3.</> },
  gpc: { name: 'Glucoforina C', group: 'h', text: <>Proteína integral que ancla el <b>complejo de unión</b> a la bicapa a través de la proteína 4.1R (y la p55).</> },
  ank: { name: 'Anquirina', group: 'v', text: <>Proteína periférica que <b>une la espectrina β a la banda 3</b>: es el puente central del complejo vertical.</> },
  p42: { name: 'Proteína 4.2', group: 'v', text: <>Estabiliza la unión banda 3–anquirina dentro del complejo vertical.</> },
  spec: { name: 'Espectrina α y β', group: 'h', text: <>Heterodímeros αβ que se unen cabeza con cabeza en <b>tetrámeros</b> (~200 nm extendidos). Forman una red casi hexagonal, elástica como un muelle, que da a la célula su resistencia y su capacidad de deformarse y recuperar la forma.</> },
  act: { name: 'Actina + aducina + tropomodulina', group: 'h', text: <>Filamentos cortos de actina (~14 monómeros) con sus «tapones» (aducina, tropomodulina) y tropomiosina: son los <b>nudos</b> de la red, donde convergen 5–6 colas de espectrina.</> },
  p41: { name: 'Proteína 4.1R', group: 'h', text: <>Refuerza la unión espectrina–actina y la conecta con la glucoforina C y la banda 3: completa el <b>complejo de unión</b>.</> },
}

export function MembraneSkeleton() {
  const [mode, setMode] = useState<MemMode>('todo')
  const [sel, setSel] = useState('b3')
  const [scr, setScr] = useState(false)
  const dim = (g: 'v' | 'h' | 'both' | 'surf') =>
    mode === 'todo' || mode === 'lipidos' ? 1 : mode === 'vertical' ? (g === 'v' || g === 'both' ? 1 : 0.18) : mode === 'horizontal' ? (g === 'h' || g === 'both' ? 1 : 0.18) : 1
  const pick = (k: string) => ({ onClick: () => setSel(k), style: { cursor: 'pointer', opacity: dim(PROT[k].group), transition: 'opacity .3s' } as const })
  const memTop = 92, memBot = 132
  const spectrinPath = (x1: number, y1: number, x2: number, y2: number) => {
    const n = 7, dx = (x2 - x1) / n, dy = (y2 - y1) / n
    let d = `M${x1} ${y1}`
    for (let i = 1; i <= n; i++) d += ` Q ${x1 + dx * (i - 0.5) + (i % 2 ? 8 : -8)} ${y1 + dy * (i - 0.5) + (i % 2 ? -10 : 10)}, ${x1 + dx * i} ${y1 + dy * i}`
    return d
  }
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          {([['todo', 'Todo'], ['vertical', 'Complejo vertical (anquirina)'], ['horizontal', 'Complejo horizontal (de unión)'], ['red', 'Vista desde dentro: red'], ['lipidos', 'Lípidos']] as [MemMode, string][]).map(([k, l]) => (
            <button key={k} className={mode === k ? 'on' : ''} onClick={() => setMode(k)}>{l}</button>
          ))}
        </div>
      </div>
      {mode === 'red' ? <SpectrinLattice /> : (
        <svg viewBox="0 0 860 330" style={{ width: '100%' }} role="img" aria-label="Corte de la membrana del eritrocito con sus proteínas">
          <text x={14} y={30} fontSize={12} className="svg-muted">exterior (plasma)</text>
          <text x={14} y={318} fontSize={12} className="svg-muted">citoplasma (hemoglobina)</text>
          {/* bicapa */}
          <rect x={0} y={memTop} width={860} height={memBot - memTop} fill="var(--bg-sunken)" />
          {Array.from({ length: 54 }, (_, i) => {
            const cx = 8 + i * 16
            const outerPS = scr && i % 5 === 0
            const innerPS = !scr && i % 3 === 0
            return (
              <g key={i} opacity={mode === 'lipidos' ? 1 : 0.55}>
                <circle cx={cx} cy={memTop + 5} r={5} fill={outerPS ? 'var(--bad)' : mode === 'lipidos' ? 'var(--l-lymph)' : 'var(--text-3)'} />
                <circle cx={cx} cy={memBot - 5} r={5} fill={innerPS ? 'var(--bad)' : mode === 'lipidos' ? 'var(--l-gran)' : 'var(--text-3)'} />
              </g>
            )
          })}
          {mode === 'lipidos' && (
            <g>
              <text x={430} y={memTop - 12} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-text">hemicapa externa: fosfatidilcolina y esfingomielina (+ glucolípidos)</text>
              <text x={430} y={memBot + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-text">hemicapa interna: fosfatidiletanolamina y <tspan fill="var(--bad)">fosfatidilserina (PS)</tspan></text>
              <text x={430} y={memBot + 44} textAnchor="middle" fontSize={12} className="svg-muted">la flipasa (ATP11C) gasta ATP para devolver la PS a la cara interna; el colesterol se reparte entre ambas</text>
              <foreignObject x={260} y={200} width={340} height={60}>
                <div style={{ textAlign: 'center' }}>
                  <button className={`btn sm ${scr ? 'on' : ''}`} onClick={() => setScr(!scr)}>{scr ? 'Restaurar la asimetría' : 'Activar la escramblasa (↑ Ca²⁺, envejecimiento)'}</button>
                </div>
              </foreignObject>
              {scr && <text x={430} y={memTop - 34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--bad)">PS expuesta afuera = señal «cómeme» para los macrófagos</text>}
            </g>
          )}
          {mode !== 'lipidos' && (
            <g>
              {/* glucoforina A con cadenas de azúcar y cargas */}
              <g {...pick('gpa')}>
                <rect x={150} y={memTop - 6} width={14} height={memBot - memTop + 12} rx={5} fill="var(--l-meg)" />
                {[0, 1, 2, 3].map((i) => <path key={i} d={`M157 ${memTop - 6} q ${-14 + i * 9} -20 ${-18 + i * 12} -44`} stroke="var(--l-meg)" strokeWidth={2.5} fill="none" />)}
                {[0, 1, 2].map((i) => <text key={i} x={134 + i * 18} y={38 + (i % 2) * 8} fontSize={14} fontWeight={700} fill="var(--l-meg)">−</text>)}
                <text x={157} y={22} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">GPA</text>
              </g>
              {/* complejo vertical */}
              <g {...pick('b3')}>
                <rect x={230} y={memTop - 10} width={24} height={memBot - memTop + 20} rx={7} fill="var(--l-lymph)" />
                <rect x={258} y={memTop - 10} width={24} height={memBot - memTop + 20} rx={7} fill="var(--l-lymph)" />
                <text x={256} y={memTop - 18} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">banda 3 (dímero)</text>
              </g>
              <g {...pick('p42')}>
                <ellipse cx={212} cy={memBot + 22} rx={16} ry={11} fill="var(--l-gran)" />
                <text x={212} y={memBot + 26} textAnchor="middle" fontSize={10} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">4.2</text>
              </g>
              <g {...pick('ank')}>
                <rect x={234} y={memBot + 14} width={76} height={34} rx={14} fill="var(--l-stem)" />
                <text x={272} y={memBot + 35} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">anquirina</text>
              </g>
              {/* espectrina: de la anquirina a los nudos de actina */}
              <g {...pick('spec')}>
                <path d={spectrinPath(266, memBot + 48, 110, 268)} stroke="#c0392b" strokeWidth={4} fill="none" />
                <path d={spectrinPath(266, memBot + 48, 560, 262)} stroke="#2f6fb7" strokeWidth={4} fill="none" />
                <path d={spectrinPath(560, 262, 780, 200)} stroke="#c0392b" strokeWidth={4} fill="none" />
                <text x={410} y={232} textAnchor="middle" fontSize={12} fontWeight={700} className="svg-text">tetrámero de espectrina (α + β)</text>
              </g>
              {/* complejo de unión */}
              <g {...pick('gpc')}>
                <rect x={600} y={memTop - 6} width={14} height={memBot - memTop + 12} rx={5} fill="var(--l-mono)" />
                <text x={607} y={memTop - 14} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">GPC</text>
              </g>
              <g {...pick('p41')}>
                <ellipse cx={607} cy={memBot + 30} rx={22} ry={13} fill="var(--l-meg)" />
                <text x={607} y={memBot + 34} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">4.1R</text>
              </g>
              <g {...pick('act')}>
                {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={575 + i * 8} cy={262 - (i % 2) * 6} r={6} fill="var(--l-gran)" />)}
                <text x={600} y={292} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">actina (+ aducina)</text>
                {Array.from({ length: 6 }, (_, i) => <circle key={'b' + i} cx={95 + i * 8} cy={268 - (i % 2) * 6} r={6} fill="var(--l-gran)" />)}
              </g>
              <line x1={607} y1={memBot + 43} x2={600} y2={250} stroke="var(--l-meg)" strokeWidth={3} opacity={dim('h')} />
              {/* rótulos de complejos */}
              {mode === 'vertical' && <text x={266} y={memBot + 80} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--l-stem)">membrana ⟷ red (perpendicular)</text>}
              {mode === 'horizontal' && <text x={600} y={316} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--l-meg)">red ⟷ red (paralela a la membrana)</text>}
            </g>
          )}
        </svg>
      )}
      {mode !== 'lipidos' && mode !== 'red' && (
        <div className="card" style={{ marginTop: 6 }}>
          <h4>{PROT[sel].name}</h4>
          <p style={{ marginBottom: 0 }}>{PROT[sel].text}</p>
        </div>
      )}
      <p className="small muted" style={{ marginTop: 6 }}>
        {mode === 'red'
          ? 'Vista desde el citoplasma: los nudos son complejos de unión (actina + 4.1R + aducina) y las aristas, tetrámeros de espectrina; la banda 3 y la anquirina se anclan cerca del centro de cada arista.'
          : mode === 'lipidos'
            ? 'Rojo = fosfatidilserina. Mantener la asimetría consume ATP (flipasa); si sube el Ca²⁺, la escramblasa la deshace en segundos.'
            : 'Haz clic en cada proteína. Esquema sin escala: la banda 3 y la espectrina son mucho más abundantes de lo que se dibuja.'}
      </p>
    </div>
  )
}

function SpectrinLattice() {
  const [stretch, setStretch] = useState(1)
  const nodes: [number, number][] = []
  const R = 62
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) nodes.push([90 + c * R * 1.0 * stretch + (r % 2) * (R / 2) * stretch, 50 + r * R * 0.87 / Math.sqrt(stretch)])
  const edges: [number, number][] = []
  nodes.forEach((a, i) => nodes.forEach((b, j) => {
    if (j <= i) return
    const d = Math.hypot((a[0] - b[0]) / stretch, (a[1] - b[1]) * Math.sqrt(stretch))
    if (d < R * 1.05) edges.push([i, j])
  }))
  return (
    <div>
      <div className="range-row" style={{ gridTemplateColumns: '210px 1fr 70px' }}>
        <span>Estirar la red (deformación)</span>
        <input type="range" min={1} max={1.8} step={0.02} value={stretch} onChange={(e) => setStretch(+e.target.value)} />
        <output>×{fmt(stretch, 2)}</output>
      </div>
      <svg viewBox="0 0 860 300" style={{ width: '100%' }} role="img" aria-label="Red hexagonal de espectrina vista desde el citoplasma">
        {edges.map(([i, j], k) => {
          const [x1, y1] = nodes[i], [x2, y2] = nodes[j]
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
          const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny)
          const amp = 10 / stretch
          return (
            <g key={k}>
              <path d={`M${x1} ${y1} Q ${mx + (nx / L) * amp} ${my + (ny / L) * amp}, ${mx} ${my} T ${x2} ${y2}`} stroke={k % 2 ? '#c0392b' : '#2f6fb7'} strokeWidth={2.4} fill="none" />
              {k % 3 === 0 && <circle cx={mx} cy={my} r={4} fill="var(--l-stem)" />}
            </g>
          )
        })}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="var(--l-gran)" stroke="var(--bg-elev)" strokeWidth={1.5} />)}
        <g transform="translate(20 270)">
          <circle cx={6} cy={0} r={6} fill="var(--l-gran)" /><text x={16} y={4} fontSize={12} className="svg-text">complejo de unión (actina, 4.1R, aducina)</text>
          <circle cx={326} cy={0} r={4} fill="var(--l-stem)" /><text x={336} y={4} fontSize={12} className="svg-text">anclaje vertical (anquirina–banda 3)</text>
          <line x1={600} x2={626} y1={0} y2={0} stroke="#c0392b" strokeWidth={2.4} /><text x={632} y={4} fontSize={12} className="svg-text">tetrámero de espectrina</text>
        </g>
      </svg>
      <p className="small">
        {stretch < 1.25
          ? 'En reposo los tetrámeros de espectrina están plegados, como muelles.'
          : stretch < 1.6
            ? 'Al deformarse, los tetrámeros se despliegan: la red se estira sin romperse y recupera la forma al soltarse.'
            : 'Cerca del límite: si las uniones horizontales (espectrina–espectrina o espectrina–actina–4.1R) son débiles, la red no recupera la forma.'}
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   3 · Metabolismo: las cuatro vías con los nombres del curso
   ═══════════════════════════════════════════════════════════════════════════ */

type Path = 'all' | 'em' | 'rl' | 'hmp' | 'mhr'
const PATH_INFO: Record<Exclude<Path, 'all'>, { name: string; col: string; text: ReactNode }> = {
  em: { name: 'Embden-Meyerhof (glucólisis anaerobia)', col: '#d23a4e', text: <>Única fuente de <b>ATP</b>: sin mitocondrias, la glucosa acaba en <b>lactato</b>. Balance neto: <b>2 ATP por glucosa</b>. El ATP mantiene las bombas iónicas (Na⁺/K⁺, Ca²⁺), la asimetría de lípidos (flipasa) y la forma. También produce el <b>NADH</b> (en la GAPDH) que usa la metahemoglobina reductasa.</> },
  rl: { name: 'Luebering-Rapoport (derivación del 2,3-BPG)', col: '#b7791f', text: <>Desvía el 1,3-BPG: la <b>bisfosfoglicerato mutasa</b> lo convierte en <b>2,3-BPG</b>, que se une a la desoxihemoglobina y <b>baja su afinidad por el O₂</b>; una fosfatasa lo devuelve a 3-fosfoglicerato. Precio: cada triosa desviada se salta la fosfoglicerato cinasa y no genera ese ATP.</> },
  hmp: { name: 'Hexosa monofosfato (vía de las pentosas)', col: '#16806e', text: <>La <b>G6PD</b> oxida la glucosa-6-fosfato y produce <b>NADPH</b>, que la glutatión reductasa usa para mantener el <b>glutatión reducido (GSH)</b>; el GSH y la glutatión peroxidasa eliminan el H₂O₂. Es la única fuente de NADPH del eritrocito; las pentosas formadas vuelven a la glucólisis.</> },
  mhr: { name: 'Metahemoglobina reductasa (citocromo b5)', col: '#3b7dd8', text: <>El Fe²⁺ del hemo se oxida espontáneamente a Fe³⁺ (<b>metahemoglobina</b>, que no une O₂). La <b>NADH-citocromo b5 reductasa</b> pasa electrones del NADH al <b>citocromo b5</b> y este reduce la metahemoglobina: mantiene la metaHb por debajo del ~1 %. Hay una vía alternativa dependiente de NADPH, poco activa normalmente.</> },
}

export function RbcMetabolism() {
  const [p, setP] = useState<Path>('all')
  const [f, setF] = useState(0.2)
  const [ox, setOx] = useState(false)
  const on = (k: Exclude<Path, 'all'>) => p === 'all' || p === k
  const op = (k: Exclude<Path, 'all'>) => (on(k) ? 1 : 0.15)
  const atp = 2 * (1 - f)
  const box = (x: number, y: number, t: string, col = 'var(--text-3)', w = 128) => (
    <g>
      <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={8} fill="var(--bg-elev)" stroke={col} strokeWidth={1.8} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={12.5} fontWeight={600} className="svg-text">{t}</text>
    </g>
  )
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, w = 2.4) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={w} markerEnd="url(#mt-arr)" />
  )
  const note = (x: number, y: number, t: string, col: string, anchor: 'start' | 'end' | 'middle' = 'start') => (
    <text x={x} y={y} fontSize={11.5} fontWeight={700} fill={col} textAnchor={anchor}>{t}</text>
  )
  const EM = PATH_INFO.em.col, RL = PATH_INFO.rl.col, HMP = PATH_INFO.hmp.col, MHR = PATH_INFO.mhr.col
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={p === 'all' ? 'on' : ''} onClick={() => setP('all')}>Todas</button>
          {(Object.keys(PATH_INFO) as Exclude<Path, 'all'>[]).map((k) => (
            <button key={k} className={p === k ? 'on' : ''} onClick={() => setP(k)}>{PATH_INFO[k].name.split(' (')[0]}</button>
          ))}
        </div>
        <label className="small" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <input type="checkbox" checked={ox} onChange={(e) => setOx(e.target.checked)} /> estrés oxidativo
        </label>
      </div>
      <svg viewBox="0 0 860 470" style={{ width: '100%' }} role="img" aria-label="Las cuatro vías metabólicas del eritrocito">
        <defs>
          <marker id="mt-arr" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--text-3)" />
          </marker>
        </defs>
        {/* Embden-Meyerhof (columna central) */}
        <g opacity={op('em')}>
          {box(430, 30, 'Glucosa (GLUT1)')}
          {arrow(430, 45, 430, 70, EM)}
          {note(440, 62, '−1 ATP (hexocinasa)', EM)}
          {box(430, 85, 'Glucosa-6-P')}
          {arrow(430, 100, 430, 125, EM)}
          {note(440, 118, '−1 ATP (PFK)', EM)}
          {box(430, 140, 'Fructosa-1,6-P₂')}
          {arrow(430, 155, 430, 180, EM)}
          {note(440, 172, '→ 2 triosas', EM)}
          {box(430, 195, 'Gliceraldehído-3-P')}
          {arrow(430, 210, 430, 235, EM)}
          {note(440, 228, 'GAPDH: NAD⁺ → NADH', EM)}
          {box(430, 250, '1,3-BPG')}
          {arrow(430, 265, 430, 300, EM, 1 + 3 * (1 - f))}
          {note(440, 288, `PGK: +1 ATP ×${fmt(1 - f, 2)}`, EM)}
          {box(430, 315, '3-fosfoglicerato')}
          {arrow(430, 330, 430, 355, EM)}
          {box(430, 370, 'Piruvato')}
          {note(440, 352, 'PK: +1 ATP', EM)}
          {arrow(430, 385, 430, 410, EM)}
          {note(440, 402, 'LDH: NADH → NAD⁺', EM)}
          {box(430, 425, 'Lactato → sale al plasma', EM, 190)}
        </g>
        {/* Luebering-Rapoport (izquierda) */}
        <g opacity={op('rl')}>
          <path d="M366 250 C 300 250, 240 270, 240 285" stroke={RL} strokeWidth={1 + 6 * f} fill="none" markerEnd="url(#mt-arr)" />
          {note(330, 244, 'BPG mutasa', RL, 'end')}
          {box(220, 300, '2,3-BPG', RL, 110)}
          <path d="M275 300 C 330 305, 350 315, 366 315" stroke={RL} strokeWidth={2} fill="none" markerEnd="url(#mt-arr)" />
          {note(250, 345, '2,3-BPG fosfatasa', RL, 'start')}
          <path d="M220 285 C 200 240, 170 220, 130 215" stroke={RL} strokeWidth={2} strokeDasharray="4 3" fill="none" markerEnd="url(#mt-arr)" />
          {box(90, 200, 'desoxi-Hb', RL, 100)}
          {note(90, 235, '↓ afinidad por O₂', RL, 'middle')}
        </g>
        {/* Hexosa monofosfato (derecha arriba) */}
        <g opacity={op('hmp')}>
          <path d="M494 85 C 560 85, 590 85, 610 85" stroke={HMP} strokeWidth={ox ? 6 : 2.4} fill="none" markerEnd="url(#mt-arr)" />
          {note(552, 76, 'G6PD', HMP, 'middle')}
          {box(680, 85, '6-fosfogluconato → ribulosa-5-P', HMP, 210)}
          {arrow(680, 100, 680, 130, HMP)}
          {note(690, 120, ox ? '2 NADPH ↑↑' : '2 NADPH', HMP)}
          {box(680, 145, 'NADPH → GSSG ⇒ 2 GSH', HMP, 210)}
          {arrow(680, 160, 680, 190, HMP)}
          {box(680, 205, 'GSH + H₂O₂ → H₂O (GPx)', HMP, 210)}
        </g>
        {/* Metahemoglobina reductasa (derecha abajo) */}
        <g opacity={op('mhr')}>
          <path d="M494 236 C 560 250, 590 285, 612 300" stroke={MHR} strokeWidth={2.4} fill="none" markerEnd="url(#mt-arr)" strokeDasharray="5 3" />
          {note(560, 256, 'NADH', MHR, 'middle')}
          {box(690, 315, 'citocromo b5 reductasa', MHR, 180)}
          {arrow(690, 330, 690, 355, MHR)}
          {box(690, 370, 'citocromo b5', MHR, 140)}
          {arrow(690, 385, 690, 410, MHR)}
          {box(690, 425, 'MetHb (Fe³⁺) → Hb (Fe²⁺)', MHR, 200)}
        </g>
        {ox && <text x={680} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--bad)">más H₂O₂ y radicales → la G6PD acelera</text>}
      </svg>
      <div className="range-row" style={{ gridTemplateColumns: '260px 1fr 70px' }}>
        <span>Fracción de 1,3-BPG desviada a 2,3-BPG</span>
        <input type="range" min={0} max={0.6} step={0.01} value={f} onChange={(e) => setF(+e.target.value)} />
        <output>{Math.round(f * 100)} %</output>
      </div>
      <p className="small">
        ATP neto por glucosa = −2 + 2 (PK) + 2·(1 − f) (PGK) = <b className="mono">{fmt(atp, 2)}</b>. Cuanto más 2,3-BPG fabrica el eritrocito,
        menos ATP obtiene: es un <i>trade-off</i> entre energía y entrega de O₂ (la fracción mostrada es ilustrativa).
      </p>
      {p !== 'all' && (
        <div className="card" style={{ borderLeft: `4px solid ${PATH_INFO[p].col}` }}>
          <h4>{PATH_INFO[p].name}</h4>
          <p style={{ marginBottom: 0 }}>{PATH_INFO[p].text}</p>
        </div>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   4 · Envejecimiento: balance de señales «cómeme» y «no me comas»
   ═══════════════════════════════════════════════════════════════════════════ */

export function AgingBalance() {
  const [age, setAge] = useState(10)
  const a = age / 120
  // valores ilustrativos (0–1)
  const ps = Math.min(1, Math.pow(a, 4) * 0.9 + 0.02)
  const b3 = Math.min(1, Math.pow(a, 3) * 0.8 + 0.02)
  const surf = 0.2 + 0.8 * Math.pow(a, 2)
  const cd47 = 1 - 0.35 * a
  const eat = 0.45 * ps + 0.35 * b3 + 0.4 * surf
  const dont = 0.75 * cd47
  const prob = 1 / (1 + Math.exp(-(eat - dont) * 9))
  const bar = (y: number, label: string, v: number, col: string) => (
    <g>
      <text x={20} y={y + 13} fontSize={12.5} className="svg-text">{label}</text>
      <rect x={290} y={y} width={300} height={18} rx={9} fill="var(--bg-sunken)" />
      <rect x={290} y={y} width={300 * Math.min(1, v)} height={18} rx={9} fill={col} />
    </g>
  )
  return (
    <div>
      <div className="range-row" style={{ gridTemplateColumns: '170px 1fr 90px' }}>
        <span>Edad del eritrocito</span>
        <input type="range" min={0} max={130} step={1} value={age} onChange={(e) => setAge(+e.target.value)} />
        <output>{age} días</output>
      </div>
      <svg viewBox="0 0 800 250" style={{ width: '100%' }} role="img" aria-label="Señales de envejecimiento del eritrocito">
        <text x={20} y={22} fontSize={13} fontWeight={700} fill="var(--bad)">Señales «cómeme» (aumentan)</text>
        {bar(32, 'PS expuesta (eriptosis)', ps, 'var(--bad)')}
        {bar(58, 'Agregados de banda 3 + anticuerpos naturales', b3, 'var(--bad)')}
        {bar(84, 'Rigidez y pérdida de superficie (↑ densidad)', surf, 'var(--bad)')}
        <text x={20} y={132} fontSize={13} fontWeight={700} fill="var(--ok)">Señal «no me comas» (disminuye)</text>
        {bar(142, 'CD47 → SIRPα del macrófago', cd47, 'var(--ok)')}
        <text x={20} y={200} fontSize={13} fontWeight={700} className="svg-text">Probabilidad de ser retirado en el próximo paso por el bazo (ilustrativa)</text>
        <rect x={20} y={210} width={570} height={22} rx={11} fill="var(--bg-sunken)" />
        <rect x={20} y={210} width={570 * prob} height={22} rx={11} fill="var(--l-ery)" />
        <text x={600} y={226} fontSize={13} fontWeight={700} className="svg-text">{Math.round(prob * 100)} %</text>
        <circle cx={700} cy={90} r={46 - 8 * a} fill="var(--l-ery)" opacity={0.25 + 0.6 * (1 - a * 0.3)} />
        <circle cx={700} cy={90} r={18 - 4 * a} fill="var(--bg-elev)" opacity={Math.max(0, 0.8 - a)} />
        <text x={700} y={160} textAnchor="middle" fontSize={11.5} className="svg-muted">{age < 3 ? 'reticulocito' : age < 100 ? 'eritrocito maduro' : 'eritrocito senescente'}</text>
      </svg>
      <p className="small muted">
        Las señales están descritas en la literatura; su forma de cambio con la edad y su peso en la decisión son <b>ilustrativos</b>. En el
        envejecimiento real el CD47 además puede cambiar de conformación y pasar de inhibir a promover la fagocitosis.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   5 · Catabolismo del hemo: del macrófago a la estercobilina, y reciclaje del hierro
   ═══════════════════════════════════════════════════════════════════════════ */

const CAT_STEPS: { t: string; d: ReactNode; on: string[] }[] = [
  { t: 'Fagocitosis', on: ['mac'], d: <>Un macrófago del <b>bazo</b> (pulpa roja), del <b>hígado</b> (célula de Kupffer) o de la MO fagocita el eritrocito senescente (vía <b>extravascular</b>, la mayoritaria). En el fagolisosoma la hemoglobina se separa en <b>globina</b> (→ aminoácidos reutilizables) y <b>hemo</b>.</> },
  { t: 'Hemo oxigenasa', on: ['mac', 'ho'], d: <>La <b>hemo oxigenasa 1</b> abre el anillo de porfirina (usa O₂ y NADPH): salen <b>biliverdina</b> (verde), <b>CO</b> y <b>Fe²⁺</b>. Es el paso limitante de la producción de bilirrubina.</> },
  { t: 'Biliverdina reductasa', on: ['mac', 'br'], d: <>La biliverdina reductasa (NADPH) la reduce a <b>bilirrubina no conjugada</b> (amarilla, liposoluble, insoluble en agua).</> },
  { t: 'Plasma: albúmina', on: ['alb'], d: <>Liberada al plasma, la bilirrubina no conjugada viaja unida a la <b>albúmina</b>. Por eso no se filtra en el riñón.</> },
  { t: 'Hígado: UGT1A1', on: ['hep'], d: <>El hepatocito la capta y la <b>UGT1A1</b> le añade ácido glucurónico: <b>bilirrubina conjugada</b> (hidrosoluble), que se secreta a la <b>bilis</b>.</> },
  { t: 'Intestino', on: ['int'], d: <>En el colon, las bacterias la desconjugan y reducen a <b>urobilinógeno</b>; la mayor parte se oxida a <b>estercobilina</b>, que da el color marrón a las heces.</> },
  { t: 'Riñón', on: ['int', 'kid'], d: <>Una fracción del urobilinógeno se reabsorbe (circulación enterohepática); lo que llega al riñón se elimina como <b>urobilina</b>, que da el color amarillo a la orina.</> },
  { t: 'Reciclaje del hierro', on: ['mac', 'fe', 'mo'], d: <>El Fe²⁺ sale del macrófago por la <b>ferroportina</b> (regulada por la hepcidina), se oxida y viaja unido a la <b>transferrina</b> hasta los eritroblastos de la MO, o se guarda como ferritina. Es la principal fuente del hierro que usa la eritropoyesis cada día.</> },
]

export function HemeCatabolism() {
  const [s, setS] = useState(0)
  const st = CAT_STEPS[s]
  const hi = (k: string) => st.on.includes(k)
  const node = (k: string, x: number, y: number, w: number, h: number, title: string, sub: string, col: string) => (
    <g opacity={hi(k) ? 1 : 0.4} style={{ transition: 'opacity .3s' }}>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--bg-elev)" stroke={col} strokeWidth={hi(k) ? 3.5 : 1.5} />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">{title}</text>
      <text x={x + w / 2} y={y + 40} textAnchor="middle" fontSize={11.5} className="svg-muted">{sub}</text>
    </g>
  )
  // pastillas de pigmento: fondo claro FIJO → texto oscuro fijo
  const pill = (x: number, y: number, t: string, bg: string, k: string) => (
    <g opacity={hi(k) ? 1 : 0.35}>
      <rect x={x} y={y} width={t.length * 7 + 18} height={24} rx={12} fill={bg} stroke="#5a4a3a" strokeWidth={0.8} />
      <text x={x + 9} y={y + 16} fontSize={12} fontWeight={700} fill="#2a2018">{t}</text>
    </g>
  )
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {CAT_STEPS.map((c, i) => <button key={i} className={`btn sm ${s === i ? 'on' : ''}`} onClick={() => setS(i)}>{i + 1}. {c.t}</button>)}
      </div>
      <svg viewBox="0 0 860 330" style={{ width: '100%' }} role="img" aria-label="Recorrido del hemo desde el macrófago hasta las heces y la orina">
        <defs>
          <marker id="hc-arr" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--text-3)" />
          </marker>
        </defs>
        {node('mac', 20, 20, 250, 150, 'Macrófago (bazo, hígado, MO)', 'eritrocito → globina + hemo', 'var(--l-mono)')}
        {pill(36, 62, 'hemo', '#f2b8b8', 'mac')}
        {pill(36, 96, 'biliverdina', '#a8d8a0', 'ho')}
        {pill(36, 130, 'bilirrubina no conj.', '#f6d77a', 'br')}
        <text x={100} y={80} fontSize={11.5} className="svg-text" opacity={hi('ho') ? 1 : 0.4}>↓ HO-1 (+ CO + Fe²⁺)</text>
        <text x={146} y={114} fontSize={11.5} className="svg-text" opacity={hi('br') ? 1 : 0.4}>↓ BVR (NADPH)</text>
        {node('alb', 320, 50, 180, 70, 'Plasma', 'bilirrubina + albúmina', 'var(--warn)')}
        {node('hep', 560, 20, 280, 110, 'Hígado (hepatocito)', 'UGT1A1 + ácido glucurónico', 'var(--l-gran)')}
        {pill(586, 80, 'bilirrubina conjugada → bilis', '#f2c46a', 'hep')}
        {node('int', 560, 180, 280, 110, 'Intestino (colon)', 'bacterias', 'var(--l-meg)')}
        {pill(576, 236, 'urobilinógeno', '#f4e2a0', 'int')}
        {pill(700, 236, 'estercobilina', '#c79a6a', 'int')}
        <text x={700} y={282} fontSize={11.5} className="svg-muted" opacity={hi('int') ? 1 : 0.4}>→ heces (marrón)</text>
        {node('kid', 320, 220, 180, 70, 'Riñón', 'urobilina → orina', 'var(--l-lymph)')}
        {node('fe', 20, 200, 120, 60, 'Fe → ferroportina', 'transferrina', '#c77b2a')}
        {node('mo', 160, 230, 120, 60, 'Médula ósea', 'nuevos eritroblastos', 'var(--l-ery)')}
        {/* flechas */}
        <line x1={270} y1={85} x2={318} y2={85} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hc-arr)" />
        <line x1={500} y1={85} x2={558} y2={78} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hc-arr)" />
        <line x1={700} y1={130} x2={700} y2={178} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hc-arr)" />
        <path d="M560 250 C 530 250, 520 250, 502 250" stroke="var(--text-3)" strokeWidth={2} fill="none" markerEnd="url(#hc-arr)" />
        <path d="M580 180 C 560 160, 560 150, 580 132" stroke="var(--text-3)" strokeWidth={1.5} strokeDasharray="4 3" fill="none" markerEnd="url(#hc-arr)" />
        <text x={548} y={160} fontSize={10.5} textAnchor="end" className="svg-muted">ciclo enterohepático</text>
        <line x1={80} y1={170} x2={80} y2={198} stroke="#c77b2a" strokeWidth={2} markerEnd="url(#hc-arr)" />
        <line x1={140} y1={240} x2={158} y2={250} stroke="#c77b2a" strokeWidth={2} markerEnd="url(#hc-arr)" />
      </svg>
      <div className="card" style={{ marginTop: 6 }}>
        <h4>{s + 1}. {st.t}</h4>
        <p style={{ marginBottom: 0 }}>{st.d}</p>
      </div>
    </div>
  )
}
