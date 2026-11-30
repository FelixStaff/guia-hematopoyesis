// Ampliación del módulo 9: recorrido de un timocito por el timo con las etapas DN → DP → SP (datos de Janeway, ratón)
// y un esquema de la recombinación V(D)J como "generar y filtrar".

import { useMemo, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph, rng } from './CellGlyph'

/* ───────── 1 · Etapas DN → DP → SP en el timo ───────── */

// Colores fijos de tono medio: se leen igual sobre fondo claro y oscuro.
const C_CD4 = '#d9822b'
const C_CD8 = '#1f9e89'
const C_TCR = 'var(--l-lymph)'

type Marker = { cd4: boolean; cd8: boolean; tcr: 'none' | 'pre' | 'full' }

const STAGES: { key: string; t: string; zone: number; m: Marker; d: string }[] = [
  { key: 'dn', t: 'DN (CD4⁻ CD8⁻)', zone: 0, m: { cd4: false, cd8: false, tcr: 'pre' },
    d: 'Doble negativos: aún no expresan CD4 ni CD8. Son ~5 % de los timocitos y proliferan en la zona subcapsular. Reordenan el gen de la cadena β del TCR y la prueban con una cadena α «sustituta» (pre-TCR). Si el reordenamiento falla, mueren: es el primer filtro. Una minoría reordena en cambio los genes γ y δ y se convierte en linfocito T γδ.' },
  { key: 'dp', t: 'DP (CD4⁺ CD8⁺)', zone: 1, m: { cd4: true, cd8: true, tcr: 'full' },
    d: 'Doble positivos: expresan CD4 y CD8 a la vez y son la gran mayoría (~80 %) de los timocitos, en la corteza profunda. Reordenan la cadena α y ya tienen un TCR αβ completo. Aquí ocurre la selección positiva sobre las células epiteliales corticales, que presentan MHC propio: la mayoría no lo reconoce y muere «por abandono» (sin señal de supervivencia).' },
  { key: 'linaje', t: 'Elección CD4 o CD8', zone: 1, m: { cd4: true, cd8: false, tcr: 'full' },
    d: 'Según la clase de MHC que reconoce, el timocito conserva un solo correceptor: si su TCR reconoce MHC de clase II se queda con CD4 (futuro colaborador); si reconoce MHC de clase I, con CD8 (futuro citotóxico).' },
  { key: 'sp', t: 'SP en la médula', zone: 3, m: { cd4: false, cd8: true, tcr: 'full' },
    d: 'Simple positivos (CD4⁺ o CD8⁺). En la unión corticomedular y la médula se enfrentan a la selección negativa: células dendríticas y macrófagos derivados de la MO y células epiteliales medulares que, gracias a AIRE, fabrican proteínas propias de otros órganos. Las células que las reconocen con fuerza mueren (tolerancia central).' },
  { key: 'salida', t: 'Salida', zone: 4, m: { cd4: true, cd8: false, tcr: 'full' },
    d: 'En el ratón, solo ~2 % de los DP supera la doble selección: de ~5 × 10⁷ timocitos nuevos por día salen ~1–2 × 10⁶ linfocitos T maduros. El capítulo lo resume como «se elimina más del 95 %».' },
]

const ZONES = [
  { x: 60, w: 150, label: 'Zona subcapsular', sub: 'DN' },
  { x: 210, w: 230, label: 'Corteza profunda', sub: 'DP · selección +' },
  { x: 440, w: 44, label: '', sub: '' },
  { x: 484, w: 206, label: 'Médula', sub: 'SP · selección −' },
  { x: 690, w: 60, label: '', sub: '' },
]

function Thymocyte({ x, y, m, seed, dead = false, r = 13 }: { x: number; y: number; m: Marker; seed: number; dead?: boolean; r?: number }) {
  const ticks: { a: number; c: string; kind: 'cd' | 'tcr' }[] = []
  const add = (n: number, c: string, kind: 'cd' | 'tcr', off: number) => { for (let i = 0; i < n; i++) ticks.push({ a: off + (i / n) * Math.PI * 2, c, kind }) }
  if (m.cd4) add(3, C_CD4, 'cd', 0)
  if (m.cd8) add(3, C_CD8, 'cd', Math.PI / 3)
  if (m.tcr !== 'none') add(m.tcr === 'pre' ? 2 : 4, C_TCR, 'tcr', Math.PI / 6)
  return (
    <g opacity={dead ? 0.55 : 1}>
      <CellGlyph spec={CELLS['linfoblasto'].spec} cx={x} cy={y} r={r} seed={seed} />
      {ticks.map((t, i) => {
        const cx = x + Math.cos(t.a) * r, cy = y + Math.sin(t.a) * r
        const ex = x + Math.cos(t.a) * (r + 7), ey = y + Math.sin(t.a) * (r + 7)
        return t.kind === 'cd'
          ? <line key={i} x1={cx} y1={cy} x2={ex} y2={ey} stroke={t.c} strokeWidth={3} strokeLinecap="round" />
          : <g key={i} stroke={t.c} strokeWidth={2}>
              <line x1={cx} y1={cy} x2={ex} y2={ey} />
              <line x1={ex} y1={ey} x2={ex + Math.cos(t.a + 0.6) * 4} y2={ey + Math.sin(t.a + 0.6) * 4} />
              <line x1={ex} y1={ey} x2={ex + Math.cos(t.a - 0.6) * 4} y2={ey + Math.sin(t.a - 0.6) * 4} />
            </g>
      })}
      {dead && <g stroke="var(--bad)" strokeWidth={2.4}><line x1={x - 10} y1={y - 10} x2={x + 10} y2={y + 10} /><line x1={x + 10} y1={y - 10} x2={x - 10} y2={y + 10} /></g>}
    </g>
  )
}

export function ThymusStages() {
  const [step, setStep] = useState(0)
  const s = STAGES[step]
  const W = 760, H = 330, top = 40, bot = 250
  const cells = useMemo(() => {
    const r = rng(7 + step)
    return Array.from({ length: 7 }, () => ({ dx: r(), dy: r() }))
  }, [step])
  const z = ZONES[s.zone]
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Etapas DN, DP y SP de los timocitos en el timo">
        {/* bandas: cápsula → corteza → médula */}
        <rect x={40} y={top} width={20} height={bot - top} fill="var(--border-strong)" opacity={0.5} />
        <text x={50} y={top - 8} fontSize={10.5} textAnchor="middle" className="svg-muted">cápsula</text>
        <rect x={60} y={top} width={380} height={bot - top} fill="var(--baso-soft)" stroke="var(--baso)" />
        <rect x={440} y={top} width={44} height={bot - top} fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeDasharray="4 3" />
        <rect x={484} y={top} width={206} height={bot - top} fill="var(--bg-elev)" stroke="var(--border-strong)" />
        <text x={462} y={top - 8} fontSize={10} textAnchor="middle" className="svg-muted">unión c-m</text>
        <text x={250} y={top - 8} fontSize={12} fontWeight={700} textAnchor="middle" fill="var(--baso)">CORTEZA</text>
        <text x={587} y={top - 8} fontSize={12} fontWeight={700} textAnchor="middle" className="svg-text">MÉDULA</text>
        {ZONES.map((zz, i) => zz.label && (
          <g key={i}>
            <text x={zz.x + zz.w / 2} y={bot + 18} fontSize={11.5} fontWeight={600} textAnchor="middle" className="svg-text">{zz.label}</text>
            <text x={zz.x + zz.w / 2} y={bot + 33} fontSize={10.5} textAnchor="middle" className="svg-muted">{zz.sub}</text>
          </g>
        ))}
        {/* resalte de la zona activa */}
        <rect x={z.x + 2} y={top + 2} width={z.w - 4} height={bot - top - 4} fill="none" stroke="var(--accent)" strokeWidth={3} rx={6} />
        {/* estroma: células epiteliales corticales (con MHC), dendríticas en la unión, epiteliales medulares con AIRE */}
        {[[250, 75], [330, 205], [400, 110]].map(([x, y], i) => (
          <g key={'c' + i}>
            <path d={`M ${x - 16} ${y} Q ${x - 8} ${y - 14} ${x} ${y - 12} Q ${x + 12} ${y - 14} ${x + 16} ${y} Q ${x + 10} ${y + 13} ${x} ${y + 11} Q ${x - 12} ${y + 13} ${x - 16} ${y} Z`} fill="#f1dcc5" stroke="#b98a5a" />
            <rect x={x + 12} y={y - 3} width={6} height={6} fill="#c58f1d" />
          </g>
        ))}
        <text x={330} y={232} fontSize={10} textAnchor="middle" className="svg-muted">epitelio cortical + MHC</text>
        {[[462, 90], [462, 190]].map(([x, y], i) => (
          <g key={'d' + i} stroke="#8a5a2b" strokeWidth={2} fill="none">
            {[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2; return <line key={k} x1={x} y1={y} x2={x + Math.cos(a) * 16} y2={y + Math.sin(a) * 16} /> })}
            <circle cx={x} cy={y} r={6} fill="#e7c9a6" />
          </g>
        ))}
        {[[540, 85], [640, 200]].map(([x, y], i) => (
          <g key={'m' + i}>
            <path d={`M ${x - 18} ${y} Q ${x - 9} ${y - 15} ${x} ${y - 13} Q ${x + 13} ${y - 15} ${x + 18} ${y} Q ${x + 11} ${y + 14} ${x} ${y + 12} Q ${x - 13} ${y + 14} ${x - 18} ${y} Z`} fill="#f6e3b8" stroke="#b98a2a" />
            <text x={x} y={y + 4} fontSize={9} fontWeight={700} textAnchor="middle" fill="#6b4700">AIRE</text>
          </g>
        ))}
        <text x={590} y={232} fontSize={10} textAnchor="middle" className="svg-muted">epitelio medular (AIRE) · dendríticas</text>
        {/* vía γδ desde la zona DN */}
        {step === 0 && (
          <g>
            <text x={135} y={bot - 22} fontSize={10.5} textAnchor="middle" className="svg-text">minoría → linfocito T γδ</text>
            <text x={135} y={bot - 9} fontSize={10} textAnchor="middle" className="svg-muted">(reordena γ y δ)</text>
          </g>
        )}
        {/* timocitos del paso actual */}
        {cells.map((c, i) => {
          // rejilla de 3 columnas × 3 filas con algo de ruido, para que no se amontonen
          const col = i % 3, row = Math.floor(i / 3)
          const x = s.key === 'salida' ? z.x + 30 : z.x + ((col + 0.5) / 3) * z.w + (c.dx - 0.5) * (z.w / 6)
          const y = s.key === 'salida' ? 120 + i * 40 : top + 35 + row * 62 + (c.dy - 0.5) * 24 + (col === 1 ? 20 : 0)
          const dead = (s.key === 'dp' && i % 7 !== 0) || (s.key === 'sp' && i === 2) || (s.key === 'dn' && i === 5)
          const m: Marker = s.key === 'linaje' || s.key === 'sp' || s.key === 'salida' ? { ...s.m, cd4: i % 2 === 0, cd8: i % 2 === 1 } : s.m
          if ((s.key === 'salida' && i > 1) || (s.key === 'dn' && i > 5)) return null
          return <Thymocyte key={i} x={x} y={y} m={m} seed={i + 3} dead={dead} />
        })}
        {s.key === 'salida' && <line x1={700} y1={145} x2={748} y2={145} stroke="var(--l-ery)" strokeWidth={6} />}
        {s.key === 'salida' && <text x={724} y={135} fontSize={10} textAnchor="middle" className="svg-muted">sangre</text>}
        {/* leyenda */}
        <g fontSize={11} transform={`translate(40, ${H - 22})`}>
          <line x1={0} y1={-4} x2={12} y2={-4} stroke={C_CD4} strokeWidth={3} /><text x={17} y={0} className="svg-text">CD4</text>
          <line x1={62} y1={-4} x2={74} y2={-4} stroke={C_CD8} strokeWidth={3} /><text x={79} y={0} className="svg-text">CD8</text>
          <text x={124} y={0} fill={C_TCR} fontWeight={700}>Y</text><text x={134} y={0} className="svg-text">TCR (pre-TCR en DN)</text>
          <text x={290} y={0} fill="var(--bad)">✕</text><text x={302} y={0} className="svg-text">apoptosis</text>
          <rect x={372} y={-10} width={8} height={8} fill="#c58f1d" /><text x={385} y={0} className="svg-text">MHC propio</text>
        </g>
      </svg>
      <div className="stepper" style={{ marginTop: 8 }}>
        {STAGES.map((st, k) => <button key={st.key} className={k === step ? 'on' : k < step ? 'past' : ''} onClick={() => setStep(k)}>{k + 1}. {st.t}</button>)}
      </div>
      <p style={{ marginTop: 10, minHeight: 72 }}><b>{s.t}.</b> {s.d}</p>
      <p className="small muted">Porcentajes y cifras medidos en el ratón (Janeway, <i>Immunobiology</i>). El capítulo solo habla de pro-T → pre-T → T: la nomenclatura DN/DP/SP es la que usa la inmunología actual, basada en los marcadores CD4 y CD8.</p>
    </div>
  )
}

/* ───────── 2 · V(D)J: generar al azar y filtrar ───────── */

const V = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8']
const D = ['D1', 'D2', 'D3']
const J = ['J1', 'J2', 'J3', 'J4']

export function VdjGenerator() {
  const [seed, setSeed] = useState(1)
  const rec = useMemo(() => {
    const r = rng(seed * 97 + 13)
    const pick = <X,>(a: X[]) => a[Math.floor(r() * a.length)]
    const n1 = Math.floor(r() * 4), n2 = Math.floor(r() * 4)
    const bases = 'ACGT'
    const nt = (k: number) => Array.from({ length: k }, () => bases[Math.floor(r() * 4)]).join('')
    // marco de lectura: la suma de nucleótidos añadidos debe ser múltiplo de 3 para que el receptor sea "legible"
    const inFrame = (n1 + n2) % 3 === 0
    return { v: pick(V), d: pick(D), j: pick(J), n1: nt(n1), n2: nt(n2), inFrame }
  }, [seed])
  const W = 760, H = 150
  const seg = (x: number, w: number, label: string, fill: string) => (
    <g>
      <rect x={x} y={50} width={w} height={34} rx={6} fill={fill} stroke="var(--border-strong)" />
      <text x={x + w / 2} y={72} fontSize={13} fontWeight={700} textAnchor="middle" fill="#1d2433">{label}</text>
    </g>
  )
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Recombinación V(D)J simulada">
        <text x={20} y={26} fontSize={12} className="svg-muted">Genoma: {V.length} segmentos V · {D.length} D · {J.length} J (números de juguete; los reales son decenas)</text>
        {seg(60, 120, rec.v, '#b9d3f5')}
        <text x={205} y={72} fontSize={12} textAnchor="middle" fill="var(--warn)" fontFamily="var(--font-mono)">{rec.n1 || '·'}</text>
        {seg(230, 90, rec.d, '#f5d9a8')}
        <text x={345} y={72} fontSize={12} textAnchor="middle" fill="var(--warn)" fontFamily="var(--font-mono)">{rec.n2 || '·'}</text>
        {seg(370, 110, rec.j, '#c9ebc4')}
        <text x={270} y={110} fontSize={11} textAnchor="middle" className="svg-muted">nucleótidos añadidos al azar en las uniones (TdT)</text>
        <g transform="translate(520, 40)">
          <rect width={220} height={56} rx={10} fill={rec.inFrame ? 'var(--ok-soft)' : 'var(--bad-soft)'} stroke={rec.inFrame ? 'var(--ok)' : 'var(--bad)'} />
          <text x={110} y={24} fontSize={13} fontWeight={700} textAnchor="middle" fill={rec.inFrame ? 'var(--ok)' : 'var(--bad)'}>{rec.inFrame ? 'Receptor legible' : 'Marco de lectura roto'}</text>
          <text x={110} y={43} fontSize={11} textAnchor="middle" className="svg-muted">{rec.inFrame ? '→ pasa a la selección tímica' : '→ no hay proteína: se descarta'}</text>
        </g>
      </svg>
      <div className="btn-row" style={{ marginTop: 6 }}>
        <button className="btn sm" onClick={() => setSeed((x) => x + 1)}><RefreshCw size={14} /> Recombinar otra célula</button>
        <span className="small muted">Combinaciones de este juguete: {V.length} × {D.length} × {J.length} = {V.length * D.length * J.length}, multiplicadas por las uniones aleatorias.</span>
      </div>
    </div>
  )
}
