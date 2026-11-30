import katex from 'katex'
import 'katex/dist/katex.min.css'
import { useMemo } from 'react'

/** Fórmula LaTeX con KaTeX. <Tex>x^2</Tex> en línea, <Tex block>…</Tex> centrada. */
export function Tex({ children, block = false }: { children: string; block?: boolean }) {
  const html = useMemo(
    () => katex.renderToString(children, { displayMode: block, throwOnError: false, strict: false }),
    [children, block],
  )
  return block ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />
}
