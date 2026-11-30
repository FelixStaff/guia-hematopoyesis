import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { SOURCES_BY_MODULE } from '../components/ui/Lesson'
import { MODULES, displayNum } from '../content/modules'
import { Callout } from '../components/ui/Callout'

/** Todas las fuentes externas consultadas, agrupadas por módulo. */
export default function Sources() {
  const total = Object.values(SOURCES_BY_MODULE).reduce((s, l) => s + l.length, 0)
  const unique = new Set(Object.values(SOURCES_BY_MODULE).flat().map((s) => s.url)).size
  return (
    <div className="prose" style={{ maxWidth: 900 }}>
      <div className="lesson-kicker">HERRAMIENTA</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '6px 0' }}>Fuentes</h1>
      <p className="lead">
        La guía parte del <b>Capítulo 9</b> (Ucedo y Herrera Sampóns, UNLP). Todo lo que va más allá del capítulo —los «Datos extra»
        y las «Ampliaciones»— se verificó con fuentes externas: {unique} fuentes distintas ({total} entradas, contando las que se repiten en varios módulos).
      </p>
      <Callout kind="key" title="Cómo leer las citas">
        En las lecciones, los números en color turquesa como <span className="cite">[2]</span> remiten a la lista de «Fuentes externas consultadas»
        que aparece al final de cada módulo. Los recuadros turquesa «Ampliación» contienen material nuevo con su fuente.
        Se priorizaron libros abiertos de patología clínica veterinaria, NCBI Bookshelf y PubMed Central, el MSD Veterinary Manual y revisiones científicas.
      </Callout>
      {MODULES.map((m) => {
        const list = SOURCES_BY_MODULE[m.num] ?? []
        if (!list.length) return null
        return (
          <section key={m.num}>
            <h2 style={{ fontSize: '1.3rem' }}><Link to={`/m/${m.slug}`}>Módulo {displayNum(m)} · {m.short}</Link></h2>
            <ol className="sources-list">
              {list.map((s, i) => (
                <li key={s.id}>
                  <span className="sn">[{i + 1}]</span>
                  <span>
                    <b>{s.cite}.</b> <a href={s.url} target="_blank" rel="noreferrer">{s.title} <ExternalLink size={12} style={{ verticalAlign: -1 }} /></a>
                    <span className="muted"> · {s.kind}</span>
                    {s.note && <div className="muted small">{s.note}</div>}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )
      })}
      {total === 0 && <p className="muted">Todavía no hay fuentes registradas.</p>}
    </div>
  )
}
