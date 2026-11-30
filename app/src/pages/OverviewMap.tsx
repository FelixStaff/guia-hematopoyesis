import { Link } from 'react-router-dom'
import { CellGlyph } from '../components/diagrams/CellGlyph'
import { LineageTree } from '../components/diagrams/LineageTree'
import { CELLS } from '../content/cells'
import { ERYTHRO, GRANULO, LYMPH, MEGA, MONO, type Stage } from '../content/stages'

const href = (slug: string) => `#/m/${slug}`

/** Gran diagrama de flujo del capítulo: cada bloque enlaza a su módulo. */
function ChapterFlow() {
  const W = 1080, H = 330
  const blocks = [
    { x: 20, w: 170, title: 'Prenatal', lines: ['saco vitelino', '→ AGM', '→ hígado + bazo', '→ médula ósea'], slug: 'hematopoyesis-prenatal', c: 'var(--l-meg)', mod: 3 },
    { x: 215, w: 170, title: 'Médula ósea', lines: ['MO roja / amarilla', 'compartimento', 'hematopoyético + vascular', 'nichos'], slug: 'medula-osea', c: 'var(--l-stem)', mod: 2 },
    { x: 410, w: 150, title: 'CMHem', lines: ['pocas, en G0', 'autorrenovación', 'pluripotente'], slug: 'celulas-madre', c: 'var(--l-stem)', mod: 1 },
    { x: 585, w: 170, title: 'Progenitores (UFC)', lines: ['CML / UFC-GEMM', 'UFC-MegE · UFC-GM', 'potencia ↓', 'sin autorrenovación'], slug: 'hematopoyesis-posnatal', c: 'var(--l-gran)', mod: 4 },
    { x: 780, w: 140, title: 'Precursores', lines: ['-blastos → -citos', 'tamaño ↓', 'núcleo condensa', 'basofilia ↓'], slug: 'eritropoyesis', c: 'var(--l-ery)', mod: 6 },
    { x: 945, w: 120, title: 'Destinos', lines: ['sangre', 'timo, Peyer', 'tejido conectivo'], slug: 'sintesis', c: 'var(--l-mono)', mod: 11 },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="cf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      {blocks.slice(0, -1).map((b, i) => (
        <line key={i} x1={b.x + b.w + 2} y1={120} x2={blocks[i + 1].x - 4} y2={120} stroke="var(--text-3)" strokeWidth={2.5} markerEnd="url(#cf-arr)" />
      ))}
      {blocks.map((b) => (
        <a key={b.title} href={href(b.slug)}>
          <g style={{ cursor: 'pointer' }}>
            <rect x={b.x} y={40} width={b.w} height={160} rx={14} fill="var(--bg-elev)" stroke={b.c} strokeWidth={2.5} />
            <rect x={b.x} y={40} width={b.w} height={34} rx={14} fill={b.c} opacity={0.18} />
            <text x={b.x + b.w / 2} y={62} textAnchor="middle" fontSize={14} fontWeight={800} className="svg-text">{b.title}</text>
            {b.lines.map((l, i) => <text key={i} x={b.x + b.w / 2} y={98 + i * 22} textAnchor="middle" fontSize={11.5} className="svg-muted">{l}</text>)}
            <text x={b.x + b.w / 2} y={190} textAnchor="middle" fontSize={10.5} fill={b.c} fontWeight={700}>módulo {b.mod} →</text>
          </g>
        </a>
      ))}
      {/* regulación transversal */}
      <a href={href('regulacion')}>
        <g style={{ cursor: 'pointer' }}>
          <rect x={410} y={240} width={510} height={58} rx={12} fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="6 4" strokeWidth={2} />
          <text x={665} y={264} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="var(--warn)">Regulación: citocinas (EPO, TPO, CSF, IL-3, TGF-β, TNF-α)</text>
          <text x={665} y={284} textAnchor="middle" fontSize={11} className="svg-muted">actúan sobre todos los estadios · las secreta el nicho · módulo 5 →</text>
        </g>
      </a>
      {[485, 670, 850].map((x) => <line key={x} x1={x} y1={238} x2={x} y2={204} stroke="var(--warn)" strokeWidth={2} strokeDasharray="4 3" markerEnd="url(#cf-arr)" />)}
      <a href={href('kit-de-supervivencia')}>
        <text x={20} y={24} fontSize={11.5} fill="var(--accent)" fontWeight={600}>¿Vocabulario básico (tinciones, núcleo, ciclo celular)? → módulo 0</text>
      </a>
    </svg>
  )
}

/** Tira de estadios en miniatura de un linaje. */
function StageStrip({ stages, color, title, slug, mod, start, end }: { stages: Stage[]; color: string; title: string; slug: string; mod: number; start: string; end: string }) {
  const W = 1000, H = 122
  const n = stages.length
  const x0 = 250, x1 = W - 160
  const step = (x1 - x0) / Math.max(1, n - 1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <a href={href(slug)}>
        <rect x={6} y={14} width={180} height={86} rx={12} fill="var(--bg-elev)" stroke={color} strokeWidth={2.5} />
        <text x={96} y={44} textAnchor="middle" fontSize={15} fontWeight={800} className="svg-text">{title}</text>
        <text x={96} y={64} textAnchor="middle" fontSize={10.5} className="svg-muted">desde {start}</text>
        <text x={96} y={86} textAnchor="middle" fontSize={11} fill={color} fontWeight={700}>módulo {mod} →</text>
      </a>
      <line x1={x0 - 20} y1={52} x2={x1 + 20} y2={52} stroke={color} strokeWidth={2} opacity={0.5} />
      {stages.map((s, i) => {
        const mid = (s.um[0] + s.um[1]) / 2
        const r = Math.max(6, Math.min(46, 4.6 * Math.sqrt(mid)))
        const x = x0 + i * step
        return (
          <g key={s.cellId}>
            <CellGlyph spec={CELLS[s.cellId].spec} cx={x} cy={52} r={r} seed={i + 2} />
            <text x={x} y={110} textAnchor="middle" fontSize={12} className="svg-muted">{s.name.split(' (')[0].replace('Eritroblasto ', 'E. ').replace('Granulocito maduro', 'Maduro').replace('Linfocito ', 'L. ')}</text>
          </g>
        )
      })}
      <rect x={x1 + 34} y={34} width={108} height={36} rx={18} fill="var(--bg-sunken)" stroke="var(--border-strong)" />
      <text x={x1 + 88} y={56} textAnchor="middle" fontSize={11} fontWeight={600} className="svg-text">{end}</text>
    </svg>
  )
}

export default function OverviewMap() {
  return (
    <div className="hero-home">
      <div className="lesson-kicker">HERRAMIENTA · VISTA DE PÁJARO</div>
      <h1>Mapa general del capítulo</h1>
      <p className="lead">
        Todo el capítulo en una página: de dónde viene la sangre en el embrión, en qué órgano se fabrica después, cómo se ramifica
        el árbol de linajes y qué secuencia de estadios recorre cada línea. Cada bloque es un enlace a su módulo.
      </p>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">1 · El flujo completo</div><p>Del desarrollo embrionario a la célula madura. La regulación por citocinas actúa a lo largo de toda la cadena.</p></div><span className="diagram-tag">Mapa</span></div>
        <div className="diagram-body"><ChapterFlow /></div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">2 · El árbol de linajes</div><p>Haz clic en una célula para ver su camino, su potencialidad y los factores que actúan sobre ella. Detalle en el <Link to="/m/hematopoyesis-posnatal">módulo 4</Link>; regulación en el <Link to="/m/regulacion">módulo 5</Link>.</p></div><span className="diagram-tag">Interactivo</span></div>
        <div className="diagram-body"><LineageTree /></div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">3 · Las cinco «-poyesis», estadio por estadio</div><p>Radio dibujado en escala de raíz cuadrada del diámetro real, para que quepan a la vez el megacariocito (50–100 µm en humanos; 100–200 µm en el PDF) y las plaquetas (2–3 µm). Patrón común: la célula se achica (salvo el megacariocito), el núcleo se condensa y la basofilia baja.</p></div><span className="diagram-tag">Mapa</span></div>
        <div className="diagram-body">
          <StageStrip stages={ERYTHRO} color="var(--l-ery)" title="Eritropoyesis" slug="eritropoyesis" mod={6} start="UFC-E" end="sangre" />
          <StageStrip stages={GRANULO} color="var(--l-gran)" title="Granulopoyesis" slug="granulopoyesis" mod={7} start="UFC-G" end="sangre → tejido" />
          <StageStrip stages={MONO} color="var(--l-mono)" title="Monocitopoyesis" slug="monocitopoyesis" mod={8} start="UFC-M" end="tejido conectivo" />
          <StageStrip stages={LYMPH} color="var(--l-lymph)" title="Linfopoyesis" slug="linfopoyesis" mod={9} start="CMLT / CMLB" end="timo · Peyer · MO" />
          <StageStrip stages={MEGA} color="var(--l-meg)" title="Trombopoyesis" slug="trombopoyesis" mod={10} start="UFC-Meg" end="sangre" />
        </div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">4 · Destinos y tiempos clave</div><p>Las cifras que da el capítulo sobre lo que ocurre después de salir de la médula.</p></div><span className="diagram-tag">Resumen</span></div>
        <div className="diagram-body">
          <div className="grid-3">
            <div className="card" style={{ borderTop: '4px solid var(--l-ery)' }}>
              <h4>Sangre</h4>
              <p>Reticulocitos → eritrocitos en <b>24–48 h</b>. Granulocitos: <b>12–24 h</b> en circulación (reservas marginal y circulante). Plaquetas: se forman dentro del sinusoide (proplaqueta → preplaquetas).</p>
            </div>
            <div className="card" style={{ borderTop: '4px solid var(--l-mono)' }}>
              <h4>Tejido conectivo</h4>
              <p>Granulocitos: de unas horas a <b>dos semanas</b>. Monocitos → <b>macrófagos</b>, que pueden proliferar en el tejido (los granulocitos no).</p>
            </div>
            <div className="card" style={{ borderTop: '4px solid var(--l-lymph)' }}>
              <h4>Órganos linfoides</h4>
              <p>Timo: selección positiva y negativa (se elimina <b>&gt; 95 %</b>). B: MO, placas de Peyer (rumiantes, cerdos) o bolsa de Fabricio (aves). B → célula plasmática en los tejidos.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
