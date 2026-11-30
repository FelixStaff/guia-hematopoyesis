import { useEffect, useState } from 'react'

/** Índice "En esta página": lee los h2/h3 con id del contenido (se recalcula si cambia) y resalta la sección actual. */
export function Toc() {
  const [items, setItems] = useState<{ id: string; text: string; level: number }[]>([])
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const root = document.querySelector('.content')
    if (!root) return
    let heads: HTMLElement[] = []
    let sig = ''
    const scan = () => {
      const hs = Array.from(root.querySelectorAll<HTMLElement>('article h2[id], article h3[id]'))
      const s = hs.map((h) => h.id).join('|')
      if (s === sig) return
      sig = s
      heads = hs
      setItems(hs.map((h) => ({ id: h.id, text: h.textContent ?? '', level: h.tagName === 'H2' ? 2 : 3 })))
      onScroll()
    }
    // Sección activa = el último encabezado que ya pasó por debajo de la barra superior
    const onScroll = () => {
      let cur = heads[0]?.id ?? ''
      for (const h of heads) {
        if (h.getBoundingClientRect().top < 120) cur = h.id
        else break
      }
      // al llegar al final de la página, marcar el último
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && heads.length) cur = heads[heads.length - 1].id
      setActive(cur)
    }
    scan()
    const mo = new MutationObserver(() => scan())
    mo.observe(root, { childList: true, subtree: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { mo.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  useEffect(() => {
    // mantener visible el elemento activo dentro del propio índice
    const nav = document.querySelector<HTMLElement>('.toc')
    const a = nav?.querySelector<HTMLElement>('a.active')
    if (nav && a) {
      if (a.offsetTop < nav.scrollTop) nav.scrollTop = a.offsetTop - 30
      else if (a.offsetTop + a.offsetHeight > nav.scrollTop + nav.clientHeight) nav.scrollTop = a.offsetTop - nav.clientHeight + a.offsetHeight + 30
    }
  }, [active])

  if (items.length < 2) return null
  return (
    <nav className="toc" aria-label="En esta página">
      <div className="toc-title">En esta página</div>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={`${i.level === 3 ? 'h3' : ''} ${active === i.id ? 'active' : ''}`}
          onClick={(e) => { e.preventDefault(); document.getElementById(i.id)?.scrollIntoView({ behavior: 'smooth' }) }}>
          {i.text}
        </a>
      ))}
    </nav>
  )
}
