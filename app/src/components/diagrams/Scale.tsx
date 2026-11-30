// Todas las células a escala real (µm), con regla. Permite incluir o excluir el megacariocito, que empequeñece al resto.

import { useState } from 'react'
import { CELLS, LINEAGE_COLOR, type Lineage } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

const ORDER: { lin: Lineage; ids: string[] }[] = [
  { lin: 'ery', ids: ['proeritroblasto', 'eritroblasto-basofilo', 'eritroblasto-policromatofilo', 'eritroblasto-ortocromatico', 'reticulocito', 'eritrocito'] },
  { lin: 'gran', ids: ['mieloblasto', 'promielocito', 'mielocito', 'metamielocito', 'banda', 'neutrofilo', 'eosinofilo', 'basofilo'] },
  { lin: 'mono', ids: ['monoblasto', 'promonocito', 'monocito', 'macrofago'] },
  { lin: 'lymph', ids: ['linfoblasto', 'linfocito', 'nk', 'celula-plasmatica'] },
  { lin: 'meg', ids: ['megacarioblasto', 'promegacariocito', 'megacariocito', 'plaqueta'] },
]

const SHORT: Record<string, string> = {
  proeritroblasto: 'Proeritro-|blasto', 'eritroblasto-basofilo': 'E. basófilo', 'eritroblasto-policromatofilo': 'E. policro-|matófilo',
  'eritroblasto-ortocromatico': 'E. orto-|cromático', reticulocito: 'Reticulo-|cito', eritrocito: 'Eritrocito',
  mieloblasto: 'Mieloblasto', promielocito: 'Promielocito', mielocito: 'Mielocito', metamielocito: 'Metamie-|locito', banda: 'Banda',
  neutrofilo: 'Neutrófilo', eosinofilo: 'Eosinófilo', basofilo: 'Basófilo', monoblasto: 'Monoblasto', promonocito: 'Promono-|cito',
  monocito: 'Monocito', macrofago: 'Macrófago', linfoblasto: 'Pro/pre-|linfocito', linfocito: 'Linfocito', nk: 'NK',
  'celula-plasmatica': 'Célula|plasmática', megacarioblasto: 'Megacario-|blasto', promegacariocito: 'Promegaca-|riocito',
  megacariocito: 'Megacariocito', plaqueta: 'Plaqueta',
}

export function AllCellsToScale() {
  const [mega, setMega] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const pxPerUm = mega ? 2.8 : 4.2
  const W = 840
  const rowGap = 14
  let y = 20
  const rows = ORDER.map((row) => {
    const ids = row.ids.filter((id) => mega || id !== 'megacariocito')
    const maxD = Math.max(...ids.map((id) => ((CELLS[id].um[0] + CELLS[id].um[1]) / 2) * pxPerUm))
    const h = Math.max(maxD, 30) + 58
    const top = y
    y += h + rowGap
    let x = 150
    const items = ids.map((id) => {
      const c = CELLS[id]
      const d = ((c.um[0] + c.um[1]) / 2) * pxPerUm
      const cx = x + Math.max(d, 58) / 2
      x += Math.max(d, 58) + 14
      return { id, c, d, cx, cy: top + maxD / 2 + 6 }
    })
    return { row, items, top, h }
  })
  const H = y + 30
  const hv = hover ? CELLS[hover] : null

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <label className="check"><input type="checkbox" checked={mega} onChange={(e) => setMega(e.target.checked)} /> Incluir el megacariocito ({CELLS.megacariocito.um[0]}–{CELLS.megacariocito.um[1]} µm en humanos)</label>
        <span className="muted small">Pasa el cursor sobre una célula para ver su tamaño.</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        {rows.map(({ row, items, top, h }) => (
          <g key={row.lin}>
            <rect x={8} y={top} width={6} height={h - 20} rx={3} fill={LINEAGE_COLOR[row.lin]} />
            <text x={22} y={top + 16} fontSize={13.5} fontWeight={700} className="svg-text">
              {row.lin === 'ery' ? 'Eritroide' : row.lin === 'gran' ? 'Granulocítico' : row.lin === 'mono' ? 'Monocítico' : row.lin === 'lymph' ? 'Linfoide' : 'Megacariocítico'}
            </text>
            {items.map((it) => (
              <g key={it.id} onMouseEnter={() => setHover(it.id)} onMouseLeave={() => setHover(null)} style={{ cursor: 'help' }}>
                <CellGlyph spec={it.c.spec} cx={it.cx} cy={it.cy} r={it.d / 2} seed={it.id.length} highlight={hover === it.id} />
                {SHORT[it.id].split('|').map((t, li) => (
                  <text key={li} x={it.cx} y={it.cy + it.d / 2 + 15 + li * 12.5} fontSize={11.5} textAnchor="middle" className="svg-muted">{t}</text>
                ))}
              </g>
            ))}
          </g>
        ))}
        <g transform={`translate(150, ${H - 18})`}>
          <line x1={0} x2={pxPerUm * (mega ? 100 : 20)} y1={0} y2={0} stroke="var(--text)" strokeWidth={3} />
          {Array.from({ length: (mega ? 10 : 4) + 1 }).map((_, k) => (
            <line key={k} x1={k * pxPerUm * (mega ? 10 : 5)} x2={k * pxPerUm * (mega ? 10 : 5)} y1={-5} y2={5} stroke="var(--text)" strokeWidth={1.5} />
          ))}
          <text x={pxPerUm * (mega ? 100 : 20) + 8} y={4} fontSize={12} className="svg-text">{mega ? '100 µm' : '20 µm'}</text>
        </g>
      </svg>
      <div style={{ minHeight: 26 }} className="small">
        {hv ? <><b>{hv.name}</b>: {hv.um[0]}–{hv.um[1]} µm {hv.human ? '(humano)' : hv.pdfSize ? '(dato del PDF)' : '(valor orientativo)'}{hv.sizeNote && <span className="muted"> · {hv.sizeNote}</span>}</> : <span className="muted">—</span>}
      </div>
    </div>
  )
}
