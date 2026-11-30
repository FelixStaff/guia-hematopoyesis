// Grupos sanguíneos (módulo 18): tipos de antígeno, biosíntesis ABO/H, ejercicio de azúcares y calculadora de herencia.
// Fuentes: Dean 2005 (Blood Groups and Red Cell Antigens, caps. 2 y 5), Dean 2012/2015 (Medical Genetics Summaries: ABO),
// StatPearls (ABO Blood Group System), OpenStax A&P 2e §18.6. Símbolos de los azúcares según la convención SNFG.

import { useMemo, useState } from 'react'

/* ───────────────────────── Azúcares (símbolos SNFG) ───────────────────────── */

export type SugarKind = 'Glc' | 'Gal' | 'GlcNAc' | 'GalNAc' | 'Fuc'

export const SUGARS: Record<SugarKind, { fill: string; shape: 'circle' | 'square' | 'triangle'; name: string; abbr: string }> = {
  GlcNAc: { fill: '#0072BC', shape: 'square', name: 'N-acetilglucosamina', abbr: 'GlcNAc' },
  Gal: { fill: '#FFD400', shape: 'circle', name: 'Galactosa', abbr: 'Gal' },
  Fuc: { fill: '#ED1C24', shape: 'triangle', name: 'Fucosa', abbr: 'Fuc' },
  Glc: { fill: '#0072BC', shape: 'circle', name: 'Glucosa', abbr: 'Glc' },
  GalNAc: { fill: '#FFD400', shape: 'square', name: 'N-acetilgalactosamina', abbr: 'GalNAc' },
}

export function Sugar({ kind, x, y, s = 16 }: { kind: SugarKind; x: number; y: number; s?: number }) {
  const g = SUGARS[kind]
  const common = { fill: g.fill, stroke: '#1d1d1d', strokeWidth: 1.4 }
  if (g.shape === 'circle') return <circle cx={x} cy={y} r={s / 2} {...common} />
  if (g.shape === 'square') return <rect x={x - s / 2} y={y - s / 2} width={s} height={s} {...common} />
  const h = s * 0.95
  return <polygon points={`${x},${y - h / 2} ${x + s / 2},${y + h / 2} ${x - s / 2},${y + h / 2}`} {...common} />
}

/** Icono SNFG pequeño en HTML (para leyendas y botones). */
export function SugarIcon({ kind, size = 16 }: { kind: SugarKind; size?: number }) {
  return (
    <svg width={size + 4} height={size + 4} viewBox={`0 0 ${size + 4} ${size + 4}`} style={{ display: 'inline-block', verticalAlign: -4 }} aria-hidden>
      <Sugar kind={kind} x={(size + 4) / 2} y={(size + 4) / 2} s={size} />
    </svg>
  )
}

type ChainEnd = 'prec' | 'H' | 'A' | 'B'

/** Cadena glucídica vertical anclada en (x, y): GlcNAc → Gal (+ Fuc α1-2) (+ GalNAc o Gal α1-3). */
function GlycanChain({ x, y, end, s = 16, links = false }: { x: number; y: number; end: ChainEnd; s?: number; links?: boolean }) {
  const glcY = y - 10 - s / 2
  const galY = glcY - 1.7 * s
  const topY = galY - 1.7 * s
  const fucX = x - 1.6 * s
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={glcY} stroke="var(--text-2)" strokeWidth={1.6} />
      <line x1={x} y1={glcY} x2={x} y2={galY} stroke="var(--text-2)" strokeWidth={1.6} />
      {end !== 'prec' && <line x1={x} y1={galY} x2={fucX} y2={galY} stroke="var(--text-2)" strokeWidth={1.6} />}
      {(end === 'A' || end === 'B') && <line x1={x} y1={galY} x2={x} y2={topY} stroke="var(--text-2)" strokeWidth={1.6} />}
      <Sugar kind="GlcNAc" x={x} y={glcY} s={s} />
      <Sugar kind="Gal" x={x} y={galY} s={s} />
      {end !== 'prec' && <Sugar kind="Fuc" x={fucX} y={galY} s={s} />}
      {end === 'A' && <Sugar kind="GalNAc" x={x} y={topY} s={s} />}
      {end === 'B' && <Sugar kind="Gal" x={x} y={topY} s={s} />}
      {links && end !== 'prec' && <text x={fucX + s * 0.8} y={galY - s * 0.55} fontSize={11} className="svg-muted" textAnchor="middle">α1-2</text>}
      {links && (end === 'A' || end === 'B') && <text x={x + s * 0.95} y={(galY + topY) / 2 + 4} fontSize={11} className="svg-muted">α1-3</text>}
      {links && <text x={x + s * 0.95} y={(glcY + galY) / 2 + 4} fontSize={11} className="svg-muted">β1-4</text>}
    </g>
  )
}

/* ───────────────────── 1. Antígenos de carbohidrato frente a proteicos ───────────────────── */

export function AntigenTypes() {
  const [focus, setFocus] = useState<'ambos' | 'carb' | 'prot'>('ambos')
  const W = 900, H = 330, memTop = 200, memBot = 236
  const opC = focus === 'prot' ? 0.25 : 1
  const opP = focus === 'carb' ? 0.25 : 1
  // RhD: 12 segmentos transmembrana (zigzag)
  const tm = Array.from({ length: 12 }, (_, i) => 560 + i * 22)
  let rhPath = `M ${tm[0] - 16} ${memBot + 22}`
  tm.forEach((x, i) => {
    const up = i % 2 === 0
    rhPath += ` L ${x} ${up ? memBot + 8 : memTop - 8} L ${x + 8} ${up ? memTop - 8 : memBot + 8}`
    if (i < 11) rhPath += ` Q ${x + 15} ${up ? memTop - 26 : memBot + 26} ${x + 22} ${up ? memTop - 8 : memBot + 8}`
  })
  rhPath += ` L ${tm[11] + 26} ${memBot + 24}`
  const explain = {
    ambos: 'Un antígeno de grupo sanguíneo es cualquier variante hereditaria de la superficie del eritrocito que el sistema inmunitario de otra persona puede reconocer. Hay dos naturalezas químicas, y eso cambia cómo se heredan y qué hace el gen.',
    carb: 'Antígenos de carbohidrato (ABO, H, Lewis, P1PK, I…): el gen NO codifica el antígeno, sino una ENZIMA (una glicosiltransferasa) que añade un azúcar concreto al final de una cadena ya existente. El antígeno es el producto de la enzima. Están en glucolípidos y en glucoproteínas (p. ej., la banda 3) y también en muchos otros tejidos y secreciones: son «antígenos histo-sanguíneos».',
    prot: 'Antígenos proteicos (Rh, Kell, Duffy, Kidd, MNS…): el gen codifica la propia proteína de membrana y el antígeno es una diferencia de secuencia (uno o varios aminoácidos) en sus asas extracelulares. La RhD, por ejemplo, cruza la membrana 12 veces. Estas proteínas tienen funciones propias: transportadores, receptores, enzimas o anclajes del citoesqueleto.',
  }
  return (
    <div>
      <div className="seg" style={{ marginBottom: 10 }}>
        <button className={focus === 'ambos' ? 'on' : ''} onClick={() => setFocus('ambos')}>Ambos</button>
        <button className={focus === 'carb' ? 'on' : ''} onClick={() => setFocus('carb')}>Carbohidratos</button>
        <button className={focus === 'prot' ? 'on' : ''} onClick={() => setFocus('prot')}>Proteínas</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Membrana del eritrocito con antígenos de carbohidrato y proteicos">
        {/* membrana */}
        <rect x={10} y={memTop} width={W - 20} height={memBot - memTop} fill="var(--bg-sunken)" />
        {Array.from({ length: 44 }, (_, i) => (
          <g key={i}>
            <circle cx={22 + i * 20} cy={memTop} r={5} fill="var(--border-strong)" />
            <circle cx={22 + i * 20} cy={memBot} r={5} fill="var(--border-strong)" />
          </g>
        ))}
        <text x={W - 18} y={memBot + 78} fontSize={12} textAnchor="end" className="svg-muted">↓ citoplasma (espectrina, anquirina…)</text>
        <text x={W - 18} y={72} fontSize={12} textAnchor="end" className="svg-muted">↑ exterior (plasma)</text>

        {/* carbohidratos */}
        <g opacity={opC} style={{ transition: 'opacity .35s' }}>
          <text x={150} y={24} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">Carbohidratos</text>
          <text x={150} y={42} textAnchor="middle" fontSize={12} className="svg-muted">gen → enzima → azúcar terminal</text>
          {/* glucolípido */}
          <line x1={80} y1={memTop + 4} x2={80} y2={memTop - 4} stroke="var(--text-2)" strokeWidth={3} />
          <GlycanChain x={80} y={memTop - 4} end="A" s={16} />
          <text x={80} y={memTop + 52} textAnchor="middle" fontSize={11.5} className="svg-muted">glucolípido</text>
          {/* glucoproteína (banda 3) */}
          <rect x={170} y={memTop - 22} width={44} height={memBot - memTop + 40} rx={14} fill="var(--info-soft)" stroke="var(--info)" strokeWidth={1.6} />
          <text x={192} y={memBot + 4} textAnchor="middle" fontSize={10.5} fill="var(--info)" fontWeight={700}>banda 3</text>
          <GlycanChain x={204} y={memTop - 22} end="B" s={16} />
          <GlycanChain x={250} y={memTop - 4} end="H" s={16} />
          <text x={204} y={memBot + 52} textAnchor="middle" fontSize={11.5} className="svg-muted">glucoproteínas y glucolípidos</text>
        </g>

        {/* proteínas */}
        <g opacity={opP} style={{ transition: 'opacity .35s' }}>
          <text x={690} y={24} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">Proteínas</text>
          <text x={690} y={42} textAnchor="middle" fontSize={12} className="svg-muted">gen → la propia proteína (el antígeno es su secuencia)</text>
          <path d={rhPath} fill="none" stroke="var(--l-ery)" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
          <text x={690} y={memTop - 44} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--l-ery)">RhD: 12 segmentos transmembrana</text>
          {[0, 2, 4].map((k) => (
            <circle key={k} cx={tm[k * 2 + 1] + 4} cy={memTop - 26} r={5} fill="#fff" stroke="var(--l-ery)" strokeWidth={2} />
          ))}
          <text x={690} y={memTop - 64} textAnchor="middle" fontSize={11.5} className="svg-muted">○ = aminoácidos de las asas externas que forman los epítopos de D</text>
          <text x={690} y={memBot + 52} textAnchor="middle" fontSize={11.5} className="svg-muted">N- y C-terminal en el citoplasma; forma complejo con RhAG</text>
          {/* glucoforina A (MNS) */}
          <rect x={440} y={memTop - 6} width={14} height={memBot - memTop + 14} rx={5} fill="var(--l-meg)" opacity={0.85} />
          <path d={`M 447 ${memTop - 6} C 440 ${memTop - 40}, 458 ${memTop - 70}, 447 ${memTop - 104}`} stroke="var(--l-meg)" strokeWidth={5} fill="none" strokeLinecap="round" />
          <text x={447} y={memTop - 114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--l-meg)">glucoforina A (MNS)</text>
        </g>
      </svg>
      <div className="btn-row small" style={{ gap: 14, marginTop: 4 }}>
        {(['GlcNAc', 'Gal', 'Fuc', 'GalNAc'] as SugarKind[]).map((k) => (
          <span key={k}><SugarIcon kind={k} size={13} /> {SUGARS[k].name}</span>
        ))}
      </div>
      <p className="small" style={{ marginTop: 8, minHeight: 70 }}>{explain[focus]}</p>
    </div>
  )
}

/* ───────────────────── 2. Biosíntesis de H, A y B ───────────────────── */

type Allele = 'A' | 'B' | 'O'

function phenotypeOf(a1: Allele, a2: Allele): 'O' | 'A' | 'B' | 'AB' {
  const hasA = a1 === 'A' || a2 === 'A'
  const hasB = a1 === 'B' || a2 === 'B'
  return hasA && hasB ? 'AB' : hasA ? 'A' : hasB ? 'B' : 'O'
}

export function AboBiosynthesis() {
  const [a1, setA1] = useState<Allele>('A')
  const [a2, setA2] = useState<Allele>('O')
  const [fut1, setFut1] = useState(true)
  const ph = phenotypeOf(a1, a2)
  const hasA = ph === 'A' || ph === 'AB'
  const hasB = ph === 'B' || ph === 'AB'
  const label = !fut1 ? 'Bombay (Oh)' : ph
  const antibodies = !fut1 ? 'anti-A, anti-B y anti-H' : ph === 'O' ? 'anti-A y anti-B' : ph === 'A' ? 'anti-B' : ph === 'B' ? 'anti-A' : 'ninguno'
  const presets: { t: string; a: [Allele, Allele]; f: boolean }[] = [
    { t: 'O (OO)', a: ['O', 'O'], f: true },
    { t: 'A (AO)', a: ['A', 'O'], f: true },
    { t: 'B (BB)', a: ['B', 'B'], f: true },
    { t: 'AB', a: ['A', 'B'], f: true },
    { t: 'Bombay (A/O, hh)', a: ['A', 'O'], f: false },
  ]
  // superficie: 12 cadenas
  const surface: ChainEnd[] = Array.from({ length: 12 }, (_, i) => {
    if (!fut1) return 'prec'
    if (ph === 'O') return 'H'
    if (i % 6 === 5) return 'H' // queda algo de H sin convertir
    if (ph === 'AB') return i % 2 === 0 ? 'A' : 'B'
    return ph === 'A' ? 'A' : 'B'
  })
  const W = 900, H = 420
  const enzyme = (x: number, title: string, sub: string, ok: boolean) => (
    <g>
      <rect x={x} y={92} width={150} height={52} rx={10} fill="var(--bg-elev)" stroke={ok ? 'var(--ok)' : 'var(--bad)'} strokeWidth={2.2} strokeDasharray={ok ? undefined : '6 4'} />
      <text x={x + 75} y={113} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">{title}</text>
      <text x={x + 75} y={132} textAnchor="middle" fontSize={11.5} className="svg-muted">{sub}</text>
      <line x1={x - 32} y1={170} x2={x + 182} y2={170} stroke={ok ? 'var(--ok)' : 'var(--text-3)'} strokeWidth={2.6} markerEnd="url(#bg-arr)" opacity={ok ? 1 : 0.5} />
      {!ok && (
        <g>
          <circle cx={x + 75} cy={170} r={12} fill="var(--bad-soft)" stroke="var(--bad)" strokeWidth={2} />
          <text x={x + 75} y={175} textAnchor="middle" fontSize={14} fontWeight={800} fill="var(--bad)">✕</text>
        </g>
      )}
    </g>
  )
  const step2Sub = hasA && hasB ? 'transferasas A y B' : hasA ? 'transferasa A' : hasB ? 'transferasa B' : 'alelos O: sin enzima activa'
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        {presets.map((p) => (
          <button key={p.t} className={`btn sm ${a1 === p.a[0] && a2 === p.a[1] && fut1 === p.f ? 'on' : ''}`} onClick={() => { setA1(p.a[0]); setA2(p.a[1]); setFut1(p.f) }}>{p.t}</button>
        ))}
      </div>
      <div className="btn-row small" style={{ marginBottom: 6, gap: 14 }}>
        <label>Alelo ABO materno&nbsp;
          <select value={a1} onChange={(e) => setA1(e.target.value as Allele)}>{(['A', 'B', 'O'] as Allele[]).map((x) => <option key={x}>{x}</option>)}</select>
        </label>
        <label>Alelo ABO paterno&nbsp;
          <select value={a2} onChange={(e) => setA2(e.target.value as Allele)}>{(['A', 'B', 'O'] as Allele[]).map((x) => <option key={x}>{x}</option>)}</select>
        </label>
        <label className="check"><input type="checkbox" checked={fut1} onChange={(e) => setFut1(e.target.checked)} /> FUT1 funcional (al menos un alelo <i>H</i>)</label>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Biosíntesis de los antígenos H, A y B">
        <defs>
          <marker id="bg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
          </marker>
        </defs>
        <text x={110} y={24} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">1 · Precursor</text>
        <text x={110} y={41} textAnchor="middle" fontSize={11.5} className="svg-muted">cadena tipo 2: Gal-β1-4-GlcNAc-…</text>
        <text x={450} y={24} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">2 · Antígeno H</text>
        <text x={450} y={41} textAnchor="middle" fontSize={11.5} className="svg-muted">+ fucosa (sustrato obligatorio de A y B)</text>
        <text x={790} y={24} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">3 · Antígeno A / B</text>
        <text x={790} y={41} textAnchor="middle" fontSize={11.5} className="svg-muted">+ un azúcar más sobre la galactosa</text>

        <GlycanChain x={110} y={226} end="prec" s={24} links />
        {enzyme(205, 'FUT1 (gen H)', '+ Fuc α1-2', fut1)}
        <g opacity={fut1 ? 1 : 0.25} style={{ transition: 'opacity .35s' }}>
          <GlycanChain x={466} y={226} end="H" s={24} links />
        </g>
        {enzyme(565, 'Gen ABO (9q34)', step2Sub, fut1 && (hasA || hasB))}
        <g opacity={fut1 ? 1 : 0.25} style={{ transition: 'opacity .35s' }}>
          {fut1 && hasA && hasB ? (
            <>
              <GlycanChain x={790} y={226} end="A" s={20} />
              <GlycanChain x={868} y={226} end="B" s={20} />
              <text x={790} y={246} textAnchor="middle" fontSize={12} fontWeight={700} className="svg-text">A</text>
              <text x={868} y={246} textAnchor="middle" fontSize={12} fontWeight={700} className="svg-text">B</text>
            </>
          ) : fut1 && (hasA || hasB) ? (
            <>
              <GlycanChain x={806} y={226} end={hasA ? 'A' : 'B'} s={24} links />
              <text x={806} y={248} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-text">{hasA ? 'A: + GalNAc' : 'B: + Gal'}</text>
            </>
          ) : (
            <>
              <GlycanChain x={806} y={226} end={fut1 ? 'H' : 'prec'} s={24} />
              <text x={790} y={248} textAnchor="middle" fontSize={12.5} fontWeight={700} className="svg-text">{fut1 ? 'sin cambio: queda H (grupo O)' : 'sin H no hay sustrato'}</text>
            </>
          )}
        </g>

        {/* superficie del eritrocito */}
        <text x={20} y={286} fontSize={13} fontWeight={700} className="svg-text">Superficie de un eritrocito con este genotipo</text>
        <rect x={20} y={392} width={W - 40} height={14} rx={4} fill="var(--l-ery)" opacity={0.75} />
        {surface.map((e, i) => (
          <GlycanChain key={i} x={96 + i * 64} y={392} end={e} s={13} />
        ))}
      </svg>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <div className="card">
          <h4>Fenotipo: <span style={{ color: 'var(--accent)' }}>{label}</span></h4>
          <p>Genotipo ABO <b>{a1}{a2}</b>{!fut1 && <> · FUT1 <b>hh</b></>}. {fut1 && ph === 'AB' && 'Los dos alelos se expresan a la vez: herencia codominante.'}
            {fut1 && (ph === 'A' || ph === 'B') && (a1 === 'O' || a2 === 'O') && ' El alelo O no fabrica nada, así que el otro alelo «manda»: O es recesivo.'}
            {!fut1 && ' Aunque tenga alelos A o B, no hay antígeno H sobre el que trabajar: los eritrocitos se tipifican como O.'}</p>
        </div>
        <div className="card">
          <h4>Anticuerpos naturales esperados en el plasma</h4>
          <p><b>{antibodies}</b>. {!fut1 ? 'El anti-H reacciona incluso con eritrocitos O (que son los más ricos en H): solo puede recibir sangre Bombay.' : 'Son contra los antígenos A/B que la persona NO tiene.'}</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────── 3. Ejercicio: relaciona cada azúcar con su grupo ───────────────────── */

const MATCH_ORDER: SugarKind[] = ['GlcNAc', 'Gal', 'Fuc', 'Glc', 'GalNAc']
const MATCH_ANSWER: Record<'A' | 'B' | 'O', SugarKind> = { A: 'GalNAc', B: 'Gal', O: 'Fuc' }

export function SugarMatch() {
  const [pick, setPick] = useState<Record<'A' | 'B' | 'O', SugarKind | null>>({ A: null, B: null, O: null })
  const [checked, setChecked] = useState(false)
  const groups: ('A' | 'B' | 'O')[] = ['A', 'B', 'O']
  const allPicked = groups.every((g) => pick[g])
  const score = groups.filter((g) => pick[g] === MATCH_ANSWER[g]).length
  return (
    <div>
      <p className="small" style={{ marginTop: 0 }}>
        ¿Qué azúcar se añade al precursor para obtener cada grupo? Elige uno por fila (hay dos distractores) y pulsa «Comprobar».
      </p>
      {groups.map((g) => {
        const ok = pick[g] === MATCH_ANSWER[g]
        return (
          <div key={g} style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', margin: '8px 0' }}>
            <b style={{ width: 70 }}>Grupo {g}</b>
            {MATCH_ORDER.map((k) => (
              <button key={k} className={`btn sm ${pick[g] === k ? 'on' : ''}`} onClick={() => { setPick({ ...pick, [g]: k }); setChecked(false) }}>
                <SugarIcon kind={k} size={12} /> {SUGARS[k].name}
              </button>
            ))}
            {checked && pick[g] && <span style={{ fontWeight: 700, color: ok ? 'var(--ok)' : 'var(--bad)' }}>{ok ? '✓' : '✗'}</span>}
          </div>
        )
      })}
      <div className="btn-row" style={{ marginTop: 10 }}>
        <button className="btn primary sm" disabled={!allPicked} onClick={() => setChecked(true)}>Comprobar</button>
        <button className="btn sm" onClick={() => { setPick({ A: null, B: null, O: null }); setChecked(false) }}>Reiniciar</button>
        {checked && <span className="small"><b>{score}/3</b> correctas</span>}
      </div>
      {checked && (
        <div className="small" style={{ marginTop: 10 }}>
          <p style={{ margin: '4px 0' }}><b>A</b> → <SugarIcon kind="GalNAc" size={12} /> N-acetilgalactosamina (α1-3), añadida por la transferasa A sobre el antígeno H.</p>
          <p style={{ margin: '4px 0' }}><b>B</b> → <SugarIcon kind="Gal" size={12} /> galactosa (α1-3), añadida por la transferasa B. Ojo: el precursor ya tiene otra galactosa (la del disacárido de base); la que define B es la <i>terminal</i>.</p>
          <p style={{ margin: '4px 0' }}><b>O</b> → <SugarIcon kind="Fuc" size={12} /> fucosa (α1-2), que forma el antígeno H. En el grupo O no se añade nada más: el H queda «desnudo». Los grupos A y B también llevan esa fucosa debajo.</p>
          <p style={{ margin: '4px 0' }} className="muted">Distractores: la <b>N-acetilglucosamina</b> forma parte del precursor (no define grupo) y la <b>glucosa</b> está en el núcleo de los glucolípidos (lactosilceramida), pero ninguna transferasa ABO la añade.</p>
        </div>
      )}
    </div>
  )
}

/* ───────────────────── 4. Calculadora de herencia ABO (y Rh) ───────────────────── */

const GENOS = ['AA', 'AO', 'BB', 'BO', 'AB', 'OO'] as const
type Geno = (typeof GENOS)[number]
const RH_GENOS = ['DD', 'Dd', 'dd'] as const
type RhGeno = (typeof RH_GENOS)[number]
const PH_COLOR: Record<string, string> = { A: 'var(--info)', B: 'var(--l-gran)', AB: 'var(--l-meg)', O: 'var(--text-3)' }

export function AboInheritance() {
  const [p1, setP1] = useState<Geno>('AO')
  const [p2, setP2] = useState<Geno>('BO')
  const [withRh, setWithRh] = useState(false)
  const [r1, setR1] = useState<RhGeno>('Dd')
  const [r2, setR2] = useState<RhGeno>('Dd')

  const grid = useMemo(() => {
    const g1 = p1.split('') as Allele[]
    const g2 = p2.split('') as Allele[]
    return g1.map((a) => g2.map((b) => ({ a, b, ph: phenotypeOf(a, b) })))
  }, [p1, p2])
  const rhGrid = useMemo(() => r1.split('').map((a) => r2.split('').map((b) => ({ a, b, pos: a === 'D' || b === 'D' }))), [r1, r2])

  const probs = useMemo(() => {
    const abo: Record<string, number> = { O: 0, A: 0, B: 0, AB: 0 }
    grid.flat().forEach((c) => { abo[c.ph] += 0.25 })
    if (!withRh) return Object.entries(abo).map(([k, v]) => ({ k, v, ph: k }))
    const pPos = rhGrid.flat().filter((c) => c.pos).length / 4
    return Object.entries(abo).flatMap(([k, v]) => [
      { k: `${k}⁺`, v: v * pPos, ph: k },
      { k: `${k}⁻`, v: v * (1 - pPos), ph: k },
    ])
  }, [grid, rhGrid, withRh])

  const phLabel = (g: Geno) => phenotypeOf(g[0] as Allele, g[1] as Allele)
  const cell = (txt: string, ph: string, sub?: string) => (
    <div style={{ border: `2px solid ${PH_COLOR[ph]}`, borderRadius: 8, padding: '6px 4px', textAlign: 'center', background: 'var(--bg-elev)' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{txt}</div>
      {sub && <div className="small" style={{ color: PH_COLOR[ph], fontWeight: 700 }}>{sub}</div>}
    </div>
  )

  return (
    <div>
      <div className="btn-row small" style={{ gap: 16, marginBottom: 10 }}>
        <label>Madre&nbsp;
          <select value={p1} onChange={(e) => setP1(e.target.value as Geno)}>{GENOS.map((g) => <option key={g} value={g}>{g} (grupo {phLabel(g)})</option>)}</select>
        </label>
        <label>Padre&nbsp;
          <select value={p2} onChange={(e) => setP2(e.target.value as Geno)}>{GENOS.map((g) => <option key={g} value={g}>{g} (grupo {phLabel(g)})</option>)}</select>
        </label>
        <label className="check"><input type="checkbox" checked={withRh} onChange={(e) => setWithRh(e.target.checked)} /> Incluir Rh (D/d)</label>
        {withRh && (
          <>
            <label>Rh madre&nbsp;<select value={r1} onChange={(e) => setR1(e.target.value as RhGeno)}>{RH_GENOS.map((g) => <option key={g} value={g}>{g} ({g === 'dd' ? 'Rh⁻' : 'Rh⁺'})</option>)}</select></label>
            <label>Rh padre&nbsp;<select value={r2} onChange={(e) => setR2(e.target.value as RhGeno)}>{RH_GENOS.map((g) => <option key={g} value={g}>{g} ({g === 'dd' ? 'Rh⁻' : 'Rh⁺'})</option>)}</select></label>
          </>
        )}
      </div>
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div>
          <div className="small muted" style={{ marginBottom: 6 }}>Cuadro de Punnett ABO: gametos de la madre (filas) × del padre (columnas)</div>
          <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr 1fr', gap: 6 }}>
            <div />
            {grid[0].map((c, j) => <div key={j} style={{ textAlign: 'center', fontWeight: 700 }}>♂ {c.b}</div>)}
            {grid.map((row, i) => (
              <div key={i} style={{ display: 'contents' }}>
                <div style={{ alignSelf: 'center', fontWeight: 700 }}>♀ {row[0].a}</div>
                {row.map((c, j) => <div key={j}>{cell(`${c.a}${c.b}`, c.ph, `grupo ${c.ph}`)}</div>)}
              </div>
            ))}
          </div>
          {withRh && (
            <>
              <div className="small muted" style={{ margin: '12px 0 6px' }}>Cuadro de Punnett Rh (gen independiente, en el cromosoma 1)</div>
              <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr 1fr', gap: 6 }}>
                <div />
                {rhGrid[0].map((c, j) => <div key={j} style={{ textAlign: 'center', fontWeight: 700 }}>♂ {c.b}</div>)}
                {rhGrid.map((row, i) => (
                  <div key={i} style={{ display: 'contents' }}>
                    <div style={{ alignSelf: 'center', fontWeight: 700 }}>♀ {row[0].a}</div>
                    {row.map((c, j) => <div key={j}>{cell(`${c.a}${c.b}`, c.pos ? 'A' : 'O', c.pos ? 'Rh⁺' : 'Rh⁻')}</div>)}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div>
          <div className="small muted" style={{ marginBottom: 6 }}>Probabilidad del grupo de cada hijo</div>
          {probs.map((p) => (
            <div key={p.k} style={{ display: 'grid', gridTemplateColumns: '44px 1fr 56px', gap: 8, alignItems: 'center', margin: '5px 0' }}>
              <b>{p.k}</b>
              <div style={{ background: 'var(--bg-sunken)', borderRadius: 6, height: 16, overflow: 'hidden' }}>
                <div style={{ width: `${p.v * 100}%`, height: '100%', background: PH_COLOR[p.ph], opacity: p.k.endsWith('⁻') ? 0.55 : 1, transition: 'width .35s' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', textAlign: 'right' }}>{(p.v * 100).toFixed(p.v * 100 % 1 ? 2 : 0)} %</span>
            </div>
          ))}
          <p className="small muted" style={{ marginTop: 10 }}>
            Cada progenitor aporta uno de sus dos alelos con probabilidad ½. Los 4 hijos posibles son el producto cartesiano {'{'}{p1[0]}, {p1[1]}{'}'} × {'{'}{p2[0]}, {p2[1]}{'}'}, cada uno con probabilidad ¼.
            {withRh && ' Como ABO y Rh se heredan de forma independiente, las probabilidades se multiplican.'}
          </p>
        </div>
      </div>
    </div>
  )
}
