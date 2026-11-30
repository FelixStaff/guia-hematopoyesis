// Módulo 3 · Las tres oleadas de la hematopoyesis embrionaria (primitiva, pro-definitiva/EMP y CMHem
// definitivas) frente a las tres «fases» del capítulo. Vista humana (semanas posconcepción; Calvanese y
// Mikkola, 2023; Bian et al., 2020) y vista del ratón (días embrionarios).

import { useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph } from './CellGlyph'

type Wave = 'prim' | 'emp' | 'hsc'
type Sp = 'humano' | 'raton'
interface WaveDef { k: Wave; name: string; where: string; from: number; to: number; tail: number; color: string; text: ReactNode }

const WAVES: Record<Sp, WaveDef[]> = {
  humano: [
    { k: 'prim', name: '1 · Oleada primitiva', where: 'saco vitelino (y macrófagos de la placenta)', from: 2.5, to: 3.5, tail: 10, color: '#e6a03c',
      text: <>Empieza a las <b>2,5 semanas posconcepción</b> (estadio de Carnegie 7, días 16–18,5) en el saco vitelino, antes de que lata el corazón. Produce sobre todo <b>eritroblastos primitivos</b>: grandes (macrocíticos), <b>nucleados</b> y con <b>Hb embrionarias</b> (Gower 1, Gower 2, Portland), además de megacariocitos y macrófagos. Entran en la circulación cuando empieza el latido (días 21–23) y se enuclean entre las semanas 5 y 10 en las vellosidades de la placenta, con ayuda de macrófagos placentarios (células de Hofbauer).</> },
    { k: 'emp', name: '2 · Oleada pro-definitiva (EMP)', where: 'saco vitelino → hígado (antes que las CMHem)', from: 3.25, to: 4.5, tail: 8, color: '#d0568f',
      text: <>Hacia las <b>3,25 semanas</b> (Carnegie 8–9) el saco vitelino inicia una segunda oleada, «pro-definitiva» o «definitiva transitoria», que <b>no depende de CMHem</b>. Sus progenitores mieloides (YSMP, el equivalente humano de los EMP del ratón) colonizan el hígado hacia la semana 4 y originan <b>macrófagos</b> de los tejidos; en el embrión humano, los primeros macrófagos vienen del saco vitelino y contribuyen a la microglía. Hacia el final del período embrionario (semana 8) estos progenitores independientes de las CMHem desaparecen.</> },
    { k: 'hsc', name: '3 · CMHem definitivas', where: 'pared ventral de la aorta dorsal (AGM) → hígado → MO', from: 4, to: 5, tail: 13, color: '#c4283a',
      text: <>Entre las <b>semanas 4 y 5</b> (Carnegie 14–16), células del endotelio arterial de la pared <b>ventral de la aorta dorsal</b> forman cúmulos intraaórticos y, por transición endotelio-hematopoyética, CMHem. Son escasas (del orden de una CMHem trasplantable por embrión). Pasan por la placenta y el saco vitelino y colonizan el <b>hígado</b> hacia la <b>semana 6</b> (Carnegie 17); en el <b>segundo trimestre</b> se trasladan a la <b>MO</b>, que las mantiene toda la vida.</> },
  ],
  raton: [
    { k: 'prim', name: '1 · Oleada primitiva', where: 'saco vitelino (islotes sanguíneos)', from: 7.25, to: 9, tail: 12.5, color: '#e6a03c',
      text: <>Empieza hacia <b>E7,25–7,5</b> en los islotes sanguíneos del saco vitelino. Produce sobre todo <b>eritrocitos primitivos</b>: grandes, que circulan <b>nucleados</b> y con <b>Hb embrionaria</b> (en el ratón, se enuclean más tarde, entre E12,5 y E16,5, ya en la sangre). También forma macrófagos y megacariocitos primitivos. No pasa por CMHem: es la fase «vitelina» del capítulo.</> },
    { k: 'emp', name: '2 · Progenitores eritromieloides (EMP)', where: 'endotelio hemogénico del saco vitelino → hígado fetal', from: 8.25, to: 10.5, tail: 16, color: '#d0568f',
      text: <>Desde <b>E8,25</b> surgen del endotelio hemogénico del saco vitelino unos progenitores <b>eritromieloides</b> que <b>no dependen de CMHem</b>. Colonizan el hígado fetal y fabrican allí los primeros eritrocitos <b>anucleados</b> de tipo definitivo, granulocitos y monocitos, mientras las CMHem todavía no están listas. Además originan la mayoría de los <b>macrófagos residentes</b> de los tejidos (microglía, células de Kupffer, de Langerhans, alveolares), que se mantienen toda la vida sin la MO. Poco después aparecen también progenitores linfoides previos a las CMHem.</> },
    { k: 'hsc', name: '3 · CMHem definitivas', where: 'aorta dorsal de la AGM (EHT) → hígado → MO', from: 10.5, to: 11.5, tail: 21, color: '#c4283a',
      text: <>Hacia <b>E10,5–11,5</b>, células del endotelio de la pared <b>ventral de la aorta dorsal</b> (región AGM) se redondean, se sueltan y se convierten en CMHem: la <b>transición endotelio-hematopoyética (EHT)</b>, filmada en tiempo real. Las CMHem colonizan el <b>hígado fetal</b>, donde se expanden; entre E12 y E17 circulan en pequeño número y siembran de forma gradual el <b>bazo</b> y la <b>MO</b>, que las mantiene toda la vida adulta.</> },
  ],
}

const PHASES: Record<Sp, { n: string; a: number; b: number; c: string }[]> = {
  humano: [
    { n: 'Fase vitelina', a: 2.5, b: 8, c: '#e6a03c' },
    { n: 'Fase hepática (sigue →)', a: 5, b: 13, c: '#8d5a3b' },
    { n: 'Medular', a: 11, b: 13, c: '#c4283a' },
  ],
  raton: [
    { n: 'Fase vitelina', a: 7.25, b: 11, c: '#e6a03c' },
    { n: 'Fase hepática (hepatoesplénica)', a: 10, b: 20.5, c: '#8d5a3b' },
    { n: 'Fase medular', a: 17, b: 21, c: '#c4283a' },
  ],
}

const AXIS: Record<Sp, { D0: number; D1: number; ticks: number[]; label: (d: number) => string; birth: number | null }> = {
  humano: { D0: 2, D1: 13, ticks: [2.5, 4, 5, 6, 8, 10, 12], label: (d) => `${String(d).replace('.', ',')} sem`, birth: null },
  raton: { D0: 7, D1: 21, ticks: [7.5, 8.5, 10.5, 12.5, 14.5, 16.5, 18.5], label: (d) => `E${String(d).replace('.', ',')}`, birth: 19.5 },
}

export function EmbryonicWavesDiagram() {
  const [sp, setSp] = useState<Sp>('humano')
  const [sel, setSel] = useState<Wave>('emp')
  const W = 860, H = 330, pl = 210, pr = 24
  const { D0, D1, ticks, label, birth } = AXIS[sp]
  const x = (d: number) => pl + ((d - D0) / (D1 - D0)) * (W - pl - pr)
  const rowY = (i: number) => 48 + i * 62
  const waves = WAVES[sp]
  const w = waves.find((v) => v.k === sel)!
  const icon = sp === 'humano'
    ? { prim: 8.6, emp: [6.2, 7.2], hsc: 9.6 }
    : { prim: 10.6, emp: [12.4, 14.2], hsc: 13.2 }
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={sp === 'humano' ? 'on' : ''} onClick={() => setSp('humano')}>Humano (semanas posconcepción)</button>
          <button className={sp === 'raton' ? 'on' : ''} onClick={() => setSp('raton')}>Ratón (días embrionarios)</button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label={`Oleadas de la hematopoyesis embrionaria (${sp})`}>
        {/* eje temporal */}
        {ticks.map((d) => (
          <g key={d}>
            <line x1={x(d)} x2={x(d)} y1={30} y2={232} stroke="var(--border)" strokeDasharray="3 4" />
            <text x={x(d)} y={22} textAnchor="middle" fontSize={11} className="svg-muted">{label(d)}</text>
          </g>
        ))}
        {birth !== null ? (
          <>
            <line x1={x(birth)} x2={x(birth)} y1={26} y2={300} stroke="var(--text-2)" strokeWidth={1.5} />
            <text x={x(birth) + 4} y={40} fontSize={11} fontWeight={700} className="svg-text">nacimiento</text>
          </>
        ) : (
          <text x={W - pr} y={40} textAnchor="end" fontSize={11} fontWeight={700} className="svg-text">nacimiento: sem 38 →</text>
        )}
        {/* oleadas */}
        {waves.map((v, i) => {
          const y = rowY(i)
          const on = sel === v.k
          return (
            <g key={v.k} onMouseEnter={() => setSel(v.k)} onClick={() => setSel(v.k)} style={{ cursor: 'pointer' }} opacity={on ? 1 : 0.55}>
              <text x={12} y={y + 4} fontSize={13} fontWeight={800} className="svg-text">{v.name}</text>
              <text x={12} y={y + 20} fontSize={10.5} className="svg-muted">{v.where.length > 34 ? v.where.slice(0, 33) + '…' : v.where}</text>
              {/* emergencia (barra sólida) + persistencia de la progenie (barra tenue) */}
              <rect x={x(v.from)} y={y - 9} width={x(v.tail) - x(v.from)} height={18} rx={9} fill={v.color} opacity={0.25} />
              <rect x={x(v.from)} y={y - 9} width={x(v.to) - x(v.from)} height={18} rx={9} fill={v.color} stroke={on ? 'var(--text)' : 'none'} strokeWidth={1.5} />
              {v.k === 'hsc' && <path d={`M ${x(D1) - 2} ${y - 9} l 10 9 l -10 9 z`} fill={v.color} opacity={0.5} />}
            </g>
          )
        })}
        {/* iconos de productos */}
        <CellGlyph spec={{ cyto: 0.85, nucleus: { shape: 'round', r: 0.4, density: 0.8 } }} cx={x(icon.prim)} cy={rowY(0)} r={10} seed={1} />
        <CellGlyph spec={sp === 'humano' ? CELLS.macrofago.spec : CELLS.eritrocito.spec} cx={x(icon.emp[0])} cy={rowY(1)} r={sp === 'humano' ? 11 : 9} seed={2} />
        {sp === 'raton' && <CellGlyph spec={CELLS.macrofago.spec} cx={x(icon.emp[1])} cy={rowY(1)} r={11} seed={3} />}
        <CellGlyph spec={CELLS.cmhem.spec} cx={x(icon.hsc)} cy={rowY(2)} r={10} seed={4} />
        {/* fases del capítulo */}
        <text x={12} y={262} fontSize={12} fontWeight={800} className="svg-text">Fases del capítulo</text>
        <text x={12} y={278} fontSize={10.5} className="svg-muted">(según el órgano protagonista)</text>
        {PHASES[sp].map((p, i) => (
          <g key={p.n}>
            <rect x={x(p.a)} y={252 + i * 16} width={x(p.b) - x(p.a)} height={13} rx={6} fill={p.c} opacity={0.8} />
            <text x={x(p.a) + 6} y={262 + i * 16} fontSize={10.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.45)" strokeWidth={3} paintOrder="stroke">{p.n}</text>
          </g>
        ))}
      </svg>
      <div className="stepper" style={{ marginTop: 4 }}>
        {waves.map((v) => <button key={v.k} className={sel === v.k ? 'on' : ''} onClick={() => setSel(v.k)}>{v.name}</button>)}
      </div>
      <div className="card" style={{ marginTop: 8, borderLeft: `4px solid ${w.color}`, minHeight: 110 }}>
        <h4>{w.name} · <span className="muted" style={{ fontWeight: 500 }}>{w.where}</span></h4>
        <p>{w.text}</p>
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>
        {sp === 'humano'
          ? <>Esquema propio con semanas <b>posconcepción</b> del embrión humano (súmale 2 para semanas de gestación). Solo se muestran las primeras 13 semanas: la gestación dura unas 38. Barra sólida: cuándo aparece cada oleada; barra tenue: cuánto persiste su producción.</>
          : <>Esquema propio con días del <b>ratón</b> (gestación ≈ 19–20 días). Barra sólida: cuándo aparece cada oleada; barra tenue: cuánto persiste su producción. Los límites son aproximados y las oleadas se solapan.</>}
      </p>
    </div>
  )
}
