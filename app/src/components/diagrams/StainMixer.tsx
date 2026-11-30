// "Colorímetro" del citoplasma: el color observado como mezcla de dos señales.
// ARN (ribosomas) capta el colorante básico → azul; hemoglobina capta la eosina (ácida) → rosa.

import { useState } from 'react'

const BASE = [246, 240, 244]
const BLUE = [64, 84, 196]
const PINK = [222, 80, 98]

export function mixStain(rna: number, hb: number): string {
  const s = rna + hb
  const k = s > 1 ? 1 / s : 1
  const a = rna * k
  const b = hb * k
  const c = BASE.map((v, j) => Math.round(v * (1 - a - b) + BLUE[j] * a + PINK[j] * b))
  return `rgb(${c[0]},${c[1]},${c[2]})`
}

const PRESETS: { name: string; rna: number; hb: number }[] = [
  { name: 'Proeritroblasto', rna: 0.65, hb: 0.03 },
  { name: 'Eritroblasto basófilo', rna: 0.95, hb: 0.08 },
  { name: 'Eritroblasto policromatófilo', rna: 0.45, hb: 0.45 },
  { name: 'Eritroblasto ortocromático', rna: 0.06, hb: 0.85 },
  { name: 'Eritrocito', rna: 0, hb: 0.95 },
]

function closest(rna: number, hb: number) {
  let best = PRESETS[0], d = Infinity
  for (const p of PRESETS) {
    const dd = (p.rna - rna) ** 2 + (p.hb - hb) ** 2
    if (dd < d) { d = dd; best = p }
  }
  return best
}

export function StainMixer() {
  const [rna, setRna] = useState(0.95)
  const [hb, setHb] = useState(0.08)
  const col = mixStain(rna, hb)
  const near = closest(rna, hb)

  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <div>
        <div className="range-row">
          <span>ARN / ribosomas <span className="swatch" style={{ background: 'rgb(64,84,196)' }} /></span>
          <input type="range" min={0} max={1} step={0.01} value={rna} onChange={(e) => setRna(+e.target.value)} />
          <output>{rna.toFixed(2)}</output>
        </div>
        <div className="range-row">
          <span>Hemoglobina <span className="swatch" style={{ background: 'rgb(222,80,98)' }} /></span>
          <input type="range" min={0} max={1} step={0.01} value={hb} onChange={(e) => setHb(+e.target.value)} />
          <output>{hb.toFixed(2)}</output>
        </div>
        <div className="btn-row" style={{ marginTop: 10 }}>
          {PRESETS.map((p) => (
            <button key={p.name} className={`btn sm ${near.name === p.name ? 'on' : ''}`} onClick={() => { setRna(p.rna); setHb(p.hb) }}>{p.name.replace('Eritroblasto ', 'E. ')}</button>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 10 }}>
          Modelo: color = blanco·(1−a−b) + azul·a + rosa·b, con a = ARN y b = Hb (normalizado si a+b&gt;1). Es una
          simplificación lineal, pero captura la idea: <b>el nombre de cada estadio describe el resultado de esta mezcla</b>.
        </p>
      </div>
      <div className="center">
        <svg viewBox="0 0 220 220" style={{ width: 220 }}>
          <circle cx={110} cy={110} r={96} fill={col} stroke="rgba(60,30,80,.35)" strokeWidth={2} />
          {rna > 0.3 && hb < 0.7 && <circle cx={100} cy={105} r={50} fill="rgb(92,52,150)" opacity={0.9} />}
          <text x={110} y={214} textAnchor="middle" fontSize={12} className="svg-muted">citoplasma resultante</text>
        </svg>
        <div style={{ fontWeight: 700 }}>Se parece a: {near.name}</div>
        <div className="small muted">{rna > hb * 1.6 ? 'Basófilo (azul)' : hb > rna * 1.6 ? 'Acidófilo (rosa)' : 'Policromatófilo (azul + rosa = gris-violeta)'}</div>
      </div>
    </div>
  )
}
