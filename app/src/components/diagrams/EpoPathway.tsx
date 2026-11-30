// Circuito molecular de la EPO como «pipeline»: sensor de O₂ (PHD) → HIF-2α → gen de la EPO → EPO-R/JAK2-STAT5 → supervivencia de la UFC-E.
// Fuentes: Haase 2013 (Blood Rev), Souma et al. 2015 (Front Physiol), Barminko et al. 2016 (Dev Comp Immunol).

import { useState } from 'react'

type Mode = 'normoxia' | 'hipoxia' | 'farmaco'

interface Box { id: string; x: number; y: number; w: number; label: string; sub: string; c: string }

const BOXES: Box[] = [
  { id: 'hif', x: 24, y: 112, w: 160, label: 'HIF-2α', sub: 'se sintetiza sin parar', c: 'var(--info)' },
  { id: 'phd', x: 232, y: 58, w: 170, label: 'PHD1–3 (sensor)', sub: 'necesitan O₂, Fe²⁺ y 2-OG', c: 'var(--info)' },
  { id: 'vhl', x: 450, y: 58, w: 190, label: 'HIF-2α–OH + VHL', sub: 'marcado con ubiquitina', c: 'var(--text-2)' },
  { id: 'prot', x: 690, y: 58, w: 190, label: 'Proteasoma', sub: 'HIF-2α destruido', c: 'var(--text-2)' },
  { id: 'stab', x: 232, y: 168, w: 170, label: 'HIF-2α estable', sub: 'se acumula', c: 'var(--warn)' },
  { id: 'nuc', x: 450, y: 168, w: 190, label: 'Núcleo: HIF-2α + HIF-β', sub: 'se une al HRE', c: 'var(--warn)' },
  { id: 'gene', x: 690, y: 168, w: 190, label: 'Gen EPO → ARNm', sub: 'más células REP «encendidas»', c: 'var(--warn)' },
  { id: 'plasma', x: 690, y: 318, w: 190, label: 'EPO en plasma', sub: 't½ ≈ 4–8 h · hasta ×1000', c: 'var(--warn)' },
  { id: 'epor', x: 466, y: 318, w: 180, label: 'EPO-R', sub: 'en UFC-E y eritroblastos', c: 'var(--l-ery)' },
  { id: 'jak', x: 252, y: 318, w: 170, label: 'JAK2 → STAT5', sub: '+ PI3K/AKT, MAPK', c: 'var(--l-ery)' },
  { id: 'bcl', x: 24, y: 318, w: 184, label: 'BCL-XL ↑', sub: 'la UFC-E no muere', c: 'var(--l-ery)' },
]

const H = 54

function on(mode: Mode, id: string): number {
  const degrade = ['phd', 'vhl', 'prot']
  const signal = ['stab', 'nuc', 'gene', 'plasma', 'epor', 'jak', 'bcl']
  if (id === 'hif') return 1
  if (mode === 'normoxia') return degrade.includes(id) ? 1 : 0.28
  return signal.includes(id) ? 1 : id === 'phd' ? 0.55 : 0.25
}

export function EpoPathway() {
  const [mode, setMode] = useState<Mode>('hipoxia')
  const b = (id: string) => BOXES.find((k) => k.id === id)!
  const W = 910, Hh = 470
  const arrow = (x1: number, y1: number, x2: number, y2: number, op: number, key: string, color = 'var(--text-2)') => (
    <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2.4} markerEnd="url(#ep-arr)" opacity={op} />
  )
  const nOn = (id: string) => on(mode, id)
  const explain: Record<Mode, string> = {
    normoxia: 'Con O₂ suficiente, las prolil-hidroxilasas (PHD) añaden grupos –OH a dos prolinas de HIF-2α. La proteína VHL reconoce esa marca, la etiqueta con ubiquitina y el proteasoma la destruye en minutos. Casi no se transcribe el gen de la EPO: solo queda la secreción basal.',
    hipoxia: 'Sin O₂ suficiente, las PHD (que usan O₂ como sustrato) se frenan. HIF-2α ya no se marca, se acumula, entra al núcleo, se une a HIF-β y activa el gen de la EPO. Se «encienden» más células REP y la EPO plasmática sube. En la médula, la EPO se une a su receptor en las UFC-E y, vía JAK2–STAT5, induce BCL-XL: la célula sobrevive y sigue madurando.',
    farmaco: 'Un inhibidor de PHD (p. ej., el molidustat, aprobado de forma condicional por la FDA en 2023 para gatos con ERC) bloquea el sensor con O₂ normal: el riñón «cree» que hay hipoxia y fabrica su propia EPO. La EPO recombinante y la darbepoetina, en cambio, entran directamente en la etapa «EPO en plasma».',
  }
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <button className={`btn sm ${mode === 'normoxia' ? 'on' : ''}`} onClick={() => setMode('normoxia')}>O₂ normal</button>
        <button className={`btn sm ${mode === 'hipoxia' ? 'on' : ''}`} onClick={() => setMode('hipoxia')}>Hipoxia (anemia, altura)</button>
        <button className={`btn sm ${mode === 'farmaco' ? 'on' : ''}`} onClick={() => setMode('farmaco')}>Inhibidor de PHD / EPO recombinante</button>
      </div>
      <svg viewBox={`0 0 ${W} ${Hh}`} style={{ width: '100%' }} role="img" aria-label="Cascada molecular de la eritropoyetina">
        <defs>
          <marker id="ep-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="var(--text-2)" />
          </marker>
        </defs>
        {/* Bandas: riñón y sangre/médula */}
        <rect x={6} y={30} width={W - 12} height={214} rx={14} fill="none" stroke="var(--border-strong)" strokeDasharray="6 5" />
        <text x={18} y={22} fontSize={14} fontWeight={700} className="svg-text">1 · Riñón: célula REP (fibroblasto intersticial peritubular)</text>
        <rect x={6} y={286} width={W - 12} height={110} rx={14} fill="none" stroke="var(--border-strong)" strokeDasharray="6 5" />
        <text x={18} y={278} fontSize={14} fontWeight={700} className="svg-text">2 · Sangre → médula ósea: progenitor UFC-E</text>

        {/* flechas del riñón */}
        {arrow(b('hif').x + b('hif').w, b('hif').y + 18, b('phd').x - 4, b('phd').y + 34, nOn('phd'), 'a1')}
        {arrow(b('hif').x + b('hif').w, b('hif').y + 38, b('stab').x - 4, b('stab').y + 24, nOn('stab'), 'a2')}
        {arrow(b('phd').x + b('phd').w, 85, b('vhl').x - 4, 85, nOn('vhl'), 'a3')}
        <text x={(b('phd').x + b('phd').w + b('vhl').x) / 2} y={78} fontSize={12} textAnchor="middle" className="svg-muted" opacity={nOn('vhl')}>–OH</text>
        {arrow(b('vhl').x + b('vhl').w, 85, b('prot').x - 4, 85, nOn('prot'), 'a4')}
        {arrow(b('stab').x + b('stab').w, 195, b('nuc').x - 4, 195, nOn('nuc'), 'a5')}
        {arrow(b('nuc').x + b('nuc').w, 195, b('gene').x - 4, 195, nOn('gene'), 'a6')}
        <path d={`M ${b('gene').x + b('gene').w / 2} ${b('gene').y + H} L ${b('plasma').x + b('plasma').w / 2} ${b('plasma').y - 4}`} stroke="var(--text-2)" strokeWidth={2.4} markerEnd="url(#ep-arr)" opacity={nOn('plasma')} />
        <text x={b('gene').x + b('gene').w / 2 + 8} y={268} fontSize={12} className="svg-muted" opacity={nOn('plasma')}>secreción</text>
        {/* flechas de la médula (de derecha a izquierda) */}
        {arrow(b('plasma').x, 345, b('epor').x + b('epor').w + 4, 345, nOn('epor'), 'b1')}
        {arrow(b('epor').x, 345, b('jak').x + b('jak').w + 4, 345, nOn('jak'), 'b2')}
        {arrow(b('jak').x, 345, b('bcl').x + b('bcl').w + 4, 345, nOn('bcl'), 'b3')}

        {BOXES.map((k) => (
          <g key={k.id} opacity={nOn(k.id)} style={{ transition: 'opacity .35s' }}>
            <rect x={k.x} y={k.y} width={k.w} height={H} rx={10} fill="var(--bg-elev)" stroke={k.c} strokeWidth={2.4} />
            <text x={k.x + k.w / 2} y={k.y + 23} textAnchor="middle" fontSize={15} fontWeight={700} className="svg-text">{k.label}</text>
            <text x={k.x + k.w / 2} y={k.y + 42} textAnchor="middle" fontSize={12} className="svg-muted">{k.sub}</text>
          </g>
        ))}

        {/* Sin O₂: cruz sobre el sensor */}
        {mode !== 'normoxia' && (
          <g>
            <circle cx={b('phd').x + b('phd').w - 8} cy={b('phd').y + 6} r={13} fill="var(--bad-soft)" stroke="var(--bad)" strokeWidth={2} />
            <text x={b('phd').x + b('phd').w - 8} y={b('phd').y + 11} textAnchor="middle" fontSize={15} fontWeight={800} fill="var(--bad)">✕</text>
          </g>
        )}
        {/* Fármacos */}
        <g opacity={mode === 'farmaco' ? 1 : 0.35} style={{ transition: 'opacity .35s' }}>
          <rect x={24} y={44} width={176} height={28} rx={14} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={1.8} />
          <text x={112} y={63} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--ok)">inhibidor de PHD</text>
          <line x1={200} y1={58} x2={228} y2={72} stroke="var(--ok)" strokeWidth={2.4} />
          <line x1={224} y1={80} x2={232} y2={64} stroke="var(--ok)" strokeWidth={3} />
          <rect x={690} y={412} width={190} height={28} rx={14} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={1.8} />
          <text x={785} y={431} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--ok)">rHuEPO / darbepoetina</text>
          <line x1={785} y1={412} x2={785} y2={b('plasma').y + H + 4} stroke="var(--ok)" strokeWidth={2.4} markerEnd="url(#ep-arr)" />
        </g>
        <text x={24} y={430} fontSize={12.5} className="svg-muted">→ supervivencia, proliferación y</text>
        <text x={24} y={447} fontSize={12.5} className="svg-muted">maduración: más reticulocitos en 3–4 días</text>
      </svg>
      <p className="small" style={{ marginTop: 8, minHeight: 64 }}>{explain[mode]}</p>
    </div>
  )
}
