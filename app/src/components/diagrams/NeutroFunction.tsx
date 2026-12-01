// Funciones del neutrófilo (módulo de granulopoyesis, Medicina): mecanismos de muerte microbiana.
// (La cascada de reclutamiento y su experimento de «quitar una pieza» están ahora en InnateImmunity.tsx → ExtravasationDiagram.)
// Fuentes: Rosales 2018 (selectinas E/P, ICAM-1, CXCL8, C5a, fMLF); Janeway 5.ª ed. (IL-8, LFA-1/Mac-1–ICAM-1);
// Uribe-Querol y Rosales 2020 (opsoninas, FcγR, CR1/CR3); Parker y Winterbourn 2013 (NADPH oxidasa → O2•− → H2O2 → HOCl, NETs);
// Lacy 2006 (jerarquía de degranulación).

import { useState } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

/* ───────────────────────── 2 · Cómo mata: fagosoma, degranulación y NETs ───────────────────────── */

type Tab = 'fagosoma' | 'degranulacion' | 'nets'

// jerarquía de movilización (Lacy 2006): umbrales ilustrativos, el ORDEN es el de la fuente
const GRAN = [
  { k: 'sv', name: 'Vesículas secretoras', marker: 'CD35 (CR1) en su membrana; albúmina dentro', thr: 15, color: '#9bb7d4' },
  { k: 'ter', name: 'Terciarios (de gelatinasa)', marker: 'gelatinasa B (MMP-9)', thr: 40, color: '#e0a542' },
  { k: 'sec', name: 'Secundarios (específicos)', marker: 'lactoferrina; CD66b', thr: 65, color: '#d9a0b8' },
  { k: 'pri', name: 'Primarios (azurófilos)', marker: 'MPO, elastasa, defensinas; CD63', thr: 85, color: '#7a2e8e' },
]

export function NeutrophilKilling() {
  const [tab, setTab] = useState<Tab>('fagosoma')
  const [nox, setNox] = useState(true)
  const [mpo, setMpo] = useState(true)
  const [stim, setStim] = useState(50)
  const W = 820, H = 300
  const chain = [
    { t: 'NADPH', sub: 'citosol', on: true },
    { t: 'O₂•⁻', sub: 'superóxido', on: nox },
    { t: 'H₂O₂', sub: 'peróxido de hidrógeno', on: nox },
    { t: 'HOCl', sub: 'ácido hipocloroso', on: nox && mpo },
  ]
  const verdict = !nox
    ? 'Sin NADPH oxidasa no se forma superóxido: falla toda la vía oxidativa y la bacteria sobrevive mucho más (solo quedan las enzimas de los gránulos).'
    : !mpo
      ? 'Hay superóxido y H₂O₂, pero sin MPO no se fabrica HOCl, el oxidante más potente: la muerte oxidativa es más lenta.'
      : 'Vía completa: el H₂O₂ se convierte en HOCl, el principal mediador de la muerte oxidativa en el fagosoma.'
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={tab === 'fagosoma' ? 'on' : ''} onClick={() => setTab('fagosoma')}>Fagosoma y estallido respiratorio</button>
        <button className={tab === 'degranulacion' ? 'on' : ''} onClick={() => setTab('degranulacion')}>Degranulación</button>
        <button className={tab === 'nets' ? 'on' : ''} onClick={() => setTab('nets')}>NETs</button>
      </div>

      {tab === 'fagosoma' && (
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Estallido respiratorio en el fagosoma">
            <defs>
              <marker id="arr-nk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill="var(--text-3)" />
              </marker>
            </defs>
            {/* célula y fagosoma */}
            <ellipse cx={200} cy={150} rx={180} ry={135} fill="#f4e6ee" stroke="#94607b" strokeWidth={2} />
            <text x={200} y={36} textAnchor="middle" fontSize={12} fill="#5a2e45" fontWeight={700}>neutrófilo (citosol)</text>
            <ellipse cx={200} cy={160} rx={95} ry={70} fill="#fdf7e6" stroke="#5a2e45" strokeWidth={2} />
            <text x={200} y={106} textAnchor="middle" fontSize={11.5} fill="#5a2e45">fagosoma</text>
            <rect x={175} y={150} width={50} height={18} rx={9} fill={nox && mpo ? '#a3c9a8' : '#3f8f4f'} stroke="#24502c" />
            <text x={200} y={186} textAnchor="middle" fontSize={11} fill="#24502c">bacteria opsonizada</text>
            {/* NADPH oxidasa en la membrana del fagosoma */}
            <rect x={98} y={150} width={18} height={30} rx={4} fill={nox ? '#1f6fb2' : '#9aa5b1'} stroke="#0f3a5f" />
            <text x={60} y={140} fontSize={11} fill="#0f3a5f" fontWeight={700}>NADPH</text>
            <text x={60} y={153} fontSize={11} fill="#0f3a5f" fontWeight={700}>oxidasa</text>
            {nox && <text x={128} y={160} fontSize={13} fill="#0f3a5f" fontWeight={700}>O₂•⁻</text>}
            {nox && <text x={150} y={138} fontSize={12} fill="#0f3a5f">H₂O₂</text>}
            {nox && mpo && <text x={232} y={140} fontSize={13} fill="#7a2e8e" fontWeight={800}>HOCl</text>}
            {/* gránulos azurófilos que se fusionan */}
            {[[300, 90], [318, 200], [110, 230]].map(([gx, gy], i) => (
              <circle key={i} cx={gx} cy={gy} r={9} fill={mpo ? '#7a2e8e' : '#c9b5d0'} stroke="#4a1a58" />
            ))}
            <line x1={296} y1={98} x2={268} y2={124} stroke="#7a2e8e" strokeWidth={1.4} markerEnd="url(#arr-nk)" />
            <text x={262} y={64} fontSize={11} fill="#4a1a58" textAnchor="middle">gránulo azurófilo (MPO)</text>
            {/* cadena de reacciones */}
            <text x={600} y={30} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">La cadena como un pipeline</text>
            {chain.map((c, i) => (
              <g key={i}>
                <rect x={430} y={44 + i * 62} width={340} height={46} rx={10} fill={c.on ? '#eef5ff' : '#eceff3'} stroke={c.on ? '#1f6fb2' : '#9aa5b1'} strokeWidth={c.on ? 2 : 1} strokeDasharray={c.on ? undefined : '5 4'} />
                <text x={448} y={73 + i * 62} fontSize={16} fontWeight={800} fill={c.on ? '#0f3a5f' : '#7b8794'}>{c.t}</text>
                <text x={530} y={73 + i * 62} fontSize={12.5} fill={c.on ? '#26323d' : '#7b8794'}>{c.sub}</text>
                {i < chain.length - 1 && <line x1={600} y1={90 + i * 62} x2={600} y2={104 + i * 62} stroke="var(--text-3)" strokeWidth={2} markerEnd="url(#arr-nk)" />}
              </g>
            ))}
            <text x={612} y={100} fontSize={10.5} className="svg-muted">NADPH oxidasa: e⁻ del NADPH → O₂</text>
            <text x={612} y={162} fontSize={10.5} className="svg-muted">dismutación espontánea o por SOD</text>
            <text x={612} y={224} fontSize={10.5} className="svg-muted">MPO: H₂O₂ + Cl⁻ → HOCl</text>
          </svg>
          <div className="btn-row" style={{ marginTop: 6 }}>
            <label className="check"><input type="checkbox" checked={nox} onChange={(e) => setNox(e.target.checked)} /> NADPH oxidasa</label>
            <label className="check"><input type="checkbox" checked={mpo} onChange={(e) => setMpo(e.target.checked)} /> Mieloperoxidasa (MPO)</label>
          </div>
          <p style={{ marginTop: 8, minHeight: 44 }}>{verdict}</p>
        </div>
      )}

      {tab === 'degranulacion' && (
        <div>
          <div className="range-row">
            <span>Intensidad del estímulo (↑ Ca²⁺ intracelular)</span>
            <input type="range" min={0} max={100} value={stim} onChange={(e) => setStim(+e.target.value)} />
            <output>{stim}</output>
          </div>
          <svg viewBox="0 0 820 230" style={{ width: '100%' }} role="img" aria-label="Jerarquía de la degranulación">
            {GRAN.map((g, i) => {
              const out = stim >= g.thr
              const y = 16 + i * 52
              return (
                <g key={g.k}>
                  <rect x={10} y={y} width={800} height={44} rx={10} fill={out ? 'var(--ok-soft)' : 'var(--bg-sunken)'} stroke={out ? 'var(--ok)' : 'var(--border)'} />
                  <circle cx={38} cy={y + 22} r={13} fill={g.color} stroke="#333" strokeWidth={0.8} opacity={out ? 0.35 : 1} />
                  <text x={62} y={y + 19} fontSize={14} fontWeight={700} className="svg-text">{i + 1}. {g.name}</text>
                  <text x={62} y={y + 36} fontSize={12} className="svg-muted">{g.marker}</text>
                  <text x={800} y={y + 27} fontSize={13} fontWeight={700} textAnchor="end" fill={out ? 'var(--ok)' : 'var(--text-3)'}>{out ? 'liberado ✓' : 'retenido'}</text>
                </g>
              )
            })}
          </svg>
          <p className="small" style={{ marginTop: 6 }}>
            Los compartimentos se movilizan <b>en orden inverso al de su fabricación</b>: primero las vesículas secretoras (que llevan receptores a
            la membrana, como el CR1), luego los gránulos terciarios y los específicos y, por último, los azurófilos, los más tóxicos. Es una
            liberación <b>por umbrales</b>, como una cadena de <code>if (ca &gt; umbral_i)</code>: lo que hace falta para adherirse y migrar sale
            pronto; el arsenal más dañino, solo ante un estímulo fuerte (por ejemplo, dentro del fagosoma). Umbrales ilustrativos; el orden es el
            de la fuente.
          </p>
        </div>
      )}

      {tab === 'nets' && (
        <div>
          <svg viewBox="0 0 820 240" style={{ width: '100%', background: 'var(--bg-sunken)', borderRadius: 10 }} role="img" aria-label="Trampas extracelulares de neutrófilos">
            <CellGlyph spec={CELLS.neutrofilo.spec} cx={130} cy={120} r={44} seed={3} />
            <text x={130} y={190} textAnchor="middle" fontSize={12.5} className="svg-text">neutrófilo activado</text>
            <line x1={190} y1={120} x2={260} y2={120} stroke="var(--text-3)" strokeWidth={2} />
            <text x={225} y={110} textAnchor="middle" fontSize={11} className="svg-muted">libera</text>
            {/* red de cromatina */}
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M 280 ${40 + i * 20} C 380 ${20 + i * 25}, 480 ${70 + (i % 3) * 40}, 760 ${30 + i * 22}`} fill="none" stroke="#6b4fa0" strokeWidth={1.4} opacity={0.75} />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <path key={'v' + i} d={`M ${320 + i * 75} 30 C ${300 + i * 80} 100, ${360 + i * 70} 150, ${330 + i * 75} 215`} fill="none" stroke="#6b4fa0" strokeWidth={1.2} opacity={0.6} />
            ))}
            {Array.from({ length: 22 }).map((_, i) => (
              <circle key={'p' + i} cx={300 + ((i * 97) % 450)} cy={40 + ((i * 53) % 170)} r={3.4} fill={i % 2 ? '#7a2e8e' : '#c0392b'} />
            ))}
            {[[430, 95], [560, 140], [650, 70], [500, 180]].map(([bx, by], i) => (
              <rect key={i} x={bx} y={by} width={16} height={6} rx={3} fill="#3f8f4f" />
            ))}
            <g fontSize={11.5}>
              <circle cx={600} cy={222} r={4} fill="#7a2e8e" /><text x={608} y={226} fill="#4a1a58">MPO</text>
              <circle cx={660} cy={222} r={4} fill="#c0392b" /><text x={668} y={226} fill="#7a1010">elastasa</text>
              <line x1={730} y1={222} x2={750} y2={222} stroke="#6b4fa0" strokeWidth={2} /><text x={756} y={226} fill="#3b2a66">ADN</text>
            </g>
          </svg>
          <p className="small" style={{ marginTop: 6 }}>
            Las <b>NETs</b> (<i>neutrophil extracellular traps</i>) son un andamio de <b>cromatina</b> (ADN con histonas) decorado con proteínas de los
            gránulos, como la <b>MPO</b> y la <b>elastasa</b>. Sirven sobre todo cuando el microorganismo es demasiado grande para fagocitarlo: lo
            atrapan y concentran enzimas a su alrededor. En la NETosis inducida experimentalmente, la elastasa entra en el núcleo pronto y la MPO
            después. El precio: el ADN propio expuesto también puede dañar al huésped.
          </p>
        </div>
      )}
    </div>
  )
}
