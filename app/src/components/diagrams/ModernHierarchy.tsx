// Esquema propio del módulo 4 (ampliación): árbol discreto clásico frente a «paisaje» continuo
// (modelo derivado de la secuenciación de células individuales y del seguimiento de linajes).

import { useMemo, useState, type ReactNode } from 'react'
import { rng } from './CellGlyph'

type Pt = [number, number]

/* ───────────── Panel izquierdo: árbol clásico ───────────── */

interface TNode { id: string; x: number; y: number; label: string; es?: string; color: string; leaf?: boolean }

const TREE: TNode[] = [
  { id: 'hsc', x: 225, y: 70, label: 'HSC', es: 'CMHem', color: 'var(--l-stem)' },
  { id: 'mpp', x: 225, y: 140, label: 'MPP', es: 'CMP/UFC-ML', color: 'var(--l-stem)' },
  { id: 'cmp', x: 130, y: 215, label: 'CMP', es: 'UFC-GEMM', color: 'var(--l-gran)' },
  { id: 'clp', x: 350, y: 215, label: 'CLP', es: 'CML', color: 'var(--l-lymph)' },
  { id: 'mep', x: 72, y: 295, label: 'MEP', es: 'UFC-MegE', color: 'var(--l-ery)' },
  { id: 'gmp', x: 188, y: 295, label: 'GMP', es: 'UFC-GM', color: 'var(--l-gran)' },
  { id: 'ery', x: 38, y: 390, label: 'Eri', color: 'var(--l-ery)', leaf: true },
  { id: 'meg', x: 105, y: 390, label: 'Meg', color: 'var(--l-meg)', leaf: true },
  { id: 'gra', x: 160, y: 390, label: 'Gra', color: 'var(--l-gran)', leaf: true },
  { id: 'mon', x: 215, y: 390, label: 'Mon', color: 'var(--l-mono)', leaf: true },
  { id: 'lb', x: 300, y: 390, label: 'B', color: 'var(--l-lymph)', leaf: true },
  { id: 'lt', x: 350, y: 390, label: 'T', color: 'var(--l-lymph)', leaf: true },
  { id: 'nk', x: 400, y: 390, label: 'NK', color: 'var(--l-lymph)', leaf: true },
]
const T_EDGES: [string, string][] = [
  ['hsc', 'mpp'], ['mpp', 'cmp'], ['mpp', 'clp'], ['cmp', 'mep'], ['cmp', 'gmp'],
  ['mep', 'ery'], ['mep', 'meg'], ['gmp', 'gra'], ['gmp', 'mon'], ['clp', 'lb'], ['clp', 'lt'], ['clp', 'nk'],
]
const TN = new Map(TREE.map((n) => [n.id, n]))

/* ───────────── Panel derecho: paisaje continuo ───────────── */

interface Branch { id: string; label: string; color: string; c: [Pt, Pt, Pt, Pt]; n: number }

const ROOT: Pt = [725, 72]
const BRANCHES: Branch[] = [
  { id: 'meg', label: 'Megacariocitos', color: 'var(--l-meg)', c: [ROOT, [705, 105], [600, 150], [540, 235]], n: 55 },
  { id: 'ery', label: 'Eritrocitos', color: 'var(--l-ery)', c: [ROOT, [715, 160], [610, 250], [570, 395]], n: 75 },
  { id: 'gra', label: 'Granulocitos', color: 'var(--l-gran)', c: [ROOT, [735, 190], [700, 300], [672, 405]], n: 75 },
  { id: 'mon', label: 'Monocitos', color: 'var(--l-mono)', c: [ROOT, [740, 195], [770, 300], [782, 405]], n: 60 },
  { id: 'lin', label: 'Linfocitos', color: 'var(--l-lymph)', c: [ROOT, [750, 170], [870, 260], [905, 390]], n: 70 },
]

function bezier([p0, p1, p2, p3]: [Pt, Pt, Pt, Pt], t: number): Pt {
  const u = 1 - t
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]
}

// Rectángulos de «gating» de citometría que discretizan el continuo
const GATES = [
  { id: 'HSC', x: 695, y: 50, w: 62, h: 42 },
  { id: 'MPP', x: 680, y: 96, w: 92, h: 52 },
  { id: 'CMP', x: 660, y: 152, w: 74, h: 70 },
  { id: 'MEP', x: 548, y: 162, w: 108, h: 92 },
  { id: 'GMP', x: 672, y: 236, w: 128, h: 78 },
  { id: 'CLP', x: 790, y: 196, w: 96, h: 90 },
]

const NOTES: Record<'base' | 'meg' | 'gates', ReactNode> = {
  base: <>
    <b>Izquierda:</b> el modelo clásico del capítulo, donde cada célula pertenece a una <i>clase</i> discreta y cada bifurcación es binaria. <b>Derecha:</b> lo que
    muestra la secuenciación de células individuales. Cada punto es una célula colocada según su perfil de expresión génica (algo así como su posición en un espacio latente),
    y las células forman <b>trayectorias continuas</b> que se van separando poco a poco, en lugar de saltar de una caja a otra. Los surcos de fondo representan los
    «valles» del paisaje de Waddington, por los que ruedan las células.
  </>,
  meg: <>
    <b>Vía megacariocítica directa:</b> en ratón, algunas HSC están sesgadas hacia plaquetas y, sin trasplante de por medio, una parte de los megacariocitos parece
    salir de la HSC casi sin pasar por intermedios. En humanos adultos, el destino megacariocítico-eritroide surge directamente de células multipotentes. En el árbol
    clásico, en cambio, el megacariocito estaba a cuatro saltos de la HSC (HSC → MPP → CMP → MEP → Meg).
  </>,
  gates: <>
    <b>Cajas de citometría (<i>gates</i>):</b> las poblaciones con nombre (HSC, MPP, CMP, GMP, MEP, CLP) se definen trazando umbrales sobre unos pocos marcadores de
    superficie. Superpuestas al continuo, se ve el problema: cada caja contiene células en puntos distintos de su trayectoria, y algunas ya están orientadas
    hacia un destino concreto. Es como clasificar un espacio continuo con umbrales: las clases son útiles, pero no son «naturales».
  </>,
}

export function TreeVsLandscape() {
  const [meg, setMeg] = useState(false)
  const [gates, setGates] = useState(false)

  const pts = useMemo(() => {
    const r = rng(7)
    const gauss = () => {
      const u = Math.max(1e-6, r()), v = r()
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
    }
    const out: { x: number; y: number; t: number; b: string; color: string }[] = []
    // nube indiferenciada alrededor de la raíz (las «CLOUD-HSPC»)
    for (let i = 0; i < 45; i++) out.push({ x: ROOT[0] + gauss() * 16, y: ROOT[1] + 18 + Math.abs(gauss()) * 22, t: 0, b: 'stem', color: 'var(--l-stem)' })
    for (const br of BRANCHES) {
      for (let i = 0; i < br.n; i++) {
        const t = Math.pow(r(), 0.85)
        const [x, y] = bezier(br.c, t)
        const s = 4 + 13 * (1 - t)
        out.push({ x: x + gauss() * s, y: y + gauss() * s * 0.6, t, b: br.id, color: t < 0.22 ? 'var(--l-stem)' : br.color })
      }
    }
    return out
  }, [])

  const W = 960, H = 470
  const pathOf = (c: [Pt, Pt, Pt, Pt]) => `M${c[0][0]} ${c[0][1]} C${c[1][0]} ${c[1][1]}, ${c[2][0]} ${c[2][1]}, ${c[3][0]} ${c[3][1]}`

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <label className="check"><input type="checkbox" checked={meg} onChange={(e) => setMeg(e.target.checked)} /> Resaltar la vía megacariocítica directa</label>
        <label className="check"><input type="checkbox" checked={gates} onChange={(e) => setGates(e.target.checked)} /> Superponer las cajas de citometría (clases discretas)</label>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Comparación entre el árbol clásico de la hematopoyesis y el paisaje continuo">
        <defs>
          <marker id="tvl-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
          </marker>
          <marker id="tvl-arr-meg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--l-meg)" />
          </marker>
        </defs>

        {/* ── Panel izquierdo ── */}
        <rect x={6} y={6} width={444} height={H - 12} rx={14} fill="var(--bg-sunken)" />
        <text x={228} y={34} textAnchor="middle" fontSize={16} fontWeight={800} className="svg-text">Árbol discreto (modelo clásico)</text>
        {T_EDGES.map(([a, b]) => {
          const p = TN.get(a)!, q = TN.get(b)!
          const dim = meg && !(['hsc', 'mpp', 'cmp', 'mep', 'meg'].includes(a) && ['mpp', 'cmp', 'mep', 'meg'].includes(b))
          return <line key={a + b} x1={p.x} y1={p.y + 16} x2={q.x} y2={q.y - (q.leaf ? 9 : 16)} stroke="var(--text-3)" strokeWidth={1.6} opacity={dim ? 0.3 : 0.9} markerEnd="url(#tvl-arr)" />
        })}
        {TREE.map((n) => (
          <g key={n.id}>
            {n.leaf ? (
              <>
                <circle cx={n.x} cy={n.y} r={9} fill={n.color} />
                <text x={n.x} y={n.y + 26} textAnchor="middle" fontSize={12.5} className="svg-text">{n.label}</text>
              </>
            ) : (
              <>
                <circle cx={n.x} cy={n.y} r={16} fill="var(--bg-elev)" stroke={n.color} strokeWidth={3} />
                <text x={n.x + 22} y={n.y - 1} fontSize={13.5} fontWeight={800} className="svg-text">{n.label}</text>
                <text x={n.x + 22} y={n.y + 14} fontSize={11} className="svg-muted">{n.es}</text>
              </>
            )}
          </g>
        ))}
        {meg && (
          <g>
            <path d="M 207 80 C 120 110, 95 250, 103 375" fill="none" stroke="var(--l-meg)" strokeWidth={3} strokeDasharray="7 5" markerEnd="url(#tvl-arr-meg)" />
            <text x={96} y={150} textAnchor="end" fontSize={12} fontWeight={700} fill="var(--l-meg)">atajo</text>
            <text x={96} y={165} textAnchor="end" fontSize={12} fontWeight={700} fill="var(--l-meg)">HSC → Meg</text>
          </g>
        )}
        <text x={228} y={H - 18} textAnchor="middle" fontSize={12} className="svg-muted">cada célula pertenece a una caja · bifurcaciones binarias</text>

        {/* ── Panel derecho ── */}
        <rect x={470} y={6} width={484} height={H - 12} rx={14} fill="var(--bg-sunken)" />
        <text x={712} y={34} textAnchor="middle" fontSize={16} fontWeight={800} className="svg-text">Paisaje continuo (células individuales)</text>
        {/* «valles» del paisaje */}
        {BRANCHES.map((br) => (
          <path key={'v' + br.id} d={pathOf(br.c)} fill="none" stroke={br.color} strokeWidth={30} strokeLinecap="round" opacity={meg && br.id !== 'meg' ? 0.04 : 0.1} />
        ))}
        {pts.map((p, i) => {
          const fade = meg && p.b !== 'meg' && p.b !== 'stem'
          return <circle key={i} cx={p.x} cy={p.y} r={3.1} fill={p.color} opacity={fade ? 0.15 : 0.35 + 0.55 * p.t + (p.b === 'stem' ? 0.3 : 0)} />
        })}
        {BRANCHES.map((br) => {
          const [x, y] = br.c[3]
          const below = br.id !== 'meg'
          return (
            <text key={'l' + br.id} x={br.id === 'meg' ? x - 4 : x} y={below ? y + 26 : y + 24} textAnchor={br.id === 'meg' ? 'start' : 'middle'} fontSize={12.5} fontWeight={700} fill={br.color}>
              {br.label}
            </text>
          )
        })}
        <text x={ROOT[0] + 34} y={ROOT[1] - 4} fontSize={12.5} fontWeight={700} fill="var(--l-stem)">HSC y progenitores</text>
        <text x={ROOT[0] + 34} y={ROOT[1] + 11} fontSize={12.5} fontWeight={700} fill="var(--l-stem)">poco «cebados»</text>
        {/* eje de diferenciación */}
        <line x1={492} y1={70} x2={492} y2={400} stroke="var(--text-3)" strokeWidth={1.4} markerEnd="url(#tvl-arr)" />
        <text x={480} y={235} fontSize={11.5} className="svg-muted" textAnchor="middle" transform="rotate(90 480 235)">más diferenciado →</text>
        {gates && GATES.map((g) => (
          <g key={g.id}>
            <rect x={g.x} y={g.y} width={g.w} height={g.h} fill="none" stroke="var(--text)" strokeWidth={1.6} strokeDasharray="5 4" rx={4} />
            <text x={g.x + 4} y={g.y + 13} fontSize={11.5} fontWeight={800} className="svg-text">{g.id}</text>
          </g>
        ))}
        <text x={712} y={H - 18} textAnchor="middle" fontSize={12} className="svg-muted">cada punto = una célula · las trayectorias se separan de forma gradual</text>
      </svg>
      <div className="legend-row" style={{ marginTop: 6 }}>
        {[['var(--l-stem)', 'Indiferenciada'], ['var(--l-meg)', 'Megacariocítico'], ['var(--l-ery)', 'Eritroide'], ['var(--l-gran)', 'Granulocítico'], ['var(--l-mono)', 'Monocítico'], ['var(--l-lymph)', 'Linfoide']].map(([c, l]) => (
          <span key={l}><span className="swatch" style={{ background: c }} />{l}</span>
        ))}
      </div>
      <p style={{ marginTop: 10, marginBottom: 0 }}>{NOTES.base}</p>
      {meg && <p className="small" style={{ marginTop: 8, padding: '8px 12px', borderRadius: 8, background: 'var(--bg-sunken)' }}>{NOTES.meg}</p>}
      {gates && <p className="small" style={{ marginTop: 8, padding: '8px 12px', borderRadius: 8, background: 'var(--bg-sunken)' }}>{NOTES.gates}</p>}
      <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>Esquema propio, cualitativo: las posiciones de los puntos son simuladas, no datos reales.</p>
    </div>
  )
}
