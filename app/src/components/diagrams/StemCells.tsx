// Diagramas del módulo 1: autorrenovación (división asimétrica), potencialidad como conjunto de destinos
// (bitmask + entropía), embudo de potencialidad y ensayo de colonias (origen del nombre «UFC»).

import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { CELLS } from '../../content/cells'
import { CellGlyph, rng, type CellSpec } from './CellGlyph'
import { Tex } from '../ui/Tex'

/* ───────────────────────── División asimétrica ───────────────────────── */

type DivMode = 'asim' | 'agota' | 'expande'

interface TNode { kind: 'stem' | 'prog' | 'mature'; children: TNode[] }

const AMPLIFY = 3 // generaciones que un progenitor sigue dividiéndose antes de madurar

function grow(kind: TNode['kind'], depth: number, maxDepth: number, mode: DivMode, age = 0): TNode {
  if (depth >= maxDepth) return { kind, children: [] }
  const next = (k: TNode['kind'], a = 0) => grow(k, depth + 1, maxDepth, mode, a)
  if (kind === 'stem') {
    if (mode === 'asim') return { kind, children: [next('stem'), next('prog')] }
    if (mode === 'agota') return { kind, children: [next('prog'), next('prog')] }
    return { kind, children: [next('stem'), next('stem')] }
  }
  if (kind === 'prog') {
    if (age >= AMPLIFY) return { kind, children: [next('mature')] }
    return { kind, children: [next('prog', age + 1), next('prog', age + 1)] }
  }
  return { kind, children: [next('mature')] }
}

function countGen(root: TNode, maxDepth: number) {
  const rows: { stem: number; prog: number; mature: number }[] = Array.from({ length: maxDepth + 1 }, () => ({ stem: 0, prog: 0, mature: 0 }))
  const walk = (n: TNode, d: number) => { rows[d][n.kind]++; n.children.forEach((c) => walk(c, d + 1)) }
  walk(root, 0)
  return rows
}

const STEM_SPEC: CellSpec = { cyto: 0.2, cytoColor: '#e9c46a', nucleus: { shape: 'round', r: 0.62, density: 0.35 } }
const PROG_SPEC: CellSpec = { cyto: 0.1, nucleus: { shape: 'round', r: 0.66, density: 0.3 } }

export function AsymmetricDivision() {
  const [mode, setMode] = useState<DivMode>('asim')
  const [gen, setGen] = useState(4)
  const MAXD = 6
  const root = useMemo(() => grow('stem', 0, MAXD, mode), [mode])
  const rows = useMemo(() => countGen(root, MAXD), [root])

  // Layout: cada nodo ocupa un ancho proporcional a sus hojas visibles hasta "gen"
  const W = 860, rowH = 56, top = 26
  const leaves = (n: TNode, d: number): number => (d >= gen || n.children.length === 0 ? 1 : n.children.reduce((a, c) => a + leaves(c, d + 1), 0))
  const els: React.ReactNode[] = []
  const place = (n: TNode, d: number, x0: number, x1: number, px?: number, py?: number) => {
    const x = (x0 + x1) / 2, y = top + d * rowH
    const total = leaves(n, d)
    const r = Math.max(3, Math.min(16, ((x1 - x0) / 2) * 0.7))
    if (px !== undefined && py !== undefined) els.push(<line key={`l${d}-${x}`} x1={px} y1={py} x2={x} y2={y} stroke="var(--border-strong)" strokeWidth={1.2} />)
    if (d < gen) {
      let cx = x0
      n.children.forEach((c) => {
        const w = ((x1 - x0) * leaves(c, d + 1)) / total
        place(c, d + 1, cx, cx + w, x, y)
        cx += w
      })
    }
    const spec = n.kind === 'stem' ? STEM_SPEC : n.kind === 'prog' ? PROG_SPEC : CELLS.neutrofilo.spec
    els.push(<g key={`n${d}-${x}`}>{n.kind === 'mature' ? <CellGlyph spec={CELLS.eritrocito.spec} cx={x} cy={y} r={r * 0.8} seed={3} /> : <CellGlyph spec={spec} cx={x} cy={y} r={r} seed={d + 2} />}</g>)
  }
  place(root, 0, 20, W - 20)
  const H = top + gen * rowH + 26

  // Gráfico de conteos por generación
  const CW = 360, CH = 230, pl = 34, pb = 30
  const maxV = Math.max(...rows.map((r) => Math.max(r.stem, r.prog + r.mature)), 2)
  const lx = (g: number) => pl + (g * (CW - pl - 10)) / MAXD
  const ly = (v: number) => 46 + (1 - Math.log2(v + 1) / Math.log2(maxV + 1)) * (CH - pb - 46)
  const path = (f: (r: (typeof rows)[number]) => number) => rows.map((r, g) => `${g ? 'L' : 'M'}${lx(g)} ${ly(f(r))}`).join(' ')

  const MODES: { id: DivMode; label: string; text: string }[] = [
    { id: 'asim', label: 'Asimétrica (normal)', text: 'Una hija sigue siendo CMHem y la otra se diferencia. El número de células madre se mantiene constante (1) mientras la producción de células diferenciadas crece: es la autorrenovación.' },
    { id: 'agota', label: 'Sin autorrenovación', text: 'Si las dos hijas se diferenciaran, la reserva de células madre se agotaría en una sola división: el sistema produciría una «ráfaga» de células y luego se apagaría para siempre.' },
    { id: 'expande', label: 'Simétrica autorrenovadora', text: '(Dato extra) Ambas hijas siguen siendo células madre: el pool de CMHem se expande exponencialmente. Ocurre, por ejemplo, en el desarrollo o tras un daño, pero sin producir células sanguíneas.' },
  ]
  const cur = MODES.find((m) => m.id === mode)!

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg">{MODES.map((m) => <button key={m.id} className={mode === m.id ? 'on' : ''} onClick={() => setMode(m.id)}>{m.label}</button>)}</div>
        <div className="range-row" style={{ flex: 1, minWidth: 260, margin: 0, gridTemplateColumns: '110px 1fr 40px' }}>
          <span>Generaciones</span>
          <input type="range" min={1} max={MAXD} value={gen} onChange={(e) => setGen(+e.target.value)} />
          <output>{gen}</output>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>{els}</svg>
      <div className="legend-row" style={{ margin: '4px 0 12px' }}>
        <span><span className="swatch" style={{ background: '#e9c46a', borderRadius: 99 }} /> Célula madre (CMHem)</span>
        <span><span className="swatch" style={{ background: 'rgb(80,98,200)', borderRadius: 99 }} /> Progenitor en diferenciación (se divide {AMPLIFY} veces)</span>
        <span><span className="swatch" style={{ background: '#de5264', borderRadius: 99 }} /> Célula madura (ya no se divide)</span>
      </div>
      <div className="grid-2" style={{ alignItems: 'center' }}>
        <svg viewBox={`0 0 ${CW} ${CH}`} style={{ width: '100%' }}>
          {[0, 1, 3, 7, 15, 31, 63].filter((v) => v <= maxV).map((v) => (
            <g key={v}><line x1={pl} x2={CW - 10} y1={ly(v)} y2={ly(v)} stroke="var(--border)" /><text x={pl - 5} y={ly(v) + 4} fontSize={12} textAnchor="end" className="svg-muted">{v}</text></g>
          ))}
          {rows.map((_, g) => <text key={g} x={lx(g)} y={CH - 10} fontSize={12} textAnchor="middle" className="svg-muted">{g}</text>)}
          <path d={path((r) => r.prog + r.mature)} fill="none" stroke="var(--baso)" strokeWidth={2.5} />
          <path d={path((r) => r.stem)} fill="none" stroke="#d1a035" strokeWidth={3} />
          <line x1={lx(gen)} x2={lx(gen)} y1={46} y2={CH - pb} stroke="var(--accent)" strokeDasharray="3 3" />
          <rect x={pl} y={8} width={14} height={4} fill="#d1a035" /><text x={pl + 20} y={14} fontSize={13} fill="#a87516" fontWeight={700}>células madre</text>
          <rect x={pl} y={26} width={14} height={4} fill="var(--baso)" /><text x={pl + 20} y={32} fontSize={13} fill="var(--baso)" fontWeight={700}>células diferenciadas (progenitores + maduras)</text>
        </svg>
        <div>
          <p style={{ marginTop: 0 }}>{cur.text}</p>
          <p className="mono small" style={{ background: 'var(--bg-sunken)', padding: '8px 12px', borderRadius: 8 }}>
            Generación {gen}: madre = {rows[gen].stem} · progenitores = {rows[gen].prog} · maduras = {rows[gen].mature}
          </p>
          <p className="small muted">Eje Y en escala logarítmica (log₂). Modelo simplificado: el número real de divisiones varía según el linaje.</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── Potencialidad como conjunto de destinos (bitmask) ───────────────────────── */

const FATES = [
  { id: 'Eri', name: 'Eritrocito', cell: 'eritrocito' },
  { id: 'Plq', name: 'Plaqueta', cell: 'megacariocito' },
  { id: 'Neu', name: 'Neutrófilo', cell: 'neutrofilo' },
  { id: 'Eos', name: 'Eosinófilo', cell: 'eosinofilo' },
  { id: 'Bas', name: 'Basófilo', cell: 'basofilo' },
  { id: 'Mon', name: 'Monocito', cell: 'monocito' },
  { id: 'Mas', name: 'Mastocito', cell: 'basofilo' },
  { id: 'Den', name: 'Cél. dendrítica', cell: 'macrofago' },
  { id: 'LB', name: 'Linfocito B', cell: 'linfocito-b' },
  { id: 'LT', name: 'Linfocito T', cell: 'linfocito-t' },
  { id: 'NK', name: 'NK', cell: 'nk' },
] as const
type Fate = (typeof FATES)[number]['id']

interface PNode { id: string; label: string; sub: string; fates: Fate[]; children: string[]; note?: string }

const PTREE: Record<string, PNode> = {
  cmhem: { id: 'cmhem', label: 'CMHem', sub: 'célula madre pluripotente', fates: ['Eri', 'Plq', 'Neu', 'Eos', 'Bas', 'Mon', 'Mas', 'Den', 'LB', 'LT', 'NK'], children: ['mie', 'lin'] },
  mie: { id: 'mie', label: 'CMP mieloide · UFC-GEMM (PM)', sub: 'progenitor mieloide', fates: ['Eri', 'Plq', 'Neu', 'Eos', 'Bas', 'Mon', 'Mas', 'Den'], children: ['mege', 'gm'], note: 'El capítulo incluye mastocitos y células dendríticas en la línea mieloide, sin detallar desde qué UFC se originan.' },
  lin: { id: 'lin', label: 'CMP linfoide · CML (PL)', sub: 'progenitor linfoide', fates: ['LB', 'LT', 'NK'], children: ['cmlt', 'cmlb'] },
  mege: { id: 'mege', label: 'UFC-MegE', sub: 'bipotente', fates: ['Eri', 'Plq'], children: ['ufce', 'ufcmeg'] },
  gm: { id: 'gm', label: 'UFC-GM', sub: 'bipotente (granulocitos + monocitos)', fates: ['Neu', 'Eos', 'Bas', 'Mon'], children: ['ufcg', 'ufcm'] },
  ufce: { id: 'ufce', label: 'CMHem-E → UFC-E', sub: 'unipotente', fates: ['Eri'], children: [] },
  ufcmeg: { id: 'ufcmeg', label: 'UFC-Meg', sub: 'unipotente', fates: ['Plq'], children: [] },
  ufcg: { id: 'ufcg', label: 'UFC de granulocitos', sub: 'forma 3 tipos de colonias', fates: ['Neu', 'Eos', 'Bas'], children: ['gneu', 'geos', 'gbas'] },
  ufcm: { id: 'ufcm', label: 'UFC-M', sub: 'unipotente', fates: ['Mon'], children: [] },
  gneu: { id: 'gneu', label: 'Colonia neutrófila', sub: 'unipotente', fates: ['Neu'], children: [] },
  geos: { id: 'geos', label: 'Colonia eosinófila', sub: 'unipotente', fates: ['Eos'], children: [] },
  gbas: { id: 'gbas', label: 'Colonia basófila', sub: 'unipotente', fates: ['Bas'], children: [] },
  cmlt: { id: 'cmlt', label: 'CMLT', sub: 'célula madre linfoide T', fates: ['LT', 'NK'], children: ['ct', 'cnk'] },
  cmlb: { id: 'cmlb', label: 'CMLB', sub: 'unipotente', fates: ['LB'], children: [] },
  ct: { id: 'ct', label: 'Linaje T', sub: 'unipotente', fates: ['LT'], children: [] },
  cnk: { id: 'cnk', label: 'Linaje NK', sub: 'unipotente', fates: ['NK'], children: [] },
}

const potencyName = (n: number) => (n >= 11 ? 'pluripotente' : n > 2 ? 'multipotente' : n === 2 ? 'bipotente' : 'unipotente')

export function PotencyExplorer() {
  const [path, setPath] = useState<string[]>(['cmhem'])
  const node = PTREE[path[path.length - 1]]
  const n = node.fates.length
  const H = Math.log2(n)
  const mask = FATES.map((f) => (node.fates.includes(f.id) ? 1 : 0)).join('')

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 12 }}>
        <span className="small muted">Ruta:</span>
        {path.map((p, i) => (
          <button key={p} className={`btn sm ${i === path.length - 1 ? 'on' : ''}`} onClick={() => setPath(path.slice(0, i + 1))}>{PTREE[p].label.split(' · ')[0]}</button>
        ))}
        <button className="btn sm ghost" onClick={() => setPath(['cmhem'])}><RotateCcw size={13} /> Reiniciar</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${FATES.length}, minmax(0, 1fr))`, gap: 6 }}>
        {FATES.map((f) => {
          const on = node.fates.includes(f.id)
          return (
            <div key={f.id} style={{
              borderRadius: 8, border: `2px solid ${on ? 'var(--accent)' : 'var(--border)'}`, background: on ? 'var(--accent-soft)' : 'var(--bg-sunken)',
              textAlign: 'center', padding: '6px 2px', opacity: on ? 1 : 0.45, transition: 'all .25s',
            }}>
              <svg viewBox="0 0 60 60" style={{ width: '100%', maxWidth: 44 }}><CellGlyph spec={CELLS[f.cell].spec} cx={30} cy={30} r={f.cell === 'megacariocito' ? 26 : 22} seed={4} /></svg>
              <div className="mono" style={{ fontWeight: 800, fontSize: '1rem' }}>{on ? 1 : 0}</div>
              <div style={{ fontSize: '.72rem', lineHeight: 1.2, color: 'var(--text-2)' }}>{f.name}</div>
            </div>
          )
        })}
      </div>

      <div className="grid-2" style={{ marginTop: 14, alignItems: 'start' }}>
        <div className="card">
          <div className="muted small">Célula actual</div>
          <div style={{ fontWeight: 800, fontSize: '1.15rem', fontFamily: 'var(--font-display)' }}>{node.label}</div>
          <div className="small muted">{node.sub}</div>
          <dl className="kv" style={{ marginTop: 10 }}>
            <dt>Bitmask</dt><dd className="mono">{mask}</dd>
            <dt>|destinos|</dt><dd className="mono">{n}</dd>
            <dt>Potencialidad</dt><dd><b>{potencyName(n)}</b></dd>
            <dt>Entropía</dt><dd><Tex>{`H = \\log_2 ${n} = ${H.toFixed(2)}\\ \\text{bits}`}</Tex></dd>
          </dl>
          {node.note && <p className="small" style={{ marginTop: 8, color: 'var(--warn)' }}>{node.note}</p>}
        </div>
        <div>
          <div className="small muted" style={{ marginBottom: 6 }}>{node.children.length ? 'Elige el siguiente paso de diferenciación:' : 'Célula comprometida con un único destino: fin de la rama.'}</div>
          <div style={{ display: 'grid', gap: 8 }}>
            {node.children.map((c) => {
              const ch = PTREE[c]
              return (
                <button key={c} className="btn" style={{ justifyContent: 'space-between' }} onClick={() => setPath([...path, c])}>
                  <span>→ {ch.label}</span>
                  <span className="mono small muted">{ch.fates.length} destinos · {Math.log2(ch.fates.length).toFixed(2)} bits</span>
                </button>
              )
            })}
          </div>
          <EntropyBar path={path} />
        </div>
      </div>
    </div>
  )
}

function EntropyBar({ path }: { path: string[] }) {
  const max = Math.log2(11)
  return (
    <div style={{ marginTop: 14 }}>
      <div className="small muted" style={{ marginBottom: 4 }}>Entropía a lo largo de la ruta (bits de «incertidumbre sobre el destino»):</div>
      {path.map((p) => {
        const h = Math.log2(PTREE[p].fates.length)
        return (
          <div key={p} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 44px', gap: 8, alignItems: 'center', fontSize: '.8rem', margin: '3px 0' }}>
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{PTREE[p].label.split(' · ')[0]}</span>
            <div style={{ background: 'var(--bg-sunken)', borderRadius: 99, height: 10 }}>
              <div style={{ width: `${(h / max) * 100}%`, height: '100%', borderRadius: 99, background: 'linear-gradient(90deg, var(--l-stem), var(--accent))', minWidth: h === 0 ? 0 : 4 }} />
            </div>
            <span className="mono">{h.toFixed(2)}</span>
          </div>
        )
      })}
    </div>
  )
}

/* ───────────────────────── Embudo de potencialidad ───────────────────────── */

export function PotencyFunnel() {
  const levels = [
    { name: 'Pluripotente', ex: 'CMHem', n: 'todos los linajes', w: 1, color: 'var(--l-stem)', auto: true },
    { name: 'Multipotente', ex: 'UFC-GEMM (PM) · CML (PL)', n: 'varios linajes', w: 0.78, color: 'var(--l-gran)', auto: false },
    { name: 'Bipotente', ex: 'UFC-MegE · UFC-GM', n: '2 linajes', w: 0.56, color: 'var(--l-meg)', auto: false },
    { name: 'Unipotente', ex: 'UFC-E · UFC-Meg · UFC-M · CMLB', n: '1 linaje', w: 0.36, color: 'var(--l-ery)', auto: false },
  ]
  const W = 800, rowH = 66, cx = 245
  return (
    <svg viewBox={`0 0 ${W} ${levels.length * rowH + 40}`} style={{ width: '100%' }}>
      {levels.map((l, i) => {
        const w0 = 460 * l.w, w1 = 460 * (levels[i + 1]?.w ?? l.w * 0.7)
        const y = 10 + i * rowH
        return (
          <g key={l.name}>
            <path d={`M ${cx - w0 / 2} ${y} L ${cx + w0 / 2} ${y} L ${cx + w1 / 2} ${y + rowH - 6} L ${cx - w1 / 2} ${y + rowH - 6} Z`} fill={l.color} opacity={0.85} />
            <text x={cx} y={y + 27} textAnchor="middle" fontSize={17} fontWeight={800} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{l.name}</text>
            <text x={cx} y={y + 46} textAnchor="middle" fontSize={13.5} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{l.n}</text>
            <text x={505} y={y + 28} fontSize={14.5} className="svg-text" fontWeight={600}>{l.ex}</text>
            {l.auto && <text x={505} y={y + 47} fontSize={13} fill="var(--ok)" fontWeight={700}>✓ se autorrenueva</text>}
            {!l.auto && <text x={505} y={y + 47} fontSize={13} fill="var(--bad)">✗ no se autorrenueva</text>}
          </g>
        )
      })}
      <g transform={`translate(${W - 16}, 10)`}>
        <line x1={0} y1={0} x2={0} y2={levels.length * rowH - 10} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#pf-arr)" />
        <defs><marker id="pf-arr" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 0L5 10z" fill="var(--text-3)" /></marker></defs>
      </g>
      <text x={W - 40} y={levels.length * rowH + 32} textAnchor="end" fontSize={13} className="svg-muted">diferenciación → menos opciones, más especialización</text>
    </svg>
  )
}

/* ───────────────────────── Ensayo de colonias (origen del nombre «UFC») ───────────────────────── */

const COLONY_TYPES = [
  { id: 'UFC-E', cells: ['eritrocito', 'eritroblasto-ortocromatico'], text: 'Colonia roja: solo células eritroides (unipotente).' },
  { id: 'UFC-Meg', cells: ['megacariocito'], text: 'Colonia de pocos megacariocitos gigantes (unipotente).' },
  { id: 'UFC-GM', cells: ['neutrofilo', 'monocito', 'mielocito'], text: 'Colonia mixta de granulocitos y monocitos (bipotente).' },
  { id: 'UFC-MegE', cells: ['eritrocito', 'megacariocito', 'eritroblasto-policromatofilo'], text: 'Colonia con células eritroides y megacariocitos (bipotente).' },
  { id: 'UFC-GEMM', cells: ['neutrofilo', 'eritrocito', 'monocito', 'megacariocito', 'eosinofilo', 'basofilo'], text: 'Colonia «mixta» con todas las líneas mieloides (multipotente).' },
] as const

export function ColonyAssay() {
  const [t, setT] = useState<(typeof COLONY_TYPES)[number]['id']>('UFC-E')
  const col = COLONY_TYPES.find((c) => c.id === t)!
  const cells = useMemo(() => {
    const r = rng(t.length * 31 + t.charCodeAt(4))
    const out: { x: number; y: number; id: string; s: number }[] = []
    const n = t === 'UFC-Meg' ? 6 : 46
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2
      const d = Math.sqrt(r()) * (t === 'UFC-Meg' ? 42 : 62)
      const id = col.cells[Math.floor(r() * col.cells.length)]
      out.push({ x: 200 + d * Math.cos(a), y: 150 + d * Math.sin(a), id, s: i })
    }
    return out
  }, [t, col.cells])
  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <svg viewBox="0 0 400 300" style={{ width: '100%' }}>
        <circle cx={200} cy={150} r={135} fill="#f3e6c9" stroke="#b9a77d" strokeWidth={5} />
        <circle cx={200} cy={150} r={125} fill="#efe0bd" opacity={0.6} />
        {/* colonias de fondo (otras UFC) */}
        {[[110, 90], [290, 210], [120, 220]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="rgba(120,100,160,.25)" />)}
        {cells.map((c) => {
          const def = CELLS[c.id]
          const r = c.id === 'megacariocito' ? 15 : 6.5
          return <CellGlyph key={c.s} spec={def.spec} cx={c.x} cy={c.y} r={r} seed={c.s} />
        })}
        <text x={200} y={294} textAnchor="middle" fontSize={11} className="svg-muted">placa de cultivo semisólido (vista superior)</text>
      </svg>
      <div>
        <p className="small muted" style={{ marginTop: 0 }}>Elige qué progenitor se sembró:</p>
        <div className="btn-row">{COLONY_TYPES.map((c) => <button key={c.id} className={`btn sm ${t === c.id ? 'on' : ''}`} onClick={() => setT(c.id)}>{c.id}</button>)}</div>
        <p style={{ marginTop: 12 }}><b>{col.id}:</b> {col.text}</p>
        <p className="small">Cada colonia es un <b>clon</b>: todas sus células descienden de una sola célula sembrada. Mirando qué tipos celulares contiene la colonia se deduce la potencialidad del progenitor que la formó.</p>
      </div>
    </div>
  )
}
