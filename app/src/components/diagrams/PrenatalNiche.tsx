// Módulo 3 · Fase medular: nichos endostal y vascular, y señales inductoras.

import { useState } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

const ITEMS: Record<string, { t: string; d: string }> = {
  reticular: { t: 'Células reticulares secretoras', d: 'En la fase medular se diferencian en el interior de los huesos y secretan sustancias que crean el microambiente necesario para que las CMHem se diferencien a los distintos linajes.' },
  endostio: { t: 'Nicho endostal', d: 'Región cercana al endostio (la superficie interna del hueso). Las CMHem que se instalan aquí reciben mensajes inductores propios de esta zona.' },
  vascular: { t: 'Nicho vascular', d: 'Región cercana a los vasos sanguíneos (sinusoides). Los mensajes inductores aquí son distintos y orientan a otros destinos.' },
  islote: { t: 'Islote eritroide', d: 'Un macrófago central rodeado por precursores eritroides, ubicado cerca del sinusoide: un ejemplo concreto de cómo la localización determina el linaje.' },
  cmhem: { t: 'CMHem que llegan a la MO', d: 'Se ubican en diferentes regiones y forman nichos o compartimentos. Según dónde se localicen, originan células madre de distintos linajes.' },
}

export function NicheDiagram() {
  const [sel, setSel] = useState('cmhem')
  const hv = (k: string) => ({ onMouseEnter: () => setSel(k), style: { cursor: 'help' } as const })
  const hl = (k: string) => (sel === k ? 'var(--accent)' : 'transparent')
  return (
    <div>
      <svg viewBox="0 0 820 360" style={{ width: '100%' }}>
        <defs>
          <marker id="ni-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c98a1e" /></marker>
        </defs>
        {/* hueso y endostio */}
        <g {...hv('endostio')}>
          <rect x={0} y={0} width={820} height={70} fill="#ece6dc" />
          {[80, 260, 450, 640].map((x) => <ellipse key={x} cx={x} cy={32} rx={10} ry={5} fill="#a89f92" />)}
          <rect x={0} y={66} width={820} height={8} fill="#c9b9e6" stroke={hl('endostio')} strokeWidth={3} />
          <text x={12} y={24} fontSize={12} fontWeight={700} fill="#5e564c">Hueso (trabécula)</text>
          <text x={12} y={92} fontSize={11.5} fill="#5a3f72" fontWeight={700}>endostio</text>
        </g>
        {/* médula */}
        <rect x={0} y={74} width={820} height={286} fill="#f8f0f4" />
        {/* sinusoide */}
        <g {...hv('vascular')}>
          <path d="M0 300 C 200 270, 420 330, 820 290 L 820 360 L 0 360 Z" fill="#fde6e8" stroke={sel === 'vascular' ? 'var(--accent)' : '#e9b04a'} strokeWidth={sel === 'vascular' ? 4 : 3} />
          {[100, 260, 420, 580, 740].map((x, i) => <CellGlyph key={x} spec={CELLS.eritrocito.spec} cx={x} cy={330 + (i % 2) * 8} r={11} seed={i} />)}
          <text x={12} y={352} fontSize={11.5} fill="#8a2236" fontWeight={700}>sinusoide</text>
        </g>
        {/* células reticulares */}
        <g {...hv('reticular')}>
          {[[200, 185], [640, 190], [760, 160]].map(([x, y], k) => (
            <g key={k}>
              {Array.from({ length: 5 }).map((_, i) => {
                const a = (i / 5) * Math.PI * 2 + k
                return <path key={i} d={`M ${x} ${y} l ${55 * Math.cos(a)} ${55 * Math.sin(a)}`} stroke="#b07cc9" strokeWidth={4} strokeLinecap="round" />
              })}
              <ellipse cx={x} cy={y} rx={16} ry={11} fill="#b07cc9" stroke={hl('reticular')} strokeWidth={3} />
              {/* señales secretadas */}
              {[0, 1, 2].map((j) => <circle key={j} cx={x + 30 + j * 9} cy={y - 26 - j * 6} r={3} fill="#f0b429" className="pulse" />)}
            </g>
          ))}
        </g>
        {/* CMHem en nicho endostal */}
        <g {...hv('cmhem')}>
          <CellGlyph spec={CELLS.cmhem.spec} cx={330} cy={110} r={17} seed={1} highlight={sel === 'cmhem' || sel === 'endostio'} />
          <CellGlyph spec={CELLS.cmhem.spec} cx={330} cy={250} r={17} seed={2} highlight={sel === 'cmhem' || sel === 'vascular'} />
          <path d="M 300 90 Q 280 100 300 115" stroke="#c98a1e" strokeWidth={2} fill="none" markerEnd="url(#ni-arr)" />
          <path d="M 300 270 Q 285 285 305 280" stroke="#c98a1e" strokeWidth={2} fill="none" markerEnd="url(#ni-arr)" />
          <text x={355} y={106} fontSize={12} fill="#2a2230" fontWeight={700}>CMHem cerca del endostio</text>
          <text x={355} y={122} fontSize={11} fill="#6b5f70">mensajes inductores «A» → ciertos linajes</text>
          <text x={355} y={246} fontSize={12} fill="#2a2230" fontWeight={700}>CMHem cerca del vaso</text>
          <text x={355} y={262} fontSize={11} fill="#6b5f70">mensajes inductores «B» → otros linajes</text>
        </g>
        {/* islote eritroide junto al sinusoide */}
        <g {...hv('islote')}>
          <CellGlyph spec={{ cyto: 0.4, cytoColor: '#d9c9e0', shape: 'macrophage', nucleus: { shape: 'oval', r: 0.3, density: 0.5 } }} cx={110} cy={245} r={30} seed={3} highlight={sel === 'islote'} />
          {['eritroblasto-basofilo', 'eritroblasto-policromatofilo', 'eritroblasto-ortocromatico', 'eritroblasto-policromatofilo', 'proeritroblasto'].map((id, i) => {
            const a = (i / 5) * Math.PI * 2
            return <CellGlyph key={i} spec={CELLS[id].spec} cx={110 + 44 * Math.cos(a)} cy={245 + 44 * Math.sin(a)} r={11} seed={i + 9} />
          })}
          <text x={110} y={190} textAnchor="middle" fontSize={11.5} fill="#2a2230" fontWeight={700}>islote eritroide</text>
        </g>
      </svg>
      <div className="card" style={{ minHeight: 64 }}><h4>{ITEMS[sel].t}</h4><p>{ITEMS[sel].d}</p></div>
      <p className="small muted" style={{ marginTop: 6 }}>Esquema conceptual. El capítulo no especifica qué linaje corresponde a cada nicho; «A» y «B» solo indican que los mensajes difieren.</p>
    </div>
  )
}
