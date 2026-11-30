import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Maximize2, Minus, Plus, RotateCcw, X } from 'lucide-react'

export interface Hotspot {
  /** posición en % del ancho/alto de la imagen */
  x: number
  y: number
  key: string
  text: ReactNode
}

interface Props {
  src: string
  label: string
  caption: ReactNode
  credit?: string
  light?: boolean
  wide?: boolean
  maxH?: number
  hotspots?: Hotspot[]
}

/** Figura original del PDF con zoom (lightbox) y anotaciones interactivas opcionales. */
export function Figure({ src, label, caption, credit, light, wide, maxH, hotspots }: Props) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [showSpots, setShowSpots] = useState(true)
  const url = `${import.meta.env.BASE_URL}figuras/${src}`

  return (
    <figure className={`fig ${wide ? 'wide-fig' : ''}`}>
      <div className={`fig-frame ${light ? 'light' : ''}`} onClick={() => setOpen(true)}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img src={url} alt={label} style={maxH ? { maxHeight: maxH } : undefined} loading="lazy" />
          {hotspots && showSpots &&
            hotspots.map((h) => (
              <button
                key={h.key}
                className={`hotspot ${active === h.key ? 'on' : ''}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onClick={(e) => { e.stopPropagation(); setActive(active === h.key ? null : h.key) }}
                aria-label={`Anotación ${h.key}`}
              >
                {h.key}
              </button>
            ))}
        </div>
        <span className="fig-badge">{label} · PDF original</span>
        <span className="fig-zoom"><Maximize2 size={16} /></span>
      </div>
      {hotspots && (
        <div className="fig-legend">
          <label className="check" style={{ justifySelf: 'start' }}>
            <input type="checkbox" checked={showSpots} onChange={(e) => setShowSpots(e.target.checked)} /> Mostrar anotaciones sobre la imagen
          </label>
          {hotspots.map((h) => (
            <button key={h.key} className={active === h.key ? 'on' : ''} onClick={() => setActive(active === h.key ? null : h.key)}>
              <span className="lg-key">{h.key}</span>
              <span>{h.text}</span>
            </button>
          ))}
        </div>
      )}
      <figcaption>
        <b>{label}.</b> {caption}
        {credit && <span className="muted"> — {credit}</span>}
      </figcaption>
      {open && <Lightbox src={url} caption={<><b>{label}.</b> {caption}</>} onClose={() => setOpen(false)} />}
    </figure>
  )
}

function Lightbox({ src, caption, onClose }: { src: string; caption: ReactNode; onClose: () => void }) {
  const [z, setZ] = useState(1)
  const [p, setP] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null)

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === '+' || e.key === '=') setZ((v) => Math.min(8, v * 1.25))
      if (e.key === '-') setZ((v) => Math.max(0.5, v / 1.25))
    }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])

  return createPortal(
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
        <span>Rueda del ratón = zoom · arrastrar = mover · Esc = cerrar</span>
        <span style={{ flex: 1 }} />
        <button className="btn sm" onClick={() => setZ((v) => Math.max(0.5, v / 1.25))}><Minus size={14} /></button>
        <span className="mono" style={{ minWidth: 50, textAlign: 'center' }}>{Math.round(z * 100)}%</span>
        <button className="btn sm" onClick={() => setZ((v) => Math.min(8, v * 1.25))}><Plus size={14} /></button>
        <button className="btn sm" onClick={() => { setZ(1); setP({ x: 0, y: 0 }) }}><RotateCcw size={14} /></button>
        <button className="btn sm" onClick={onClose}><X size={14} /></button>
      </div>
      <div
        className="lightbox-stage"
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => setZ((v) => Math.min(8, Math.max(0.5, v * (e.deltaY < 0 ? 1.15 : 1 / 1.15))))}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, px: p.x, py: p.y } }}
        onPointerMove={(e) => { if (drag.current) setP({ x: drag.current.px + e.clientX - drag.current.x, y: drag.current.py + e.clientY - drag.current.y }) }}
        onPointerUp={() => { drag.current = null }}
      >
        <img
          src={src}
          alt=""
          draggable={false}
          style={{
            transform: `translate(calc(-50% + ${p.x}px), calc(-50% + ${p.y}px)) scale(${z})`,
            maxHeight: '80vh', maxWidth: '92vw',
          }}
        />
      </div>
      <div className="lightbox-cap" onClick={(e) => e.stopPropagation()}>{caption}</div>
    </div>,
    document.body,
  )
}
