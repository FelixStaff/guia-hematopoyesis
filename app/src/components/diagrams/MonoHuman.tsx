// Monocitos y macrófagos humanos (módulo 8, Medicina).
// 1) Subpoblaciones por CD14/CD16 (Ziegler-Heitbrock et al. 2010; proporciones y vidas: Patel et al. 2017).
// 2) Activación de macrófagos como espectro (Murray et al. 2014): M(IFN-γ) ↔ M(IL-4).

import { useMemo, useState } from 'react'
import { rng } from './CellGlyph'

/* ───────────────────────── 1 · Citometría simulada: CD14 frente a CD16 ───────────────────────── */

type Sub = 'clasico' | 'intermedio' | 'noclasico'
const SUBS: Record<Sub, { name: string; pheno: string; pct: number; life: string; lifeD: number; color: string; d: string }> = {
  clasico: {
    name: 'Clásicos', pheno: 'CD14⁺⁺ CD16⁻', pct: 87, life: '≈ 1,0 día', lifeD: 1.0, color: '#3f7fbf',
    d: 'Los únicos que se encuentran en la MO. Salen tras ≈ 1,6 días de maduración posmitótica, circulan ≈ 1 día y luego pasan a los tejidos o se convierten en intermedios. Se reclutan rápidamente a los focos de infección o lesión (expresan CCR2), fagocitan y se diferencian a macrófagos o a células dendríticas derivadas de monocitos. En la endotoxemia experimental reaparecen en sangre a las 4 h.',
  },
  intermedio: {
    name: 'Intermedios', pheno: 'CD14⁺⁺ CD16⁺', pct: 5, life: '≈ 4,3 días', lifeD: 4.3, color: '#9b59b6',
    d: 'Durante años se asignaron a uno u otro grupo vecino; hoy se tratan como una población propia. Los datos de marcaje en humanos apoyan que son un paso de transición: derivan de los clásicos y dan lugar a los no clásicos.',
  },
  noclasico: {
    name: 'No clásicos', pheno: 'CD14⁺ CD16⁺⁺', pct: 8, life: '≈ 7,4 días', lifeD: 7.4, color: '#bd6a14',
    d: 'La forma más diferenciada y «residente» de la sangre. Su función típica es patrullar el endotelio vascular (se desplazan por la cara interna de los vasos). Son los que más tiempo permanecen en circulación.',
  },
}

export function MonoSubsets() {
  const [sel, setSel] = useState<Sub>('clasico')
  const pts = useMemo(() => {
    const r = rng(42)
    const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += r(); return (s - 3) / 1.0 }
    const out: { x: number; y: number; s: Sub }[] = []
    const spec: [Sub, number, number, number, number, number][] = [
      // sub, n, cx(CD14), cy(CD16), sx, sy  (escala log arbitraria 0–1)
      ['clasico', 174, 0.8, 0.14, 0.05, 0.05],
      ['intermedio', 10, 0.74, 0.5, 0.05, 0.06],
      ['noclasico', 16, 0.36, 0.78, 0.07, 0.05],
    ]
    for (const [s, n, cx, cy, sx, sy] of spec) for (let i = 0; i < n; i++) out.push({ x: cx + gauss() * sx, y: cy + gauss() * sy, s })
    return out
  }, [])
  const W = 420, H = 360, pl = 50, pb = 44, pt = 12, pr = 12
  const X = (v: number) => pl + v * (W - pl - pr)
  const Y = (v: number) => H - pb - v * (H - pb - pt)
  const gates: Record<Sub, [number, number, number, number]> = { clasico: [0.6, 0.0, 0.98, 0.32], intermedio: [0.6, 0.36, 0.98, 0.64], noclasico: [0.15, 0.62, 0.56, 0.95] }
  const s = SUBS[sel]
  const maxLife = 8
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', background: 'var(--bg-sunken)', borderRadius: 10 }} role="img" aria-label="Diagrama de puntos CD14 frente a CD16">
        <line x1={pl} y1={H - pb} x2={W - pr} y2={H - pb} stroke="var(--border-strong)" />
        <line x1={pl} y1={pt} x2={pl} y2={H - pb} stroke="var(--border-strong)" />
        <text x={(W + pl) / 2} y={H - 10} textAnchor="middle" fontSize={13} className="svg-text">CD14 →</text>
        <text x={16} y={(H - pb + pt) / 2} textAnchor="middle" fontSize={13} className="svg-text" transform={`rotate(-90 16 ${(H - pb + pt) / 2})`}>CD16 →</text>
        {pts.map((p, i) => <circle key={i} cx={X(p.x)} cy={Y(p.y)} r={2.6} fill={SUBS[p.s].color} opacity={p.s === sel ? 0.95 : 0.35} />)}
        {(Object.keys(gates) as Sub[]).map((k) => {
          const [x0, y0, x1, y1] = gates[k]
          return (
            <g key={k} onClick={() => setSel(k)} style={{ cursor: 'pointer' }}>
              <rect x={X(x0)} y={Y(y1)} width={X(x1) - X(x0)} height={Y(y0) - Y(y1)} fill={k === sel ? 'rgba(255,255,255,.05)' : 'transparent'} stroke={SUBS[k].color} strokeWidth={k === sel ? 2.5 : 1.3} strokeDasharray={k === sel ? undefined : '5 4'} rx={6} />
              <text x={X(x0) + 6} y={Y(y1) + 15} fontSize={12} fontWeight={700} fill={SUBS[k].color}>{SUBS[k].name}</text>
            </g>
          )
        })}
      </svg>
      <div>
        <div className="seg" style={{ marginBottom: 8 }}>
          {(Object.keys(SUBS) as Sub[]).map((k) => <button key={k} className={k === sel ? 'on' : ''} onClick={() => setSel(k)}>{SUBS[k].name}</button>)}
        </div>
        <div className="panel" style={{ margin: 0 }}>
          <div className="panel-title" style={{ color: s.color }}>{s.name} · {s.pheno}</div>
          <p className="small" style={{ margin: '0 0 6px' }}>≈ <b>{s.pct} %</b> de los monocitos de la sangre · en circulación: <b>{s.life}</b></p>
          <p className="small" style={{ margin: 0 }}>{s.d}</p>
        </div>
        <svg viewBox="0 0 400 120" style={{ width: '100%', marginTop: 8 }} role="img" aria-label="Tiempo en circulación de cada subpoblación">
          {(Object.keys(SUBS) as Sub[]).map((k, i) => (
            <g key={k}>
              <text x={0} y={22 + i * 34} fontSize={12} className="svg-text">{SUBS[k].name}</text>
              <rect x={90} y={10 + i * 34} width={(SUBS[k].lifeD / maxLife) * 290} height={18} rx={4} fill={SUBS[k].color} opacity={k === sel ? 1 : 0.45} />
              <text x={96 + (SUBS[k].lifeD / maxLife) * 290} y={24 + i * 34} fontSize={11.5} className="svg-muted">{SUBS[k].life}</text>
            </g>
          ))}
          <text x={90} y={114} fontSize={10.5} className="svg-muted">clásico → intermedio → no clásico (marcaje in vivo en humanos)</text>
        </svg>
      </div>
    </div>
  )
}

/* ───────────────────────── 2 · Activación del macrófago como espectro ───────────────────────── */

const POLES = {
  m1: { name: 'M(IFN-γ) · «M1»', color: '#c0392b', stim: 'IFN-γ (y señales microbianas como el LPS)', tf: 'STAT1', role: 'Proinflamatorio: potencia la muerte de microorganismos intracelulares, secreta citocinas inflamatorias (TNF-α, IL-12) y presenta antígenos.' },
  m2: { name: 'M(IL-4) · «M2»', color: '#1f9e89', stim: 'IL-4 o IL-13', tf: 'STAT6', role: 'Reparación y resolución: remodela la matriz, ayuda a cicatrizar, participa en la respuesta contra helmintos y en la homeostasis del tejido.' },
}

export function MacrophageSpectrum() {
  const [v, setV] = useState(0.3)
  const W = 820, H = 150
  const x = 40 + v * (W - 80)
  const label = v < 0.25 ? 'cerca del polo M(IFN-γ)' : v > 0.75 ? 'cerca del polo M(IL-4)' : 'estado intermedio (lo más frecuente in vivo)'
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Espectro de activación del macrófago">
        <defs>
          <linearGradient id="m12" x1="0" x2="1">
            <stop offset="0" stopColor={POLES.m1.color} />
            <stop offset="1" stopColor={POLES.m2.color} />
          </linearGradient>
        </defs>
        <rect x={40} y={60} width={W - 80} height={18} rx={9} fill="url(#m12)" />
        <text x={40} y={46} fontSize={14} fontWeight={700} fill={POLES.m1.color}>{POLES.m1.name}</text>
        <text x={W - 40} y={46} fontSize={14} fontWeight={700} fill={POLES.m2.color} textAnchor="end">{POLES.m2.name}</text>
        <text x={40} y={100} fontSize={12} className="svg-muted">{POLES.m1.stim} → {POLES.m1.tf}</text>
        <text x={W - 40} y={100} fontSize={12} className="svg-muted" textAnchor="end">{POLES.m2.stim} → {POLES.m2.tf}</text>
        <circle cx={x} cy={69} r={14} fill="var(--bg-elev)" stroke="var(--text)" strokeWidth={2.5} />
        <text x={x} y={132} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">{label}</text>
      </svg>
      <div className="range-row">
        <span>Señales del microambiente</span>
        <input type="range" min={0} max={1} step={0.01} value={v} onChange={(e) => setV(+e.target.value)} />
        <output>{Math.round((1 - v) * 100)} : {Math.round(v * 100)}</output>
      </div>
      <div className="grid-2" style={{ marginTop: 6 }}>
        <div className="card" style={{ opacity: 0.45 + (1 - v) * 0.55 }}><h4 style={{ color: POLES.m1.color }}>{POLES.m1.name}</h4><p className="small" style={{ margin: 0 }}>{POLES.m1.role}</p></div>
        <div className="card" style={{ opacity: 0.45 + v * 0.55 }}><h4 style={{ color: POLES.m2.color }}>{POLES.m2.name}</h4><p className="small" style={{ margin: 0 }}>{POLES.m2.role}</p></div>
      </div>
      <p className="muted small" style={{ marginTop: 6 }}>
        Analogía: no es una variable booleana (<code>M1 | M2</code>) sino un vector de estado continuo que el entorno va moviendo. Los dos polos son
        los estados de referencia que se obtienen in vitro estimulando macrófagos derivados de monocitos humanos (o de MO de ratón) con IFN-γ o
        con IL-4. La posición en la barra y los porcentajes son ilustrativos.
      </p>
    </div>
  )
}
