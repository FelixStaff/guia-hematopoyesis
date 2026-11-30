// Diagramas del módulo «Hemoglobina» (num 13).
// Fuentes: Fujiwara y Harigae 2015 (síntesis del hemo, ALAS2/IRE, HRI); Hardison 2025 y Sankaran y Orkin 2013 (genes de globina,
// LCR, BCL11A y ZBTB7A/LRF); Jakubowski (LibreTexts) y StatPearls (cooperatividad, Hill, Bohr, 2,3-BPG).
// Las curvas de expresión de globinas y los coeficientes de desplazamiento de la P50 son ESQUEMÁTICOS (se indica en cada diagrama).

import { useState, type ReactNode } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
   1 · Estructura: tetrámero α2β2, hemo, histidinas proximal y distal, estados T y R
   ═══════════════════════════════════════════════════════════════════════════ */

const SUBS = [
  { k: 'a1', label: 'α₁', chain: 'α', x: 150, y: 110 },
  { k: 'b1', label: 'β₁', chain: 'β', x: 270, y: 110 },
  { k: 'b2', label: 'β₂', chain: 'β', x: 150, y: 235 },
  { k: 'a2', label: 'α₂', chain: 'α', x: 270, y: 235 },
]
// orden de oxigenación usado en el esquema
const O2_ORDER = ['a1', 'b1', 'a2', 'b2']

export function HbStructure() {
  const [n, setN] = useState(0) // n.º de O₂ unidos
  const [bpg, setBpg] = useState(true)
  const state: 'T' | 'R' | 'TR' = n <= 1 ? 'T' : n >= 3 ? 'R' : 'TR'
  const isR = state === 'R'
  const bound = new Set(O2_ORDER.slice(0, n))
  // en R el dímero α2β2 gira respecto de α1β1 y la cavidad central se estrecha
  const rot = isR ? 12 : state === 'TR' ? 6 : 0
  const gap = isR ? 0 : state === 'TR' ? 6 : 12
  const hemeBound = bound.has('a1')
  const feDy = hemeBound ? 0 : -9 // en desoxi el Fe queda ~0,4 Å fuera del plano (exagerado en el dibujo)
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <span className="small">O₂ unidos:</span>
        <div className="seg">
          {[0, 1, 2, 3, 4].map((v) => <button key={v} className={n === v ? 'on' : ''} onClick={() => setN(v)}>{v}</button>)}
        </div>
        <label className="small" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <input type="checkbox" checked={bpg} onChange={(e) => setBpg(e.target.checked)} /> mostrar 2,3-BPG
        </label>
      </div>
      <svg viewBox="0 0 800 360" style={{ width: '100%' }} role="img" aria-label="Tetrámero de hemoglobina y detalle del grupo hemo">
        {/* ── Tetrámero ── */}
        <text x={210} y={24} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">
          Tetrámero α₂β₂ · estado {state === 'TR' ? 'en transición T ⇄ R' : state === 'T' ? 'T (tenso, desoxi)' : 'R (relajado, oxi)'}
        </text>
        <g>
          {/* dímero α1β1 fijo */}
          {SUBS.slice(0, 2).map((s) => <Subunit key={s.k} {...s} o2={bound.has(s.k)} />)}
          {/* dímero α2β2 que rota */}
          <g transform={`translate(0 ${gap}) rotate(${rot} 210 235)`} style={{ transition: 'transform .5s' }}>
            {SUBS.slice(2).map((s) => <Subunit key={s.k} {...s} o2={bound.has(s.k)} />)}
          </g>
          {/* cavidad central */}
          <ellipse cx={210} cy={172 + gap / 2} rx={isR ? 8 : 20} ry={isR ? 6 : 14} fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeDasharray="3 3" style={{ transition: 'all .5s' }} />
          {bpg && !isR && (
            <g>
              <circle cx={210} cy={172 + gap / 2} r={9} fill="var(--warn)" />
              <text x={210} y={176 + gap / 2} textAnchor="middle" fontSize={9} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">BPG</text>
            </g>
          )}
          <text x={210} y={318} textAnchor="middle" fontSize={12.5} className="svg-muted">
            {isR ? 'Cavidad central estrecha: el 2,3-BPG no cabe' : bpg ? '2,3-BPG en la cavidad central: estabiliza T' : 'cavidad central entre las cadenas β'}
          </text>
          <text x={210} y={338} textAnchor="middle" fontSize={12.5} className="svg-muted">
            {rot ? `α₂β₂ gira ≈ ${rot === 12 ? '15' : '7'}° respecto de α₁β₁ (esquema)` : 'contactos α₁β₂ «cerrados» por puentes salinos'}
          </text>
        </g>

        {/* ── Detalle del hemo (subunidad α1) ── */}
        <g transform="translate(450 40)">
          <rect x={0} y={0} width={330} height={290} rx={14} fill="var(--bg-sunken)" stroke="var(--border)" />
          <text x={165} y={24} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Bolsillo del hemo (subunidad α₁)</text>
          {/* hélice F y E */}
          <rect x={20} y={200} width={290} height={22} rx={11} fill="var(--l-meg)" opacity={0.25} />
          <text x={30} y={215} fontSize={11.5} className="svg-text">hélice F</text>
          <rect x={20} y={46} width={290} height={22} rx={11} fill="var(--l-mono)" opacity={0.25} />
          <text x={30} y={61} fontSize={11.5} className="svg-text">hélice E</text>
          {/* plano de la protoporfirina (se arquea en T) */}
          <path d={hemeBound ? 'M60 140 L270 140' : 'M60 134 Q165 150 270 134'} stroke="var(--l-ery)" strokeWidth={8} fill="none" strokeLinecap="round" style={{ transition: 'd .5s' }} />
          <text x={274} y={128} fontSize={11.5} className="svg-text" textAnchor="end">protoporfirina IX</text>
          {/* His F8 proximal */}
          <line x1={165} y1={200} x2={165} y2={150 + feDy} stroke="var(--l-meg)" strokeWidth={3} />
          <circle cx={165} cy={185} r={11} fill="var(--l-meg)" />
          <text x={182} y={190} fontSize={12} fontWeight={700} className="svg-text">His F8 (proximal)</text>
          {/* Fe */}
          <circle cx={165} cy={140 + feDy} r={12} fill="#c77b2a" style={{ transition: 'cy .5s' }} />
          <text x={165} y={144 + feDy} textAnchor="middle" fontSize={10} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">Fe²⁺</text>
          {/* His E7 distal */}
          <circle cx={215} cy={88} r={11} fill="var(--l-mono)" />
          <text x={232} y={92} fontSize={12} fontWeight={700} className="svg-text">His E7 (distal)</text>
          {/* O2 */}
          {hemeBound ? (
            <g>
              <line x1={165} y1={128} x2={165} y2={110} stroke="var(--text-3)" strokeWidth={2} />
              <circle cx={160} cy={102} r={8} fill="#2f6fb7" />
              <circle cx={174} cy={96} r={8} fill="#2f6fb7" />
              <text x={128} y={100} fontSize={12} fontWeight={700} fill="#2f6fb7" textAnchor="end">O₂</text>
              <line x1={182} y1={96} x2={205} y2={90} stroke="var(--text-3)" strokeDasharray="2 3" />
            </g>
          ) : (
            <text x={120} y={102} fontSize={11.5} className="svg-muted" textAnchor="middle">6.º ligando libre</text>
          )}
          <text x={165} y={250} textAnchor="middle" fontSize={12} className="svg-text">
            {hemeBound ? 'Fe en el plano: tira de His F8 y de la hélice F' : 'Fe ligeramente fuera del plano (hemo «abombado»)'}
          </text>
          <text x={165} y={270} textAnchor="middle" fontSize={11.5} className="svg-muted">
            {hemeBound ? 'el movimiento se transmite a las interfaces entre subunidades' : 'la desviación está exagerada en el dibujo'}
          </text>
        </g>
      </svg>
      <p className="small" style={{ marginTop: 6 }}>
        {n === 0 && <>Desoxihemoglobina: estado <b>T</b>, de baja afinidad. El primer O₂ es el que más «cuesta».</>}
        {n === 1 && <>Un O₂ unido: el Fe de esa subunidad entra en el plano del hemo, pero el tetrámero sigue mayoritariamente en <b>T</b>.</>}
        {n === 2 && <>Dos O₂: cada unión desestabiliza los puentes salinos del estado T; la población de tetrámeros se reparte entre <b>T y R</b>.</>}
        {n >= 3 && <>Con tres o cuatro O₂ domina el estado <b>R</b>, de alta afinidad: los últimos O₂ se unen con mucha más facilidad que el primero. Eso es la <b>cooperatividad</b>.</>}
      </p>
    </div>
  )
}

function Subunit({ x, y, label, chain, o2 }: { x: number; y: number; label: string; chain: string; o2: boolean }) {
  const col = chain === 'α' ? 'var(--l-lymph)' : 'var(--l-gran)'
  return (
    <g>
      <rect x={x - 52} y={y - 46} width={104} height={92} rx={36} fill={col} opacity={0.22} stroke={col} strokeWidth={2} />
      <text x={x} y={y - 18} textAnchor="middle" fontSize={17} fontWeight={700} className="svg-text">{label}</text>
      <rect x={x - 14} y={y - 4} width={28} height={20} rx={4} fill="var(--l-ery)" />
      <circle cx={x} cy={y + 6} r={5} fill="#c77b2a" />
      {o2 && (
        <g>
          <circle cx={x + 18} cy={y - 2} r={6} fill="#2f6fb7" />
          <circle cx={x + 27} cy={y - 7} r={6} fill="#2f6fb7" />
        </g>
      )}
      <text x={x} y={y + 34} textAnchor="middle" fontSize={11} className="svg-muted">{o2 ? 'oxi' : 'desoxi'}</text>
    </g>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   2 · Síntesis del hemo: pipeline de 8 pasos (mitocondria → citosol → mitocondria)
   ═══════════════════════════════════════════════════════════════════════════ */

type Comp = 'mito' | 'cito'
interface HemeStep { n: number; enz: string; name: string; reac: string; comp: Comp; where: string; note: ReactNode; x: number; y: number }

const HEME_STEPS: HemeStep[] = [
  { n: 1, enz: 'ALAS2', name: 'ALA sintasa eritroide', reac: 'glicina + succinil-CoA → ALA (ácido δ-aminolevulínico) + CO₂', comp: 'mito', where: 'matriz mitocondrial', x: 140, y: 75,
    note: <>Paso <b>limitante</b>. Cofactor: <b>piridoxal 5′-fosfato (vitamina B6)</b>. La isoforma eritroide (ALAS2) la activa GATA-1 y tiene un <b>IRE</b> en el extremo 5′ de su ARNm: sin hierro, la IRP se une al IRE y bloquea la traducción. La isoforma de los demás tejidos (ALAS1) la reprime el propio hemo.</> },
  { n: 2, enz: 'ALAD', name: 'ALA deshidratasa (PBG sintasa)', reac: '2 ALA → porfobilinógeno (PBG), un monopirrol', comp: 'cito', where: 'citosol', x: 400, y: 40,
    note: <>El ALA sale de la mitocondria. Dos moléculas de ALA se condensan en el primer anillo pirrólico.</> },
  { n: 3, enz: 'HMBS', name: 'Hidroximetilbilano sintasa (PBG desaminasa)', reac: '4 PBG → hidroximetilbilano (tetrapirrol lineal)', comp: 'cito', where: 'citosol', x: 600, y: 80,
    note: <>Une cuatro pirroles en cadena: ya están los cuatro anillos del futuro hemo, todavía sin cerrar.</> },
  { n: 4, enz: 'UROS', name: 'Uroporfirinógeno III sintasa', reac: 'hidroximetilbilano → uroporfirinógeno III (anillo cerrado)', comp: 'cito', where: 'citosol', x: 740, y: 170,
    note: <>Cierra el macrociclo con la asimetría «III», la única útil para formar hemo.</> },
  { n: 5, enz: 'UROD', name: 'Uroporfirinógeno descarboxilasa', reac: 'uroporfirinógeno III → coproporfirinógeno III', comp: 'cito', where: 'citosol', x: 600, y: 265,
    note: <>Quita cuatro carboxilos. El coproporfirinógeno vuelve a entrar en la mitocondria (se ha propuesto el transportador ABCB6).</> },
  { n: 6, enz: 'CPOX', name: 'Coproporfirinógeno oxidasa', reac: 'coproporfirinógeno III → protoporfirinógeno IX', comp: 'mito', where: 'espacio intermembrana', x: 300, y: 295,
    note: <>Descarboxilación oxidativa ya dentro de la mitocondria.</> },
  { n: 7, enz: 'PPOX', name: 'Protoporfirinógeno oxidasa', reac: 'protoporfirinógeno IX → protoporfirina IX', comp: 'mito', where: 'membrana interna', x: 140, y: 295,
    note: <>Oxida el anillo: la protoporfirina IX ya es un pigmento conjugado (absorbe luz).</> },
  { n: 8, enz: 'FECH', name: 'Ferroquelatasa', reac: 'protoporfirina IX + Fe²⁺ → hemo', comp: 'mito', where: 'cara interna de la membrana interna', x: 140, y: 185,
    note: <>Inserta el <b>Fe²⁺</b>, que llega a la matriz por la <b>mitoferrina 1</b>. El hierro entró a la célula con la transferrina (receptor de transferrina → endosoma → DMT1).</> },
]

export function HemePipeline() {
  const [sel, setSel] = useState(1)
  const [iron, setIron] = useState(true)
  const [b6, setB6] = useState(true)
  const s = HEME_STEPS.find((h) => h.n === sel)!
  const flux = (iron ? 1 : 0.15) * (b6 ? 1 : 0.3)
  const node = (h: HemeStep) => {
    const on = h.n === sel
    const col = h.comp === 'mito' ? 'var(--l-gran)' : 'var(--l-lymph)'
    return (
      <g key={h.n} onClick={() => setSel(h.n)} style={{ cursor: 'pointer' }}>
        <rect x={h.x - 56} y={h.y - 22} width={112} height={44} rx={10} fill="var(--bg-elev)" stroke={col} strokeWidth={on ? 4 : 2} />
        <text x={h.x} y={h.y - 3} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">{h.n} · {h.enz}</text>
        <text x={h.x} y={h.y + 14} textAnchor="middle" fontSize={10.5} className="svg-muted">{h.where.length > 20 ? h.comp === 'mito' ? 'mitocondria' : 'citosol' : h.where}</text>
      </g>
    )
  }
  const pts = HEME_STEPS.map((h) => [h.x, h.y])
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <span className="small">Hierro en la célula:</span>
        <div className="seg">
          <button className={iron ? 'on' : ''} onClick={() => setIron(true)}>suficiente</button>
          <button className={!iron ? 'on' : ''} onClick={() => setIron(false)}>escaso</button>
        </div>
        <span className="small">Vitamina B6:</span>
        <div className="seg">
          <button className={b6 ? 'on' : ''} onClick={() => setB6(true)}>suficiente</button>
          <button className={!b6 ? 'on' : ''} onClick={() => setB6(false)}>escasa</button>
        </div>
      </div>
      <svg viewBox="0 0 860 360" style={{ width: '100%' }} role="img" aria-label="Las ocho enzimas de la síntesis del hemo y su compartimento">
        <defs>
          <marker id="hp-arr" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={11} markerHeight={11} markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--text-3)" />
          </marker>
        </defs>
        {/* mitocondria */}
        <rect x={14} y={30} width={316} height={310} rx={70} fill="var(--l-gran)" opacity={0.09} stroke="var(--l-gran)" strokeWidth={2} />
        <rect x={36} y={52} width={272} height={266} rx={56} fill="none" stroke="var(--l-gran)" strokeDasharray="5 5" opacity={0.6} />
        <text x={140} y={135} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--l-gran)">MITOCONDRIA</text>
        <text x={300} y={338} textAnchor="middle" fontSize={10.5} className="svg-muted">membrana externa</text>
        <text x={560} y={175} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--l-lymph)">CITOSOL</text>
        {/* flechas del recorrido */}
        {pts.slice(0, -1).map(([x1, y1], i) => {
          const [x2, y2] = pts[i + 1]
          const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy)
          const sx = x1 + (dx / L) * 60, sy = y1 + (dy / L) * 26, ex = x2 - (dx / L) * 60, ey = y2 - (dy / L) * 26
          return <line key={i} x1={sx} y1={sy} x2={ex} y2={ey} stroke="var(--text-3)" strokeWidth={1 + 3 * flux} opacity={0.4 + 0.6 * flux} markerEnd="url(#hp-arr)" />
        })}
        {/* entradas */}
        <text x={140} y={24} textAnchor="middle" fontSize={11.5} className="svg-text">glicina + succinil-CoA ↓</text>
        <g>
          <circle cx={252} cy={185} r={13} fill="#c77b2a" opacity={iron ? 1 : 0.3} />
          <text x={252} y={189} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">Fe²⁺</text>
          <line x1={238} y1={185} x2={200} y2={185} stroke="#c77b2a" strokeWidth={2} markerEnd="url(#hp-arr)" />
        </g>
        <line x1={84} y1={185} x2={44} y2={185} stroke="var(--l-ery)" strokeWidth={2.5} markerEnd="url(#hp-arr)" />
        <text x={62} y={176} fontSize={12} fontWeight={700} fill="var(--l-ery)" textAnchor="middle">hemo</text>
        {HEME_STEPS.map(node)}
        {/* bloqueo IRP */}
        {!iron && (
          <g>
            <rect x={200} y={98} width={84} height={22} rx={6} fill="var(--bad)" />
            <text x={242} y={113} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">IRP·IRE ✕</text>
          </g>
        )}
        {!b6 && <text x={110} y={113} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--bad)">sin PLP: ALAS2 lenta</text>}
        <text x={840} y={350} textAnchor="end" fontSize={12} className="svg-muted">flujo relativo de hemo (esquema): {Math.round(flux * 100)} %</text>
      </svg>
      <div className="card" style={{ borderLeft: `4px solid ${s.comp === 'mito' ? 'var(--l-gran)' : 'var(--l-lymph)'}` }}>
        <h4>Paso {s.n} · {s.name} ({s.enz}) <span className="muted small">— {s.where}</span></h4>
        <p className="mono small">{s.reac}</p>
        <p style={{ marginBottom: 0 }}>{s.note}</p>
      </div>
      <div className="btn-row" style={{ marginTop: 8 }}>
        <button className="btn sm" onClick={() => setSel((v) => Math.max(1, v - 1))}>← paso anterior</button>
        <button className="btn sm" onClick={() => setSel((v) => Math.min(8, v + 1))}>paso siguiente →</button>
        <span className="small muted">También puedes hacer clic en cada enzima.</span>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   3 · Cambio de globinas: curvas de expresión, hemoglobinas y loci con su LCR
   ═══════════════════════════════════════════════════════════════════════════ */

const sig = (z: number) => 1 / (1 + Math.exp(-z))
// t = semanas desde la concepción (0–40 gestación; 40–92 = primer año de vida)
function chains(t: number, ko: boolean) {
  const zeta = 1 - sig((t - 7) / 1.1)
  const alpha = 1 - zeta
  const eps = 1 - sig((t - 7.5) / 1.1)
  const s = sig((t - 44) / 6)
  const beta = ko ? 0.04 + 0.35 * s : 0.04 + 0.925 * s
  const delta = (ko ? 0.012 : 0.025) * s
  const gamma = Math.max(0, 1 - eps - beta - delta)
  // en la etapa embrionaria temprana la β y la δ todavía no se expresan
  const early = sig((t - 6) / 1.2)
  const b = beta * early, d = delta * early
  const g = Math.max(0, 1 - eps - b - d)
  return { zeta, alpha, eps, gamma: g, beta: b, delta: d, _g: gamma }
}
function hbs(t: number, ko: boolean) {
  const c = chains(t, ko)
  const raw = {
    'Gower 1 (ζ₂ε₂)': c.zeta * c.eps,
    'Gower 2 (α₂ε₂)': c.alpha * c.eps,
    'Portland (ζ₂γ₂)': c.zeta * c.gamma,
    'HbF (α₂γ₂)': c.alpha * c.gamma,
    'HbA (α₂β₂)': c.alpha * c.beta,
    'HbA₂ (α₂δ₂)': c.alpha * c.delta,
  }
  const tot = Object.values(raw).reduce((a, b) => a + b, 0)
  return Object.entries(raw).map(([k, v]) => [k, v / tot] as const)
}
const HB_COL: Record<string, string> = {
  'Gower 1 (ζ₂ε₂)': '#8b54c9', 'Gower 2 (α₂ε₂)': '#b48be0', 'Portland (ζ₂γ₂)': '#16806e',
  'HbF (α₂γ₂)': '#3b7dd8', 'HbA (α₂β₂)': '#d23a4e', 'HbA₂ (α₂δ₂)': '#bd6a14',
}
const CHAIN_COL = { zeta: '#8b54c9', alpha: '#3b7dd8', eps: '#b48be0', gamma: '#16806e', beta: '#d23a4e', delta: '#bd6a14' }
const CHAIN_NAME = { zeta: 'ζ', alpha: 'α', eps: 'ε', gamma: 'γ', beta: 'β', delta: 'δ' }

function timeLabel(t: number) {
  if (t < 40) return `semana ${Math.round(t)} de gestación`
  const m = (t - 40) / 4.345
  if (m < 0.25) return 'nacimiento'
  return `${m.toFixed(m < 2 ? 1 : 0).replace('.', ',')} meses de vida`
}

export function GlobinSwitch() {
  const [t, setT] = useState(20)
  const [ko, setKo] = useState(false)
  const W = 820, pl = 50, pr = 20
  const X0 = pl, Xb = pl + 0.58 * (W - pl - pr), X1 = W - pr
  const x = (tt: number) => (tt <= 40 ? X0 + (tt / 40) * (Xb - X0) : Xb + ((tt - 40) / 52) * (X1 - Xb))
  const panel = (top: number, h: number, keys: (keyof typeof CHAIN_COL)[], title: string) => {
    const y = (v: number) => top + (1 - v) * h
    return (
      <g>
        <text x={pl} y={top - 8} fontSize={13} fontWeight={700} className="svg-text">{title}</text>
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={pl} x2={X1} y1={y(v)} y2={y(v)} stroke="var(--border)" />
            <text x={pl - 6} y={y(v) + 4} fontSize={10.5} textAnchor="end" className="svg-muted">{v * 100}%</text>
          </g>
        ))}
        {keys.map((k) => {
          const d = Array.from({ length: 185 }, (_, i) => {
            const tt = i * 0.5
            return `${i ? 'L' : 'M'}${x(tt).toFixed(1)} ${y(chains(tt, ko)[k]).toFixed(1)}`
          }).join(' ')
          return <path key={k} d={d} fill="none" stroke={CHAIN_COL[k]} strokeWidth={2.6} />
        })}
        {keys.map((k) => {
          const v = chains(t, ko)[k]
          return <circle key={'c' + k} cx={x(t)} cy={y(v)} r={4.5} fill={CHAIN_COL[k]} stroke="var(--bg-elev)" strokeWidth={1.5} />
        })}
      </g>
    )
  }
  const c = chains(t, ko)
  const comp = hbs(t, ko)
  const lead = (keys: (keyof typeof CHAIN_COL)[]) => keys.reduce((a, b) => (c[a] >= c[b] ? a : b))
  const leadA = lead(['zeta', 'alpha']), leadB = lead(['eps', 'gamma', 'beta'])
  // loci
  const locus = (y: number, chr: string, genes: { k: keyof typeof CHAIN_COL | 'none'; label: string }[], leadK: string) => {
    const gx = (i: number) => 240 + i * 105
    const leadIdx = genes.findIndex((g) => g.k === leadK)
    return (
      <g>
        <text x={20} y={y + 5} fontSize={12.5} fontWeight={700} className="svg-text">{chr}</text>
        <line x1={150} x2={X1} y1={y} y2={y} stroke="var(--text-3)" strokeWidth={2} />
        <rect x={150} y={y - 14} width={60} height={28} rx={6} fill="var(--l-stem)" />
        <text x={180} y={y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">LCR</text>
        {genes.map((g, i) => {
          const v = g.k === 'none' ? 0 : c[g.k]
          const col = g.k === 'none' ? 'var(--text-3)' : CHAIN_COL[g.k]
          return (
            <g key={g.label}>
              <rect x={gx(i) - 34} y={y - 14} width={68} height={28} rx={6} fill={col} opacity={0.15 + 0.85 * Math.min(1, v * 1.3)} stroke={col} />
              <text x={gx(i)} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={v > 0.45 ? '#fff' : 'var(--text)'} stroke={v > 0.45 ? 'rgba(0,0,0,.4)' : 'none'} strokeWidth={3} paintOrder="stroke">{g.label}</text>
            </g>
          )
        })}
        {leadIdx >= 0 && (
          <path d={`M180 ${y - 14} C 180 ${y - 48}, ${gx(leadIdx)} ${y - 48}, ${gx(leadIdx)} ${y - 14}`} fill="none" stroke="var(--l-stem)" strokeWidth={2.2} strokeDasharray="5 4" />
        )}
      </g>
    )
  }
  return (
    <div>
      <div className="range-row" style={{ gridTemplateColumns: '90px 1fr 190px' }}>
        <span>Tiempo</span>
        <input type="range" min={3} max={92} step={0.5} value={t} onChange={(e) => setT(+e.target.value)} aria-label="Tiempo desde la concepción" />
        <output>{timeLabel(t)}</output>
      </div>
      <div className="btn-row" style={{ marginBottom: 6 }}>
        <label className="small" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <input type="checkbox" checked={ko} onChange={(e) => setKo(e.target.checked)} /> Experimento mental: sin los represores BCL11A y LRF/ZBTB7A
        </label>
      </div>
      <svg viewBox={`0 0 ${W} 525`} style={{ width: '100%' }} role="img" aria-label="Expresión de las cadenas de globina desde la etapa embrionaria hasta el primer año">
        {/* nacimiento */}
        <line x1={Xb} x2={Xb} y1={20} y2={300} stroke="var(--bad)" strokeDasharray="4 4" />
        <text x={Xb + 4} y={18} fontSize={11.5} fontWeight={700} fill="var(--bad)">nacimiento</text>
        <rect x={x(3)} y={22} width={x(8) - x(3)} height={276} fill="#8b54c9" opacity={0.07} />
        <text x={(x(3) + x(8)) / 2} y={292} textAnchor="middle" fontSize={10.5} className="svg-muted">saco vitelino</text>
        <text x={(x(8) + x(38)) / 2} y={292} textAnchor="middle" fontSize={10.5} className="svg-muted">hígado fetal → médula ósea</text>
        <text x={(Xb + X1) / 2} y={292} textAnchor="middle" fontSize={10.5} className="svg-muted">médula ósea</text>
        {panel(38, 100, ['zeta', 'alpha'], 'Cadenas tipo α (cromosoma 16)')}
        {panel(172, 100, ['eps', 'gamma', 'beta', 'delta'], 'Cadenas tipo β (cromosoma 11)')}
        <line x1={x(t)} x2={x(t)} y1={30} y2={280} stroke="var(--text)" strokeWidth={1.2} />
        {[0, 10, 20, 30].map((w) => <text key={w} x={x(w)} y={310} textAnchor="middle" fontSize={10.5} className="svg-muted">{w} sem</text>)}
        {[3, 6, 12].map((m) => <text key={m} x={x(40 + m * 4.345)} y={310} textAnchor="middle" fontSize={10.5} className="svg-muted">{m} m</text>)}
        {/* leyenda de cadenas */}
        {(Object.keys(CHAIN_COL) as (keyof typeof CHAIN_COL)[]).map((k, i) => (
          <g key={k} transform={`translate(${pl + i * 70} 330)`}>
            <rect width={14} height={14} rx={3} fill={CHAIN_COL[k]} />
            <text x={19} y={12} fontSize={12.5} className="svg-text">{CHAIN_NAME[k]} {Math.round(c[k] * 100)}%</text>
          </g>
        ))}
        {/* loci */}
        {locus(400, 'Cr. 16 (α)', [{ k: 'zeta', label: 'ζ' }, { k: 'alpha', label: 'α2' }, { k: 'alpha', label: 'α1' }], leadA)}
        {locus(475, 'Cr. 11 (β)', [{ k: 'eps', label: 'ε' }, { k: 'gamma', label: 'Gγ' }, { k: 'gamma', label: 'Aγ' }, { k: 'delta', label: 'δ' }, { k: 'beta', label: 'β' }], leadB)}
        <text x={X1} y={515} fontSize={11} textAnchor="end" className="svg-muted">5′ → 3′: los genes están en el orden en que se expresan. Arco = contacto LCR–promotor dominante.</text>
      </svg>
      <div className="grid-3" style={{ marginTop: 6 }}>
        {comp.filter(([, v]) => v > 0.004).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => (
          <div key={k} className="card" style={{ borderLeft: `4px solid ${HB_COL[k]}` }}>
            <h4>{k}</h4>
            <p style={{ marginBottom: 0 }}><b className="mono">{(v * 100).toFixed(v < 0.1 ? 1 : 0).replace('.', ',')} %</b> de la Hb en este momento (esquema)</p>
          </div>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        Curvas <b>esquemáticas</b> construidas para reproducir los hitos descritos (ζ y ε se apagan hacia la semana 6–10; HbF ~60–80 % al nacer;
        HbA ≥ 95 % y HbA₂ ~2–3 % hacia el año). Las hemoglobinas se estiman suponiendo que las cadenas se emparejan al azar.
        {ko && ' Con el «experimento» activado, la γ no se silencia del todo después del nacimiento (efecto ilustrativo, no cuantitativo).'}
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   4 · Curva de disociación con moduladores (pH, 2,3-BPG, temperatura, CO₂)
   ═══════════════════════════════════════════════════════════════════════════ */

export const HILL_N = 2.7
export const hillS = (p: number, p50: number, n = HILL_N) => (p <= 0 ? 0 : 1 / (1 + Math.pow(p50 / p, n)))

interface Mods { pH: number; T: number; bpg: number; pco2: number }
const STD: Mods = { pH: 7.4, T: 37, bpg: 5, pco2: 40 }
/** P50 (mmHg) con coeficientes aproximados: Bohr −0,48 log/pH; 0,024 log/°C; 0,06·log(pCO₂/40); 2,3-BPG ilustrativo. */
export function p50Of(m: Mods, fetal = false) {
  const base = fetal ? 19 : 26.8
  const kB = fetal ? 0.012 : 0.035
  const lg = Math.log10(base) - 0.48 * (m.pH - 7.4) + 0.024 * (m.T - 37) + kB * (m.bpg - 5) + 0.06 * Math.log10(m.pco2 / 40)
  return Math.pow(10, lg)
}

const PRESETS: { k: string; label: string; m: Mods }[] = [
  { k: 'std', label: 'Condiciones estándar', m: STD },
  { k: 'ex', label: 'Músculo en ejercicio', m: { pH: 7.2, T: 39.5, bpg: 5, pco2: 60 } },
  { k: 'alt', label: 'Aclimatación a la altitud', m: { pH: 7.45, T: 37, bpg: 7, pco2: 32 } },
  { k: 'nobpg', label: 'Sin 2,3-BPG (experimento)', m: { pH: 7.4, T: 37, bpg: 0, pco2: 40 } },
]

export function O2Modulators() {
  const [m, setM] = useState<Mods>(STD)
  const [fetal, setFetal] = useState(false)
  const [pv, setPv] = useState(40)
  const pa = 100
  const p50 = p50Of(m, fetal), p50s = p50Of(STD, fetal)
  const W = 760, H = 380, pl = 56, pr = 20, pt = 18, pb = 48
  const PMAX = 110
  const x = (v: number) => pl + (v / PMAX) * (W - pl - pr)
  const y = (s: number) => pt + (1 - s) * (H - pt - pb)
  const path = (P: number) => Array.from({ length: 221 }, (_, i) => { const p = i / 2; return `${i ? 'L' : 'M'}${x(p).toFixed(1)} ${y(hillS(p, P)).toFixed(1)}` }).join(' ')
  // derivada (sensibilidad) y su máximo
  const n = HILL_N
  const dS = (p: number, P: number) => (p <= 0 ? 0 : (n / p) * hillS(p, P) * (1 - hillS(p, P)))
  const pStar = p50 * Math.pow((n - 1) / (n + 1), 1 / n)
  const dMax = dS(pStar, p50)
  const yd = (v: number) => pt + (1 - v / (dMax * 1.15)) * (H - pt - pb)
  const dpath = Array.from({ length: 220 }, (_, i) => { const p = (i + 1) / 2; return `${i ? 'L' : 'M'}${x(p).toFixed(1)} ${yd(dS(p, p50)).toFixed(1)}` }).join(' ')
  const Sa = hillS(pa, p50), Sv = hillS(pv, p50)
  const SaStd = hillS(pa, p50s), SvStd = hillS(pv, p50s)
  const set = (k: keyof Mods) => (e: React.ChangeEvent<HTMLInputElement>) => setM({ ...m, [k]: +e.target.value })
  const fmt = (v: number, d = 1) => v.toFixed(d).replace('.', ',')
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {PRESETS.map((p) => <button key={p.k} className="btn sm" onClick={() => setM(p.m)}>{p.label}</button>)}
        <div className="seg">
          <button className={!fetal ? 'on' : ''} onClick={() => setFetal(false)}>HbA</button>
          <button className={fetal ? 'on' : ''} onClick={() => setFetal(true)}>HbF</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Curva de disociación de la hemoglobina con moduladores">
        {/* bandas fisiológicas */}
        <rect x={x(20)} y={pt} width={x(40) - x(20)} height={H - pt - pb} fill="#7a63c9" opacity={0.08} />
        <text x={x(30)} y={pt + 14} textAnchor="middle" fontSize={11} fill="#7a63c9" fontWeight={700}>tejidos / sangre venosa</text>
        {[0, 0.25, 0.5, 0.75, 1].map((s) => (
          <g key={s}>
            <line x1={pl} x2={W - pr} y1={y(s)} y2={y(s)} stroke="var(--border)" />
            <text x={pl - 8} y={y(s) + 4} textAnchor="end" fontSize={10.5} className="svg-muted">{s * 100}%</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map((v) => <text key={v} x={x(v)} y={H - pb + 18} textAnchor="middle" fontSize={10.5} className="svg-muted">{v}</text>)}
        <text x={(pl + W - pr) / 2} y={H - 8} textAnchor="middle" fontSize={11.5} className="svg-text">pO₂ (mmHg)</text>
        <text x={14} y={y(0.5)} fontSize={11.5} className="svg-text" transform={`rotate(-90 14 ${y(0.5)})`} textAnchor="middle">Saturación de la Hb (S)</text>
        {/* sensibilidad dS/dp */}
        <path d={dpath} fill="none" stroke="var(--l-mono)" strokeWidth={1.6} strokeDasharray="2 3" />
        <circle cx={x(pStar)} cy={yd(dMax)} r={4} fill="var(--l-mono)" />
        <text x={x(pStar) + 6} y={yd(dMax) - 6} fontSize={11} fill="var(--l-mono)" fontWeight={700}>dS/dp máx. ≈ {fmt(pStar, 0)} mmHg</text>
        {/* curvas */}
        <path d={path(p50s)} fill="none" stroke="var(--text-3)" strokeWidth={2} strokeDasharray="6 5" />
        <path d={path(p50)} fill="none" stroke="var(--l-ery)" strokeWidth={3} />
        <line x1={x(p50)} x2={x(p50)} y1={y(0.5)} y2={y(0)} stroke="var(--l-ery)" strokeDasharray="3 3" />
        <line x1={pl} x2={x(p50)} y1={y(0.5)} y2={y(0.5)} stroke="var(--l-ery)" strokeDasharray="3 3" opacity={0.6} />
        <text x={x(p50) + 5} y={y(0.04)} fontSize={11.5} fill="var(--l-ery)" fontWeight={700}>P₅₀ = {fmt(p50)}</text>
        {/* descarga */}
        <line x1={x(pa)} x2={x(pa)} y1={y(Sa)} y2={y(0)} stroke="#2f6fb7" />
        <line x1={x(pv)} x2={x(pv)} y1={y(Sv)} y2={y(0)} stroke="#7a63c9" />
        <circle cx={x(pa)} cy={y(Sa)} r={5} fill="#2f6fb7" />
        <circle cx={x(pv)} cy={y(Sv)} r={5} fill="#7a63c9" />
        <line x1={x(pa) - 30} x2={x(pa) - 30} y1={y(Sa)} y2={y(Sv)} stroke="var(--text)" strokeWidth={2} />
        <line x1={x(pv)} x2={x(pa) - 30} y1={y(Sv)} y2={y(Sv)} stroke="var(--text)" strokeDasharray="2 3" />
        <text x={x(pa) - 36} y={(y(Sa) + y(Sv)) / 2 + 4} textAnchor="end" fontSize={12.5} fontWeight={700} className="svg-text">ΔS = {fmt((Sa - Sv) * 100, 0)} %</text>
      </svg>
      <div className="grid-2" style={{ marginTop: 4 }}>
        <div>
          <div className="range-row"><span>pH</span><input type="range" min={7.0} max={7.7} step={0.01} value={m.pH} onChange={set('pH')} /><output>{m.pH.toFixed(2).replace('.', ',')}</output></div>
          <div className="range-row"><span>2,3-BPG (mmol/L de eritrocitos)</span><input type="range" min={0} max={8} step={0.1} value={m.bpg} onChange={set('bpg')} /><output>{fmt(m.bpg)}</output></div>
          <div className="range-row"><span>Temperatura (°C)</span><input type="range" min={30} max={42} step={0.5} value={m.T} onChange={set('T')} /><output>{fmt(m.T)}</output></div>
          <div className="range-row"><span>pCO₂ (mmHg)</span><input type="range" min={20} max={80} step={1} value={m.pco2} onChange={set('pco2')} /><output>{m.pco2}</output></div>
          <div className="range-row"><span>pO₂ del tejido (mmHg)</span><input type="range" min={10} max={60} step={1} value={pv} onChange={(e) => setPv(+e.target.value)} /><output>{pv}</output></div>
        </div>
        <div className="card">
          <h4>Lectura</h4>
          <p className="small" style={{ marginBottom: 6 }}>
            P₅₀ = <b className="mono">{fmt(p50)} mmHg</b> (referencia {fmt(p50s)}) → curva desplazada a la{' '}
            <b>{p50 > p50s + 0.3 ? 'derecha (menos afinidad)' : p50 < p50s - 0.3 ? 'izquierda (más afinidad)' : 'posición de referencia'}</b>.
          </p>
          <p className="small" style={{ marginBottom: 6 }}>
            Saturación arterial (100 mmHg): <b className="mono">{fmt(Sa * 100, 0)} %</b> · en el tejido ({pv} mmHg): <b className="mono">{fmt(Sv * 100, 0)} %</b>
          </p>
          <p className="small" style={{ marginBottom: 0 }}>
            O₂ entregado = S(100) − S({pv}) = <b className="mono">{fmt((Sa - Sv) * 100, 0)} %</b> de la Hb
            (con la curva de referencia: {fmt((SaStd - SvStd) * 100, 0)} %).
          </p>
        </div>
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        Modelo de Hill con n = 2,7 y P₅₀ de referencia de 26,8 mmHg (HbA) o 19 mmHg (HbF) a pH 7,4, 37 °C y pCO₂ 40 mmHg. Desplazamientos
        aproximados: Δlog P₅₀ = −0,48·ΔpH + 0,024·ΔT + 0,06·log(pCO₂/40) + k·Δ[2,3-BPG]; el término del 2,3-BPG es <b>ilustrativo</b>{' '}
        (y menor en la HbF, que lo une peor). La línea verde punteada es la derivada dS/dp (escala arbitraria).
      </p>
    </div>
  )
}
