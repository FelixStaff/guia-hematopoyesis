// Diagramas del módulo 3: hematopoyesis prenatal.

import { useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

/* ═══════════════════════════════════════════════════════════════════════════
   1 · Línea temporal: actividad hematopoyética de cada órgano (cualitativa)
   ═══════════════════════════════════════════════════════════════════════════ */

type Species = 'humano' | 'rumiante' | 'raton'
const sig = (t: number, c: number, w: number) => 1 / (1 + Math.exp(-(t - c) / w))
const bump = (t: number, c: number, w: number) => Math.exp(-(((t - c) / w) ** 2))

// Parámetros por especie (t = fracción de la gestación; 1 = nacimiento).
// Humano (≈ 38 semanas posconcepción, 40 de gestación): saco vitelino desde ≈ 2,5 sem (CS7, días 16–18,5);
// CMHem en la AGM a las 4–5 sem (CS14–16); llegan al hígado ≈ 6 sem (CS17); hígado predominante entre las
// sem 7 y 17; MO colonizada ≈ 11 sem, CMHem funcionales a las 12 y MO dominante después de la sem 20
// (Calvanese y Mikkola, 2023; Popescu et al., 2019; Zheng et al., 2022). La forma exacta es cualitativa.
// Ratón (≈ 19,5 días): saco vitelino desde ≈ E7,25 (t ≈ 0,37); CMHem en la AGM ≈ E10,5–11,5 (t ≈ 0,55);
// hígado fetal desde ≈ E11; bazo y MO sembrados gradualmente al final de la gestación; el hígado sigue activo
// al inicio de la vida posnatal y el bazo murino conserva hematopoyesis toda la vida (capítulo).
// Rumiante (bovino ≈ 283 días): entre los días 32 y 60 ya hay CMHem en la aorta y hematopoyesis hepática
// (t ≈ 0,11–0,21); el inicio exacto de la MO no se precisa: esa parte de la curva es cualitativa.
const P: Record<'rumiante' | 'raton', { saco: number; sacoEnd: number; agm: number; hig: number; higEnd: number; bazo: number; mo: number; moW: number }> = {
  rumiante: { saco: 0.07, sacoEnd: 0.2, agm: 0.13, hig: 0.14, higEnd: 0.86, bazo: 0.3, mo: 0.55, moW: 0.06 },
  raton: { saco: 0.44, sacoEnd: 0.62, agm: 0.55, hig: 0.57, higEnd: 1.07, bazo: 0.8, mo: 0.97, moW: 0.035 },
}
const HW = 38 // semanas posconcepción hasta el nacimiento (humano)

const ORGANS: { k: string; name: string; color: string; f: (t: number, s: Species) => number }[] = [
  { k: 'saco', name: 'Saco vitelino', color: '#e6a03c', f: (t, s) => s === 'humano'
    ? 0.55 * sig(t, 2.5 / HW, 0.006) * bump(t, 4 / HW, 0.075)
    : 0.55 * bump(t, P[s].saco, s === 'raton' ? 0.06 : 0.05) * (t < P[s].sacoEnd ? 1 : 0) },
  { k: 'agm', name: 'AGM (+ placenta)', color: '#d0568f', f: (t, s) => s === 'humano'
    ? 0.3 * bump(t, 4.6 / HW, 0.03)
    : 0.3 * bump(t, P[s].agm, s === 'raton' ? 0.03 : 0.04) },
  { k: 'higado', name: 'Hígado', color: '#8d5a3b', f: (t, s) => s === 'humano'
    ? sig(t, 5.6 / HW, 0.02) * (1 - sig(t, 0.62, 0.075))
    : 1.0 * sig(t, P[s].hig, 0.025) * (1 - sig(t, P[s].higEnd, 0.035)) * (1 - (s === 'rumiante' ? 0.35 * sig(t, 0.65, 0.06) : 0.25 * sig(t, 0.97, 0.03))) },
  { k: 'bazo', name: 'Bazo', color: '#7a63c9', f: (t, s) => s === 'humano'
    ? 0.12 * sig(t, 0.36, 0.03) * (1 - sig(t, 0.85, 0.05))
    : s === 'rumiante' ? 0.22 * sig(t, P[s].bazo, 0.03) * (1 - sig(t, 0.9, 0.03)) : 0.22 * sig(t, P[s].bazo, 0.025) * (1 - 0.45 * sig(t, 1.06, 0.03)) },
  { k: 'mo', name: 'Médula ósea', color: '#c4283a', f: (t, s) => s === 'humano'
    ? sig(t, 0.45, 0.065) * sig(t, 10.5 / HW, 0.01)
    : 1.0 * sig(t, P[s].mo, P[s].moW) },
]

// Masa de MO activa fetal (g) por semana de edad fetal, ICRP 89
const FETAL_MO_W = [8, 10, 15, 20, 25, 30, 35, 38]
const FETAL_MO_G = [0.07, 0.3, 2.4, 6.9, 14, 24, 38, 50]
function fetalMarrow(w: number) {
  if (w < 8) return null
  for (let i = 1; i < FETAL_MO_W.length; i++) if (w <= FETAL_MO_W[i]) {
    const t = (w - FETAL_MO_W[i - 1]) / (FETAL_MO_W[i] - FETAL_MO_W[i - 1])
    return FETAL_MO_G[i - 1] * Math.pow(FETAL_MO_G[i] / FETAL_MO_G[i - 1], t) // interpolación geométrica
  }
  return 50
}
function humanHb(w: number) {
  if (w < 2.5) return '—'
  if (w < 6) return 'embrionarias: Gower 1 (ζ₂ε₂), Gower 2 (α₂ε₂) y Portland (ζ₂γ₂)'
  if (w < 10) return 'transición: embrionarias → HbF (α₂γ₂)'
  if (w <= HW) return 'HbF (α₂γ₂), con algo de HbA que aumenta al final'
  return 'HbF → HbA (α₂β₂): el cambio se completa hacia los 6 meses de vida'
}

export function PrenatalTimeline() {
  const [sp, setSp] = useState<Species>('humano')
  const [fum, setFum] = useState(false)
  const [cur, setCur] = useState(0.2)
  const W = 820, H = 340, pl = 50, pr = 20, pt = 64, pb = 46
  const T1 = 1.3
  const x = (t: number) => pl + (t / T1) * (W - pl - pr)
  const y = (v: number) => pt + (1 - v / 1.1) * (H - pt - pb)
  const N = 200
  const ts = Array.from({ length: N + 1 }, (_, i) => (i / N) * T1)
  const area = (f: (t: number) => number) => `M${x(0)} ${y(0)} ` + ts.map((t) => `L${x(t).toFixed(1)} ${y(f(t)).toFixed(1)}`).join(' ') + ` L${x(T1)} ${y(0)} Z`
  const line = (f: (t: number) => number) => ts.map((t, i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(f(t)).toFixed(1)}`).join(' ')
  const vals = ORGANS.map((o) => ({ ...o, v: o.f(cur, sp) }))
  const total = vals.reduce((s, o) => s + o.v, 0) || 1
  const main = [...vals].sort((a, b) => b.v - a.v)[0]
  const early = vals[0].v + vals[1].v
  const start = sp === 'humano' ? 2.5 / HW : P[sp].saco - 0.08
  const none = cur < start || vals.reduce((s, o) => s + o.v, 0) < 0.02
  const phase = none ? 'Antes de la hematopoyesis' : main.k === 'saco' ? 'Fase vitelina' : main.k === 'agm' ? 'Transición vitelina → intraembrionaria' : main.k === 'mo' ? 'Fase medular' : early > 0.15 ? 'Transición vitelina → hepática' : 'Fase hepática (hepatoesplénica)'
  const phases = sp === 'humano'
    ? [
        { n: 'Vitelina', a: 2.5 / HW, b: 8 / HW, c: '#e6a03c' },
        { n: 'Hepática (hepatoesplénica)', a: 5 / HW, b: 0.95, c: '#8d5a3b' },
        { n: 'Medular', a: 11 / HW, b: T1, c: '#c4283a' },
      ]
    : sp === 'rumiante'
    ? [
        { n: 'Vitelina', a: 0.02, b: 0.18, c: '#e6a03c' },
        { n: 'Hepática (hepatoesplénica)', a: 0.13, b: 0.9, c: '#8d5a3b' },
        { n: 'Medular', a: 0.46, b: T1, c: '#c4283a' },
      ]
    : [
        { n: 'Vitelina', a: 0.36, b: 0.6, c: '#e6a03c' },
        { n: 'Hepática (hepatoesplénica)', a: 0.55, b: 1.1, c: '#8d5a3b' },
        { n: 'Medular', a: 0.9, b: T1, c: '#c4283a' },
      ]
  // marcas: humano en semanas posconcepción (o de gestación = +2); ratón en días embrionarios; bovino en días
  const off = fum ? 2 : 0
  const ticks = sp === 'humano'
    ? [3, 6, 11, 20, 30].map((w) => ({ t: w / HW, l: `${w + off} sem` }))
    : sp === 'raton'
    ? [{ t: 7.5 / 19.5, l: 'E7,5' }, { t: 10.5 / 19.5, l: 'E10,5' }, { t: 14.5 / 19.5, l: 'E14,5' }, { t: 17.5 / 19.5, l: 'E17,5' }]
    : [{ t: 32 / 283, l: 'd 32' }, { t: 60 / 283, l: 'd 60' }, { t: 140 / 283, l: 'd 140' }, { t: 210 / 283, l: 'd 210' }]
  const wk = cur * HW
  const mass = fetalMarrow(wk)
  const curLabel = sp === 'humano'
    ? (cur <= 1 ? `${(wk + off).toFixed(1).replace('.', ',')} sem ${fum ? 'de gestación' : 'posconcepción'}` : `${Math.max(0, Math.round(((cur - 1) * HW) / 4.35))} meses de vida`)
    : (cur <= 1 ? `${Math.round(cur * 100)} % gestación` : 'posnatal')

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={sp === 'humano' ? 'on' : ''} onClick={() => setSp('humano')}>Humano</button>
          <button className={sp === 'raton' ? 'on' : ''} onClick={() => setSp('raton')}>Ratón (cría menos desarrollada)</button>
          <button className={sp === 'rumiante' ? 'on' : ''} onClick={() => setSp('rumiante')}>Rumiante (cría precoz)</button>
        </div>
        {sp === 'humano' && (
          <label className="check"><input type="checkbox" checked={fum} onChange={(e) => setFum(e.target.checked)} /> Contar en semanas de gestación (desde la última menstruación: +2)</label>
        )}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} onMouseMove={(e) => {
        const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect()
        const px = ((e.clientX - r.left) / r.width) * W
        const t = ((px - pl) / (W - pl - pr)) * T1
        if (t >= 0 && t <= T1) setCur(t)
      }}>
        {/* bandas de fase */}
        {phases.map((p, i) => (
          <g key={p.n}>
            <rect x={x(p.a)} y={4 + i * 17} width={x(p.b) - x(p.a)} height={15} rx={7} fill={p.c} opacity={0.85} />
            <text x={x(p.a) + 8} y={15.5 + i * 17} fontSize={11.5} fill="#fff" fontWeight={700} stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{p.n}</text>
          </g>
        ))}
        {/* ejes */}
        <line x1={pl} x2={W - pr} y1={y(0)} y2={y(0)} stroke="var(--border-strong)" />
        <line x1={x(1)} x2={x(1)} y1={pt - 6} y2={y(0)} stroke="var(--text-2)" strokeDasharray="5 4" />
        <text x={x(1)} y={H - 10} textAnchor="middle" fontSize={11.5} fontWeight={700} className="svg-text">Nacimiento{sp === 'humano' ? ` (${HW + off} sem)` : ''}</text>
        <text x={x(1.17)} y={H - 10} textAnchor="middle" fontSize={11} className="svg-muted">vida posnatal →</text>
        {ticks.map((k) => (
          <g key={k.l}>
            <line x1={x(k.t)} x2={x(k.t)} y1={y(0)} y2={y(0) + 6} stroke="var(--text-3)" />
            <text x={x(k.t)} y={H - 26} textAnchor="middle" fontSize={10.5} className="svg-muted">{k.l}</text>
          </g>
        ))}
        {sp !== 'humano' && <text x={x(0.5)} y={H - 10} textAnchor="middle" fontSize={11} className="svg-muted">mitad de la gestación</text>}
        <text x={14} y={y(0.55)} fontSize={10.5} className="svg-muted" transform={`rotate(-90 14 ${y(0.55)})`} textAnchor="middle">actividad relativa</text>
        {ORGANS.map((o) => <path key={'a' + o.k} d={area((t) => o.f(t, sp))} fill={o.color} opacity={0.18} />)}
        {ORGANS.map((o) => <path key={'l' + o.k} d={line((t) => o.f(t, sp))} fill="none" stroke={o.color} strokeWidth={2.6} />)}
        {/* cursor */}
        <line x1={x(cur)} x2={x(cur)} y1={pt - 4} y2={y(0)} stroke="var(--text)" strokeWidth={1.2} />
        {vals.map((o) => o.v > 0.02 && <circle key={'c' + o.k} cx={x(cur)} cy={y(o.v)} r={4.5} fill={o.color} stroke="#fff" strokeWidth={1.5} />)}
      </svg>
      <div className="range-row" style={{ gridTemplateColumns: '120px 1fr 190px' }}>
        <span>Momento</span>
        <input type="range" min={0} max={T1} step={0.0025} value={cur} onChange={(e) => setCur(+e.target.value)} />
        <output>{curLabel}</output>
      </div>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <div className="card">
          <h4>{phase}</h4>
          <p>Órgano principal en este momento: <b style={{ color: main.color }}>{none ? '—' : main.name}</b>.</p>
          {sp === 'humano' && (
            <>
              <p className="small" style={{ marginTop: 4 }}><b>Hemoglobinas</b>: {humanHb(wk)}.</p>
              {cur <= 1 && <p className="small"><b>Masa de MO activa</b> (referencia ICRP): {mass === null ? 'todavía no hay MO (antes de la semana 8)' : `≈ ${mass < 1 ? mass.toFixed(2).replace('.', ',') : Math.round(mass)} g`}.</p>}
            </>
          )}
        </div>
        <div className="card">
          {vals.map((o) => (
            <div key={o.k} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 44px', gap: 8, alignItems: 'center', fontSize: '.82rem' }}>
              <span><span className="swatch" style={{ background: o.color, marginRight: 6 }} />{o.name}</span>
              <div style={{ background: 'var(--bg-sunken)', height: 8, borderRadius: 4 }}><div style={{ width: `${(o.v / total) * 100}%`, height: 8, borderRadius: 4, background: o.color }} /></div>
              <span className="mono" style={{ textAlign: 'right' }}>{Math.round((o.v / total) * 100)}%</span>
            </div>
          ))}
          <p className="small muted" style={{ marginTop: 6 }}>% = proporción del total en ese momento.</p>
        </div>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        {sp === 'humano'
          ? <>Curvas cualitativas construidas con las fechas humanas del texto (semanas posconcepción; súmale 2 para semanas de gestación). Muestran el orden y el solapamiento, no valores medidos. El timo no aparece porque no produce sangre: recibe precursores linfoides T.</>
          : <>Curvas cualitativas: muestran el orden y el solapamiento, no valores medidos. Las marcas de días son orientativas.</>}
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   2 · Curva de disociación de la hemoglobina (ecuación de Hill)
   ═══════════════════════════════════════════════════════════════════════════ */

// Humano: HbF ≈ 19 y HbA ≈ 27 mmHg (StatPearls); la curva embrionaria es solo ilustrativa (no hay un valor fiable).
// Vaca: sangre fetal 24,8 y materna 35,5 mmHg (Comline y Silver, 1974).
const HB_SETS: Record<'humano' | 'vaca', { k: string; name: string; p50: number; color: string; note?: string }[]> = {
  humano: [
    { k: 'emb', name: 'Hb embrionaria', p50: 16, color: '#e6a03c', note: 'valor ilustrativo' },
    { k: 'fet', name: 'Hb fetal (HbF)', p50: 19, color: '#7a63c9' },
    { k: 'adu', name: 'Hb adulta (materna)', p50: 27, color: '#c4283a' },
  ],
  vaca: [
    { k: 'fet', name: 'Sangre fetal (HbF bovina)', p50: 24.8, color: '#7a63c9' },
    { k: 'adu', name: 'Sangre materna', p50: 35.5, color: '#c4283a' },
  ],
}
const hill = (p: number, p50: number, n = 2.8) => p ** n / (p50 ** n + p ** n)

export function O2Curve() {
  const [p, setP] = useState(30)
  const [sp, setSp] = useState<'humano' | 'vaca'>('humano')
  const HBS = HB_SETS[sp]
  const fet = HBS.find((h) => h.k === 'fet')!, adu = HBS.find((h) => h.k === 'adu')!
  const W = 700, H = 360, pl = 56, pr = 20, pt = 20, pb = 50
  const PMAX = 110
  const x = (v: number) => pl + (v / PMAX) * (W - pl - pr)
  const y = (s: number) => pt + (1 - s) * (H - pt - pb)
  const path = (p50: number) => Array.from({ length: 111 }, (_, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(hill(i, p50)).toFixed(1)}`).join(' ')
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={sp === 'humano' ? 'on' : ''} onClick={() => setSp('humano')}>Humano (embrionaria, fetal, adulta)</button>
          <button className={sp === 'vaca' ? 'on' : ''} onClick={() => setSp('vaca')}>Vaca (sangre fetal vs. materna)</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <rect x={x(20)} y={pt} width={x(40) - x(20)} height={H - pt - pb} fill="#7a63c9" opacity={0.1} />
        <text x={x(30)} y={pt + 16} textAnchor="middle" fontSize={11} fill="#7a63c9" fontWeight={700}>placenta</text>
        <rect x={x(90)} y={pt} width={x(105) - x(90)} height={H - pt - pb} fill="#2f6fb7" opacity={0.1} />
        <text x={x(97.5)} y={pt + 16} textAnchor="middle" fontSize={11} fill="#2f6fb7" fontWeight={700}>pulmón</text>
        {[0, 0.25, 0.5, 0.75, 1].map((s) => (
          <g key={s}>
            <line x1={pl} x2={W - pr} y1={y(s)} y2={y(s)} stroke="var(--border)" />
            <text x={pl - 8} y={y(s) + 4} textAnchor="end" fontSize={10.5} className="svg-muted">{s * 100}%</text>
          </g>
        ))}
        {[0, 20, 40, 60, 80, 100].map((v) => <text key={v} x={x(v)} y={H - pb + 18} textAnchor="middle" fontSize={10.5} className="svg-muted">{v}</text>)}
        <text x={(pl + W - pr) / 2} y={H - 8} textAnchor="middle" fontSize={11.5} className="svg-text">pO₂ (mmHg)</text>
        <text x={14} y={y(0.5)} fontSize={11.5} className="svg-text" transform={`rotate(-90 14 ${y(0.5)})`} textAnchor="middle">Saturación de la Hb</text>
        {HBS.map((h) => <path key={h.k} d={path(h.p50)} fill="none" stroke={h.color} strokeWidth={2.8} />)}
        {HBS.map((h) => (
          <g key={'p' + h.k}>
            <line x1={x(h.p50)} x2={x(h.p50)} y1={y(0.5)} y2={y(0)} stroke={h.color} strokeDasharray="3 3" opacity={0.7} />
          </g>
        ))}
        <line x1={x(p)} x2={x(p)} y1={pt} y2={y(0)} stroke="var(--text)" />
        {HBS.map((h) => <circle key={'c' + h.k} cx={x(p)} cy={y(hill(p, h.p50))} r={5} fill={h.color} stroke="#fff" strokeWidth={1.5} />)}
      </svg>
      <div className="range-row" style={{ gridTemplateColumns: '120px 1fr 90px' }}>
        <span>pO₂</span>
        <input type="range" min={1} max={PMAX} value={p} onChange={(e) => setP(+e.target.value)} />
        <output>{p} mmHg</output>
      </div>
      <div className={HBS.length === 3 ? 'grid-3' : 'grid-2'} style={{ marginTop: 8 }}>
        {HBS.map((h) => (
          <div key={h.k} className="card" style={{ borderLeft: `4px solid ${h.color}` }}>
            <h4>{h.name}</h4>
            <p>P₅₀ ≈ {String(h.p50).replace('.', ',')} mmHg{h.note ? ` (${h.note})` : ''} · saturación a {p} mmHg: <b className="mono">{Math.round(hill(p, h.p50) * 100)} %</b></p>
          </div>
        ))}
      </div>
      <p className="small" style={{ marginTop: 10 }}>
        A la pO₂ de la placenta (~30 mmHg), la sangre fetal se carga mucho más que la materna
        ({Math.round(hill(30, fet.p50) * 100)} % frente a {Math.round(hill(30, adu.p50) * 100)} %): el O₂ «cae cuesta abajo» de la sangre materna a la fetal.
      </p>
      <p className="small muted">
        {sp === 'humano'
          ? <>P₅₀ de la HbF (≈ 19) y de la HbA (≈ 27 mmHg): valores humanos de referencia. La curva embrionaria es <b>ilustrativa</b>. n = 2,8 en todas.</>
          : <>P₅₀ medidas en vacas gestantes (fetal 24,8 y materna 35,5 mmHg). La Hb bovina tiene, en general, menos afinidad que la humana. n = 2,8 es una aproximación.</>}
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   3 · Migración de las CMHem en el embrión (paso a paso)
   ═══════════════════════════════════════════════════════════════════════════ */

const MIG_STEPS: { t: string; d: ReactNode; on: string[]; arrows: [string, string][] }[] = [
  { t: 'Saco vitelino', on: ['saco'], arrows: [],
    d: <>Al final de la gastrulación, en el <b>mesodermo del saco vitelino</b> aparecen los <b>hemangioblastos</b>, que originan células endoteliales (los primeros vasos) y células hematopoyéticas (sobre todo eritrocitos embrionarios nucleados). Es una producción <b>extraembrionaria</b>.</> },
  { t: 'Endotelio hemogénico (AGM)', on: ['agm', 'alantoides', 'placenta'], arrows: [],
    d: <>Después, algunas <b>células endoteliales</b> actúan como células madre y forman CMHem: sobre todo en la <b>AGM</b> (banda dorsal del mesodermo), aunque también en el <b>alantoides</b>, la <b>placenta</b> y la <b>arteria umbilical</b>. La producción pasa a ser <b>intraembrionaria</b>.</> },
  { t: 'Migración a hígado, timo y bazo', on: ['agm', 'higado', 'timo', 'bazo'], arrows: [['agm', 'higado'], ['agm', 'timo'], ['agm', 'bazo']],
    d: <>Estas CMHem pueden originar todos los linajes. Migran <b>primero al hígado, al timo y al bazo</b>: empieza la fase hepática (hepatoesplénica).</> },
  { t: 'Médula ósea fetal', on: ['higado', 'mo'], arrows: [['higado', 'mo'], ['agm', 'mo']],
    d: <>Por último colonizan la <b>MO fetal</b>, donde las células reticulares han creado el microambiente. Hígado y MO se superponen hasta que la MO pasa a ser el órgano principal.</> },
  { t: 'Rutas de los linfocitos', on: ['higado', 'bazo', 'timo', 'mo'], arrows: [['higado', 'timo'], ['bazo', 'timo'], ['higado', 'mo']],
    d: <>Los precursores linfoides se forman en el hígado y el bazo. Las <b>CMLT</b> originan el linaje <b>T</b>, que va al <b>timo</b>, y el linaje <b>NK</b>, que permanece en la MO. Las <b>CMLB</b> van a la <b>MO</b> (en la mayoría de los mamíferos).</> },
]

const SITES: Record<string, { x: number; y: number; label: string; lx: number; ly: number; anchor?: 'start' | 'middle' | 'end' }> = {
  saco: { x: 300, y: 330, label: 'Saco vitelino', lx: 300, ly: 408 },
  agm: { x: 330, y: 92, label: 'AGM (región dorsal)', lx: 430, ly: 82, anchor: 'start' },
  alantoides: { x: 600, y: 322, label: 'Alantoides', lx: 600, ly: 362 },
  placenta: { x: 670, y: 240, label: 'Placenta / a. umbilical', lx: 690, ly: 175 },
  higado: { x: 320, y: 178, label: 'Hígado', lx: 320, ly: 183 },
  timo: { x: 165, y: 150, label: 'Timo', lx: 165, ly: 128 },
  bazo: { x: 410, y: 150, label: 'Bazo', lx: 410, ly: 128 },
  mo: { x: 470, y: 280, label: 'MO (hueso fetal)', lx: 470, ly: 345 },
}

export function EmbryoMigration() {
  const [step, setStep] = useState(0)
  const st = MIG_STEPS[step]
  const active = (k: string) => st.on.includes(k)
  const W = 760, H = 410
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
        <defs>
          <marker id="mig-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)" /></marker>
        </defs>
        {/* cuerpo del embrión (esquema sagital) */}
        <path d="M110 170 C 100 90, 200 60, 300 66 C 420 60, 520 90, 560 150 C 590 200, 560 250, 500 255 C 440 262, 380 250, 330 250 C 250 252, 180 250, 140 225 C 118 212, 112 195, 110 170 Z"
          fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth={2} />
        <text x={122} y={200} fontSize={11} className="svg-muted">cabeza</text>
        {/* aorta dorsal */}
        <path d="M170 98 C 260 82, 400 80, 520 120" stroke="#c4283a" strokeWidth={4} fill="none" opacity={0.6} />
        {/* pedículo y saco vitelino */}
        <path d="M290 250 C 290 270, 300 280, 300 290" stroke="var(--border-strong)" strokeWidth={10} fill="none" />
        <circle cx={300} cy={340} r={52} fill={active('saco') ? '#f6c46e' : 'var(--bg-elev)'} stroke="#c98a1e" strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={270 + i * 15} cy={340 + (i % 2) * 14} r={5} fill="#d23a4e" opacity={active('saco') ? 1 : 0.35} />)}
        {/* alantoides y placenta */}
        <path d="M520 245 C 560 270, 580 290, 595 305" stroke="var(--border-strong)" strokeWidth={6} fill="none" />
        <ellipse cx={600} cy={322} rx={30} ry={20} fill={active('alantoides') ? '#ef9cc0' : 'var(--bg-elev)'} stroke="#b64a7c" strokeWidth={2} />
        <path d="M560 200 C 610 205, 640 215, 660 225" stroke="#c4283a" strokeWidth={3} fill="none" opacity={0.6} />
        <path d="M650 190 Q 730 230 670 290 Q 735 275 750 225 Q 730 175 650 190 Z" fill={active('placenta') ? '#ef9cc0' : 'var(--bg-elev)'} stroke="#b64a7c" strokeWidth={2} />
        {/* órganos */}
        <rect x={260} y={84} width={160} height={18} rx={9} fill={active('agm') ? '#e8a0c4' : 'transparent'} stroke="#b64a7c" strokeWidth={2} strokeDasharray={active('agm') ? '' : '4 3'} />
        <ellipse cx={320} cy={185} rx={55} ry={32} fill={active('higado') ? '#b47a52' : 'var(--bg-elev)'} stroke="#7a4b2c" strokeWidth={2} />
        <ellipse cx={165} cy={150} rx={22} ry={15} fill={active('timo') ? '#7fb6e8' : 'var(--bg-elev)'} stroke="#3b7dd8" strokeWidth={2} />
        <ellipse cx={410} cy={150} rx={22} ry={13} fill={active('bazo') ? '#a993e6' : 'var(--bg-elev)'} stroke="#7a63c9" strokeWidth={2} />
        {/* esbozo de miembro con hueso */}
        <path d="M450 240 C 445 280, 470 310, 500 320 C 520 300, 505 270, 495 240 Z" fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth={2} />
        <rect x={463} y={250} width={16} height={56} rx={8} transform="rotate(-18 471 278)" fill={active('mo') ? '#c4283a' : '#ece6dc'} stroke="#8d8579" />
        {/* etiquetas */}
        {Object.entries(SITES).map(([k, s]) => (
          <text key={k} x={s.lx} y={s.ly} textAnchor={s.anchor ?? 'middle'} stroke="var(--bg-elev)" strokeWidth={3} paintOrder="stroke" fontSize={12} fontWeight={active(k) ? 800 : 500} fill={active(k) ? 'var(--text)' : 'var(--text-3)'}>
            {s.label}
          </text>
        ))}
        {/* flechas de migración */}
        {st.arrows.map(([a, b], i) => {
          const A = SITES[a], B = SITES[b]
          const mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - 40
          return <path key={i} d={`M${A.x} ${A.y} Q ${mx} ${my} ${B.x} ${B.y}`} stroke="var(--accent)" strokeWidth={2.6} fill="none" className="flow" markerEnd="url(#mig-arr)" />
        })}
      </svg>
      <div className="stepper" style={{ marginTop: 6 }}>
        {MIG_STEPS.map((s, k) => <button key={k} className={k === step ? 'on' : k < step ? 'past' : ''} onClick={() => setStep(k)}>{k + 1}. {s.t}</button>)}
      </div>
      <p style={{ marginTop: 10, minHeight: 72 }}><b>{st.t}.</b> {st.d}</p>
      <p className="small muted">Esquema topológico (no anatómico a escala): muestra <i>dónde</i> ocurre cada etapa y hacia dónde migran las células.</p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   4 · El hemangioblasto: un ancestro para vasos y sangre
   ═══════════════════════════════════════════════════════════════════════════ */

export function HemangioblastDiagram() {
  const embryonicRBC = { cyto: 0.85, nucleus: { shape: 'round' as const, r: 0.4, density: 0.8 } }
  return (
    <svg viewBox="0 0 820 300" style={{ width: '100%' }}>
      <defs>
        <marker id="hb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--text-3)" /></marker>
      </defs>
      <CellGlyph spec={{ cyto: 0.2, nucleus: { shape: 'round', r: 0.7, density: 0.25, nucleoli: 1 } }} cx={110} cy={150} r={40} seed={2} />
      <text x={110} y={215} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Hemangioblasto</text>
      <text x={110} y={233} textAnchor="middle" fontSize={11} className="svg-muted">mesodermo del saco vitelino</text>
      <text x={110} y={249} textAnchor="middle" fontSize={11} className="svg-muted">pluripotencial</text>
      <line x1={155} y1={130} x2={300} y2={75} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hb-arr)" />
      <line x1={155} y1={170} x2={300} y2={225} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hb-arr)" />
      {/* rama endotelial */}
      <rect x={320} y={55} width={110} height={30} rx={15} fill="#f2c14e" stroke="#c48a14" />
      <ellipse cx={375} cy={70} rx={20} ry={6} fill="#8a5a00" opacity={0.8} />
      <text x={375} y={110} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Célula endotelial</text>
      <line x1={440} y1={70} x2={540} y2={70} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hb-arr)" />
      <g>
        <rect x={560} y={40} width={230} height={60} rx={30} fill="#fde6e8" stroke="#f2c14e" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <CellGlyph key={i} spec={embryonicRBC} cx={600 + i * 50} cy={70} r={14} seed={i} />)}
        <text x={675} y={124} textAnchor="middle" fontSize={12} className="svg-muted">primeros vasos sanguíneos</text>
      </g>
      {/* rama hematopoyética */}
      <CellGlyph spec={CELLS.progenitor.spec} cx={350} cy={235} r={24} seed={4} />
      <text x={350} y={280} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Célula hematopoyética</text>
      <line x1={385} y1={235} x2={540} y2={235} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#hb-arr)" />
      <CellGlyph spec={embryonicRBC} cx={600} cy={235} r={30} seed={7} />
      <text x={690} y={225} fontSize={13} fontWeight={700} className="svg-text">Eritrocito embrionario</text>
      <text x={690} y={243} fontSize={11} className="svg-muted">nucleado · Hb embrionaria</text>
      <text x={690} y={259} fontSize={11} className="svg-muted">(la mayoría de los derivados)</text>
    </svg>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   5 · Primera diferenciación en hígado y bazo: progenitores y rutas linfoides
   ═══════════════════════════════════════════════════════════════════════════ */

export function FetalLiverTree() {
  const [sel, setSel] = useState<string | null>(null)
  const N: Record<string, { x: number; y: number; label: string; sub?: string; cell: string; text: string }> = {
    cm: { x: 400, y: 50, label: 'CMHem', sub: 'en hígado y bazo', cell: 'cmhem', text: 'CMHem que llegaron al hígado y al bazo. Su primer paso de diferenciación forma dos tipos de progenitores.' },
    em: { x: 200, y: 150, label: 'Progenitor eritromieloide', cell: 'progenitor', text: 'Origina eritrocitos y células mieloides.' },
    ml: { x: 600, y: 150, label: 'Progenitor mielolinfoide', cell: 'progenitor', text: 'Origina células mieloides y linfoides.' },
    eb: { x: 90, y: 255, label: 'Eritroblastos', sub: '1.ª células en diferenciarse', cell: 'eritroblasto-policromatofilo', text: 'Las primeras células que se diferencian en el hígado son los eritroblastos, que luego forman eritrocitos anucleados.' },
    er: { x: 90, y: 345, label: 'Eritrocitos anucleados', cell: 'eritrocito', text: 'Los eritrocitos de la fase hepática ya son anucleados (a diferencia de los embrionarios del saco vitelino).' },
    my: { x: 330, y: 255, label: 'Células mieloides', cell: 'mielocito', text: 'Granulocitos, monocitos, etc.: ambos progenitores pueden originarlas.' },
    pl: { x: 600, y: 255, label: 'Precursores linfoides', sub: 'en hígado y bazo', cell: 'linfoblasto', text: 'En esta fase empiezan a diferenciarse los linfocitos; los precursores linfoides se forman tanto en el hígado como en el bazo.' },
    cmlt: { x: 500, y: 345, label: 'CMLT', cell: 'linfoblasto', text: 'Las células madre linfoides T forman dos tipos de colonias: el linaje NK y el linaje T.' },
    cmlb: { x: 720, y: 345, label: 'CMLB → MO', cell: 'linfoblasto', text: 'Las células madre linfoides B se dirigen a la médula ósea (en la mayoría de los mamíferos).' },
    nk: { x: 420, y: 430, label: 'NK: permanece en la MO', cell: 'nk', text: 'El linaje NK permanecerá en la médula ósea y origina las células natural killer.' },
    t: { x: 590, y: 430, label: 'T: va al timo', cell: 'linfocito-t', text: 'El linaje T circula hacia el timo, el órgano en el que se diferencia.' },
  }
  const E: [string, string][] = [['cm', 'em'], ['cm', 'ml'], ['em', 'eb'], ['eb', 'er'], ['em', 'my'], ['ml', 'my'], ['ml', 'pl'], ['pl', 'cmlt'], ['pl', 'cmlb'], ['cmlt', 'nk'], ['cmlt', 't']]
  return (
    <div>
      <svg viewBox="0 0 820 470" style={{ width: '100%' }}>
        {E.map(([a, b]) => (
          <line key={a + b} x1={N[a].x} y1={N[a].y + 20} x2={N[b].x} y2={N[b].y - 20} stroke={sel && (sel === a || sel === b) ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth={sel && (sel === a || sel === b) ? 3 : 2} />
        ))}
        {Object.entries(N).map(([k, n]) => (
          <g key={k} onMouseEnter={() => setSel(k)} style={{ cursor: 'help' }}>
            <CellGlyph spec={CELLS[n.cell].spec} cx={n.x} cy={n.y} r={20} seed={k.length} highlight={sel === k} />
            <text x={n.x} y={n.y + 38} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text" stroke="var(--bg-elev)" strokeWidth={4} paintOrder="stroke">{n.label}</text>
            {n.sub && <text x={n.x} y={n.y + 53} textAnchor="middle" fontSize={11.5} className="svg-muted">{n.sub}</text>}
          </g>
        ))}
      </svg>
      <div className="card" style={{ minHeight: 50 }}>{sel ? <p><b>{N[sel].label}.</b> {N[sel].text}</p> : <p className="muted">Pasa el cursor sobre un nodo.</p>}</div>
    </div>
  )
}
