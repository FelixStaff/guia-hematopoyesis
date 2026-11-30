// Diagramas de síntesis: tendencias comunes de maduración y "carriles" de vida de cada linaje.

import { useState } from 'react'
import { CELLS, LINEAGE_COLOR, type Lineage } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

/** Tres filas de tendencia con ejemplos de linajes distintos: inmaduro (izq.) → maduro (der.). */
export function TrendsDiagram() {
  const rows: { title: string; desc: string; ids: string[]; exc?: string }[] = [
    { title: 'Tamaño celular ↓', desc: 'Cada división reparte el citoplasma y las células se achican.', ids: ['proeritroblasto', 'eritroblasto-basofilo', 'eritroblasto-policromatofilo', 'eritroblasto-ortocromatico', 'eritrocito'], exc: 'Excepción: el linaje megacariocítico CRECE (endomitosis) y el monocito crece al hacerse macrófago.' },
    { title: 'Núcleo: laxo y con nucléolos → denso, sin nucléolos (y a veces lobulado o expulsado)', desc: 'La cromatina se condensa a medida que la célula deja de fabricar y de dividirse.', ids: ['mieloblasto', 'promielocito', 'mielocito', 'metamielocito', 'banda', 'neutrofilo'] },
    { title: 'Citoplasma: basófilo (ribosomas) → pierde basofilia y gana el color de su producto', desc: 'Hemoglobina (rosa), gránulos específicos, gránulos eosinofílicos del megacariocito…', ids: ['megacarioblasto', 'promegacariocito', 'megacariocito'], exc: 'Excepción: la célula plasmática mantiene un citoplasma muy basófilo, porque es una fábrica de anticuerpos.' },
    { title: 'Capacidad de dividirse: alta → se pierde en un estadio concreto', desc: 'Ortocromático (eritroide), metamielocito (granulocítico), monocito (monocítico: el macrófago vuelve a proliferar).', ids: ['monoblasto', 'promonocito', 'monocito', 'macrofago'] },
  ]
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {rows.map((r, k) => {
        const W = 760, H = 110
        const n = r.ids.length
        return (
          <div key={k} className="card">
            <h4>{k + 1}. {r.title}</h4>
            <p>{r.desc}</p>
            <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
              <defs>
                <marker id={`tr${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--text-3)" /></marker>
              </defs>
              <line x1={20} y1={H - 12} x2={W - 20} y2={H - 12} stroke="var(--text-3)" strokeWidth={1.5} markerEnd={`url(#tr${k})`} />
              <text x={20} y={H - 1} fontSize={10} className="svg-muted">inmaduro</text>
              <text x={W - 20} y={H - 1} fontSize={10} textAnchor="end" className="svg-muted">maduro</text>
              {r.ids.map((id, i) => {
                const c = CELLS[id]
                const mid = (c.um[0] + c.um[1]) / 2
                const rr = id === 'megacariocito' ? 44 : id === 'macrofago' ? 40 : Math.max(9, Math.min(40, mid * 1.6))
                return <CellGlyph key={id} spec={c.spec} cx={60 + (i * (W - 120)) / Math.max(1, n - 1)} cy={48} r={rr} seed={i + k * 5} />
              })}
            </svg>
            {r.exc && <p className="small" style={{ color: 'var(--warn)', marginTop: 4 }}>⚠ {r.exc}</p>}
          </div>
        )
      })}
    </div>
  )
}

/** "Carriles" de vida: dónde se forma cada célula, por dónde pasa y cuánto tiempo pasa en cada lugar. */
interface Lane {
  lin: Lineage
  cell: string
  name: string
  steps: { col: 0 | 1 | 2 | 3; label: string; time?: string; pdf?: boolean }[]
}
const COLS = ['Médula ósea', 'Órgano intermedio', 'Sangre', 'Tejidos / destino']
const LANES: Lane[] = [
  { lin: 'ery', cell: 'eritrocito', name: 'Eritrocito', steps: [
    { col: 0, label: 'Eritropoyesis; reserva de reticulocitos' },
    { col: 2, label: 'Reticulocito → eritrocito', time: 'madura en 24–48 h', pdf: true },
    { col: 3, label: 'Retirado por macrófagos (bazo, hígado, MO)', time: 'vive ~120 d (humano; perro 110–120)' },
  ] },
  { lin: 'gran', cell: 'neutrofilo', name: 'Granulocitos', steps: [
    { col: 0, label: 'Granulopoyesis; reserva medular' },
    { col: 2, label: 'Reservas marginal + circulante (humano: t½ ≈ 7–19 h)', time: '12–24 h', pdf: true },
    { col: 3, label: 'Tejido conectivo: función', time: 'horas a 2 semanas', pdf: true },
  ] },
  { lin: 'mono', cell: 'monocito', name: 'Monocito', steps: [
    { col: 0, label: 'Monocitopoyesis' },
    { col: 2, label: 'Monocito circulante', time: '~1 d (humano, clásicos; perro 24–36 h)' },
    { col: 3, label: 'Macrófago (¡prolifera!)', pdf: true },
  ] },
  { lin: 'lymph', cell: 'linfocito-t', name: 'Linfocito T', steps: [
    { col: 0, label: 'CMLT' },
    { col: 1, label: 'Timo: pro-T → pre-T → T; selección (>95 % muere)', pdf: true },
    { col: 2, label: 'Circula' },
    { col: 3, label: 'Órganos linfoides secundarios' },
  ] },
  { lin: 'lymph', cell: 'linfocito-b', name: 'Linfocito B', steps: [
    { col: 0, label: 'CMLB: madura en la MO (humano y mayoría de mamíferos)', pdf: true },
    { col: 1, label: 'Solo en veterinaria: placas de Peyer (rumiantes, cerdos) · bolsa de Fabricio (aves)', pdf: true },
    { col: 2, label: 'Circula' },
    { col: 3, label: 'Tejidos → célula plasmática (anticuerpos)', pdf: true },
  ] },
  { lin: 'lymph', cell: 'nk', name: 'NK', steps: [
    { col: 0, label: 'Deriva de la CMLT y se diferencia en la MO', pdf: true },
    { col: 2, label: 'Circula' },
    { col: 3, label: 'Tejidos' },
  ] },
  { lin: 'meg', cell: 'plaqueta', name: 'Plaquetas', steps: [
    { col: 0, label: 'Megacariocito junto al sinusoide → proplaquetas', pdf: true },
    { col: 2, label: 'Preplaquetas → plaquetas', time: 'viven 7–10 d (humano; perro 5–7)' },
    { col: 3, label: '~1/3 retenida en el bazo; retiradas por macrófagos' },
  ] },
]

export function LifeLanes() {
  const [hl, setHl] = useState<number | null>(null)
  return (
    <div style={{ overflowX: 'auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '118px repeat(4, minmax(0, 1fr))', gap: 6, minWidth: 640, fontSize: '.84rem' }}>
        <div />
        {COLS.map((c, i) => (
          <div key={c} style={{ textAlign: 'center', fontWeight: 700, padding: '6px 4px', borderRadius: 8, background: i === 0 ? 'var(--accent-soft)' : 'var(--bg-sunken)' }}>{c}</div>
        ))}
        {LANES.map((ln, k) => {
          const dim = hl !== null && hl !== k
          const byCol = new Map(ln.steps.map((s, i) => [s.col, { s, i }]))
          const lastCol = Math.max(...ln.steps.map((s) => s.col))
          return (
            <div key={k} style={{ display: 'contents' }} onMouseEnter={() => setHl(k)} onMouseLeave={() => setHl(null)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: dim ? 0.3 : 1 }}>
                <svg width={34} height={34} viewBox="0 0 34 34"><CellGlyph spec={CELLS[ln.cell].spec} cx={17} cy={17} r={ln.cell === 'plaqueta' ? 7 : 15} seed={k} /></svg>
                <b style={{ color: LINEAGE_COLOR[ln.lin] }}>{ln.name}</b>
              </div>
              {[0, 1, 2, 3].map((c) => {
                const e = byCol.get(c as 0 | 1 | 2 | 3)
                const passThrough = !e && c < lastCol && c > ln.steps[0].col
                return (
                  <div key={c} style={{ opacity: dim ? 0.3 : 1, display: 'flex', alignItems: 'stretch', position: 'relative' }}>
                    {e ? (
                      <div style={{ flex: 1, background: 'var(--bg-elev)', border: `1.5px solid ${e.s.pdf ? LINEAGE_COLOR[ln.lin] : 'var(--border)'}`, borderRadius: 8, padding: '6px 9px', lineHeight: 1.35 }}>
                        {e.i > 0 && <span style={{ color: 'var(--text-3)', marginRight: 4 }}>→</span>}
                        {e.s.label}
                        {e.s.time && <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.76rem', marginTop: 3, color: e.s.pdf ? 'var(--accent)' : 'var(--text-3)', fontWeight: 650 }}>⏱ {e.s.time}{e.s.pdf ? ' (PDF)' : ''}</div>}
                      </div>
                    ) : passThrough ? (
                      <div style={{ flex: 1, alignSelf: 'center', borderTop: '2px dashed var(--border-strong)' }} />
                    ) : null}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
      <p className="small muted" style={{ margin: '10px 0 0' }}>
        Borde de color = dato del PDF; borde gris = contexto añadido. Tiempos añadidos: humanos, con el valor canino al lado. Línea discontinua = la célula «se salta» esa etapa. Pasa el cursor por una fila para resaltarla.
      </p>
    </div>
  )
}
