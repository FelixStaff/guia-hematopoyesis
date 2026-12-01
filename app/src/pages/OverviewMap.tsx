import { Link } from 'react-router-dom'
import { CellGlyph } from '../components/diagrams/CellGlyph'
import { LineageTree } from '../components/diagrams/LineageTree'
import { CELLS } from '../content/cells'
import { displayNumOf } from '../content/modules'
import { ERYTHRO, GRANULO, LYMPH, MEGA, MONO, type Stage } from '../content/stages'

const href = (slug: string) => `#/m/${slug}`

/** Gran diagrama de flujo de la producción: cada bloque enlaza a su módulo. */
function ChapterFlow() {
  const W = 1080, H = 330
  const blocks = [
    { x: 20, w: 170, title: 'Prenatal', lines: ['saco vitelino', '→ AGM', '→ hígado + bazo', '→ médula ósea'], slug: 'hematopoyesis-prenatal', c: 'var(--l-meg)', mod: 3 },
    { x: 215, w: 170, title: 'Médula ósea', lines: ['MO roja / amarilla', 'compartimento', 'hematopoyético + vascular', 'nichos'], slug: 'medula-osea', c: 'var(--l-stem)', mod: 2 },
    { x: 410, w: 150, title: 'CMHem', lines: ['pocas, en G0', 'autorrenovación', 'pluripotente'], slug: 'celulas-madre', c: 'var(--l-stem)', mod: 1 },
    { x: 585, w: 170, title: 'Progenitores (UFC)', lines: ['CML / UFC-GEMM', 'UFC-MegE · UFC-GM', 'potencia ↓', 'sin autorrenovación'], slug: 'hematopoyesis-posnatal', c: 'var(--l-gran)', mod: 4 },
    { x: 780, w: 140, title: 'Precursores', lines: ['-blastos → -citos', 'tamaño ↓', 'núcleo condensa', 'basofilia ↓'], slug: 'eritropoyesis', c: 'var(--l-ery)', mod: 6 },
    { x: 945, w: 120, title: 'Destinos', lines: ['sangre', 'tejido conectivo', 'órganos linfoides'], slug: 'sintesis', c: 'var(--l-mono)', mod: 11 },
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
            <text x={b.x + b.w / 2} y={190} textAnchor="middle" fontSize={10.5} fill={b.c} fontWeight={700}>módulo {displayNumOf(b.mod)} →</text>
          </g>
        </a>
      ))}
      {/* regulación transversal */}
      <a href={href('regulacion')}>
        <g style={{ cursor: 'pointer' }}>
          <rect x={410} y={240} width={510} height={58} rx={12} fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="6 4" strokeWidth={2} />
          <text x={665} y={264} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="var(--warn)">Regulación: citocinas (EPO, TPO, CSF, IL-3, TGF-β, TNF-α)</text>
          <text x={665} y={284} textAnchor="middle" fontSize={11} className="svg-muted">{`actúan sobre todos los estadios · las secreta el nicho · módulo ${displayNumOf(5)} →`}</text>
        </g>
      </a>
      {[485, 670, 850].map((x) => <line key={x} x1={x} y1={238} x2={x} y2={204} stroke="var(--warn)" strokeWidth={2} strokeDasharray="4 3" markerEnd="url(#cf-arr)" />)}
      <a href={href('kit-de-supervivencia')}>
        <text x={20} y={24} fontSize={11.5} fill="var(--accent)" fontWeight={600}>{`¿Vocabulario básico (tinciones, núcleo, ciclo celular)? → módulo ${displayNumOf(0)}`}</text>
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
        <text x={96} y={86} textAnchor="middle" fontSize={11} fill={color} fontWeight={700}>módulo {displayNumOf(mod)} →</text>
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

/** Del producto a la función: los módulos de Medicina que siguen a la producción, en el orden de lectura. */
function FunctionFlow() {
  const W = 1080, H = 290, w = 136, gap = 21, x0 = 8, top = 58
  const blocks = [
    { title: 'Hemoglobina', lines: ['hemo + globinas', 'curva de O₂', 'Bohr y 2,3-BPG'], slug: 'hemoglobina', c: 'var(--l-ery)', mod: 13 },
    { title: 'Fe, B12 y folato', lines: ['Fe → hemo', 'B12 y folato → ADN', 'hepcidina'], slug: 'hierro-b12-folato', c: 'var(--l-ery)', mod: 14 },
    { title: 'Fisiología', lines: ['membrana flexible', 'glucólisis y NADPH', '120 d → bilirrubina'], slug: 'fisiologia-eritrocito', c: 'var(--l-ery)', mod: 15 },
    { title: 'Biometría', lines: ['medir el producto', 'Hb, Hto, VCM, HCM', 'reticulocitos', 'fórmula leucocitaria'], slug: 'hemograma', c: 'var(--info)', mod: 16 },
    { title: 'Inmunidad', lines: ['innata y adaptativa', 'anticuerpos', 'MHC I y II'], slug: 'sistema-inmunitario', c: 'var(--l-gran)', mod: 19 },
    { title: 'Hemostasia', lines: ['tapón plaquetario', 'cascada → fibrina', 'fibrinólisis'], slug: 'hemostasia', c: 'var(--l-meg)', mod: 17 },
    { title: 'Transfusión', lines: ['ABO y Rh', 'anticuerpos naturales', 'compatibilidad'], slug: 'grupos-sanguineos', c: 'var(--l-meg)', mod: 18 },
  ].map((b, i) => ({ ...b, x: x0 + i * (w + gap) }))
  const span = (i: number, j: number) => [blocks[i].x, blocks[j].x + w] as const
  const groups = [
    { t: 'El producto: el eritrocito', r: span(0, 2), c: 'var(--l-ery)' },
    { t: 'La medida', r: span(3, 3), c: 'var(--info)' },
    { t: 'Defensa', r: span(4, 4), c: 'var(--l-gran)' },
    { t: 'Hemostasia y transfusión', r: span(5, 6), c: 'var(--l-meg)' },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
      <defs>
        <marker id="ff-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
        </marker>
      </defs>
      {groups.map((g) => (
        <g key={g.t}>
          <line x1={g.r[0] + 4} x2={g.r[1] - 4} y1={34} y2={34} stroke={g.c} strokeWidth={3} strokeLinecap="round" />
          <text x={(g.r[0] + g.r[1]) / 2} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={g.c}>{g.t}</text>
        </g>
      ))}
      {blocks.slice(0, -1).map((b, i) => (
        <line key={i} x1={b.x + w + 2} y1={top + 80} x2={blocks[i + 1].x - 4} y2={top + 80} stroke="var(--text-3)" strokeWidth={2.5} markerEnd="url(#ff-arr)" />
      ))}
      {blocks.map((b) => (
        <a key={b.slug} href={href(b.slug)}>
          <g style={{ cursor: 'pointer' }}>
            <rect x={b.x} y={top} width={w} height={186} rx={14} fill="var(--bg-elev)" stroke={b.c} strokeWidth={2.5} />
            <rect x={b.x} y={top} width={w} height={34} rx={14} fill={b.c} opacity={0.18} />
            <text x={b.x + w / 2} y={top + 22} textAnchor="middle" fontSize={13.5} fontWeight={800} className="svg-text">{b.title}</text>
            {b.lines.map((l, i) => <text key={i} x={b.x + w / 2} y={top + 60 + i * 22} textAnchor="middle" fontSize={11.5} className="svg-muted">{l}</text>)}
            <text x={b.x + w / 2} y={top + 172} textAnchor="middle" fontSize={10.5} fill={b.c} fontWeight={700}>módulo {displayNumOf(b.mod)} →</text>
          </g>
        </a>
      ))}
    </svg>
  )
}

export default function OverviewMap() {
  return (
    <div className="hero-home">
      <div className="lesson-kicker">HERRAMIENTA · VISTA DE PÁJARO</div>
      <h1>Mapa general de la guía</h1>
      <p className="lead">
        Toda la guía en una página: de dónde viene la sangre en el embrión, en qué órgano se fabrica después, cómo se ramifica
        el árbol de linajes, qué secuencia de estadios recorre cada línea y, al final, qué hace el producto: transportar O₂,
        defender y detener las hemorragias. Cada bloque es un enlace a su módulo.
      </p>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">1 · El flujo completo</div><p>Del desarrollo embrionario a la célula madura. La regulación por citocinas actúa a lo largo de toda la cadena.</p></div><span className="diagram-tag">Mapa</span></div>
        <div className="diagram-body"><ChapterFlow /></div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">2 · El árbol de linajes</div><p>Haz clic en una célula para ver su camino, su potencialidad y los factores que actúan sobre ella. Detalle en el <Link to="/m/hematopoyesis-posnatal">módulo {displayNumOf(4)}</Link>; regulación en el <Link to="/m/regulacion">módulo {displayNumOf(5)}</Link>.</p></div><span className="diagram-tag">Interactivo</span></div>
        <div className="diagram-body"><LineageTree /></div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">3 · Las cinco «-poyesis», estadio por estadio</div><p>Radio dibujado en escala de raíz cuadrada del diámetro real, para que quepan a la vez el megacariocito (50–100 µm en humanos; 100–200 µm en el PDF) y las plaquetas (2–3 µm). Patrón común: la célula se achica (salvo el megacariocito), el núcleo se condensa y la basofilia baja.</p></div><span className="diagram-tag">Mapa</span></div>
        <div className="diagram-body">
          <StageStrip stages={ERYTHRO} color="var(--l-ery)" title="Eritropoyesis" slug="eritropoyesis" mod={6} start="UFC-E" end="sangre" />
          <StageStrip stages={GRANULO} color="var(--l-gran)" title="Granulopoyesis" slug="granulopoyesis" mod={7} start="UFC-G" end="sangre → tejido" />
          <StageStrip stages={MONO} color="var(--l-mono)" title="Monocitopoyesis" slug="monocitopoyesis" mod={8} start="UFC-M" end="tejido conectivo" />
          <StageStrip stages={LYMPH} color="var(--l-lymph)" title="Linfopoyesis" slug="linfopoyesis" mod={9} start="CMLT / CMLB" end="MO (B) · timo (T)" />
          <StageStrip stages={MEGA} color="var(--l-meg)" title="Trombopoyesis" slug="trombopoyesis" mod={10} start="UFC-Meg" end="sangre" />
        </div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">4 · Destinos y tiempos clave</div><p>Lo que ocurre después de salir de la médula, con las cifras humanas de los apuntes del curso (las del capítulo veterinario, entre paréntesis).</p></div><span className="diagram-tag">Resumen</span></div>
        <div className="diagram-body">
          <div className="grid-3">
            <div className="card" style={{ borderTop: '4px solid var(--l-ery)' }}>
              <h4>Sangre</h4>
              <p>Reticulocitos → eritrocitos en <b>24–48 h</b>; el eritrocito vive <b>≈ 120 días</b>. Granulocitos: <b>&lt; 12 h</b> en circulación (curso; capítulo: 12–24 h), repartidos en las reservas marginal y circulante. Plaquetas: se forman dentro del sinusoide (proplaqueta → preplaquetas) y viven <b>7–10 días</b>.</p>
            </div>
            <div className="card" style={{ borderTop: '4px solid var(--l-mono)' }}>
              <h4>Tejido conectivo</h4>
              <p>Granulocitos: <b>1–2 días</b> (curso; capítulo: de unas horas a dos semanas). Monocitos → <b>macrófagos</b>, que pueden proliferar en el tejido (los granulocitos no).</p>
            </div>
            <div className="card" style={{ borderTop: '4px solid var(--l-lymph)' }}>
              <h4>Órganos linfoides</h4>
              <p>Timo: selección positiva y negativa (se elimina <b>&gt; 95 %</b>). Linfocitos B: maduran en la <b>médula ósea</b> (humano) y en los tejidos se convierten en células plasmáticas.</p>
              <p className="small muted">En otras especies, los B maduran también en las placas de Peyer (rumiantes, cerdos) o en la bolsa de Fabricio (aves).</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagram">
        <div className="diagram-head"><div><div className="dh-title">5 · Del producto a la función</div><p>Lo que la guía añade para Medicina, en el orden de lectura: qué lleva dentro el eritrocito y qué necesita para fabricarse, cómo se mide todo lo producido en la biometría hemática y para qué sirven las células: defensa, hemostasia y transfusión. La base molecular de las decisiones de linaje está en la <Link to="/m/regulacion-genetica">regulación genética (módulo {displayNumOf(12)})</Link>.</p></div><span className="diagram-tag">Mapa</span></div>
        <div className="diagram-body"><FunctionFlow /></div>
      </section>
    </div>
  )
}
