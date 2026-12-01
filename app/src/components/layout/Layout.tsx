import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BookA, Brain, Image, Layers, Library, Map, Menu, Moon, Search, Sun, Target } from 'lucide-react'
import { MODULES, displayNum } from '../../content/modules'
import { useStore } from '../../lib/store'
import { SearchPalette } from './SearchPalette'
import { Toc } from './Toc'


export function Layout({ children }: { children: ReactNode }) {
  const { done, theme, toggleTheme } = useStore()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const loc = useLocation()
  const pct = Math.round((done.length / MODULES.length) * 100)
  const current = MODULES.find((m) => loc.pathname === `/m/${m.slug}`)

  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => {
    if (!loc.hash) return
    const el = document.getElementById(decodeURIComponent(loc.hash.slice(1)))
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }, [loc])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(true) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  return (
    <div className="app">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-head">
          <Link to="/" className="brand">
            <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden>
              <defs><radialGradient id="lg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#f6a3ae" /><stop offset=".45" stopColor="#e0465c" /><stop offset="1" stopColor="#a51d33" /></radialGradient></defs>
              <circle cx="32" cy="32" r="28" fill="url(#lg)" /><circle cx="32" cy="32" r="11" fill="#f3b9c1" opacity=".75" />
            </svg>
            <div>
              <div className="brand-title">Médula ósea y hematopoyesis</div>
              <div className="brand-sub">Guía interactiva · Medicina · ciencias básicas</div>
            </div>
          </Link>
          <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
          <div className="progress-label"><span>Progreso</span><span>{done.length}/{MODULES.length} módulos</span></div>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/" end className="nav-item"><span className="nav-num"><Map size={13} /></span><span className="nav-text">Inicio y ruta de estudio</span></NavLink>
          {MODULES.map((m, i) => (
            <div key={m.slug}>
              {(i === 0 || MODULES[i - 1].group !== m.group) && <div className="nav-group">{m.group}</div>}
              {[m].map((m) => (
                <NavLink key={m.slug} to={`/m/${m.slug}`} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''} ${done.includes(m.num) ? 'done' : ''}`}>
                  <span className="nav-num">{done.includes(m.num) ? '✓' : displayNum(m)}</span>
                  <span className="nav-text">{m.short}<small>{m.week ? `Sem. ${m.week} · ` : ''}{m.minutes} min · {m.pdfPages.includes('Medicina') ? 'medicina' : m.pdfPages.startsWith('—') ? 'extra' : `pág. ${m.pdfPages}`}</small></span>
                </NavLink>
              ))}
            </div>
          ))}
          <div className="nav-group">Herramientas</div>
          <NavLink to="/mapa" className="nav-item"><span className="nav-num"><Layers size={13} /></span><span className="nav-text">Mapa general</span></NavLink>
          <NavLink to="/glosario" className="nav-item"><span className="nav-num"><BookA size={13} /></span><span className="nav-text">Glosario y siglas</span></NavLink>
          <NavLink to="/repaso" className="nav-item"><span className="nav-num"><Brain size={13} /></span><span className="nav-text">Tarjetas de repaso</span></NavLink>
          <NavLink to="/examen" className="nav-item"><span className="nav-num"><Target size={13} /></span><span className="nav-text">Examen de práctica</span></NavLink>
          <NavLink to="/figuras" className="nav-item"><span className="nav-num"><Image size={13} /></span><span className="nav-text">Galería de figuras del PDF</span></NavLink>
          <NavLink to="/fuentes" className="nav-item"><span className="nav-num"><Library size={13} /></span><span className="nav-text">Fuentes y referencias</span></NavLink>
        </nav>
        <div className="sidebar-foot">
          <button className="btn sm ghost" onClick={toggleTheme} title="Cambiar tema">
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />} {theme === 'dark' ? 'Claro' : 'Oscuro'}
          </button>
        </div>
      </aside>
      {open && <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.3)', zIndex: 25 }} />}

      <div className="main">
        <header className="topbar">
          <button className="btn icon ghost menu-btn" onClick={() => setOpen(true)} aria-label="Menú"><Menu size={20} /></button>
          <div className="crumbs">
            {current ? <>Módulo {displayNum(current)} · <b>{current.title}</b></> : <b>Guía de estudio</b>}
          </div>
          <button className="search-btn" onClick={() => setSearch(true)}>
            <Search size={15} /> <span>Buscar términos, secciones…</span> <kbd>Ctrl K</kbd>
          </button>
          <button className="btn icon ghost" onClick={toggleTheme} aria-label="Tema">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
        </header>
        <div className="content-wrap">
          <main className="content">{children}</main>
          {current && <Toc key={loc.pathname} />}
        </div>
      </div>
      {search && <SearchPalette onClose={() => setSearch(false)} />}
    </div>
  )
}
