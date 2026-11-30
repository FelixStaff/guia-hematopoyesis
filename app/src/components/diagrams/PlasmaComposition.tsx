// Composición de la sangre humana por niveles (sangre → plasma → proteínas) con un interruptor plasma/suero.
// Datos: OpenStax A&P 2e §18.1 (plasma ~92 % agua, ~7 % proteínas, ~1 % otros; albúmina ~54 %, globulinas ~38 %, fibrinógeno ~7 %).

import { useState, type ReactNode } from 'react'

type Seg = { id: string; name: string; frac: number; color: string; info: ReactNode; serumGone?: boolean }

const BLOOD: Seg[] = [
  { id: 'plasma', name: 'Plasma 55 %', frac: 0.55, color: '#f3d98b', info: <>La matriz extracelular líquida de la sangre. Se obtiene centrifugando sangre <b>con anticoagulante</b>.</> },
  { id: 'eri', name: 'Eritrocitos ~44 %', frac: 0.44, color: '#c0364a', info: <>Su fracción de volumen es el <b>hematocrito</b>.</> },
  { id: 'buffy', name: '<1 %', frac: 0.01, color: '#d8d2cc', info: <>Leucocitos y plaquetas (capa leucoplaquetaria).</> },
]
const PLASMA: Seg[] = [
  { id: 'agua', name: 'Agua ~92 %', frac: 0.92, color: '#9cc9e8', info: <>Disolvente y vehículo del calor: por eso la sangre ayuda a regular la temperatura.</> },
  { id: 'prot', name: 'Proteínas ~7 %', frac: 0.07, color: '#e9a14e', info: <>Casi todas se sintetizan en el <b>hígado</b> (las inmunoglobulinas, en las células plasmáticas).</> },
  { id: 'otros', name: '~1 %', frac: 0.01, color: '#9bc79a', info: <>Otros solutos: electrolitos (Na⁺, K⁺, Cl⁻, HCO₃⁻…), glucosa, aminoácidos, lípidos, urea, hormonas, O₂ y CO₂ disueltos.</> },
]
const PROT: Seg[] = [
  { id: 'alb', name: 'Albúmina ~54–60 %', frac: 0.55, color: '#e9a14e', info: <><b>Albúmina</b>: la más abundante. Es la principal responsable de la <b>presión oncótica</b> (retiene agua dentro de los vasos) y transporta ácidos grasos, hormonas, bilirrubina y fármacos.</> },
  { id: 'glob', name: 'Globulinas ~38 %', frac: 0.38, color: '#7d8fd6', info: <><b>Globulinas</b>: las α y β (no inmunes) transportan lípidos, hierro (transferrina) o hemoglobina libre (haptoglobina); las <b>γ son las inmunoglobulinas</b> (anticuerpos).</> },
  { id: 'fib', name: 'Fibrinógeno ~7 %', frac: 0.07, color: '#c0364a', serumGone: true, info: <><b>Fibrinógeno</b>: la proteína más grande del plasma. En la coagulación la trombina lo convierte en <b>fibrina</b>, la red del coágulo; por eso desaparece del suero.</> },
]

export function PlasmaComposition() {
  const [serum, setSerum] = useState(false)
  const [sel, setSel] = useState<string>('alb')
  const all = [...BLOOD, ...PLASMA, ...PROT]
  const cur = all.find((x) => x.id === sel)!
  const W = 860, x0 = 150, x1 = W - 20, bh = 38
  const rows: { title: string; segs: Seg[]; y: number }[] = [
    { title: 'Sangre', segs: BLOOD, y: 22 },
    { title: serum ? 'Suero' : 'Plasma', segs: PLASMA, y: 112 },
    { title: serum ? 'Proteínas del suero' : 'Proteínas del plasma', segs: PROT, y: 202 },
  ]
  const layout = (segs: Seg[]) => {
    let acc = x0
    return segs.map((sg) => { const w = sg.frac * (x1 - x0); const r = { sg, x: acc, w }; acc += w; return r })
  }
  const L = rows.map((r) => layout(r.segs))
  const zoom = (from: { x: number; w: number }, yTop: number, yBot: number) =>
    `M ${from.x} ${yTop} L ${x0} ${yBot} L ${x1} ${yBot} L ${from.x + from.w} ${yTop} Z`
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={!serum ? 'on' : ''} onClick={() => setSerum(false)}>Plasma (tubo con anticoagulante)</button>
          <button className={serum ? 'on' : ''} onClick={() => { setSerum(true); setSel('fib') }}>Suero (sangre que coaguló)</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} 275`} style={{ width: '100%' }} role="img" aria-label="Composición de la sangre, el plasma y las proteínas plasmáticas">
        <path d={zoom(L[0][0], rows[0].y + bh, rows[1].y)} fill="var(--bg-sunken)" opacity={0.8} />
        <path d={zoom(L[1][1], rows[1].y + bh, rows[2].y)} fill="var(--bg-sunken)" opacity={0.8} />
        {rows.map((r, ri) => (
          <g key={ri}>
            <text x={x0 - 10} y={r.y + bh / 2 + 5} textAnchor="end" fontSize={14} fontWeight={700} className="svg-text">{r.title}</text>
            {L[ri].map(({ sg, x, w }, si) => {
              const gone = serum && sg.serumGone
              const show = w > 60
              const narrowIdx = L[ri].slice(0, si).filter((q) => q.w <= 60).length
              return (
                <g key={sg.id} style={{ cursor: 'pointer' }} onClick={() => setSel(sg.id)}>
                  <rect x={x} y={r.y} width={w} height={bh} fill={gone ? 'none' : sg.color} stroke={sel === sg.id ? 'var(--accent)' : gone ? 'var(--text-3)' : 'rgba(0,0,0,.15)'}
                    strokeWidth={sel === sg.id ? 3 : 1} strokeDasharray={gone ? '5 4' : undefined} />
                  {show && (sg.id === 'eri'
                    ? <text x={x + w / 2} y={r.y + bh / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{sg.name}</text>
                    : <text x={x + w / 2} y={r.y + bh / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={650} fill="#2a2420">{sg.name}</text>)}
                  {!show && !gone && <text x={x + w} y={r.y + bh + 15 + narrowIdx * 14} textAnchor="end" fontSize={12} className="svg-muted">{sg.id === 'buffy' ? 'leucocitos y plaquetas <1 %' : sg.id === 'otros' ? 'otros solutos ~1 %' : sg.name}</text>}
                  {gone && <text x={x + w} y={r.y + bh + 15} textAnchor="end" fontSize={12} fill="var(--bad)" fontWeight={700}>fibrinógeno: consumido en el coágulo</text>}
                </g>
              )
            })}
          </g>
        ))}
      </svg>
      <p style={{ margin: '4px 0 0' }}>{PROT.some((q) => q.id === cur.id) ? null : <b>{cur.id === 'buffy' ? 'Leucocitos y plaquetas' : cur.name.replace(/ ~?\d.*$/, '')}. </b>}{cur.info}</p>
      {serum && <p className="small" style={{ margin: '6px 0 0', color: 'var(--bad)' }}>En el suero faltan el fibrinógeno y los factores de coagulación que se consumieron; la albúmina y las globulinas (anticuerpos incluidos) siguen ahí.</p>}
    </div>
  )
}
