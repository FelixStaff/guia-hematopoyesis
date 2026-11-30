// Árbol de linajes hematopoyéticos interactivo (reconstrucción de las Figs. 4 y 11).
// Reutilizable: highlight (resaltar nodos), cytokine (superponer dianas de una citocina), compact (sin panel), onSelect.

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CELLS, LINEAGE_COLOR, LINEAGE_NAME } from '../../content/cells'
import { cytokine as getCytokine, cytokinesOn } from '../../content/cytokines'
import { LEAVES, LINEAGE_NODES, NODE, ancestors, descendants, reachableLeaves, type LNode } from '../../content/lineage'
import { displayNum, moduleByNum } from '../../content/modules'
import { CellGlyph } from './CellGlyph'
import { T } from '../ui/Term'

const W = 1000
/** Nodos cuya etiqueta va a la izquierda para evitar solapamientos. */
const LEFT_LABEL = new Set(['cmhe', 'ufcm', 'ufce', 'cmlb', 'linfocito-b'])
const ROW = 80
const TOP = 46
const BOTTOM_DEPTH = 6

interface Pos { x: number; y: number; r: number; side: 'right' | 'left' | 'below' }

function depthOf(id: string) { return ancestors(id).length }

/** Disposición: hojas equiespaciadas abajo (con hueco entre mieloide y linfoide); nodos internos = media de sus hijos. */
function computeLayout(): Map<string, Pos> {
  const pos = new Map<string, Pos>()
  const firstLymph = LEAVES.findIndex((id) => NODE.get(id)!.lineage === 'lymph')
  const firstEry = LEAVES.indexOf('eritrocito')
  LEAVES.forEach((id, i) => {
    const x = 58 + i * 102 + (i >= firstEry ? 30 : 0) + (i >= firstLymph ? 34 : 0)
    pos.set(id, { x, y: TOP + BOTTOM_DEPTH * ROW, r: id === 'plaqueta' ? 18 : 25, side: 'below' })
  })
  const place = (id: string): number => {
    const p = pos.get(id)
    if (p) return p.x
    const n = NODE.get(id)!
    const xs = n.children.map(place)
    const x = xs.reduce((a, b) => a + b, 0) / xs.length
    const r = id === 'megacariocito' ? 28 : n.kind === 'stem' ? 22 : 19
    const side: Pos['side'] = LEFT_LABEL.has(id) ? 'left' : 'right'
    pos.set(id, { x, y: TOP + depthOf(id) * ROW, r, side })
    return x
  }
  place('cmhem')
  return pos
}

const LAYOUT = computeLayout()
const H = TOP + BOTTOM_DEPTH * ROW + 56

export interface LineageTreeProps {
  highlight?: string[]
  cytokine?: string
  compact?: boolean
  onSelect?: (id: string | null) => void
  selected?: string | null
}

export function LineageTree({ highlight, cytokine, compact = false, onSelect, selected: selCtl }: LineageTreeProps) {
  const [selLocal, setSelLocal] = useState<string | null>(null)
  const selected = selCtl !== undefined ? selCtl : selLocal
  const select = (id: string | null) => { setSelLocal(id); onSelect?.(id) }
  const cyt = cytokine ? getCytokine(cytokine) : undefined

  const state = useMemo(() => {
    const m = new Map<string, 'path' | 'desc' | 'dim' | 'normal'>()
    if (selected) {
      const path = new Set([...ancestors(selected), selected])
      const desc = new Set(descendants(selected))
      LINEAGE_NODES.forEach((n) => m.set(n.id, path.has(n.id) ? 'path' : desc.has(n.id) ? 'desc' : 'dim'))
    } else if (highlight && highlight.length) {
      const hs = new Set(highlight)
      LINEAGE_NODES.forEach((n) => m.set(n.id, hs.has(n.id) ? 'path' : 'dim'))
    } else LINEAGE_NODES.forEach((n) => m.set(n.id, 'normal'))
    return m
  }, [selected, highlight])

  const target = (id: string) => cyt?.targets.find((t) => t.node === id)
  const opacityOf = (id: string) => {
    const s = state.get(id)
    if (s === 'dim') return 0.22
    if (cyt && !target(id) && s === 'normal') return 0.5
    return 1
  }

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Árbol de linajes hematopoyéticos">
        <defs>
          <marker id="lt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--l-stem)" />
          </marker>
        </defs>
        {/* Bandas de fondo */}
        <text x={12} y={TOP + 4} fontSize={13} className="svg-muted">célula madre</text>
        <text x={12} y={TOP + ROW * 3 + 4} fontSize={13} className="svg-muted">progenitores</text>
        <text x={12} y={TOP + BOTTOM_DEPTH * ROW - 48} fontSize={13} className="svg-muted">células maduras ↓</text>
        <line x1={10} x2={W - 10} y1={TOP + BOTTOM_DEPTH * ROW - 42} y2={TOP + BOTTOM_DEPTH * ROW - 42} stroke="var(--border)" strokeDasharray="3 5" />
        {!compact && (
          <>
            <text x={60} y={TOP + ROW * 2 - 30} fontSize={15} fontWeight={700} fill="var(--text-3)">RAMA MIELOIDE</text>
            <text x={W - 20} y={TOP + ROW * 2 - 30} fontSize={15} fontWeight={700} fill="var(--text-3)" textAnchor="end">RAMA LINFOIDE</text>
          </>
        )}

        {/* Aristas */}
        {LINEAGE_NODES.flatMap((n) =>
          n.children.map((c) => {
            const a = LAYOUT.get(n.id)!, b = LAYOUT.get(c)!
            const child = NODE.get(c)!
            const s = state.get(c)
            const on = s === 'path' || s === 'desc'
            const y1 = a.y + a.r, y2 = b.y - b.r - 2
            const my = (y1 + y2) / 2
            return (
              <path key={n.id + c} d={`M${a.x} ${y1} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${y2}`}
                fill="none" stroke={LINEAGE_COLOR[child.lineage === 'stem' ? n.lineage : child.lineage]}
                strokeWidth={on ? 3.5 : 2} opacity={Math.min(opacityOf(c), opacityOf(n.id)) * (on ? 1 : 0.75)}
                className={s === 'path' ? 'flow' : undefined} />
            )
          }),
        )}

        {/* Autorrenovación de la CMHem */}
        {(() => {
          const p = LAYOUT.get('cmhem')!
          return (
            <g opacity={opacityOf('cmhem')}>
              <path d={`M ${p.x - p.r - 2} ${p.y + 6} C ${p.x - 70} ${p.y + 30}, ${p.x - 70} ${p.y - 30}, ${p.x - p.r - 2} ${p.y - 6}`} fill="none" stroke="var(--l-stem)" strokeWidth={2} markerEnd="url(#lt-arr)" />
              <text x={p.x - 74} y={p.y + 5} fontSize={14} textAnchor="end" fill="var(--l-stem)" fontWeight={600}>autorrenovación</text>
            </g>
          )
        })()}

        {/* Nodos */}
        {LINEAGE_NODES.map((n) => {
          const p = LAYOUT.get(n.id)!
          const t = target(n.id)
          const isSel = selected === n.id
          const color = LINEAGE_COLOR[n.lineage]
          const lx = p.side === 'below' ? p.x : p.side === 'right' ? p.x + p.r + 10 : p.x - p.r - 10
          const anchor = p.side === 'below' ? 'middle' : p.side === 'right' ? 'start' : 'end'
          const ly = p.side === 'below' ? p.y + p.r + 19 : p.y + 3
          const sub = n.aka && n.kind !== 'mature' ? n.aka.find((a) => a.length <= 4 && !n.label.includes(a)) : undefined
          return (
            <g key={n.id} style={{ cursor: 'pointer' }} opacity={opacityOf(n.id)}
              onClick={() => select(selected === n.id ? null : n.id)}
              role="button" aria-label={n.full}>
              <circle cx={p.x} cy={p.y} r={p.r + 10} fill="transparent" />
              {t && (
                <circle cx={p.x} cy={p.y} r={p.r + 8} fill={t.inhib ? 'var(--bad-soft)' : 'var(--ok-soft)'}
                  stroke={t.inhib ? 'var(--bad)' : 'var(--ok)'} strokeWidth={t.role === 'main' ? 3 : 2} strokeDasharray={t.role === 'co' ? '4 3' : undefined} />
              )}
              <circle cx={p.x} cy={p.y} r={p.r + 3} fill="var(--bg-elev)" stroke={color} strokeWidth={isSel ? 4 : 2.5} />
              <CellGlyph spec={CELLS[n.cellId].spec} cx={p.x} cy={p.y} r={p.r} seed={n.id.length * 7 + 3} />
              <text x={lx} y={ly} fontSize={n.kind === 'mature' && n.children.length === 0 ? 15 : 16} fontWeight={700} textAnchor={anchor} className="svg-text">{n.label}</text>
              {sub && !compact && <text x={lx} y={ly + 16} fontSize={13} textAnchor={anchor} className="svg-muted">{sub}</text>}
              {t && (
                <text x={p.x} y={p.y - p.r - 12} fontSize={13} fontWeight={700} textAnchor="middle" fill={t.inhib ? 'var(--bad)' : 'var(--ok)'}>
                  {t.inhib ? '⊣' : '+'} {cyt!.name.split(' o ').pop()}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {!compact && (
        <div className="legend-row" style={{ marginTop: 6 }}>
          {(['stem', 'ery', 'gran', 'mono', 'meg', 'lymph'] as const).map((l) => (
            <span key={l}><span className="swatch" style={{ background: LINEAGE_COLOR[l] }} /> {LINEAGE_NAME[l]}</span>
          ))}
        </div>
      )}
      {!compact && <NodePanel id={selected} onPick={select} />}
    </div>
  )
}

function NodePanel({ id, onPick }: { id: string | null; onPick: (id: string | null) => void }) {
  if (!id) {
    return (
      <p className="muted small" style={{ marginTop: 12 }}>
        Haz clic en cualquier célula para ver su potencialidad, sus descendientes, los factores que actúan sobre ella y dónde se encuentra.
        Se resaltará el camino desde la CMHem (animado) y su descendencia.
      </p>
    )
  }
  const n = NODE.get(id)!
  const path = [...ancestors(id), id]
  const leaves = reachableLeaves(id)
  const desc = descendants(id)
  const cyts = cytokinesOn(id)
  const mod = moduleByNum(n.module)
  return (
    <div className="panel" style={{ marginBottom: 0 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <svg width={64} height={64} viewBox="0 0 100 100"><CellGlyph spec={CELLS[n.cellId].spec} cx={50} cy={50} r={42} seed={5} /></svg>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div className="panel-title">{n.glossId ? <T id={n.glossId}>{n.label}</T> : n.label}</div>
          <div className="muted small">{n.full}{n.aka ? ` · también: ${n.aka.join(', ')}` : ''}</div>
          <p style={{ margin: '8px 0 0', fontSize: '.92rem' }}>{n.desc}</p>
        </div>
        <button className="btn sm ghost" onClick={() => onPick(null)}>Cerrar ✕</button>
      </div>
      <dl className="kv" style={{ marginTop: 12 }}>
        <dt>Tipo</dt><dd>{n.kind === 'stem' ? 'Célula madre' : n.kind === 'progenitor' ? 'Progenitor / precursor' : 'Célula madura'} · linaje {LINEAGE_NAME[n.lineage].toLowerCase()}</dd>
        <dt>Potencialidad</dt><dd><b>{n.potency}</b>{n.children.length > 0 && <> — puede llegar a <b>{leaves.length}</b> tipo{leaves.length > 1 ? 's' : ''} de célula madura</>}</dd>
        <dt>¿Se autorrenueva?</dt><dd>{n.selfRenew ? 'Sí (única en todo el árbol)' : 'No'}</dd>
        <dt>Dónde</dt><dd>{n.where}</dd>
        <dt>Camino</dt><dd>{path.map((p, i) => <span key={p}>{i > 0 && ' → '}<a href="#" onClick={(e) => { e.preventDefault(); onPick(p) }}>{NODE.get(p)!.label}</a></span>)}</dd>
        {desc.length > 0 && <><dt>Descendientes</dt><dd>{desc.map((d) => NODE.get(d)!.label).join(', ')}</dd></>}
        <dt>Factores</dt>
        <dd>{cyts.length === 0 ? <span className="muted">La tabla del capítulo no menciona un factor específico sobre esta célula.</span> :
          cyts.map((c) => {
            const t = c.targets.find((x) => x.node === id)!
            return <span key={c.id} className={`pill ${t.inhib ? 'inhib' : 'stim'}`} style={{ marginRight: 6 }}>{t.inhib ? '⊣ inhibe' : t.role === 'co' ? '+ coestimula' : '+ estimula'}: {c.name}</span>
          })}
        </dd>
        <dt>Vector de destinos</dt>
        <dd><BitVector set={new Set(leaves)} /></dd>
      </dl>
      {mod && <p style={{ margin: '12px 0 0' }}><Link to={`/m/${mod.slug}`}>Ir al módulo {displayNum(mod)}: {mod.short} →</Link></p>}
    </div>
  )
}

/** Representación de la potencialidad como vector de bits sobre las 9 células maduras. */
export function BitVector({ set }: { set: Set<string> }) {
  return (
    <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
      {LEAVES.map((l) => {
        const on = set.has(l)
        const n = NODE.get(l)!
        return (
          <span key={l} title={n.label} style={{
            width: 20, height: 20, borderRadius: 4, display: 'inline-grid', placeItems: 'center', fontSize: 11, fontFamily: 'var(--font-mono)',
            background: on ? LINEAGE_COLOR[n.lineage] : 'var(--bg-sunken)', color: on ? '#fff' : 'var(--text-3)', border: '1px solid var(--border)',
          }}>{on ? 1 : 0}</span>
        )
      })}
      <span className="mono small muted" style={{ marginLeft: 6 }}>|L| = {set.size}</span>
    </span>
  )
}

export type { LNode }
