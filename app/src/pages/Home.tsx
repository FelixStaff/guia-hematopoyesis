import { Link } from 'react-router-dom'
import { ArrowRight, BookA, Brain, Layers, Search, Target } from 'lucide-react'
import { MODULES, displayNum } from '../content/modules'
import { CELLS } from '../content/cells'
import { useStore } from '../lib/store'
import { CellGlyph } from '../components/diagrams/CellGlyph'
import { Callout } from '../components/ui/Callout'

const HERO_CELLS = ['cmhem', 'proeritroblasto', 'eritroblasto-policromatofilo', 'eritrocito', 'mieloblasto', 'neutrofilo', 'eosinofilo', 'monocito', 'linfocito', 'megacariocito', 'plaqueta']

function HeroStrip() {
  const W = 1000, H = 150
  const xs = HERO_CELLS.map((_, i) => 50 + (i * (W - 100)) / (HERO_CELLS.length - 1))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 1000, display: 'block' }} aria-hidden>
      <path d={`M 30 ${H / 2} C 300 ${H / 2 - 40}, 700 ${H / 2 + 40}, ${W - 30} ${H / 2}`} stroke="var(--border-strong)" strokeWidth={2} fill="none" className="flow" />
      {HERO_CELLS.map((id, i) => {
        const c = CELLS[id]
        const r = id === 'megacariocito' ? 34 : id === 'plaqueta' ? 7 : id === 'eritrocito' ? 13 : id === 'linfocito' ? 15 : 22
        return <CellGlyph key={id} spec={c.spec} cx={xs[i]} cy={H / 2 + Math.sin(i * 0.9) * 18} r={r} seed={i + 1} />
      })}
    </svg>
  )
}

export default function Home() {
  const { done, quiz } = useStore()
  const next = MODULES.find((m) => !done.includes(m.num)) ?? MODULES[0]
  const totalMin = MODULES.reduce((s, m) => s + m.minutes, 0)
  const quizDone = Object.keys(quiz).length

  return (
    <div className="hero-home">
      <div className="lesson-kicker">GUÍA DE ESTUDIO INTERACTIVA · HEMATOPOYESIS PARA MEDICINA · CIENCIAS BÁSICAS</div>
      <h1>Médula ósea y hematopoyesis</h1>
      <p className="lead" style={{ maxWidth: 820 }}>
        Cómo una única célula madre, escondida dentro de los huesos, fabrica sin parar todas las células de la sangre: glóbulos rojos,
        glóbulos blancos y plaquetas. Pensada para un curso de hematopoyesis de <b>Medicina humana</b> (histología, fisiología, bioquímica y
        biología molecular): parte del Capítulo 9 de <i>Introducción a la histología veterinaria</i> (UNLP), lo amplía con módulos y datos
        humanos verificados con fuentes, y lo organiza en un recorrido progresivo con diagramas interactivos, simuladores, las figuras
        originales anotadas y analogías pensadas para una cabeza de programador, matemático y científico de datos.
      </p>
      <HeroStrip />
      <div className="btn-row" style={{ margin: '8px 0 28px' }}>
        <Link className="btn primary" to={`/m/${next.slug}`}>
          {done.length === 0 ? 'Empezar por el kit de supervivencia' : `Continuar: módulo ${displayNum(next)}`} <ArrowRight size={16} />
        </Link>
        <Link className="btn" to="/mapa"><Layers size={16} /> Ver el mapa general</Link>
        <span className="muted small">{MODULES.length} módulos · ~{Math.round(totalMin / 60 * 10) / 10} h · {done.length} completados · {quizDone} cuestionarios hechos</span>
      </div>

      <div className="grid-2" style={{ marginBottom: 10 }}>
        <Callout kind="key" title="La idea de la guía en una frase">
          La <b>hematopoyesis</b> es un árbol de decisiones celular: una <b>célula madre pluripotente</b> que se autorrenueva genera
          progenitores cada vez más comprometidos (<b>UFC</b>), que proliferan y maduran en la <b>médula ósea</b>, controlados por
          <b> citocinas</b> y <b>factores de transcripción</b>, hasta convertirse en células especializadas que salen a la sangre a través de
          los <b>sinusoides</b> y allí cumplen su función: los eritrocitos <b>transportan O₂</b>, los leucocitos <b>defienden</b> y las plaquetas,
          con la coagulación, hacen la <b>hemostasia</b>.
        </Callout>
        <Callout kind="analogy" title="El modelo mental para ti">
          Piensa en un <b>sistema distribuido de producción</b>: un <i>pool</i> pequeño de procesos raíz que casi siempre duermen (CMHem en G0), un árbol
          de <i>fork</i> con especialización progresiva (linajes), <i>pipelines</i> de transformación con etapas bien definidas (estadios), un
          bucle de control con realimentación (EPO) y <i>buffers</i> de reserva (reticulocitos, reservas de granulocitos).
        </Callout>
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 34 }}>Ruta de aprendizaje</h2>
      <p className="muted" style={{ marginTop: -6 }}>Está pensada para seguirse en orden: cada módulo usa lo anterior. El kit de supervivencia (módulo {displayNum(MODULES[0])}) cubre lo que el resto de la guía da por sabido.</p>
      <div className="path-grid">
        {MODULES.map((m) => (
          <Link key={m.slug} to={`/m/${m.slug}`} className={`path-card ${done.includes(m.num) ? 'done' : ''}`}>
            <div>
              <div className="pc-num">{String(displayNum(m)).padStart(2, '0')} · {m.group}</div>
              <h3>{m.title}</h3>
              <p>{m.subtitle}</p>
              <p style={{ marginTop: 6 }}>{m.week && <span className="chip" style={{ color: 'var(--accent)' }}>Semana {m.week}</span>} <span className="chip">{m.minutes} min</span> <span className="chip">{m.pdfPages.includes('Medicina') ? 'Medicina humana' : m.pdfPages.startsWith('—') ? 'material extra' : `PDF pág. ${m.pdfPages}`}</span></p>
            </div>
          </Link>
        ))}
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', marginTop: 40 }}>Cómo usar esta guía</h2>
      <div className="grid-3">
        <div className="card"><h4>📖 Texto completo, reescrito</h4><p>Todo el contenido del PDF está incluido, ordenado y explicado. Las citas en cursiva con borde gris son el texto original, con su página.</p></div>
        <div className="card"><h4>🔍 Siglas con definición emergente</h4><p>Los términos <span className="term" style={{ cursor: 'default' }}>subrayados con puntos</span> muestran su definición al pasar el cursor. Haz clic para ir al glosario.</p></div>
        <div className="card"><h4>🧪 Diagramas interactivos</h4><p>Exploradores de estadios a escala, árbol de linajes, figuras originales anotadas y simuladores: EPO, reservas de granulocitos, selección tímica, interruptor PU.1–GATA1, curva de disociación del O₂, metabolismo del hierro (hepcidina), cascada de coagulación, tipificación ABO/Rh, selección clonal y calculadoras de la biometría hemática (índices y reticulocitos).</p></div>
        <div className="card"><h4>💡 Recuadros por color</h4><p><b style={{ color: 'var(--info)' }}>Concepto</b> · <b style={{ color: 'var(--analogy)' }}>Analogía</b> · <b style={{ color: 'var(--ok)' }}>Dato extra</b> · <b style={{ color: '#0e8f8f' }}>Ampliación</b> (fuentes externas) · <b style={{ color: 'var(--text-2)' }}>En veterinaria</b> (el capítulo original u otras especies) · <b style={{ color: 'var(--warn)' }}>Ojo</b> (errores o ambigüedades) · <b style={{ color: 'var(--accent)' }}>Idea clave</b> · <b style={{ color: 'var(--text-2)' }}>Para el examen</b>. En los módulos del capítulo, «Dato extra» y «Ampliación» marcan lo que no está en el PDF; en los módulos de Medicina humana, que salen enteros de fuentes externas citadas, «Dato extra» marca un complemento que va más allá del temario del curso.</p></div>
        <div className="card"><h4>✅ Autoevaluación</h4><p>Cada módulo termina con un resumen y un cuestionario con explicaciones. Las puntuaciones y el progreso se guardan en este navegador.</p></div>
        <div className="card"><h4>🎨 Paleta de tinción</h4><p>En toda la app, <b style={{ color: 'var(--baso)' }}>azul-violeta = basófilo</b> (ARN, ADN) y <b style={{ color: 'var(--acido)' }}>rosa-rojo = acidófilo</b> (hemoglobina, gránulos eosinófilos), igual que en el microscopio.</p></div>
      </div>

      <div className="grid-4" style={{ marginTop: 24 }}>
        <Link to="/glosario" className="btn" style={{ justifyContent: 'center' }}><BookA size={16} /> Glosario</Link>
        <Link to="/repaso" className="btn" style={{ justifyContent: 'center' }}><Brain size={16} /> Tarjetas</Link>
        <Link to="/examen" className="btn" style={{ justifyContent: 'center' }}><Target size={16} /> Examen</Link>
        <button className="btn" style={{ justifyContent: 'center' }} onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}><Search size={16} /> Buscar (Ctrl K)</button>
      </div>

      <p className="muted small" style={{ marginTop: 36 }}>
        Fuente: Ucedo, V. E. y Herrera Sampóns, S. R. «Capítulo 9. Médula ósea y hematopoyesis», en Barbeito, C. G. y Diessler, M. E. (coords.),
        <i> Introducción a la histología veterinaria</i>, Facultad de Ciencias Veterinarias, UNLP, págs. 188–205. Las figuras originales pertenecen a sus autores
        y se reproducen con atribución. La obra original y esta guía derivada se distribuyen bajo licencia{' '}
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a> (sin fines comerciales).
        El libro completo está en acceso abierto en el{' '}
        <a href="https://libros.unlp.edu.ar/index.php/unlp/catalog/book/2165" target="_blank" rel="noreferrer">sitio de la editorial de la UNLP</a>.
      </p>
    </div>
  )
}
