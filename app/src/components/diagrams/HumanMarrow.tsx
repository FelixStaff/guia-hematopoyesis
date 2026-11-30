// Módulo 2 · Médula ósea humana: distribución por edad (esqueleto), celularidad y circulación.
// Datos humanos: ICRP, Publicación 89 (2002), tabla 9.4 (según Cristy, 1981) y masas de referencia;
// celularidad: Wong et al. (2024). La vista «perro» reutiliza el esqueleto de cuadrúpedo del capítulo.

import { useEffect, useMemo, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { rng } from './CellGlyph'
import { SkeletonMarrowMap } from './Marrow'

/* ═══════════════════════════════════════════════════════════════════════════
   1 · Esqueleto humano con el reparto de la MO roja (activa) según la edad
   ═══════════════════════════════════════════════════════════════════════════ */

const AGES = [0, 1, 5, 10, 15, 25, 40]

// % de la MO activa total del cuerpo que aloja cada hueso o grupo (ICRP 89, tabla 9.4)
const SHARE: Record<string, { name: string; v: number[] }> = {
  cranium: { name: 'Cráneo', v: [27.0, 25.1, 15.9, 11.6, 9.2, 7.7, 7.6] },
  mandible: { name: 'Mandíbula', v: [2.5, 2.4, 1.6, 1.1, 0.9, 0.8, 0.8] },
  scapulae: { name: 'Escápulas', v: [2.7, 2.7, 2.7, 2.9, 3.3, 2.9, 2.8] },
  clavicles: { name: 'Clavículas', v: [0.8, 0.8, 0.9, 0.9, 1.0, 0.8, 0.8] },
  sternum: { name: 'Esternón', v: [0, 0.8, 1.7, 2.1, 2.7, 3.0, 3.1] },
  ribs: { name: 'Costillas', v: [9.2, 8.9, 8.8, 10.9, 13.6, 15.2, 16.1] },
  cervical: { name: 'Vértebras cervicales', v: [3.4, 2.8, 2.2, 2.7, 3.3, 3.7, 3.9] },
  thoracic: { name: 'Vértebras torácicas', v: [8.3, 8.4, 8.9, 10.9, 13.7, 15.3, 16.1] },
  lumbar: { name: 'Vértebras lumbares', v: [2.4, 4.3, 6.8, 8.4, 10.5, 11.7, 12.3] },
  sacrum: { name: 'Sacro', v: [0.1, 2.4, 5.5, 6.7, 8.4, 9.4, 9.9] },
  coxae: { name: 'Coxales (pelvis)', v: [9.2, 11.1, 13.1, 15.6, 18.5, 19.5, 17.5] },
  femurU: { name: 'Fémur, mitad proximal', v: [3.7, 4.1, 6.8, 9.4, 9.2, 7.4, 6.7] },
  femurL: { name: 'Fémur, mitad distal', v: [3.7, 3.9, 6.3, 6.1, 2.0, 0, 0] },
  tibia: { name: 'Tibia, peroné y rótula', v: [8.0, 8.7, 9.0, 5.5, 0, 0, 0] },
  foot: { name: 'Tobillo y pie', v: [8.3, 4.7, 2.5, 0, 0, 0, 0] },
  humerusU: { name: 'Húmero, mitad proximal', v: [2.3, 2.4, 2.4, 2.5, 3.1, 2.5, 2.3] },
  humerusL: { name: 'Húmero, mitad distal', v: [2.3, 2.3, 2.2, 1.6, 0.7, 0, 0] },
  radius: { name: 'Cúbito y radio', v: [2.5, 2.5, 2.0, 1.1, 0, 0, 0] },
  hand: { name: 'Muñeca y mano', v: [3.6, 1.9, 0.9, 0, 0, 0, 0] },
}

const GROUPS: { name: string; keys: string[] }[] = [
  { name: 'Cráneo y mandíbula', keys: ['cranium', 'mandible'] },
  { name: 'Columna (cervical a sacro)', keys: ['cervical', 'thoracic', 'lumbar', 'sacrum'] },
  { name: 'Costillas y esternón', keys: ['ribs', 'sternum'] },
  { name: 'Pelvis (coxales)', keys: ['coxae'] },
  { name: 'Escápulas y clavículas', keys: ['scapulae', 'clavicles'] },
  { name: 'Miembros superiores', keys: ['humerusU', 'humerusL', 'radius', 'hand'] },
  { name: 'Miembros inferiores', keys: ['femurU', 'femurL', 'tibia', 'foot'] },
]

// Masas de referencia de la MO activa e inactiva (g), ICRP 89. El adulto se asigna a 25 y 40 años.
const MASS_AGES = [0, 1, 5, 10, 15, 25, 40]
const ACTIVE_M = [50, 150, 340, 630, 1080, 1170, 1170]
const ACTIVE_F = [50, 150, 340, 630, 1000, 900, 900]
const INACTIVE_M = [0, 20, 160, 630, 1480, 2480, 2480]
const INACTIVE_F = [0, 20, 160, 630, 1380, 1800, 1800]

function interp(xs: number[], ys: number[], x: number) {
  if (x <= xs[0]) return ys[0]
  for (let i = 1; i < xs.length; i++) {
    if (x <= xs[i]) {
      const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1])
      return ys[i - 1] + (ys[i] - ys[i - 1]) * t
    }
  }
  return ys[ys.length - 1]
}
const share = (k: string, age: number) => interp(AGES, SHARE[k].v, age)
const fmt = (v: number, d = 1) => v.toFixed(d).replace('.', ',')

const RED = [196, 40, 58]
const YEL = [238, 200, 92]
function mix(a: number[], b: number[], t: number) {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}
/** Color cualitativo: rojo si el hueso aloja mucha MO activa respecto de su propio máximo; amarillo si ya no aloja nada. */
const UNOSSIFIED = '#d6d0c6'
/** El esternón del recién nacido no aloja MO (todavía no está osificado): se pinta gris, no amarillo. */
const unossified = (k: string, age: number) => SHARE[k].v[0] === 0 && age < 1 && share(k, age) <= 0.05
function boneColor(k: string, age: number) {
  const s = share(k, age)
  if (unossified(k, age)) return UNOSSIFIED
  const max = Math.max(...SHARE[k].v)
  if (s <= 0.05 || max === 0) return mix(RED, YEL, 1)
  return mix(RED, YEL, 1 - Math.sqrt(s / max))
}

type Shape =
  | { t: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { t: 'rect'; x: number; y: number; w: number; h: number }
  | { t: 'path'; d: string }
  | { t: 'poly'; pts: number[] }
  | { t: 'line'; x1: number; y1: number; x2: number; y2: number; w: number }
  | { t: 'curve'; d: string; w: number }

const mirror = (s: Shape): Shape => {
  const X = (x: number) => 360 - x
  switch (s.t) {
    case 'ellipse': return { ...s, cx: X(s.cx) }
    case 'rect': return { ...s, x: X(s.x + s.w) }
    case 'poly': return { ...s, pts: s.pts.map((v, i) => (i % 2 === 0 ? X(v) : v)) }
    case 'line': return { ...s, x1: X(s.x1), x2: X(s.x2) }
    case 'path':
    case 'curve': return { ...s, d: s.d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, a, b) => `${X(+a)} ${b}`) }
  }
}

function buildShapes(): { k: string; s: Shape }[] {
  const out: { k: string; s: Shape }[] = []
  const both = (k: string, s: Shape) => { out.push({ k, s }); out.push({ k, s: mirror(s) }) }
  // costillas (detrás del resto)
  for (let i = 0; i < 12; i++) {
    const y0 = 174 + i * 10.5
    const spread = 46 + Math.min(i, 6) * 2 - Math.max(0, i - 7) * 5
    both('ribs', { t: 'curve', w: 4, d: `M 168 ${y0} Q ${168 - spread - 14} ${y0 + 4} ${168 - spread} ${y0 + 26} Q ${168 - spread + 8} ${y0 + 38} ${176} ${y0 + 34}` })
  }
  both('scapulae', { t: 'poly', pts: [128, 170, 156, 174, 150, 236, 134, 228] })
  out.push({ k: 'cranium', s: { t: 'ellipse', cx: 180, cy: 62, rx: 40, ry: 46 } })
  out.push({ k: 'mandible', s: { t: 'path', d: 'M 150 96 Q 180 136 210 96 L 203 95 Q 180 122 157 95 Z' } })
  for (let i = 0; i < 7; i++) out.push({ k: 'cervical', s: { t: 'rect', x: 172, y: 120 + i * 6.4, w: 16, h: 5 } })
  both('clavicles', { t: 'line', x1: 174, y1: 166, x2: 128, y2: 160, w: 6 })
  for (let i = 0; i < 12; i++) out.push({ k: 'thoracic', s: { t: 'rect', x: 168, y: 168 + i * 11, w: 24, h: 9 } })
  out.push({ k: 'sternum', s: { t: 'rect', x: 174, y: 172, w: 12, h: 84 } })
  for (let i = 0; i < 5; i++) out.push({ k: 'lumbar', s: { t: 'rect', x: 166, y: 302 + i * 13, w: 28, h: 11 } })
  both('coxae', { t: 'path', d: 'M 166 372 C 132 352 112 372 118 404 C 124 428 146 440 166 432 L 172 410 Z' })
  out.push({ k: 'sacrum', s: { t: 'poly', pts: [164, 368, 196, 368, 188, 408, 180, 416, 172, 408] } })
  // miembro superior
  both('humerusU', { t: 'line', x1: 134, y1: 178, x2: 127, y2: 239, w: 10 })
  both('humerusL', { t: 'line', x1: 127, y1: 239, x2: 120, y2: 300, w: 10 })
  both('radius', { t: 'line', x1: 116, y1: 306, x2: 104, y2: 404, w: 6 })
  both('radius', { t: 'line', x1: 124, y1: 306, x2: 112, y2: 404, w: 6 })
  both('hand', { t: 'ellipse', cx: 106, cy: 426, rx: 9, ry: 18 })
  // miembro inferior
  both('femurU', { t: 'line', x1: 156, y1: 438, x2: 153, y2: 499, w: 12 })
  both('femurL', { t: 'line', x1: 153, y1: 499, x2: 150, y2: 560, w: 12 })
  both('tibia', { t: 'line', x1: 152, y1: 568, x2: 150, y2: 664, w: 9 })
  both('tibia', { t: 'line', x1: 140, y1: 570, x2: 140, y2: 660, w: 4 })
  both('foot', { t: 'ellipse', cx: 146, cy: 680, rx: 15, ry: 8 })
  return out
}
const SHAPES = buildShapes()

function HumanSkeleton() {
  const [age, setAge] = useState(0)
  const [play, setPlay] = useState(false)
  const [hover, setHover] = useState<string | null>(null)

  useEffect(() => {
    if (!play) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setAge((a) => {
        const n = a + dt * 5
        if (n >= 40) { setPlay(false); return 40 }
        return n
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [play])

  const activeM = interp(MASS_AGES, ACTIVE_M, age), activeF = interp(MASS_AGES, ACTIVE_F, age)
  const inactM = interp(MASS_AGES, INACTIVE_M, age), inactF = interp(MASS_AGES, INACTIVE_F, age)
  const groups = GROUPS.map((g) => ({ ...g, v: g.keys.reduce((s, k) => s + share(k, age), 0) }))
  const limbs = groups[5].v + groups[6].v
  const ageLabel = age < 0.05 ? 'Recién nacido' : age < 1 ? `${Math.round(age * 12)} meses` : age >= 39.5 ? '40 años o más (adulto)' : `${Math.round(age)} años`

  const draw = (k: string, s: Shape, i: number) => {
    const fill = boneColor(k, age)
    const on = hover === k
    const stroke = on ? 'var(--accent)' : '#6f665b'
    const sw = on ? 2.5 : 1.1
    const ev = { onMouseEnter: () => setHover(k), onClick: () => setHover(k), style: { cursor: 'help' } as const }
    switch (s.t) {
      case 'ellipse': return <ellipse key={i} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill={fill} stroke={stroke} strokeWidth={sw} {...ev} />
      case 'rect': return <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={2.5} fill={fill} stroke={stroke} strokeWidth={sw} {...ev} />
      case 'poly': return <polygon key={i} points={s.pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={sw} {...ev} />
      case 'path': return <path key={i} d={s.d} fill={fill} stroke={stroke} strokeWidth={sw} {...ev} />
      case 'line': return (
        <g key={i} {...ev}>
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={stroke} strokeWidth={s.w + 2.4} strokeLinecap="round" />
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#ece6dc" strokeWidth={s.w} strokeLinecap="round" />
          <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={fill} strokeWidth={s.w * 0.55} strokeLinecap="round" />
        </g>
      )
      case 'curve': return (
        <g key={i} {...ev}>
          <path d={s.d} fill="none" stroke={stroke} strokeWidth={s.w + 2.2} strokeLinecap="round" />
          <path d={s.d} fill="none" stroke={fill} strokeWidth={s.w} strokeLinecap="round" />
        </g>
      )
    }
  }

  // minigráfico de la serie del hueso señalado
  const spark = hover ? SHARE[hover].v : null
  const smax = spark ? Math.max(1, ...spark) : 1

  return (
    <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0,0.9fr) minmax(0,1.1fr)', alignItems: 'start' }}>
      <svg viewBox="0 0 360 700" style={{ width: '100%', maxHeight: 620 }} role="img" aria-label="Esqueleto humano con la médula ósea roja resaltada según la edad">
        {SHAPES.map(({ k, s }, i) => draw(k, s, i))}
        <text x={8} y={20} fontSize={13} fontWeight={700} className="svg-text">{ageLabel}</text>
      </svg>
      <div>
        <div className="btn-row" style={{ marginBottom: 6 }}>
          <button className="btn sm" onClick={() => { if (age >= 40) setAge(0); setPlay((p) => !p) }}>
            {play ? <Pause size={14} /> : <Play size={14} />} {play ? 'Pausa' : 'Reproducir de 0 a 40 años'}
          </button>
        </div>
        <div className="range-row" style={{ gridTemplateColumns: '60px 1fr 120px' }}>
          <span>Edad</span>
          <input type="range" min={0} max={40} step={0.25} value={age} onChange={(e) => { setPlay(false); setAge(+e.target.value) }} />
          <output>{ageLabel}</output>
        </div>
        <div className="card" style={{ marginTop: 8 }}>
          <h4 style={{ marginBottom: 6 }}>¿Dónde está la MO roja? (% del total del cuerpo)</h4>
          {groups.map((g) => (
            <div key={g.name} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 46px', gap: 8, alignItems: 'center', fontSize: '.82rem', marginBottom: 3 }}>
              <span>{g.name}</span>
              <div style={{ background: 'var(--bg-sunken)', height: 9, borderRadius: 5 }}>
                <div style={{ width: `${Math.min(100, g.v * 2)}%`, height: 9, borderRadius: 5, background: 'rgb(196,40,58)' }} />
              </div>
              <span className="mono" style={{ textAlign: 'right' }}>{fmt(g.v)}%</span>
            </div>
          ))}
          <p className="small muted" style={{ marginTop: 6 }}>
            Miembros (sin cinturas): <b>{fmt(limbs)} %</b> del total. La barra llena equivale al 50 %.
          </p>
        </div>
        <div className="grid-2" style={{ marginTop: 8, gap: 8 }}>
          <div className="card">
            <h4>MO activa (roja)</h4>
            <p className="mono">♂ {Math.round(activeM)} g · ♀ {Math.round(activeF)} g</p>
          </div>
          <div className="card">
            <h4>MO inactiva (amarilla)</h4>
            <p className="mono">♂ {Math.round(inactM)} g · ♀ {Math.round(inactF)} g</p>
          </div>
        </div>
        <div className="card" style={{ marginTop: 8, minHeight: 92 }}>
          {hover && spark ? (
            <>
              <p style={{ marginBottom: 4 }}><b>{SHARE[hover].name}</b>: {unossified(hover, age)
                ? <>al nacer todavía no aloja MO (su osificación no ha terminado); la gana durante la infancia.</>
                : <>aloja el <b>{fmt(share(hover, age))} %</b> de toda la MO roja del cuerpo a esta edad.</>}</p>
              <svg viewBox="0 0 300 54" style={{ width: '100%', maxWidth: 340 }}>
                <polyline fill="none" stroke="rgb(196,40,58)" strokeWidth={2}
                  points={spark.map((v, i) => `${10 + (AGES[i] / 40) * 280},${44 - (v / smax) * 36}`).join(' ')} />
                {spark.map((v, i) => <circle key={i} cx={10 + (AGES[i] / 40) * 280} cy={44 - (v / smax) * 36} r={2.5} fill="rgb(196,40,58)" />)}
                <line x1={10 + (age / 40) * 280} x2={10 + (age / 40) * 280} y1={4} y2={46} stroke="var(--text-3)" strokeDasharray="2 3" />
                {AGES.map((a) => <text key={a} x={10 + (a / 40) * 280} y={54} fontSize={8} textAnchor="middle" className="svg-muted">{a}</text>)}
              </svg>
            </>
          ) : <p className="muted">Pasa el cursor (o toca) un hueso para ver qué parte de la MO roja aloja y cómo cambia con la edad.</p>}
        </div>
      </div>
    </div>
  )
}

export function SkeletonMarrowExplorer() {
  const [sp, setSp] = useState<'humano' | 'perro'>('humano')
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg">
          <button className={sp === 'humano' ? 'on' : ''} onClick={() => setSp('humano')}>Humano (datos de referencia)</button>
          <button className={sp === 'perro' ? 'on' : ''} onClick={() => setSp('perro')}>Perro (esquema del capítulo)</button>
        </div>
      </div>
      {sp === 'humano' ? (
        <>
          <HumanSkeleton />
          <div className="legend-row" style={{ marginTop: 8 }}>
            <span><span className="swatch" style={{ background: 'rgb(196,40,58)' }} /> el hueso aloja mucha MO roja (respecto de su propio máximo)</span>
            <span><span className="swatch" style={{ background: 'rgb(238,200,92)' }} /> ya no aloja MO roja (solo amarilla)</span>
            <span><span className="swatch" style={{ background: UNOSSIFIED }} /> todavía sin MO (esternón del recién nacido)</span>
          </div>
          <p className="small muted" style={{ marginTop: 6 }}>
            Porcentajes y masas: valores de referencia humanos de la ICRP (Publicación 89, tabla 9.4, basada en Cristy, 1981); entre las
            edades tabuladas (0, 1, 5, 10, 15, 25 y 40 años) se interpola linealmente. El color es una escala cualitativa: compara cada hueso
            consigo mismo a lo largo de la vida. Esquema frontal, no a escala.
          </p>
        </>
      ) : <SkeletonMarrowMap />}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   2 · Celularidad de la MO según la edad: regla «100 − edad» frente a intervalos medidos
   ═══════════════════════════════════════════════════════════════════════════ */

// Wong et al. (2024): <20 años 45–85 % (media 65, según Friebert 1998); 20–40: 40–70 (55); 40–60: 35–65 (50); >60: 30–60 (45).
const BANDS = [
  { a: 0, b: 20, lo: 45, hi: 85, m: 65 },
  { a: 20, b: 40, lo: 40, hi: 70, m: 55 },
  { a: 40, b: 60, lo: 35, hi: 65, m: 50 },
  { a: 60, b: 90, lo: 30, hi: 60, m: 45 },
]

export function CellularityByAge() {
  const [age, setAge] = useState(30)
  const W = 640, H = 300, pl = 46, pr = 16, pt = 16, pb = 40
  const x = (a: number) => pl + (a / 90) * (W - pl - pr)
  const y = (c: number) => pt + (1 - c / 100) * (H - pt - pb)
  const band = BANDS.find((b) => age >= b.a && age < b.b) ?? BANDS[BANDS.length - 1]
  const rule = Math.max(0, 100 - age)
  const inside = rule >= band.lo && rule <= band.hi
  // «biopsia» con la celularidad media del intervalo
  const N = 64
  const cells = useMemo(() => {
    const r = rng(11)
    return Array.from({ length: N }, () => ({ x: 8 + r() * 124, y: 8 + r() * 124, k: r() }))
  }, [])
  const fatN = Math.round((1 - band.m / 100) * N)
  return (
    <div>
      <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,0.7fr)', alignItems: 'center' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Celularidad de la médula ósea según la edad">
          {[0, 25, 50, 75, 100].map((c) => (
            <g key={c}>
              <line x1={pl} x2={W - pr} y1={y(c)} y2={y(c)} stroke="var(--border)" />
              <text x={pl - 6} y={y(c) + 4} textAnchor="end" fontSize={10.5} className="svg-muted">{c}%</text>
            </g>
          ))}
          {[0, 20, 40, 60, 80].map((a) => <text key={a} x={x(a)} y={H - pb + 16} textAnchor="middle" fontSize={10.5} className="svg-muted">{a}</text>)}
          <text x={(pl + W - pr) / 2} y={H - 6} textAnchor="middle" fontSize={11.5} className="svg-text">Edad (años)</text>
          {BANDS.map((b) => (
            <g key={b.a}>
              <rect x={x(b.a)} y={y(b.hi)} width={x(b.b) - x(b.a)} height={y(b.lo) - y(b.hi)} fill="#7a63c9" opacity={b === band ? 0.32 : 0.15} />
              <line x1={x(b.a)} x2={x(b.b)} y1={y(b.m)} y2={y(b.m)} stroke="#5b46a8" strokeWidth={2} />
            </g>
          ))}
          <line x1={x(0)} y1={y(100)} x2={x(90)} y2={y(10)} stroke="#c4283a" strokeWidth={2.4} strokeDasharray="7 5" />
          <text x={x(70)} y={y(30) + 18} fontSize={11.5} fontWeight={700} fill="#c4283a">regla «100 − edad»</text>
          <text x={x(21)} y={y(72) - 4} fontSize={11.5} fontWeight={700} fill="#5b46a8">intervalo medido (biopsias)</text>
          <line x1={x(age)} x2={x(age)} y1={pt} y2={y(0)} stroke="var(--text)" />
          <circle cx={x(age)} cy={y(rule)} r={5} fill="#c4283a" stroke="#fff" strokeWidth={1.5} />
          <circle cx={x(age)} cy={y(band.m)} r={5} fill="#5b46a8" stroke="#fff" strokeWidth={1.5} />
        </svg>
        <div>
          <svg viewBox="0 0 140 140" style={{ width: '100%', maxWidth: 190, display: 'block', margin: '0 auto' }} role="img" aria-label="Campo de biopsia simulado">
            <rect x={0} y={0} width={140} height={140} rx={8} fill="#f3e6ef" stroke="#c9a9c0" />
            {cells.map((c, i) => i < fatN
              ? <circle key={i} cx={c.x} cy={c.y} r={7.5} fill="#ffffff" stroke="#d9c3d2" strokeWidth={1} />
              : <circle key={i} cx={c.x} cy={c.y} r={3.2 + c.k * 1.6} fill={c.k > 0.7 ? '#8e2f4d' : '#4b2d7a'} />)}
          </svg>
          <p className="small center muted" style={{ marginTop: 4 }}>Campo simulado con la celularidad media del intervalo ({band.m} %): huecos blancos = adipocitos.</p>
        </div>
      </div>
      <div className="range-row" style={{ gridTemplateColumns: '60px 1fr 70px' }}>
        <span>Edad</span>
        <input type="range" min={1} max={90} value={age} onChange={(e) => setAge(+e.target.value)} />
        <output>{age} años</output>
      </div>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <div className="card" style={{ borderLeft: '4px solid #c4283a' }}>
          <h4>Regla rápida</h4>
          <p>100 − {age} = <b className="mono">{rule} %</b> de celularidad.</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #5b46a8' }}>
          <h4>Intervalo de referencia medido</h4>
          <p><b className="mono">{band.lo}–{band.hi} %</b> (media {band.m} %). La regla queda <b>{inside ? 'dentro' : 'fuera'}</b> del intervalo.</p>
        </div>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Datos humanos de biopsias de cresta ilíaca: intervalos por grupo de edad de Wong et al. (2024); el de menores de 20 años procede de
        un estudio pediátrico previo citado por ellos. La regla es lineal (pendiente −1 % por año); los datos del adulto bajan ~3 % por década.
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   3 · Irrigación e inervación de la MO de un hueso largo (paso a paso)
   ═══════════════════════════════════════════════════════════════════════════ */

const CIRC_STEPS: { t: string; d: string; on: string[] }[] = [
  { t: 'Arteria nutricia', on: ['nut'], d: 'Entra en la diáfisis por el agujero (foramen) nutricio, atraviesa la cortical en diagonal y llega a la cavidad medular. Es la principal vía de entrada de la sangre a la MO.' },
  { t: 'Arterias medulares', on: ['nut', 'cen'], d: 'Dentro de la cavidad, la arteria nutricia se divide en ramas longitudinales (arterias medulares o centrales) que recorren la MO hacia ambos extremos del hueso.' },
  { t: 'Arteriolas radiales', on: ['cen', 'rad'], d: 'De las arterias medulares salen arteriolas radiales hacia el endostio; allí se continúan con capilares que desembocan en la red de sinusoides. Junto a estas arteriolas (cerca del hueso) se describe el nicho periarteriolar.' },
  { t: 'Sinusoides', on: ['rad', 'sin'], d: 'Red anastomosada de capilares anchos y de pared fina (sinusoides) que vuelven hacia el centro. Es el sitio de intercambio y por donde entran a la sangre las células recién formadas.' },
  { t: 'Seno venoso central', on: ['sin', 'vc', 'out'], d: 'Los sinusoides drenan en el seno (o vena) central, que sale por las venas nutricias. Además, muchos vasos pequeños atraviesan la cortical (vasos transcorticales) y llevan la sangre hacia afuera.' },
  { t: 'Otras arterias', on: ['meta', 'peri'], d: 'Los extremos del hueso reciben arterias metafisarias y epifisarias, y el tercio externo de la cortical se nutre de las arterias del periostio.' },
]

export function MarrowCirculation() {
  const [step, setStep] = useState(0)
  const [nerves, setNerves] = useState(true)
  const st = CIRC_STEPS[step]
  const on = (k: string) => st.on.includes(k)
  const op = (k: string) => (on(k) ? 1 : 0.22)
  const W = 780, H = 300
  const radX = [150, 230, 310, 450, 530, 610]
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Irrigación de la médula ósea de un hueso largo">
        <defs>
          <marker id="circ-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c0392b" /></marker>
          <marker id="circ-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3b5fa8" /></marker>
        </defs>
        {/* hueso: epífisis + diáfisis */}
        <ellipse cx={70} cy={150} rx={62} ry={92} fill="#e9e1d3" stroke="#8d8579" strokeWidth={2} />
        <ellipse cx={710} cy={150} rx={62} ry={92} fill="#e9e1d3" stroke="#8d8579" strokeWidth={2} />
        <rect x={60} y={82} width={660} height={136} fill="#e9e1d3" stroke="none" />
        <line x1={110} x2={670} y1={82} y2={82} stroke="#8d8579" strokeWidth={2} />
        <line x1={110} x2={670} y1={218} y2={218} stroke="#8d8579" strokeWidth={2} />
        {/* cavidad medular */}
        <rect x={110} y={104} width={560} height={92} rx={30} fill="#f7dfe3" stroke="#c9a3ab" />
        <text x={390} y={124} textAnchor="middle" fontSize={11} fill="#8a4a58">cavidad medular (MO)</text>
        <text x={70} y={150} textAnchor="middle" fontSize={11} fill="#6b6258">epífisis</text>
        <text x={710} y={150} textAnchor="middle" fontSize={11} fill="#6b6258">epífisis</text>
        <text x={390} y={96} textAnchor="middle" fontSize={10.5} fill="#6b6258">cortical (hueso compacto)</text>
        {/* periostio */}
        <g opacity={op('peri')}>
          <line x1={110} x2={670} y1={78} y2={78} stroke="#c0392b" strokeWidth={2} strokeDasharray="10 6" />
          <line x1={110} x2={670} y1={222} y2={222} stroke="#c0392b" strokeWidth={2} strokeDasharray="10 6" />
          <text x={600} y={72} fontSize={10.5} fill="#a02a1e" fontWeight={700}>arterias periósticas</text>
        </g>
        {/* metafisarias y epifisarias */}
        <g opacity={op('meta')}>
          {[[40, 40, 70, 110], [120, 30, 125, 108], [740, 40, 712, 110], [660, 30, 655, 108]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c0392b" strokeWidth={2.4} markerEnd="url(#circ-a)" />
          ))}
          <text x={14} y={24} fontSize={10.5} fill="#a02a1e" fontWeight={700}>a. epifisaria y metafisaria</text>
        </g>
        {/* arteria nutricia: entra en diagonal por el foramen */}
        <g opacity={op('nut')}>
          <path d="M 330 290 L 362 222 L 380 160" fill="none" stroke="#c0392b" strokeWidth={4} markerEnd="url(#circ-a)" />
          <text x={250} y={280} fontSize={11.5} fill="#a02a1e" fontWeight={800}>arteria nutricia</text>
          <text x={372} y={240} fontSize={10} fill="#6b6257">foramen nutricio</text>
        </g>
        {/* arterias medulares longitudinales */}
        <g opacity={op('cen')}>
          <line x1={380} y1={150} x2={140} y2={142} stroke="#c0392b" strokeWidth={3} markerEnd="url(#circ-a)" />
          <line x1={380} y1={150} x2={640} y2={142} stroke="#c0392b" strokeWidth={3} markerEnd="url(#circ-a)" />
        </g>
        {/* arteriolas radiales */}
        <g opacity={op('rad')}>
          {radX.map((x) => (
            <g key={x}>
              <line x1={x} y1={144} x2={x - 8} y2={108} stroke="#d9534f" strokeWidth={1.8} markerEnd="url(#circ-a)" />
              <line x1={x} y1={146} x2={x - 8} y2={192} stroke="#d9534f" strokeWidth={1.8} markerEnd="url(#circ-a)" />
            </g>
          ))}
        </g>
        {/* sinusoides */}
        <g opacity={op('sin')}>
          {radX.map((x) => (
            <g key={x}>
              <path d={`M ${x - 10} 110 C ${x + 20} 118, ${x + 4} 140, ${x + 24} 156`} fill="none" stroke="#9c4f8f" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
              <path d={`M ${x - 10} 190 C ${x + 20} 182, ${x + 4} 170, ${x + 24} 160`} fill="none" stroke="#9c4f8f" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
            </g>
          ))}
          <text x={470} y={186} fontSize={10.5} fill="#7a2f6e" fontWeight={700}>sinusoides</text>
        </g>
        {/* seno venoso central y salida */}
        <g opacity={op('vc')}>
          <line x1={130} y1={160} x2={650} y2={160} stroke="#3b5fa8" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          <text x={180} y={176} fontSize={10.5} fill="#2c4a87" fontWeight={700}>seno venoso central</text>
        </g>
        <g opacity={op('out')}>
          <path d="M 400 162 L 420 222 L 450 290" fill="none" stroke="#3b5fa8" strokeWidth={4} markerEnd="url(#circ-v)" />
          <text x={456} y={286} fontSize={11} fill="#2c4a86" fontWeight={800}>vena nutricia</text>
          {[200, 270, 520, 590].map((x) => (
            <g key={x}>
              <line x1={x} y1={192} x2={x + 6} y2={230} stroke="#3b5fa8" strokeWidth={1.6} markerEnd="url(#circ-v)" />
              <line x1={x + 20} y1={108} x2={x + 26} y2={70} stroke="#3b5fa8" strokeWidth={1.6} markerEnd="url(#circ-v)" />
            </g>
          ))}
          <text x={560} y={250} fontSize={10} fill="#2c4a86">vasos transcorticales</text>
        </g>
        {/* nervios */}
        {nerves && (
          <g>
            <path d="M 318 294 L 352 222 L 372 162 L 200 150" fill="none" stroke="#d4a017" strokeWidth={1.8} strokeDasharray="4 3" />
            <path d="M 372 162 L 580 150" fill="none" stroke="#d4a017" strokeWidth={1.8} strokeDasharray="4 3" />
            <text x={196} y={296} fontSize={10.5} fill="#9a7410" fontWeight={700}>fibras nerviosas</text>
          </g>
        )}
      </svg>
      <div className="stepper" style={{ marginTop: 6 }}>
        {CIRC_STEPS.map((s, k) => <button key={k} className={k === step ? 'on' : k < step ? 'past' : ''} onClick={() => setStep(k)}>{k + 1}. {s.t}</button>)}
      </div>
      <p style={{ marginTop: 10, minHeight: 60 }}><b>{st.t}.</b> {st.d}</p>
      <label className="check"><input type="checkbox" checked={nerves} onChange={(e) => setNerves(e.target.checked)} /> Mostrar las fibras nerviosas (simpáticas y sensitivas) que acompañan a los vasos</label>
      <p className="small muted" style={{ marginTop: 6 }}>
        Esquema propio de un hueso largo, no a escala. Rojo: arterias; morado: sinusoides; azul: venas; amarillo discontinuo: nervios.
      </p>
    </div>
  )
}
