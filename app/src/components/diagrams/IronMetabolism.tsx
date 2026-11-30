// Diagramas del metabolismo del hierro (módulo «Hierro, B12 y folato»).
// Cifras humanas: Camaschella et al. 2020 (Haematologica), Muckenthaler et al. 2017 (Cell), Anderson y Frazer 2017 (AJCN),
// Linus Pauling Institute (Iron). Los repartos por compartimento son redondeados y orientativos (varón / mujer adultos).

import { useEffect, useMemo, useState, type ReactNode } from 'react'

// Colores fijos de los dos estados de oxidación (texto blanco con contorno oscuro para el contraste).
export const FE3 = '#b4541a' // férrico: transporte y depósito (óxido)
export const FE2 = '#13836b' // ferroso: forma que cruza membranas

const halo = { stroke: 'rgba(0,0,0,.4)', strokeWidth: 3, paintOrder: 'stroke' as const }

/** Ion de hierro con su carga. */
export function Ion({ x, y, ox, r = 13 }: { x: number; y: number; ox: 2 | 3; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={ox === 3 ? FE3 : FE2} stroke="#fff" strokeWidth={1.5} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={r * 0.82} fontWeight={800} fill="#fff" {...halo}>
        {ox === 3 ? 'Fe³⁺' : 'Fe²⁺'}
      </text>
    </g>
  )
}

function useReducedMotion() {
  const [rm, setRm] = useState(false)
  useEffect(() => {
    try {
      const q = window.matchMedia('(prefers-reduced-motion: reduce)')
      setRm(q.matches)
    } catch { /* sin matchMedia */ }
  }, [])
  return rm
}

function OxLegend() {
  return (
    <div className="btn-row small" style={{ gap: 16, margin: '6px 0 2px' }}>
      <span><svg width={22} height={16} style={{ display: 'inline-block', verticalAlign: -3 }}><circle cx={9} cy={8} r={7} fill={FE3} /></svg> Fe³⁺ (férrico): transporte y depósito</span>
      <span><svg width={22} height={16} style={{ display: 'inline-block', verticalAlign: -3 }}><circle cx={9} cy={8} r={7} fill={FE2} /></svg> Fe²⁺ (ferroso): cruza membranas y es la forma que usa la célula</span>
    </div>
  )
}

/* ═════════════════════════ 1 · Balance de hierro: flujos y compartimentos ═════════════════════════ */

type NodeId = 'dieta' | 'enterocito' | 'perdidas' | 'higado' | 'plasma' | 'macrofagos' | 'medula' | 'eritrocitos'

const NODES: Record<NodeId, { x: number; y: number; label: string; sub: string; c: string; info: ReactNode }> = {
  dieta: { x: 130, y: 62, label: 'Dieta', sub: 'hemo y Fe no hemo', c: 'var(--text-3)',
    info: <>La dieta aporta hierro <b>hemo</b> (carne: hemoglobina y mioglobina) y <b>no hemo</b> (vegetales, sobre todo Fe³⁺). Solo se absorbe una pequeña fracción: lo justo para reponer lo que se pierde.</> },
  enterocito: { x: 130, y: 250, label: 'Duodeno', sub: 'enterocito', c: 'var(--l-mono)',
    info: <>El enterocito del <b>duodeno y del yeyuno proximal</b> es la única «puerta de entrada» regulada: absorbe <b>1–2 mg/día</b>. Si no exporta el hierro, lo guarda en ferritina y lo pierde cuando la célula se descama.</> },
  perdidas: { x: 130, y: 440, label: 'Pérdidas', sub: '1–2 mg/día', c: 'var(--bad)',
    info: <>Descamación de epitelios (intestino, piel), pequeñas hemorragias y, en la mujer, la menstruación. <b>No hay una vía de excreción regulada</b>: el organismo controla el hierro solo en la entrada.</> },
  higado: { x: 470, y: 62, label: 'Hígado', sub: 'depósito: 0,3–1 g', c: FE3,
    info: <>El hepatocito es el principal depósito (ferritina y, si sobra, hemosiderina): de 300 mg a 1 g en condiciones fisiológicas. También es el «centro de control»: fabrica la <b>hepcidina</b>.</> },
  plasma: { x: 470, y: 250, label: 'Plasma', sub: 'transferrina: 3–4 mg', c: 'var(--info)',
    info: <>Solo <b>3–4 mg</b> de hierro circulan unidos a la transferrina, pero por este compartimento pasan unos 25 mg al día: se recambia <b>6–8 veces al día</b>. Es un búfer pequeño con mucho tráfico.</> },
  macrofagos: { x: 470, y: 440, label: 'Macrófagos', sub: 'bazo, hígado, MO', c: 'var(--l-mono)',
    info: <>Los macrófagos fagocitan los eritrocitos viejos (~120 días), degradan el hemo con la hemo oxigenasa y devuelven el hierro al plasma por la ferroportina: <b>20–25 mg/día</b>, unas 10–20 veces lo que se absorbe.</> },
  medula: { x: 810, y: 105, label: 'Médula eritroide', sub: 'eritroblastos (TfR1)', c: 'var(--l-ery)',
    info: <>Los eritroblastos son los mayores consumidores: captan el hierro de la transferrina por el <b>TfR1</b> para fabricar hemo. Cada día se producen ~200 000 millones de eritrocitos, con unos 20 mg de hierro.</> },
  eritrocitos: { x: 810, y: 400, label: 'Eritrocitos', sub: 'hemoglobina: ~2,5 g', c: 'var(--l-ery)',
    info: <>Aquí está la mayor parte del hierro del cuerpo (≈ dos tercios), dentro del hemo de la hemoglobina. Cuando el eritrocito envejece, ese hierro no se pierde: lo recuperan los macrófagos.</> },
}

interface Flow { id: string; d: string; mg: number; label: string; lx: number; ly: number; group: 'entrada' | 'reciclaje' | 'deposito' }
const FLOWS: Flow[] = [
  { id: 'f1', d: 'M130 94 L130 216', mg: 1.5, label: 'absorción 1–2 mg', lx: 138, ly: 160, group: 'entrada' },
  { id: 'f2', d: 'M228 250 L370 250', mg: 1.5, label: 'ferroportina', lx: 236, ly: 240, group: 'entrada' },
  { id: 'f8', d: 'M380 278 Q 270 400 230 430', mg: 1.5, label: 'pérdidas 1–2 mg', lx: 262, ly: 345, group: 'entrada' },
  { id: 'f3', d: 'M570 236 Q 650 120 708 108', mg: 22, label: '20–25 mg', lx: 655, ly: 196, group: 'reciclaje' },
  { id: 'f4', d: 'M810 138 L810 366', mg: 20, label: '~20 mg en Hb nueva', lx: 798, ly: 255, group: 'reciclaje' },
  { id: 'f5', d: 'M708 412 Q 640 444 572 442', mg: 22, label: '20–25 mg', lx: 640, ly: 462, group: 'reciclaje' },
  { id: 'f6', d: 'M470 408 L470 284', mg: 22, label: '20–25 mg', lx: 480, ly: 352, group: 'reciclaje' },
  { id: 'f7a', d: 'M450 216 L450 96', mg: 1, label: '', lx: 0, ly: 0, group: 'deposito' },
  { id: 'f7b', d: 'M490 96 L490 216', mg: 1, label: 'según la necesidad', lx: 500, ly: 160, group: 'deposito' },
]

type Focus = 'todo' | 'entrada' | 'reciclaje'

function FlowsView({ focus, anim, sel, setSel }: { focus: Focus; anim: boolean; sel: NodeId; setSel: (n: NodeId) => void }) {
  const W = 940, H = 500, w = 190, h = 64
  const width = (mg: number) => Math.max(1.6, mg * 0.62) // grosor ∝ mg/día (con mínimo visible)
  const on = (f: Flow) => focus === 'todo' || f.group === focus || (focus === 'entrada' && f.group === 'deposito')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Flujos diarios de hierro entre compartimentos">
      <defs>
        <marker id="if-arr-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={FE3} />
        </marker>
        <marker id="if-arr-l" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="26" markerHeight="26" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={FE3} />
        </marker>
      </defs>
      {FLOWS.map((f) => (
        <g key={f.id} opacity={on(f) ? 1 : 0.18} style={{ transition: 'opacity .3s' }}>
          <path d={f.d} fill="none" stroke={FE3} strokeOpacity={0.55} strokeWidth={width(f.mg)} strokeLinecap="round" markerEnd={`url(#if-arr-${f.mg > 5 ? 'l' : 's'})`} />
          {anim && on(f) &&
            Array.from({ length: Math.max(1, Math.round(f.mg / 3)) }).map((_, i, arr) => (
              <circle key={i} r={f.mg > 5 ? 4.5 : 3.5} fill={FE3} stroke="#fff" strokeWidth={1}>
                <animateMotion dur="3.6s" repeatCount="indefinite" begin={`-${(i * 3.6) / arr.length}s`} path={f.d} />
              </circle>
            ))}
          {f.label && (
            <text x={f.lx} y={f.ly} textAnchor={f.id === 'f4' ? 'end' : 'start'} fontSize={13} fontWeight={650} className="svg-text">{f.label}</text>
          )}
        </g>
      ))}
      {(Object.keys(NODES) as NodeId[]).map((id) => {
        const n = NODES[id]
        const isSel = sel === id
        return (
          <g key={id} onClick={() => setSel(id)} style={{ cursor: 'pointer' }}>
            <rect x={n.x - w / 2} y={n.y - h / 2} width={w} height={h} rx={12} fill="var(--bg-elev)" stroke={n.c} strokeWidth={isSel ? 4 : 2.2} />
            <text x={n.x} y={n.y - 4} textAnchor="middle" fontSize={16} fontWeight={750} className="svg-text">{n.label}</text>
            <text x={n.x} y={n.y + 17} textAnchor="middle" fontSize={12.5} className="svg-muted">{n.sub}</text>
          </g>
        )
      })}
      <text x={W - 12} y={H - 8} textAnchor="end" fontSize={11.5} className="svg-muted">grosor de la flecha ∝ mg de hierro por día (humano adulto)</text>
    </svg>
  )
}

const STOCK = {
  varon: [
    { k: 'Hemoglobina (eritrocitos y eritroblastos)', mg: 2500, c: 'var(--l-ery)' },
    { k: 'Depósitos: ferritina y hemosiderina (hígado, bazo, MO)', mg: 1000, c: FE3 },
    { k: 'Mioglobina y enzimas', mg: 300, c: 'var(--l-mono)' },
  ],
  mujer: [
    { k: 'Hemoglobina (eritrocitos y eritroblastos)', mg: 1750, c: 'var(--l-ery)' },
    { k: 'Depósitos: ferritina y hemosiderina (hígado, bazo, MO)', mg: 300, c: FE3 },
    { k: 'Mioglobina y enzimas', mg: 250, c: 'var(--l-mono)' },
  ],
}

function StockView({ sex }: { sex: 'varon' | 'mujer' }) {
  const rows = STOCK[sex]
  const total = rows.reduce((a, r) => a + r.mg, 0)
  const W = 940, H = 300, x0 = 30, bw = 880
  let acc = 0
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Reparto del hierro corporal">
      <text x={x0} y={36} fontSize={17} fontWeight={750} className="svg-text">
        Hierro total ≈ {(total / 1000).toLocaleString('es', { maximumFractionDigits: 1 })} g ({sex === 'varon' ? 'varón adulto' : 'mujer adulta'})
      </text>
      {rows.map((r) => {
        const x = x0 + (acc / 4000) * bw
        const ww = (r.mg / 4000) * bw
        acc += r.mg
        return (
          <g key={r.k}>
            <rect x={x} y={56} width={ww} height={64} fill={r.c} stroke="var(--bg-elev)" strokeWidth={2} style={{ transition: 'all .4s' }} />
            {ww > 60 && (
              <text x={x + ww / 2} y={95} textAnchor="middle" fontSize={15} fontWeight={800} fill="#fff" {...halo}>
                {Math.round((r.mg / total) * 100)} %
              </text>
            )}
          </g>
        )
      })}
      <rect x={x0} y={56} width={bw} height={64} fill="none" stroke="var(--border-strong)" strokeDasharray="5 4" />
      <text x={x0 + bw} y={138} textAnchor="end" fontSize={11.5} className="svg-muted">escala: 4 g = barra completa</text>
      {rows.map((r, i) => (
        <g key={r.k} transform={`translate(${x0}, ${165 + i * 30})`}>
          <rect width={16} height={16} rx={3} fill={r.c} />
          <text x={26} y={13} fontSize={14} className="svg-text">{r.k}: ≈ {r.mg.toLocaleString('es')} mg ({Math.round((r.mg / total) * 100)} %)</text>
        </g>
      ))}
      <g transform={`translate(${x0}, ${165 + 3 * 30})`}>
        <circle cx={8} cy={8} r={6} fill="var(--info)" />
        <text x={26} y={13} fontSize={14} className="svg-text">Plasma (transferrina): solo 3–4 mg (≈ 0,1 %), aunque por él pasan ~25 mg al día</text>
      </g>
    </svg>
  )
}

export function IronBalance() {
  const [mode, setMode] = useState<'flujos' | 'reservas'>('flujos')
  const [focus, setFocus] = useState<Focus>('todo')
  const [sex, setSex] = useState<'varon' | 'mujer'>('varon')
  const rm = useReducedMotion()
  const [anim, setAnim] = useState(true)
  const [sel, setSel] = useState<NodeId>('plasma')
  const play = anim && !rm
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg">
          <button className={mode === 'flujos' ? 'on' : ''} onClick={() => setMode('flujos')}>Flujos (mg/día)</button>
          <button className={mode === 'reservas' ? 'on' : ''} onClick={() => setMode('reservas')}>Dónde está (g)</button>
        </div>
        {mode === 'flujos' ? (
          <>
            <button className={`btn sm ${focus === 'todo' ? 'on' : ''}`} onClick={() => setFocus('todo')}>Todo</button>
            <button className={`btn sm ${focus === 'entrada' ? 'on' : ''}`} onClick={() => setFocus('entrada')}>Entrada y pérdidas</button>
            <button className={`btn sm ${focus === 'reciclaje' ? 'on' : ''}`} onClick={() => setFocus('reciclaje')}>Reciclaje</button>
            <button className="btn sm" onClick={() => setAnim((a) => !a)} disabled={rm}>{play ? '⏸ Pausar' : '▶ Animar'}</button>
          </>
        ) : (
          <>
            <button className={`btn sm ${sex === 'varon' ? 'on' : ''}`} onClick={() => setSex('varon')}>Varón</button>
            <button className={`btn sm ${sex === 'mujer' ? 'on' : ''}`} onClick={() => setSex('mujer')}>Mujer</button>
          </>
        )}
      </div>
      {mode === 'flujos' ? <FlowsView focus={focus} anim={play} sel={sel} setSel={setSel} /> : <StockView sex={sex} />}
      {mode === 'flujos' ? (
        <p className="small" style={{ marginTop: 8, minHeight: 48 }}>
          <b>{NODES[sel].label}.</b> {NODES[sel].info} <span className="muted">(Haz clic en otro compartimento.)</span>
        </p>
      ) : (
        <p className="small" style={{ marginTop: 8 }}>
          Repartos redondeados y orientativos. La mujer en edad fértil tiene menos hierro total (≈ 2,3 g frente a ≈ 3,8 g) sobre todo porque sus
          <b> depósitos</b> son mucho menores (pérdidas menstruales): la diferencia está en la «cuenta de ahorro», no en la hemoglobina circulante.
        </p>
      )}
    </div>
  )
}

/* ═════════════════════════ 2 · El enterocito duodenal ═════════════════════════ */

type EId = 'dcytb' | 'dmt1' | 'hcp' | 'ho' | 'pool' | 'ferritina' | 'fpn' | 'heph' | 'tf' | 'cp'

interface EStep { t: string; hi: EId[]; text: ReactNode; path?: string; ox?: 2 | 3 }

const E_STEPS: EStep[] = [
  { t: '1 · Fe³⁺ en la luz', hi: ['dcytb'], path: 'M120 22 L196 46', ox: 3,
    text: <>El hierro no hemo de los alimentos llega sobre todo como <b>Fe³⁺</b>, que a pH neutro es casi insoluble y <b>no cruza</b> la membrana. Hay que reducirlo.</> },
  { t: '2 · Dcytb reduce', hi: ['dcytb'], path: 'M200 40 L200 40', ox: 2,
    text: <>La <b>Dcytb</b> (citocromo b duodenal), una ferrirreductasa del borde en cepillo, reduce el <b>Fe³⁺ → Fe²⁺</b> (el ascorbato de la dieta ayuda). El ácido gástrico mantiene el hierro soluble hasta el duodeno.</> },
  { t: '3 · DMT1 introduce Fe²⁺', hi: ['dmt1', 'pool'], path: 'M320 30 L320 120 L410 205', ox: 2,
    text: <>El <b>DMT1</b> (transportador de metales divalentes 1) introduce el <b>Fe²⁺</b> junto con un <b>H⁺</b> (cotransporte; por eso funciona mejor cerca de la superficie ácida del duodeno). Solo transporta la forma divalente.</> },
  { t: '4 · Hierro hemo', hi: ['hcp', 'ho', 'pool'], path: 'M560 26 L560 170 L440 210', ox: 2,
    text: <>El <b>hemo</b> entra entero (se absorbe mejor que el hierro no hemo, aunque su transportador sigue en discusión: el «HCP1» resultó ser sobre todo el transportador de folato PCFT). Dentro, la <b>hemo oxigenasa</b> abre el anillo y libera <b>Fe²⁺</b> + biliverdina + CO.</> },
  { t: '5 · Guardar o exportar', hi: ['pool', 'ferritina'], path: 'M400 220 L250 280', ox: 3,
    text: <>El Fe²⁺ citosólico tiene dos destinos. Si el organismo no lo necesita, se oxida y se guarda como <b>Fe³⁺ en la ferritina</b> del enterocito; ese hierro se pierde cuando la célula se descama al final de su corta vida. Si hace falta, se exporta.</> },
  { t: '6 · Ferroportina', hi: ['pool', 'fpn'], path: 'M410 225 L450 330 L450 400', ox: 2,
    text: <>La <b>ferroportina</b> de la membrana basolateral es el <b>único exportador</b> de hierro conocido: saca el <b>Fe²⁺</b> de la célula hacia el intersticio y la sangre.</> },
  { t: '7 · Hefestina → transferrina', hi: ['heph', 'tf', 'cp'], path: 'M455 395 L560 400 L650 432', ox: 3,
    text: <>La <b>hefestina</b> (ferroxidasa con cobre, unida a la membrana) oxida <b>Fe²⁺ → Fe³⁺</b>, la única forma que acepta la <b>transferrina</b> (2 Fe³⁺ por molécula). En los macrófagos y los hepatocitos, esa oxidación la hace la <b>ceruloplasmina</b> del plasma.</> },
]

function MemProt({ x, y, label, c, on, dashed }: { x: number; y: number; label: string; c: string; on: boolean; dashed?: boolean }) {
  return (
    <g opacity={on ? 1 : 0.4} style={{ transition: 'opacity .3s' }}>
      <rect x={x - 20} y={y - 22} width={40} height={44} rx={10} fill={c} stroke={on ? 'var(--text)' : 'none'} strokeWidth={2} strokeDasharray={dashed ? '4 3' : undefined} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={11} fontWeight={800} fill="#fff" {...halo}>{label}</text>
    </g>
  )
}

export function EnterocyteIron() {
  const [i, setI] = useState(0)
  const [hep, setHep] = useState(false)
  const s = E_STEPS[i]
  const on = (id: EId) => s.hi.includes(id)
  const W = 920, H = 480
  const fpnGone = hep
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {E_STEPS.map((st, k) => (
          <button key={st.t} className={`btn sm ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>{st.t}</button>
        ))}
        <label className="check" style={{ marginLeft: 6 }}>
          <input type="checkbox" checked={hep} onChange={(e) => setHep(e.target.checked)} /> Hepcidina alta
        </label>
      </div>
      <OxLegend />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Absorción de hierro en el enterocito duodenal">
        {/* luz */}
        <rect x={0} y={0} width={W} height={62} fill="var(--bg-sunken)" />
        <text x={W - 12} y={22} textAnchor="end" fontSize={13} fontWeight={700} className="svg-muted">LUZ DEL DUODENO / YEYUNO PROXIMAL</text>
        {/* célula */}
        <rect x={110} y={80} width={700} height={290} rx={18} fill="var(--bg-elev)" stroke="var(--border-strong)" strokeWidth={2.5} />
        {Array.from({ length: 34 }).map((_, k) => (
          <rect key={k} x={118 + k * 20.3} y={64} width={10} height={20} rx={5} fill="var(--bg-elev)" stroke="var(--border-strong)" strokeWidth={1.5} />
        ))}
        <text x={800} y={118} textAnchor="end" fontSize={12} className="svg-muted">borde en cepillo (apical)</text>
        <text x={124} y={362} fontSize={12} className="svg-muted">membrana basolateral</text>
        <ellipse cx={720} cy={250} rx={58} ry={42} fill="var(--cyto-pale)" stroke="var(--nucleus-light)" strokeWidth={2} />
        <text x={720} y={255} textAnchor="middle" fontSize={12} className="svg-muted">núcleo</text>
        {/* capilar */}
        <rect x={0} y={405} width={W} height={75} fill="var(--acido-soft)" />
        <text x={12} y={470} fontSize={13} fontWeight={700} className="svg-muted">CAPILAR (plasma)</text>

        {/* proteínas apicales */}
        <MemProt x={200} y={80} label="Dcytb" c="#2f6fb7" on={on('dcytb')} />
        <MemProt x={320} y={80} label="DMT1" c="#6d4bc4" on={on('dmt1')} />
        <MemProt x={560} y={80} label="hemo?" c="#8a6a2a" on={on('hcp')} dashed />
        <text x={320} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill="#6d4bc4" opacity={on('dmt1') ? 1 : 0.4}>H⁺ →</text>
        {/* hemo en la luz */}
        <g opacity={on('hcp') ? 1 : 0.4}>
          <rect x={590} y={14} width={44} height={26} rx={6} fill="var(--l-ery)" />
          <text x={612} y={32} textAnchor="middle" fontSize={12} fontWeight={800} fill="#fff" {...halo}>hemo</text>
        </g>
        {/* hemo oxigenasa */}
        <g opacity={on('ho') ? 1 : 0.4}>
          <rect x={490} y={150} width={140} height={40} rx={10} fill="var(--bg-elev)" stroke="var(--l-ery)" strokeWidth={2.2} />
          <text x={560} y={168} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">hemo oxigenasa</text>
          <text x={560} y={183} textAnchor="middle" fontSize={11} className="svg-muted">→ Fe²⁺ + biliverdina + CO</text>
        </g>
        {/* pool citosólico */}
        <g opacity={on('pool') ? 1 : 0.45}>
          <ellipse cx={420} cy={215} rx={62} ry={32} fill="none" stroke={FE2} strokeWidth={2} strokeDasharray="5 4" />
          <text x={420} y={262} textAnchor="middle" fontSize={12} className="svg-muted">Fe²⁺ citosólico</text>
          <Ion x={400} y={212} ox={2} r={11} />
          <Ion x={440} y={220} ox={2} r={11} />
        </g>
        {/* ferritina */}
        <g opacity={on('ferritina') || hep ? 1 : 0.45}>
          <circle cx={240} cy={285} r={34} fill="none" stroke={FE3} strokeWidth={5} strokeDasharray="7 3" />
          {[[-12, -8], [8, -12], [12, 8], [-8, 12], [0, 0]].map(([dx, dy], k) => (
            <circle key={k} cx={240 + dx} cy={285 + dy} r={5} fill={FE3} />
          ))}
          <text x={240} y={338} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-text">ferritina (Fe³⁺)</text>
        </g>
        {/* ferroportina y hefestina */}
        <g opacity={fpnGone ? 0.25 : 1}>
          <MemProt x={450} y={370} label="FPN" c="#b3263e" on={on('fpn')} />
        </g>
        <MemProt x={560} y={370} label="Heph" c="#16806e" on={on('heph')} />
        <text x={560} y={340} textAnchor="middle" fontSize={11} className="svg-muted">Cu</text>
        <text x={450} y={340} textAnchor="middle" fontSize={11} className="svg-muted">ferroportina</text>
        {/* transferrina */}
        <g opacity={on('tf') ? 1 : 0.5}>
          <ellipse cx={646} cy={432} rx={26} ry={18} fill="var(--bg-elev)" stroke="var(--info)" strokeWidth={2.2} />
          <ellipse cx={696} cy={432} rx={26} ry={18} fill="var(--bg-elev)" stroke="var(--info)" strokeWidth={2.2} />
          <Ion x={646} y={432} ox={3} r={10} />
          <Ion x={696} y={432} ox={3} r={10} />
          <text x={671} y={402} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--info)">transferrina (2 Fe³⁺)</text>
        </g>
        <g opacity={on('cp') ? 1 : 0.45}>
          <rect x={760} y={418} width={150} height={30} rx={8} fill="var(--bg-elev)" stroke="#2f6fb7" strokeWidth={1.8} />
          <text x={835} y={438} textAnchor="middle" fontSize={12} fontWeight={650} className="svg-text">ceruloplasmina (Cu)</text>
        </g>
        {/* hepcidina */}
        {hep && (
          <g>
            <path d="M380 440 q10 -14 20 0 q10 14 20 0 q10 -14 20 0" fill="none" stroke="var(--analogy)" strokeWidth={5} strokeLinecap="round" />
            <text x={410} y={470} textAnchor="middle" fontSize={12.5} fontWeight={750} fill="var(--analogy)">hepcidina</text>
            <line x1={432} y1={430} x2={446} y2={398} stroke="var(--analogy)" strokeWidth={2.5} />
            <text x={470} y={355 - 22} fontSize={20} fontWeight={900} fill="var(--bad)">✕</text>
          </g>
        )}
        {/* ion en movimiento */}
        {s.path && !(hep && i >= 5) && (
          <g key={`${i}-${hep}`}>
            <circle r={12} fill={s.ox === 3 ? FE3 : FE2} stroke="#fff" strokeWidth={2}>
              <animateMotion dur="2.4s" repeatCount="indefinite" path={s.path} />
            </circle>
          </g>
        )}
        {i === 1 && (
          <g>
            <Ion x={140} y={30} ox={3} r={12} />
            <text x={170} y={35} fontSize={16} fontWeight={800} className="svg-text">+ e⁻ →</text>
            <Ion x={240} y={30} ox={2} r={12} />
          </g>
        )}
      </svg>
      <p className="small" style={{ marginTop: 6, minHeight: 60 }}>
        {s.text}
        {hep && (
          <> <b style={{ color: 'var(--analogy)' }}>Con hepcidina alta</b>, la ferroportina se internaliza y se degrada: el hierro queda atrapado en la ferritina del enterocito y se pierde con la descamación. La absorción cae aunque la dieta sea rica en hierro.</>
        )}
      </p>
      <div className="btn-row">
        <button className="btn sm" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0}>← Anterior</button>
        <button className="btn sm primary" onClick={() => setI((k) => Math.min(E_STEPS.length - 1, k + 1))} disabled={i === E_STEPS.length - 1}>Siguiente →</button>
      </div>
    </div>
  )
}

/* ═════════════════════════ 3 · Ciclo de la transferrina y el TfR1 ═════════════════════════ */

const TF_STEPS: { t: string; text: ReactNode }[] = [
  { t: 'Unión', text: <>La <b>holotransferrina</b> (2 Fe³⁺) se une al <b>TfR1</b> de la superficie del eritroblasto a pH 7,4. A pH neutro el receptor prefiere la transferrina cargada de hierro.</> },
  { t: 'Endocitosis', text: <>El complejo se internaliza en una vesícula recubierta de <b>clatrina</b> (endocitosis mediada por receptor).</> },
  { t: 'Acidificación', text: <>Una <b>bomba de H⁺</b> (ATPasa vacuolar) acidifica el endosoma (pH ≈ 5,5). El ácido cambia la conformación de la transferrina y esta <b>suelta los Fe³⁺</b>.</> },
  { t: 'STEAP3 + DMT1', text: <>La <b>STEAP3</b>, la <b>ferrirreductasa</b> del endosoma, reduce <b>Fe³⁺ → Fe²⁺</b>; el <b>DMT1</b> lo pasa al citosol. Es la misma pareja «reductasa + DMT1» del enterocito, ahora en un endosoma.</> },
  { t: 'Mitocondria', text: <>En el eritroblasto, casi todo el Fe²⁺ va directo a la <b>mitocondria</b> (importador <b>mitoferrina 1</b>), donde la <b>ferroquelatasa</b> lo inserta en la protoporfirina IX para formar el <b>hemo</b>. Lo que sobra se guarda en ferritina.</> },
  { t: 'Reciclaje', text: <>La <b>apotransferrina</b> (sin hierro) sigue unida al TfR1 a pH ácido y vuelve con él a la superficie. A pH 7,4 se suelta y queda libre para cargar más hierro: ni el receptor ni la transferrina se gastan.</> },
]

export function TransferrinCycle() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(false)
  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setI((v) => (v + 1) % TF_STEPS.length), 2600)
    return () => clearInterval(t)
  }, [auto])
  const W = 920, H = 400, my = 110
  const op = (k: number) => (i === k ? 1 : 0.28)
  const TfHolo = ({ x, y, loaded }: { x: number; y: number; loaded: boolean }) => (
    <g>
      <ellipse cx={x - 16} cy={y} rx={18} ry={14} fill="var(--bg-elev)" stroke="var(--info)" strokeWidth={2} />
      <ellipse cx={x + 16} cy={y} rx={18} ry={14} fill="var(--bg-elev)" stroke="var(--info)" strokeWidth={2} />
      {loaded && <><Ion x={x - 16} y={y} ox={3} r={9} /><Ion x={x + 16} y={y} ox={3} r={9} /></>}
    </g>
  )
  const Receptor = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x - 14} y={y - 4} width={9} height={30} rx={4} fill="var(--l-ery)" />
      <rect x={x + 5} y={y - 4} width={9} height={30} rx={4} fill="var(--l-ery)" />
    </g>
  )
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {TF_STEPS.map((s, k) => (
          <button key={s.t} className={`btn sm ${k === i ? 'on' : ''}`} onClick={() => { setAuto(false); setI(k) }}>{k + 1} · {s.t}</button>
        ))}
        <button className="btn sm" onClick={() => setAuto((a) => !a)}>{auto ? '⏸ Pausar' : '▶ Reproducir'}</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Ciclo endocítico de la transferrina y el receptor de transferrina 1">
        <defs>
          <marker id="tf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
          </marker>
        </defs>
        <text x={14} y={24} fontSize={13} fontWeight={700} className="svg-muted">PLASMA (pH 7,4)</text>
        <text x={14} y={my + 34} fontSize={13} fontWeight={700} className="svg-muted">CITOSOL DEL ERITROBLASTO</text>
        <path d={`M0 ${my} L250 ${my} Q 285 ${my} 285 ${my + 30} Q 285 ${my + 58} 320 ${my + 58} Q 355 ${my + 58} 355 ${my + 30} Q 355 ${my} 390 ${my} L${W} ${my}`} fill="none" stroke="var(--border-strong)" strokeWidth={5} />

        {/* 1: unión */}
        <g opacity={op(0)} style={{ transition: 'opacity .3s' }}>
          <Receptor x={120} y={my - 26} />
          <TfHolo x={120} y={my - 48} loaded />
          <text x={120} y={my + 22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--l-ery)">TfR1</text>
        </g>
        {/* 2: endocitosis (fosa con clatrina) */}
        <g opacity={op(1)} style={{ transition: 'opacity .3s' }}>
          {Array.from({ length: 7 }).map((_, k) => (
            <path key={k} d={`M${290 + k * 10} ${my + 62} l-4 8 l8 0 z`} fill="var(--l-gran)" />
          ))}
          <TfHolo x={320} y={my + 30} loaded />
          <text x={320} y={my + 92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--l-gran)">clatrina</text>
        </g>
        {/* 3-4: endosoma */}
        <g opacity={i === 2 || i === 3 ? 1 : 0.28} style={{ transition: 'opacity .3s' }}>
          <circle cx={500} cy={260} r={78} fill="var(--bg-sunken)" stroke="var(--text-2)" strokeWidth={3} />
          <text x={500} y={205} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">endosoma (pH ≈ 5,5)</text>
          <TfHolo x={500} y={250} loaded={false} />
          <Ion x={470} y={292} ox={3} r={11} />
          <Ion x={530} y={292} ox={3} r={11} />
          <rect x={410} y={244} width={22} height={30} rx={5} fill="var(--warn)" />
          <text x={404} y={238} textAnchor="end" fontSize={12} fontWeight={700} fill="var(--warn)">H⁺-ATPasa</text>
          <text x={442} y={265} fontSize={13} fontWeight={800} fill="var(--warn)">H⁺</text>
          <g opacity={i === 3 ? 1 : 0.35}>
            <rect x={552} y={300} width={44} height={24} rx={6} fill="#2f6fb7" />
            <text x={574} y={316} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#fff" {...halo}>STEAP3</text>
            <rect x={566} y={214} width={36} height={24} rx={6} fill="#6d4bc4" />
            <text x={584} y={230} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#fff" {...halo}>DMT1</text>
            <Ion x={632} y={222} ox={2} r={11} />
          </g>
        </g>
        {/* 5: mitocondria */}
        <g opacity={op(4)} style={{ transition: 'opacity .3s' }}>
          <ellipse cx={790} cy={250} rx={100} ry={56} fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth={2.5} />
          <path d="M710 250 q15 -30 30 0 q15 30 30 0 q15 -30 30 0 q15 30 30 0 q15 -30 30 0" fill="none" stroke="var(--warn)" strokeWidth={1.6} />
          <text x={790} y={180} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">mitocondria</text>
          <text x={800} y={276} textAnchor="middle" fontSize={11.5} className="svg-text">ferroquelatasa:</text>
          <text x={800} y={290} textAnchor="middle" fontSize={11.5} className="svg-text">Fe²⁺ + protoporfirina IX</text>
          <text x={800} y={326} textAnchor="middle" fontSize={13} fontWeight={800} fill="var(--l-ery)">→ HEMO</text>
          <rect x={676} y={236} width={20} height={28} rx={5} fill="var(--l-gran)" />
          <text x={686} y={226} textAnchor="middle" fontSize={11} className="svg-muted">mitoferrina 1</text>
          <circle cx={640} cy={350} r={20} fill="none" stroke={FE3} strokeWidth={4} strokeDasharray="5 3" />
          <text x={668} y={366} fontSize={11.5} className="svg-muted">ferritina (si sobra)</text>
        </g>
        {/* 6: reciclaje */}
        <g opacity={op(5)} style={{ transition: 'opacity .3s' }}>
          <circle cx={220} cy={230} r={24} fill="var(--bg-sunken)" stroke="var(--text-2)" strokeWidth={2} />
          <TfHolo x={220} y={230} loaded={false} />
          <path d="M240 210 Q 260 160 236 122" fill="none" stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#tf-arr)" />
          <TfHolo x={200} y={58} loaded={false} />
          <text x={200} y={34} textAnchor="middle" fontSize={12} className="svg-muted">apo-Tf liberada</text>
        </g>
        {/* flechas del ciclo */}
        <path d="M160 70 Q 230 40 290 100" fill="none" stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#tf-arr)" opacity={0.6} />
        <path d="M350 180 Q 380 230 418 245" fill="none" stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#tf-arr)" opacity={0.6} />
        <path d="M646 222 L686 236" fill="none" stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#tf-arr)" opacity={0.6} />
        <path d="M424 290 Q 320 330 246 248" fill="none" stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#tf-arr)" opacity={0.6} />
      </svg>
      <p className="small" style={{ marginTop: 6, minHeight: 48 }}><b>{i + 1} · {TF_STEPS[i].t}.</b> {TF_STEPS[i].text}</p>
    </div>
  )
}

/* ═════════════════════════ 4 · Hepcidina: un controlador por realimentación ═════════════════════════ */

interface HepIn { stores: number; sat: number; ery: number; hyp: number; il6: number }
const HEP_PRESETS: { k: string; v: HepIn }[] = [
  { k: 'Equilibrio', v: { stores: 50, sat: 30, ery: 20, hyp: 0, il6: 0 } },
  { k: 'Exceso de hierro', v: { stores: 90, sat: 60, ery: 20, hyp: 0, il6: 0 } },
  { k: 'Pérdida de sangre (EPO ↑)', v: { stores: 40, sat: 22, ery: 85, hyp: 30, il6: 0 } },
  { k: 'Altura (hipoxia)', v: { stores: 50, sat: 28, ery: 45, hyp: 80, il6: 0 } },
  { k: 'Inflamación (IL-6)', v: { stores: 55, sat: 30, ery: 20, hyp: 0, il6: 85 } },
]

function hepModel(v: HepIn) {
  // Modelo cualitativo (sin unidades): señales que suben (+) y bajan (−) la transcripción de la hepcidina.
  const eryEff = Math.min(100, v.ery + 0.6 * v.hyp) // la hipoxia actúa sobre todo vía EPO → eritroferrona
  const z = 1.3 * ((v.stores - 50) / 50) + 1.0 * ((v.sat - 30) / 30) - 1.8 * ((eryEff - 20) / 80) - 0.4 * (v.hyp / 100) + 2.0 * (v.il6 / 100)
  const hep = 1 / (1 + Math.exp(-1.6 * z)) // 0..1, 0,5 en equilibrio
  const fpn = (1 - 0.9 * hep) / (1 - 0.9 * 0.5) // ferroportina relativa al equilibrio
  return { z, hep, fpn, eryEff, abs: 1.5 * fpn, mac: 22 * fpn }
}

export function HepcidinControl() {
  const [v, setV] = useState<HepIn>(HEP_PRESETS[0].v)
  const m = useMemo(() => hepModel(v), [v])
  const set = (k: keyof HepIn) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: +e.target.value })
  const W = 920, H = 380
  const sig = (x: number) => Math.max(0.25, Math.min(1, x))
  const sensors = [
    { y: 34, t: 'Reservas hepáticas', s: 'BMP6 → BMPR + HJV → SMAD', val: v.stores / 100, sign: '+', c: FE3 },
    { y: 104, t: 'Saturación de transferrina', s: 'holo-Tf → HFE / TfR2', val: v.sat / 80, sign: '+', c: 'var(--info)' },
    { y: 174, t: 'Eritropoyesis (EPO)', s: 'eritroblasto → eritroferrona', val: m.eryEff / 100, sign: '−', c: 'var(--l-ery)' },
    { y: 244, t: 'Hipoxia', s: 'sobre todo vía EPO → ERFE', val: v.hyp / 100, sign: '−', c: 'var(--warn)' },
    { y: 314, t: 'Inflamación', s: 'IL-6 → JAK–STAT3', val: v.il6 / 100, sign: '+', c: 'var(--analogy)' },
  ]
  const bar = (x: number, y: number, frac: number, c: string, label: string) => (
    <g>
      <rect x={x} y={y} width={150} height={14} rx={7} fill="var(--bg-sunken)" stroke="var(--border)" />
      <rect x={x} y={y} width={150 * Math.max(0.02, Math.min(1, frac))} height={14} rx={7} fill={c} style={{ transition: 'width .3s' }} />
      <text x={x} y={y - 5} fontSize={11.5} className="svg-muted">{label}</text>
    </g>
  )
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {HEP_PRESETS.map((p) => (
          <button key={p.k} className={`btn sm ${JSON.stringify(p.v) === JSON.stringify(v) ? 'on' : ''}`} onClick={() => setV(p.v)}>{p.k}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Lazo de control de la hepcidina">
        <defs>
          <marker id="hp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
          </marker>
        </defs>
        {sensors.map((s) => (
          <g key={s.t} opacity={Math.max(0.5, sig(s.val + 0.15))} style={{ transition: 'opacity .3s' }}>
            <rect x={10} y={s.y} width={240} height={54} rx={10} fill="var(--bg-elev)" stroke={s.c} strokeWidth={2.2} />
            <text x={22} y={s.y + 22} fontSize={14} fontWeight={700} className="svg-text">{s.t}</text>
            <text x={22} y={s.y + 41} fontSize={11.5} className="svg-muted">{s.s}</text>
            <line x1={250} y1={s.y + 27} x2={352} y2={190} stroke={s.c} strokeWidth={1.5 + 4 * s.val} opacity={0.7} />
            <circle cx={268} cy={s.y + 27 + ((190 - s.y - 27) * 18) / 102} r={10} fill={s.sign === '+' ? 'var(--ok)' : 'var(--bad)'} />
            <text x={268} y={s.y + 31 + ((190 - s.y - 27) * 18) / 102} textAnchor="middle" fontSize={14} fontWeight={900} fill="#fff">{s.sign}</text>
          </g>
        ))}
        {/* hepatocito: sumador */}
        <rect x={330} y={130} width={150} height={120} rx={14} fill="var(--bg-elev)" stroke="var(--l-gran)" strokeWidth={2.4} />
        <text x={405} y={150} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">hepatocito</text>
        <circle cx={372} cy={190} r={20} fill="var(--bg-sunken)" stroke="var(--text-2)" strokeWidth={2} />
        <text x={372} y={197} textAnchor="middle" fontSize={20} fontWeight={800} className="svg-text">Σ</text>
        <text x={430} y={186} textAnchor="middle" fontSize={11.5} className="svg-muted">gen</text>
        <text x={430} y={200} textAnchor="middle" fontSize={11.5} className="svg-muted">HAMP</text>
        <text x={405} y={236} textAnchor="middle" fontSize={11} className="svg-muted">«controlador»</text>
        {/* hepcidina */}
        <line x1={480} y1={190} x2={540} y2={190} stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#hp-arr)" />
        <rect x={545} y={150} width={150} height={80} rx={12} fill="var(--analogy-soft)" stroke="var(--analogy)" strokeWidth={2.4} />
        <text x={620} y={176} textAnchor="middle" fontSize={15} fontWeight={800} fill="var(--analogy)">HEPCIDINA</text>
        {bar(557, 200, m.hep, 'var(--analogy)', '')}
        {/* ferroportina */}
        <line x1={695} y1={190} x2={738} y2={190} stroke="var(--bad)" strokeWidth={2.4} />
        <line x1={738} y1={176} x2={738} y2={204} stroke="var(--bad)" strokeWidth={3.5} />
        <text x={716} y={180} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--bad)">degrada</text>
        <rect x={744} y={130} width={168} height={120} rx={12} fill="var(--bg-elev)" stroke="#b3263e" strokeWidth={2.4} />
        <text x={828} y={150} textAnchor="middle" fontSize={14} fontWeight={750} className="svg-text">ferroportina</text>
        <text x={828} y={166} textAnchor="middle" fontSize={11} className="svg-muted">enterocito · macrófago</text>
        {bar(752, 194, m.fpn / 1.8, '#b3263e', `${Math.round(m.fpn * 100)} % del equilibrio`)}
        <text x={828} y={232} textAnchor="middle" fontSize={11.5} className="svg-text">absorción ≈ {m.abs.toFixed(1)} mg/d</text>
        <text x={828} y={246} textAnchor="middle" fontSize={11.5} className="svg-text">macrófagos ≈ {Math.round(m.mac)} mg/d</text>
        {/* planta: hierro plasmático */}
        <line x1={828} y1={250} x2={828} y2={292} stroke="var(--text-2)" strokeWidth={2} markerEnd="url(#hp-arr)" />
        <rect x={700} y={296} width={212} height={56} rx={12} fill="var(--info-soft)" stroke="var(--info)" strokeWidth={2.2} />
        <text x={806} y={318} textAnchor="middle" fontSize={14} fontWeight={750} className="svg-text">Fe plasmático (Tf)</text>
        <text x={806} y={338} textAnchor="middle" fontSize={12} className="svg-text">
          {m.fpn > 1.15 ? '↑ entra más hierro' : m.fpn < 0.85 ? '↓ entra menos hierro' : '≈ estable'}
        </text>
        {/* realimentación */}
        <path d="M700 330 L 290 372 Q 262 374 254 356" fill="none" stroke="var(--info)" strokeWidth={2} strokeDasharray="6 5" markerEnd="url(#hp-arr)" />
        <text x={490} y={328} textAnchor="middle" fontSize={12} fontWeight={650} fill="var(--info)">realimentación negativa: el hierro vuelve a los sensores</text>
      </svg>
      <div style={{ marginTop: 8 }}>
        <div className="range-row"><span>Reservas hepáticas</span><input type="range" min={0} max={100} value={v.stores} onChange={set('stores')} aria-label="Reservas hepáticas de hierro" /><output>{v.stores}</output></div>
        <div className="range-row"><span>Saturación de Tf</span><input type="range" min={5} max={80} value={v.sat} onChange={set('sat')} aria-label="Saturación de transferrina" /><output>{v.sat} %</output></div>
        <div className="range-row"><span>Eritropoyesis (EPO)</span><input type="range" min={0} max={100} value={v.ery} onChange={set('ery')} aria-label="Actividad eritropoyética" /><output>{v.ery}</output></div>
        <div className="range-row"><span>Hipoxia</span><input type="range" min={0} max={100} value={v.hyp} onChange={set('hyp')} aria-label="Hipoxia" /><output>{v.hyp}</output></div>
        <div className="range-row"><span>Inflamación (IL-6)</span><input type="range" min={0} max={100} value={v.il6} onChange={set('il6')} aria-label="Inflamación" /><output>{v.il6}</output></div>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Modelo cualitativo (sin unidades reales salvo la saturación): sirve para ver el <b>signo</b> de cada señal. Cuando dos señales chocan
        (p. ej., eritropoyesis intensa + inflamación), el resultado depende de su fuerza relativa.
      </p>
    </div>
  )
}

/* ═════════════════════════ 5 · Interruptor IRP/IRE ═════════════════════════ */

const IRE_ROWS: { name: string; prot: string; where: '5' | '3'; role: string }[] = [
  { name: 'Ferritina (H y L)', prot: 'almacén', where: '5', role: 'guardar hierro' },
  { name: 'ALAS2', prot: 'hemo', where: '5', role: 'enzima del hemo' },
  { name: 'Ferroportina', prot: 'exportar', where: '5', role: 'exportar hierro' },
  { name: 'TfR1', prot: 'captar', where: '3', role: 'captar hierro' },
]

export function IrpSwitch() {
  const [low, setLow] = useState(true)
  const W = 920, H = 500
  const x0 = 250, cds0 = 360, cds1 = 610, x1 = 790
  const Loop = ({ x, y, bound }: { x: number; y: number; bound: boolean }) => (
    <g>
      <path d={`M${x - 8} ${y} L${x - 8} ${y - 26} Q ${x} ${y - 40} ${x + 8} ${y - 26} L${x + 8} ${y}`} fill="none" stroke="var(--text-2)" strokeWidth={2.4} />
      {bound && (
        <g>
          <ellipse cx={x} cy={y - 30} rx={20} ry={15} fill="var(--analogy)" opacity={0.92} />
          <text x={x} y={y - 26} textAnchor="middle" fontSize={11} fontWeight={800} fill="#fff" {...halo}>IRP</text>
        </g>
      )}
    </g>
  )
  const Ribo = ({ x, y, blocked, small }: { x: number; y: number; blocked?: boolean; small?: boolean }) => {
    const k = small ? 0.62 : 1
    return (
      <g>
        <ellipse cx={x} cy={y - 14 * k} rx={20 * k} ry={11 * k} fill="var(--baso)" opacity={0.85} />
        <ellipse cx={x} cy={y + 6 * k} rx={26 * k} ry={13 * k} fill="var(--baso)" opacity={0.85} />
        {blocked && <text x={x + 22} y={y + 6} fontSize={18} fontWeight={900} fill="var(--bad)">✕</text>}
      </g>
    )
  }
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={low ? 'on' : ''} onClick={() => setLow(true)}>Hierro celular BAJO</button>
          <button className={!low ? 'on' : ''} onClick={() => setLow(false)}>Hierro celular ALTO</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Regulación IRP/IRE de cuatro ARNm">
        <text x={x0} y={22} fontSize={12} className="svg-muted">5′ cap</text>
        <text x={cds0 + (cds1 - cds0) / 2} y={22} textAnchor="middle" fontSize={12} className="svg-muted">región codificante</text>
        <text x={x1} y={22} textAnchor="end" fontSize={12} className="svg-muted">3′ poli-A</text>
        <text x={W - 10} y={22} textAnchor="end" fontSize={12} fontWeight={700} className="svg-muted">proteína</text>
        {IRE_ROWS.map((r, k) => {
          const y = 100 + k * 94
          const five = r.where === '5'
          const degraded = !five && !low // TfR1 con hierro alto: el ARNm se corta
          const translated = five ? !low : low
          const out = five ? (low ? 0.15 : 0.95) : low ? 0.95 : 0.15
          return (
            <g key={r.name}>
              <text x={10} y={y - 6} fontSize={15} fontWeight={750} className="svg-text">{r.name}</text>
              <text x={10} y={y + 12} fontSize={12} className="svg-muted">IRE en {five ? '5′ UTR' : '3′ UTR (varios)'} · {r.role}</text>
              <g opacity={degraded ? 0.35 : 1} style={{ transition: 'opacity .4s' }}>
                <line x1={x0} y1={y} x2={x1} y2={y} stroke="var(--text-2)" strokeWidth={3} strokeDasharray={degraded ? '10 8' : undefined} />
                <circle cx={x0} cy={y} r={7} fill="var(--text-2)" />
                <rect x={cds0} y={y - 9} width={cds1 - cds0} height={18} rx={4} fill="var(--bg-sunken)" stroke="var(--text-2)" strokeWidth={1.5} />
                <text x={x1 - 4} y={y + 18} textAnchor="end" fontSize={11} className="svg-muted">AAAA</text>
              </g>
              {five ? <Loop x={305} y={y} bound={low} /> : [650, 690, 730].map((lx) => <Loop key={lx} x={lx} y={y} bound={low} />)}
              {/* ribosoma */}
              {translated ? <Ribo x={cds0 + 80 + (k % 2) * 60} y={y} /> : five ? <Ribo x={262} y={y + 30} blocked small /> : null}
              {translated && (
                <path d={`M${cds0 + 80 + (k % 2) * 60} ${y - 24} q 10 -14 20 -6 q 10 8 22 -4`} fill="none" stroke="var(--l-gran)" strokeWidth={2.5} />
              )}
              {degraded && (
                <text x={700} y={y + 34} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--bad)">✂ endonucleasa: ARNm degradado</text>
              )}
              {!five && low && (
                <text x={690} y={y + 34} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--ok)">IRP protege el ARNm → estable</text>
              )}
              {five && low && (
                <text x={310} y={y + 36} fontSize={12} fontWeight={700} fill="var(--bad)">IRP bloquea la entrada del ribosoma</text>
              )}
              {/* salida */}
              <rect x={806} y={y - 10} width={100} height={20} rx={10} fill="var(--bg-sunken)" stroke="var(--border)" />
              <rect x={806} y={y - 10} width={100 * out} height={20} rx={10} fill={translated ? 'var(--ok)' : 'var(--bad)'} style={{ transition: 'width .4s' }} />
              <text x={856} y={y + 26} textAnchor="middle" fontSize={12} fontWeight={750} fill={translated ? 'var(--ok)' : 'var(--bad)'}>{translated ? '↑ más' : '↓ menos'}</text>
            </g>
          )
        })}
        <rect x={10} y={H - 50} width={W - 20} height={40} rx={10} fill={low ? 'var(--analogy-soft)' : 'var(--warn-soft)'} />
        <text x={W / 2} y={H - 25} textAnchor="middle" fontSize={13} fontWeight={650} className="svg-text">
          {low
            ? 'Hierro bajo: IRP1 sin su centro Fe–S e IRP2 estable se unen a los IRE → la célula capta más y guarda/exporta menos.'
            : 'Hierro alto: IRP1 recupera su centro [4Fe–4S] (es aconitasa) e IRP2 se degrada (FBXL5) → IRE libres.'}
        </text>
      </svg>
    </div>
  )
}
