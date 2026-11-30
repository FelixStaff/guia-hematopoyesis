import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { gloss } from '../../content/glossary'

/** Forma "en línea" de un término: primera variante, sin aclaraciones entre paréntesis y en minúscula salvo siglas/nombres. */
function inlineForm(term: string) {
  let t = term.split(' / ')[0].split(' · ')[0].replace(/\s*\(.*?\)\s*$/, '')
  // minúscula inicial solo si es una palabra normal (2.ª letra minúscula): «Gastrulación» → «gastrulación», pero «CMHem», «MO roja» o «G0» quedan igual
  if (/^\p{Lu}\p{Ll}/u.test(t)) t = t[0].toLowerCase() + t.slice(1)
  return t
}
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const BLOCK = new Set(['P', 'LI', 'TD', 'TH', 'H2', 'H3', 'H4', 'DIV', 'DD', 'DT', 'FIGCAPTION', 'BLOCKQUOTE', 'SECTION', 'ARTICLE', 'ASIDE'])

/** ¿El nodo está al inicio de una oración? (primer contenido de un bloque o tras «. », «: », «? »…) */
function atSentenceStart(el: Node): boolean {
  let node: Node | null = el
  while (node) {
    let prev = node.previousSibling
    while (prev && prev.nodeType === Node.TEXT_NODE && !prev.textContent?.trim()) prev = prev.previousSibling
    if (prev) {
      const txt = prev.textContent ?? ''
      // tras punto final (no tras números tipo «1.») empieza oración
      return /[.!?]\s*$/.test(txt) && !/\d\.\s*$/.test(txt)
    }
    const parent: HTMLElement | null = node.parentElement
    if (!parent) return false
    if (BLOCK.has(parent.tagName)) return true
    node = parent
  }
  return false
}

/** Término del glosario con definición emergente. Uso: <T id="ufc-gemm" /> o <T id="ufc-gemm">texto</T> */
export function T({ id, children }: { id: string; children?: ReactNode }) {
  const g = gloss(id)
  const ref = useRef<HTMLAnchorElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number; below: boolean } | null>(null)
  const [cap, setCap] = useState(false)

  useLayoutEffect(() => {
    if (children == null && ref.current) setCap(atSentenceStart(ref.current))
  }, [children])

  if (!g) {
    if (import.meta.env.DEV) console.warn('Término de glosario inexistente:', id)
    return <>{children ?? id}</>
  }

  const show = () => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const below = r.top < 180
    const x = Math.min(Math.max(12, r.left + r.width / 2 - 170), window.innerWidth - 352)
    setPos({ x, y: below ? r.bottom + 8 : r.top - 8, below })
  }

  const label = children ?? (cap ? capitalize(inlineForm(g.term)) : inlineForm(g.term))

  return (
    <>
      <Link
        ref={ref}
        to={`/glosario#${g.id}`}
        className="term"
        onMouseEnter={show}
        onMouseLeave={() => setPos(null)}
        onFocus={show}
        onBlur={() => setPos(null)}
      >
        {label}
      </Link>
      {pos &&
        createPortal(
          <div
            className="tooltip"
            role="tooltip"
            style={{ left: pos.x, top: pos.y, transform: pos.below ? undefined : 'translateY(-100%)' }}
          >
            <b>{g.term}</b>
            {g.full && <span className="tt-full">{g.full}</span>}
            {g.def}
          </div>,
          document.body,
        )}
    </>
  )
}
