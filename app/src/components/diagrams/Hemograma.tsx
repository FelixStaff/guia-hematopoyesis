// Diagramas del módulo «Valores e índices del hemograma humano» (biometría hemática):
// fábrica (producción × vida = masa), calculadora de índices, histograma y RDW, reticulocitos y fórmula leucocitaria.
// Datos humanos; fuentes en src/content/sources/m16.ts.

import { useState } from 'react'
import { Tex } from '../ui/Tex'

/* ───────── utilidades ───────── */

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
/** 2.4e13 → «2,4 × 10¹³» */
export function sci(n: number, digits = 1) {
  if (n === 0) return '0'
  const e = Math.floor(Math.log10(Math.abs(n)))
  const m = n / 10 ** e
  const ms = m.toLocaleString('es-ES', { maximumFractionDigits: digits })
  return `${ms === '1' ? '' : ms + ' × '}10${String(e).split('').map((c) => SUP[c]).join('')}`
}
export const fmt = (n: number, d = 1) => n.toLocaleString('es-ES', { maximumFractionDigits: d, minimumFractionDigits: 0 })

function Range({ label, min, max, step, value, onChange, unit }: { label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; unit: string }) {
  return (
    <div className="range-row" style={{ gridTemplateColumns: '170px 1fr 116px' }}>
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} aria-label={label} />
      <output>{fmt(value, 2)} {unit}</output>
    </div>
  )
}

type Flag = 'bajo' | 'normal' | 'alto'
const flagOf = (v: number, lo: number, hi: number): Flag => (v < lo ? 'bajo' : v > hi ? 'alto' : 'normal')
function FlagPill({ f }: { f: Flag }) {
  const c = f === 'normal' ? ['var(--ok-soft)', 'var(--ok)'] : f === 'bajo' ? ['var(--info-soft)', 'var(--info)'] : ['var(--warn-soft)', 'var(--warn)']
  return <span className="pill" style={{ background: c[0], color: c[1] }}>{f === 'normal' ? 'en el intervalo' : f === 'bajo' ? '↓ bajo' : '↑ alto'}</span>
}

/* ───────── 1 · La fábrica: producción × vida = masa (ley de Little) ───────── */

type LineKey = 'ery' | 'neu' | 'plt'
interface Line { name: string; color: string; P: number; tau: number; fixed: boolean; measured: number; mNote: string }

function lines(neuHalfLifeH: number): Record<LineKey, Line> {
  return {
    ery: { name: 'Eritrocitos', color: 'var(--l-ery)', P: 2e11, tau: 120, fixed: true, measured: 5e12 * 5, mNote: '≈ 5 × 10¹²/L × 5 L de sangre' },
    neu: { name: 'Neutrófilos (sangre)', color: 'var(--l-gran)', P: 6e10, tau: neuHalfLifeH / 24 / Math.LN2, fixed: false, measured: 4.4e9 * 5, mNote: '≈ 4,4 × 10⁹/L × 5 L (solo el pool circulante)' },
    plt: { name: 'Plaquetas', color: 'var(--l-meg)', P: 1e11, tau: 10, fixed: true, measured: 250e9 * 5 * 1.5, mNote: '≈ 250 × 10⁹/L × 5 L + 1/3 en el bazo' },
  }
}

export function ProductionFactory() {
  const [halfLife, setHalfLife] = useState<7 | 19>(7)
  const [k, setK] = useState(2)
  const L = lines(halfLife)
  const keys: LineKey[] = ['ery', 'neu', 'plt']
  // Panel A: tres ejes logarítmicos
  const W = 860, rowH = 64, top = 40, col0 = 175, gap = 30, colW = (860 - 175 - 2 * 30 - 8) / 3
  const ax = [
    { title: 'Producción P (células/día)', lo: 9, hi: 12, val: (l: Line) => l.P, fmtv: (v: number) => sci(v) },
    { title: 'Tiempo de permanencia τ (días)', lo: -1, hi: 3, val: (l: Line) => l.tau, fmtv: (v: number) => (v < 1 ? `${fmt(v * 24, 0)} h` : `${fmt(v, 0)} d`) },
    { title: 'Masa N = P · τ (células)', lo: 10, hi: 14, val: (l: Line) => l.P * l.tau, fmtv: (v: number) => sci(v) },
  ]
  const xOf = (c: number, v: number) => col0 + c * (colW + gap) + ((Math.log10(v) - ax[c].lo) / (ax[c].hi - ax[c].lo)) * colW
  const H = top + keys.length * rowH + 20

  // Panel B: respuesta a un escalón de producción ×k
  const W2 = 860, H2 = 250, pl = 60, pr = 20, pt = 18, pb = 44
  const tMin = 0.05, tMax = 300
  const xt = (t: number) => pl + ((Math.log10(t) - Math.log10(tMin)) / (Math.log10(tMax) - Math.log10(tMin))) * (W2 - pl - pr)
  const yMax = Math.max(k, 1) * 1.08, yMin = Math.min(k, 1) * 0.9
  const yr = (r: number) => pt + (1 - (r - yMin) / (yMax - yMin)) * (H2 - pt - pb)
  const resp = (l: Line, t: number) => (l.fixed ? 1 + (k - 1) * Math.min(t / l.tau, 1) : k + (1 - k) * Math.exp(-t / l.tau))
  const ts = Array.from({ length: 160 }, (_, i) => tMin * (tMax / tMin) ** (i / 159))

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 6 }}>
        <span className="small muted">Vida media del neutrófilo en sangre:</span>
        <div className="seg">
          <button className={halfLife === 7 ? 'on' : ''} onClick={() => setHalfLife(7)}>t½ ≈ 7 h (estimación clásica)</button>
          <button className={halfLife === 19 ? 'on' : ''} onClick={() => setHalfLife(19)}>t½ ≈ 19 h (marcaje con isótopos, 2016)</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Producción, tiempo de permanencia y masa de cada línea celular">
        {ax.map((a, c) => (
          <g key={c}>
            <text x={col0 + c * (colW + gap) + colW / 2} y={16} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">{a.title}</text>
            {Array.from({ length: a.hi - a.lo + 1 }, (_, j) => a.lo + j).map((e) => (
              <g key={e}>
                <line x1={xOf(c, 10 ** e)} x2={xOf(c, 10 ** e)} y1={top - 10} y2={H - 22} stroke="var(--border)" />
                <text x={xOf(c, 10 ** e)} y={H - 6} fontSize={10.5} textAnchor={e === a.lo ? 'start' : e === a.hi ? 'end' : 'middle'} className="svg-muted">10{String(e).split('').map((ch) => SUP[ch]).join('')}</text>
              </g>
            ))}
          </g>
        ))}
        {keys.map((key, r) => {
          const l = L[key]
          const y = top + r * rowH
          return (
            <g key={key}>
              <text x={10} y={y + 22} fontSize={14} fontWeight={700} fill={l.color}>{l.name}</text>
              {ax.map((a, c) => {
                const v = a.val(l)
                const x0 = col0 + c * (colW + gap)
                return (
                  <g key={c}>
                    <rect x={x0} y={y + 8} width={Math.max(2, xOf(c, v) - x0)} height={20} rx={5} fill={l.color} opacity={0.75} />
                    <text x={xOf(c, v) + 60 > x0 + colW ? xOf(c, v) - 4 : xOf(c, v) + 5} y={y + 44} fontSize={11.5} textAnchor={xOf(c, v) + 60 > x0 + colW ? 'end' : 'start'} className="svg-text" fontFamily="var(--font-mono)">{a.fmtv(v)}</text>
                    {c === 2 && <path d={`M ${xOf(2, l.measured)} ${y + 2} l 6 8 l -6 8 l -6 -8 z`} fill="var(--text)" />}
                  </g>
                )
              })}
            </g>
          )
        })}
      </svg>
      <p className="small muted" style={{ margin: '0 0 12px' }}>
        ◆ = masa medida a partir del recuento (eritrocitos {L.ery.mNote}; neutrófilos {L.neu.mNote}; plaquetas {L.plt.mNote}). La barra es la masa que
        predice la ley de Little con la producción y la vida de la fila. Coinciden en el orden de magnitud: un buen control de coherencia.
      </p>

      <div className="range-row" style={{ gridTemplateColumns: '260px 1fr 70px' }}>
        <span>Multiplicar la producción por (en t = 0)</span>
        <input type="range" min={0.5} max={3} step={0.1} value={k} onChange={(e) => setK(+e.target.value)} aria-label="Factor de producción" />
        <output>× {fmt(k, 1)}</output>
      </div>
      <svg viewBox={`0 0 ${W2} ${H2}`} style={{ width: '100%' }} role="img" aria-label="Respuesta de la masa circulante a un cambio de producción">
        {[0.1, 1, 10, 100].map((t) => (
          <g key={t}>
            <line x1={xt(t)} x2={xt(t)} y1={pt} y2={H2 - pb} stroke="var(--border)" />
            <text x={xt(t)} y={H2 - pb + 16} fontSize={11} textAnchor="middle" className="svg-muted">{t < 1 ? `${fmt(t * 24, 1)} h` : `${t} d`}</text>
          </g>
        ))}
        <text x={(W2 + pl) / 2} y={H2 - 6} fontSize={12} textAnchor="middle" className="svg-muted">tiempo desde el cambio (escala logarítmica)</text>
        {[1, k].map((r, i) => (
          <g key={i}>
            <line x1={pl} x2={W2 - pr} y1={yr(r)} y2={yr(r)} stroke="var(--text-3)" strokeDasharray="4 4" />
            <text x={pl - 6} y={yr(r) + 4} fontSize={11} textAnchor="end" className="svg-muted">{i === 0 ? 'N₀' : `${fmt(k, 1)}·N₀`}</text>
          </g>
        ))}
        {keys.map((key) => {
          const l = L[key]
          const d = ts.map((t, i) => `${i ? 'L' : 'M'}${xt(t)} ${yr(resp(l, t))}`).join(' ')
          const tHalf = l.fixed ? l.tau / 2 : l.tau * Math.LN2
          return (
            <g key={key}>
              <path d={d} fill="none" stroke={l.color} strokeWidth={3} />
              {k !== 1 && <circle cx={xt(tHalf)} cy={yr(1 + (k - 1) / 2)} r={4.5} fill={l.color} stroke="var(--bg-elev)" strokeWidth={1.5} />}
            </g>
          )
        })}
      </svg>
      <div className="legend-row">
        {keys.map((key) => <span key={key}><span className="swatch" style={{ background: L[key].color }} />{L[key].name}: mitad del cambio en ≈ {(() => { const l = L[key]; const t = l.fixed ? l.tau / 2 : l.tau * Math.LN2; return t < 1 ? `${fmt(t * 24, 0)} h` : `${fmt(t, 0)} días` })()}</span>)}
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Modelos: eritrocitos y plaquetas con vida casi fija (mueren por edad, así que el cambio es lineal hasta completar una vida); neutrófilos con
        salida exponencial de la sangre (constante τ = t½/ln 2). La vida de la célula es la <b>constante de tiempo</b> del sistema.
      </p>
    </div>
  )
}

/* ───────── 2 · Calculadora de índices eritrocitarios ───────── */

type Sex = 'H' | 'M'
/** Valores de referencia de los apuntes del curso (adulto). */
export const COURSE_REF = {
  hb: { H: [13, 18], M: [12, 15] },
  hct: { H: [42, 52], M: [37, 47] },
  rbc: { H: [4.5, 6.0], M: [4.0, 5.4] },
  vcm: [80, 100], hcm: [27, 33], chcm: [32, 36], rdw: [11, 15], ret: [0.5, 2.5],
} as const

const PRESETS: { label: string; hb: number; hct: number; rbc: number; sex: Sex }[] = [
  { label: 'Hombre adulto típico', hb: 15.5, hct: 46, rbc: 5.1, sex: 'H' },
  { label: 'Mujer adulta típica', hb: 13.5, hct: 41, rbc: 4.6, sex: 'M' },
  { label: 'Células pequeñas y pálidas', hb: 10, hct: 33, rbc: 4.9, sex: 'M' },
  { label: 'Pocas células grandes', hb: 10.5, hct: 31, rbc: 2.7, sex: 'H' },
]

export function IndexCalculator() {
  const [hb, setHb] = useState(15.5)
  const [hct, setHct] = useState(46)
  const [rbc, setRbc] = useState(5.1)
  const [sex, setSex] = useState<Sex>('H')
  const vcm = (hct * 10) / rbc
  const hcm = (hb * 10) / rbc
  const chcm = (hb * 100) / hct
  const R = COURSE_REF
  // glifo: diámetro ∝ raíz cúbica del VCM; palidez central ∝ 1/CHCM
  const d = 70 * Math.cbrt(vcm / 90)
  const pallor = Math.max(0.15, Math.min(0.8, 0.4 + (33 - chcm) * 0.07 + (30 - hcm) * 0.015))
  const rows: { k: string; v: number; u: string; lo: number; hi: number; tex: string }[] = [
    { k: 'VCM', v: vcm, u: 'fL', lo: R.vcm[0], hi: R.vcm[1], tex: String.raw`\dfrac{\text{Hto}\times 10}{\text{eritrocitos}}` },
    { k: 'HCM', v: hcm, u: 'pg', lo: R.hcm[0], hi: R.hcm[1], tex: String.raw`\dfrac{\text{Hb}\times 10}{\text{eritrocitos}}` },
    { k: 'CHCM', v: chcm, u: 'g/dL', lo: R.chcm[0], hi: R.chcm[1], tex: String.raw`\dfrac{\text{Hb}\times 100}{\text{Hto}}=\dfrac{\text{HCM}}{\text{VCM}}\times 100` },
  ]
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {PRESETS.map((p) => (
          <button key={p.label} className="btn sm" onClick={() => { setHb(p.hb); setHct(p.hct); setRbc(p.rbc); setSex(p.sex) }}>{p.label}</button>
        ))}
        <div className="seg" style={{ marginLeft: 'auto' }}>
          <button className={sex === 'H' ? 'on' : ''} onClick={() => setSex('H')}>Hombre</button>
          <button className={sex === 'M' ? 'on' : ''} onClick={() => setSex('M')}>Mujer</button>
        </div>
      </div>
      <Range label="Hemoglobina (Hb)" min={6} max={20} step={0.1} value={hb} onChange={setHb} unit="g/dL" />
      <Range label="Hematocrito (Hto)" min={20} max={60} step={0.5} value={hct} onChange={setHct} unit="%" />
      <Range label="Eritrocitos" min={2} max={7} step={0.05} value={rbc} onChange={setRbc} unit="×10⁶/µL" />
      <div className="small" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', margin: '4px 0 10px' }}>
        <span>Hb <FlagPill f={flagOf(hb, R.hb[sex][0], R.hb[sex][1])} /></span>
        <span>Hto <FlagPill f={flagOf(hct, R.hct[sex][0], R.hct[sex][1])} /></span>
        <span>Eritrocitos <FlagPill f={flagOf(rbc, R.rbc[sex][0], R.rbc[sex][1])} /></span>
        <span className="muted">(intervalos de los apuntes del curso para {sex === 'H' ? 'hombres' : 'mujeres'})</span>
      </div>
      <div className="grid-2" style={{ alignItems: 'center', gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)' }}>
        <div className="table-wrap" style={{ margin: 0 }}>
          <table className="data">
            <thead><tr><th>Índice</th><th>Fórmula <span style={{ textTransform: 'none', fontWeight: 400 }}>(Hb en g/dL, Hto en %, eritrocitos en 10⁶/µL)</span></th><th>Resultado</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.k}>
                  <td><b>{r.k}</b><div className="small muted">{r.lo}–{r.hi} {r.u}</div></td>
                  <td><Tex>{r.tex}</Tex></td>
                  <td className="num"><b>{fmt(r.v, 1)} {r.u}</b><br /><FlagPill f={flagOf(r.v, r.lo, r.hi)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <svg viewBox="0 0 220 190" style={{ width: '100%', maxWidth: 260, justifySelf: 'center' }} role="img" aria-label="Eritrocito según los índices">
          <circle cx={110} cy={70} r={d / 2} fill="#d9495e" stroke="#8f1d2e" strokeWidth={1.5} />
          <circle cx={110} cy={70} r={(d / 2) * pallor} fill="#f6c9cf" opacity={0.9} />
          <circle cx={110} cy={70} r={35} fill="none" stroke="var(--text-2)" strokeWidth={1.5} strokeDasharray="4 4" />
          <text x={110} y={150} textAnchor="middle" fontSize={12} className="svg-text">diámetro ∝ ∛VCM</text>
          <text x={110} y={166} textAnchor="middle" fontSize={12} className="svg-text">palidez central ∝ 1/CHCM</text>
          <text x={110} y={183} textAnchor="middle" fontSize={11} className="svg-muted">- - - eritrocito de 90 fL</text>
        </svg>
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        Comprobación rápida («regla de tres»): en eritrocitos normocrómicos, Hto ≈ 3 × Hb. Ahora: 3 × {fmt(hb, 1)} = {fmt(3 * hb, 1)} frente a Hto = {fmt(hct, 1)} %.
      </p>
    </div>
  )
}

/* ───────── 3 · Histograma de volúmenes y RDW ───────── */

const gauss = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI))

export function RdwHistogram() {
  const [m1, setM1] = useState(90)
  const [cv1, setCv1] = useState(12.5)
  const [mix, setMix] = useState(false)
  const [m2, setM2] = useState(68)
  const [f, setF] = useState(0.4)
  const s1 = (m1 * cv1) / 100, s2 = m2 * 0.12
  const w2 = mix ? f : 0, w1 = 1 - w2
  const mean = w1 * m1 + w2 * m2
  const ex2 = w1 * (s1 ** 2 + m1 ** 2) + w2 * (s2 ** 2 + m2 ** 2)
  const sd = Math.sqrt(ex2 - mean ** 2)
  const rdw = (sd / mean) * 100
  const W = 860, H = 260, pl = 40, pr = 20, pt = 16, pb = 40
  const x0 = 40, x1 = 150
  const xs = (v: number) => pl + ((v - x0) / (x1 - x0)) * (W - pl - pr)
  const pts = Array.from({ length: 221 }, (_, i) => x0 + ((x1 - x0) * i) / 220)
  const pdf = (v: number) => w1 * gauss(v, m1, s1) + w2 * gauss(v, m2, s2)
  const ref = (v: number) => gauss(v, 90, 90 * 0.125)
  const yMaxV = Math.max(...pts.map(pdf), ...pts.map(ref)) * 1.08
  const ys = (p: number) => pt + (1 - p / yMaxV) * (H - pt - pb)
  const path = (fn: (v: number) => number) => pts.map((v, i) => `${i ? 'L' : 'M'}${xs(v)} ${ys(fn(v))}`).join(' ')
  return (
    <div>
      <Range label="VCM de la población" min={60} max={120} step={1} value={m1} onChange={setM1} unit="fL" />
      <Range label="Dispersión (CV) de la población" min={8} max={25} step={0.5} value={cv1} onChange={setCv1} unit="%" />
      <label className="check" style={{ display: 'block', margin: '6px 0' }}>
        <input type="checkbox" checked={mix} onChange={(e) => setMix(e.target.checked)} /> Añadir una segunda población (células nuevas de otro tamaño)
      </label>
      {mix && <>
        <Range label="VCM de las células nuevas" min={55} max={130} step={1} value={m2} onChange={setM2} unit="fL" />
        <Range label="Fracción de células nuevas" min={0.05} max={0.95} step={0.05} value={f} onChange={setF} unit="" />
      </>}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Histograma de volúmenes eritrocitarios">
        <rect x={xs(80)} y={pt} width={xs(100) - xs(80)} height={H - pt - pb} fill="var(--ok-soft)" />
        <text x={xs(90)} y={pt + 14} textAnchor="middle" fontSize={11.5} fill="var(--ok)">VCM 80–100 fL</text>
        {[40, 60, 80, 100, 120, 140].map((v) => (
          <g key={v}>
            <line x1={xs(v)} x2={xs(v)} y1={H - pb} y2={H - pb + 5} stroke="var(--text-3)" />
            <text x={xs(v)} y={H - pb + 18} fontSize={11} textAnchor="middle" className="svg-muted">{v}</text>
          </g>
        ))}
        <line x1={pl} x2={W - pr} y1={H - pb} y2={H - pb} stroke="var(--text-3)" />
        <text x={(W + pl) / 2} y={H - 4} fontSize={12} textAnchor="middle" className="svg-muted">volumen celular (fL)</text>
        <path d={path(ref)} fill="none" stroke="var(--text-3)" strokeWidth={1.8} strokeDasharray="5 4" />
        <path d={`${path(pdf)} L ${xs(x1)} ${ys(0)} L ${xs(x0)} ${ys(0)} Z`} fill="var(--l-ery)" opacity={0.22} />
        <path d={path(pdf)} fill="none" stroke="var(--l-ery)" strokeWidth={2.6} />
        <line x1={xs(mean)} x2={xs(mean)} y1={pt + 18} y2={H - pb} stroke="var(--l-ery)" strokeWidth={1.5} />
        <line x1={xs(mean - sd)} x2={xs(mean + sd)} y1={ys(pdf(mean) * 0.6)} y2={ys(pdf(mean) * 0.6)} stroke="var(--text)" strokeWidth={2} />
        <text x={xs(mean + sd) + 6} y={ys(pdf(mean) * 0.6) + 4} fontSize={11.5} className="svg-text">± 1 DE</text>
      </svg>
      <div className="grid-3" style={{ marginTop: 6 }}>
        <div className="card"><h4>VCM (media)</h4><p className="mono" style={{ fontSize: '1.2rem', margin: 0 }}>{fmt(mean, 1)} fL <FlagPill f={flagOf(mean, 80, 100)} /></p></div>
        <div className="card"><h4>DE de los volúmenes</h4><p className="mono" style={{ fontSize: '1.2rem', margin: 0 }}>{fmt(sd, 1)} fL</p></div>
        <div className="card"><h4>RDW-CV = DE / VCM × 100</h4><p className="mono" style={{ fontSize: '1.2rem', margin: 0 }}>{fmt(rdw, 1)} % <FlagPill f={flagOf(rdw, 11, 15)} /></p></div>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Línea discontinua: población de referencia (VCM 90 fL, CV 12,5 %). Prueba a mezclar una población normal con otra de células más pequeñas: el
        VCM apenas se mueve al principio, pero el RDW sube enseguida. Es la varianza de una mezcla: <Tex>{String.raw`\sigma^2 = \sum_i w_i\sigma_i^2 + \sum_i w_i(\mu_i-\mu)^2`}</Tex>.
      </p>
    </div>
  )
}

/* ───────── 4 · Reticulocitos: absolutos y cuenta corregida ───────── */

export function RetCalculator() {
  const [ret, setRet] = useState(3)
  const [hct, setHct] = useState(15)
  const [hctN, setHctN] = useState(45)
  const [rbc, setRbc] = useState(1.6)
  const corr = (ret * hct) / hctN
  const abs = (ret / 100) * rbc * 1e6
  const presets = [
    { l: 'Persona sana (Hto 45 %, 1 %)', ret: 1, hct: 45, rbc: 5.0 },
    { l: 'Ejemplo del curso (Hto 15 %, 3 %)', ret: 3, hct: 15, rbc: 1.6 },
    { l: 'Médula que responde (Hto 30 %, 8 %)', ret: 8, hct: 30, rbc: 3.3 },
  ]
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {presets.map((p) => <button key={p.l} className="btn sm" onClick={() => { setRet(p.ret); setHct(p.hct); setRbc(p.rbc) }}>{p.l}</button>)}
      </div>
      <Range label="Reticulocitos (%)" min={0.1} max={15} step={0.1} value={ret} onChange={setRet} unit="%" />
      <Range label="Hto del paciente" min={10} max={55} step={0.5} value={hct} onChange={setHct} unit="%" />
      <Range label="Hto «normal» de referencia" min={40} max={47} step={0.5} value={hctN} onChange={setHctN} unit="%" />
      <Range label="Eritrocitos" min={1} max={6.5} step={0.05} value={rbc} onChange={setRbc} unit="×10⁶/µL" />
      <Tex block>{String.raw`\text{CCR}=\%\text{ret}\times\frac{\text{Hto paciente}}{\text{Hto normal}}=${fmt(ret, 1).replace(',', '{,}')}\times\frac{${fmt(hct, 1).replace(',', '{,}')}}{${fmt(hctN, 1).replace(',', '{,}')}}=${fmt(corr, 2).replace(',', '{,}')}\,\%`}</Tex>
      <div className="grid-3">
        <div className="card"><h4>Porcentaje bruto</h4><p className="mono" style={{ fontSize: '1.15rem', margin: 0 }}>{fmt(ret, 1)} % <FlagPill f={flagOf(ret, 0.5, 2.5)} /></p></div>
        <div className="card"><h4>Cuenta corregida (CCR)</h4><p className="mono" style={{ fontSize: '1.15rem', margin: 0 }}>{fmt(corr, 2)} % <FlagPill f={flagOf(corr, 0.5, 2.5)} /></p></div>
        <div className="card"><h4>Recuento absoluto</h4><p className="mono" style={{ fontSize: '1.15rem', margin: 0 }}>{fmt(abs / 1000, 0)} × 10³/µL</p><p className="small muted" style={{ margin: 0 }}>= % × eritrocitos</p></div>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Las dos correcciones dicen lo mismo: el porcentaje es una fracción de un denominador (los eritrocitos) que también cambia. En el ejemplo del curso, 3 %
        parece mucho, pero con un Hto de 15 % equivale a la misma producción absoluta que un 1 % con Hto de 45 %: la médula no está produciendo más.
      </p>
    </div>
  )
}

/* ───────── 5 · Fórmula leucocitaria: porcentajes frente a absolutos ───────── */

const WBC_TYPES = [
  { id: 'neu', name: 'Neutrófilos', color: 'var(--l-gran)', abs: [1.8, 7.7], pct: [40, 70] },
  { id: 'lin', name: 'Linfocitos', color: 'var(--l-lymph)', abs: [1.0, 4.8], pct: [20, 40] },
  { id: 'mon', name: 'Monocitos', color: 'var(--l-mono)', abs: [0.2, 1.0], pct: [2, 8] },
  { id: 'eos', name: 'Eosinófilos', color: 'var(--acido)', abs: [0, 0.5], pct: [1, 4] },
  { id: 'bas', name: 'Basófilos', color: 'var(--baso)', abs: [0, 0.2], pct: [0, 1] },
] as const

type WbcKey = (typeof WBC_TYPES)[number]['id']
const WBC_BASE: Record<WbcKey, number> = { neu: 4.4, lin: 2.5, mon: 0.3, eos: 0.2, bas: 0.05 }
const WBC_SLIDER: Record<WbcKey, { max: number; step: number }> = {
  neu: { max: 16, step: 0.1 }, lin: { max: 9, step: 0.1 }, mon: { max: 2, step: 0.05 }, eos: { max: 2, step: 0.05 }, bas: { max: 0.5, step: 0.01 },
}
const WBC_SCEN: { label: string; v: Partial<Record<WbcKey, number>>; note: string }[] = [
  { label: 'Adulto medio (curso)', v: {}, note: 'Valores medios del adulto según los apuntes del curso: todo en el intervalo, en absoluto y en porcentaje.' },
  { label: 'Bajan solo los neutrófilos', v: { neu: 1.2 }, note: 'Los linfocitos siguen en 2,5 × 10³/µL (normales), pero su porcentaje sube por encima del 50 %: una «linfocitosis relativa» que no es real.' },
  { label: 'Bajan solo los linfocitos', v: { lin: 0.6 }, note: 'Los neutrófilos no cambiaron (4,4 × 10³/µL, normales), pero su porcentaje sube a ~80 % porque el denominador encogió: una «neutrofilia relativa» que no es real.' },
  { label: 'Suben solo los neutrófilos', v: { neu: 14 }, note: 'Los linfocitos siguen en 2,5 × 10³/µL (normales), pero su porcentaje cae a ~15 %: una «linfopenia relativa» que tampoco es real.' },
  { label: 'Niño pequeño (esquema)', v: { neu: 3.5, lin: 6.5 }, note: 'Esquema de un niño pequeño: predominan los linfocitos. Con los intervalos del adulto, el linfocito «sale alto»; por eso cada edad tiene sus propios intervalos.' },
]

export function DifferentialDemo() {
  const [vals, setVals] = useState<Record<WbcKey, number>>(WBC_BASE)
  const [note, setNote] = useState(WBC_SCEN[0].note)
  const total = Object.values(vals).reduce((a, b) => a + b, 0)
  const W = 860, H = 128, pl = 120, pr = 20
  const maxAbs = 20
  let accP = 0, accA = 0
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {WBC_SCEN.map((sc) => (
          <button key={sc.label} className="btn sm" onClick={() => { setVals({ ...WBC_BASE, ...sc.v }); setNote(sc.note) }}>{sc.label}</button>
        ))}
      </div>
      {WBC_TYPES.map((t) => (
        <Range key={t.id} label={`${t.name} absolutos`} min={WBC_SLIDER[t.id].step} max={WBC_SLIDER[t.id].max} step={WBC_SLIDER[t.id].step} value={vals[t.id]}
          onChange={(x) => setVals({ ...vals, [t.id]: x })} unit="×10³/µL" />
      ))}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Fórmula leucocitaria en porcentaje y en valores absolutos">
        <text x={pl - 8} y={36} textAnchor="end" fontSize={13} fontWeight={700} className="svg-text">En % (suma 100)</text>
        <text x={pl - 8} y={92} textAnchor="end" fontSize={13} fontWeight={700} className="svg-text">Absolutos</text>
        {WBC_TYPES.map((t) => {
          const p = vals[t.id] / total
          const xP = pl + accP * (W - pl - pr), wP = p * (W - pl - pr)
          const xA = pl + (accA / maxAbs) * (W - pl - pr), wA = (vals[t.id] / maxAbs) * (W - pl - pr)
          accP += p; accA += vals[t.id]
          return (
            <g key={t.id}>
              <rect x={xP} y={20} width={wP} height={26} fill={t.color} opacity={0.85} />
              {wP > 46 && <text x={xP + wP / 2} y={38} textAnchor="middle" fontSize={11.5} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke" fontWeight={700}>{fmt(p * 100, 0)} %</text>}
              <rect x={xA} y={76} width={Math.max(1, wA)} height={26} fill={t.color} opacity={0.85} />
            </g>
          )
        })}
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={pl + (v / maxAbs) * (W - pl - pr)} x2={pl + (v / maxAbs) * (W - pl - pr)} y1={104} y2={110} stroke="var(--text-3)" />
            <text x={pl + (v / maxAbs) * (W - pl - pr)} y={123} textAnchor="middle" fontSize={11} className="svg-muted">{v}</text>
          </g>
        ))}
        <rect x={pl + (4.5 / maxAbs) * (W - pl - pr)} y={72} width={((11 - 4.5) / maxAbs) * (W - pl - pr)} height={34} fill="none" stroke="var(--ok)" strokeDasharray="4 3" />
      </svg>
      <div className="table-wrap" style={{ margin: '6px 0 0' }}>
        <table className="data">
          <thead><tr><th>Tipo</th><th>Absoluto <span style={{ textTransform: 'none' }}>(×10³/µL)</span></th><th>¿Absoluto en rango?</th><th>%</th><th>¿% en rango?</th></tr></thead>
          <tbody>
            {WBC_TYPES.map((t) => {
              const a = vals[t.id], p = (a / total) * 100
              return (
                <tr key={t.id}>
                  <td><span className="swatch" style={{ background: t.color }} /> {t.name}</td>
                  <td className="num">{fmt(a, 2)} <span className="muted small">({t.abs[0]}–{t.abs[1]})</span></td>
                  <td><FlagPill f={flagOf(a, t.abs[0], t.abs[1])} /></td>
                  <td className="num">{fmt(p, 1)} % <span className="muted small">({t.pct[0]}–{t.pct[1]})</span></td>
                  <td><FlagPill f={flagOf(p, t.pct[0], t.pct[1])} /></td>
                </tr>
              )
            })}
            <tr><td><b>Total</b></td><td className="num"><b>{fmt(total, 1)}</b> <span className="muted small">(4,5–11,0)</span></td><td><FlagPill f={flagOf(total, 4.5, 11)} /></td><td className="num">100 %</td><td /></tr>
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 8, minHeight: 44 }}>{note}</p>
      <p className="small muted" style={{ marginTop: 6 }}>
        Los porcentajes son <b>datos composicionales</b>: suman 100 por construcción, así que cambiar una sola variable mueve todas las demás; el valor
        absoluto (= leucocitos totales × porcentaje) no tiene esa restricción. Recuadro verde: intervalo del recuento total. Intervalos absolutos de
        neutrófilos y linfocitos: apuntes del curso (basófilos del curso: 0,003–0,1 × 10³/µL); el resto y los porcentajes, StatPearls y los casos del
        curso (cada laboratorio tiene los suyos).
      </p>
    </div>
  )
}
