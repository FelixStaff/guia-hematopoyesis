import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GLOSSARY, type GlossCat } from '../content/glossary'
import { displayNum, moduleByNum } from '../content/modules'

const CATS: (GlossCat | 'todas')[] = ['todas', 'sigla', 'célula', 'estructura', 'proceso', 'molécula', 'concepto', 'técnica']
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function Glossary() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<GlossCat | 'todas'>('todas')
  const loc = useLocation()
  const target = loc.hash.slice(1)

  useEffect(() => { if (target) { setQ(''); setCat('todas') } }, [target])

  const list = useMemo(() => {
    const nq = norm(q.trim())
    return GLOSSARY
      .filter((g) => cat === 'todas' || g.cat === cat)
      .filter((g) => !nq || norm(`${g.term} ${g.full ?? ''} ${(g.aliases ?? []).join(' ')} ${g.def}`).includes(nq))
      .sort((a, b) => norm(a.term).localeCompare(norm(b.term)))
  }, [q, cat])

  const letters = useMemo(() => {
    const m = new Map<string, typeof list>()
    for (const g of list) {
      const L = norm(g.term)[0].toUpperCase()
      if (!m.has(L)) m.set(L, [])
      m.get(L)!.push(g)
    }
    return [...m.entries()]
  }, [list])

  return (
    <div className="prose" style={{ maxWidth: 900 }}>
      <div className="lesson-kicker">HERRAMIENTA</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '6px 0' }}>Glosario y siglas</h1>
      <p className="lead">
        {GLOSSARY.length} términos. Las siglas del capítulo son la principal barrera de entrada: aquí están todas, junto con el vocabulario
        de base. Las marcadas como <span className="pill" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>extra</span> no aparecen en el PDF.
      </p>
      <div style={{ position: 'sticky', top: 56, zIndex: 5, background: 'var(--bg)', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filtrar… (p. ej. «UFC», «basófilo», «sinusoide»)"
          style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border-strong)', background: 'var(--bg-elev)', color: 'var(--text)', fontSize: '1rem' }}
        />
        <div className="btn-row" style={{ marginTop: 10 }}>
          {CATS.map((c) => (
            <button key={c} className={`btn sm ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
          <span className="muted small">{list.length} resultados</span>
        </div>
      </div>
      {letters.map(([L, items]) => (
        <section key={L}>
          <h2 style={{ marginTop: '1.6em' }}>{L}</h2>
          {items.map((g) => {
            const m = moduleByNum(g.module)
            return (
              <div
                key={g.id}
                id={g.id}
                className="card"
                style={{ marginBottom: 10, scrollMarginTop: 150, borderColor: target === g.id ? 'var(--accent)' : undefined, boxShadow: target === g.id ? '0 0 0 3px var(--accent-soft)' : undefined }}
              >
                <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <b style={{ fontSize: '1.05rem' }}>{g.term}</b>
                  {g.full && <span className="muted">{g.full}</span>}
                  <span style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                    {g.extra && <span className="pill" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>extra</span>}
                    <span className="chip">{g.cat}</span>
                  </span>
                </div>
                <p style={{ margin: '6px 0 4px', color: 'var(--text)' }}>{g.def}</p>
                {g.aliases && <div className="small muted">También: {g.aliases.join(', ')}</div>}
                {m && <Link className="small" to={`/m/${m.slug}`}>→ Módulo {displayNum(m)}: {m.short}</Link>}
              </div>
            )
          })}
        </section>
      ))}
    </div>
  )
}
