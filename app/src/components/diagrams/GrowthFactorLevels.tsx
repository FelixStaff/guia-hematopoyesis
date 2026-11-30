// Módulo 5 (Medicina): factores de crecimiento «tempranos» (multilinaje) frente a «tardíos» (específicos de linaje),
// según la clasificación de los apuntes del curso, con la regla de sinergia de Metcalf (2008): la sinergia fuerte aparece al
// combinar un ligando de receptor tirosina cinasa (SCF, Flt3L) con uno de receptor sin actividad cinasa (IL-3, IL-6, IL-11, TPO, GM-CSF).
// Las dianas son orientativas (esquema propio).

import { useState } from 'react'

interface N { id: string; x: number; y: number; label: string; color: string }
const NODES: N[] = [
  { id: 'hsc', x: 380, y: 34, label: 'HSC', color: 'var(--l-stem)' },
  { id: 'mpp', x: 380, y: 88, label: 'MPP', color: 'var(--l-stem)' },
  { id: 'cmp', x: 330, y: 146, label: 'CMP', color: 'var(--l-gran)' },
  { id: 'clp', x: 650, y: 146, label: 'CLP', color: 'var(--l-lymph)' },
  { id: 'gmp', x: 210, y: 206, label: 'GMP', color: 'var(--l-gran)' },
  { id: 'mep', x: 560, y: 206, label: 'MEP', color: 'var(--l-ery)' },
  { id: 'cfug', x: 50, y: 270, label: 'CFU-G', color: 'var(--l-gran)' },
  { id: 'cfum', x: 140, y: 270, label: 'CFU-M', color: 'var(--l-mono)' },
  { id: 'cfueo', x: 230, y: 270, label: 'CFU-Eo', color: 'var(--acido)' },
  { id: 'cfuba', x: 320, y: 270, label: 'CFU-Ba', color: 'var(--baso)' },
  { id: 'mcp', x: 410, y: 270, label: 'MCP', color: 'var(--l-meg)' },
  { id: 'cfue', x: 520, y: 270, label: 'CFU-E', color: 'var(--l-ery)' },
  { id: 'cfumeg', x: 610, y: 270, label: 'CFU-Meg', color: 'var(--l-meg)' },
  { id: 'neu', x: 50, y: 336, label: 'Neutrófilo', color: 'var(--l-gran)' },
  { id: 'mono', x: 140, y: 336, label: 'Monocito', color: 'var(--l-mono)' },
  { id: 'eos', x: 230, y: 336, label: 'Eosinófilo', color: 'var(--acido)' },
  { id: 'baso', x: 320, y: 336, label: 'Basófilo', color: 'var(--baso)' },
  { id: 'mast', x: 410, y: 336, label: 'Mastocito*', color: 'var(--l-meg)' },
  { id: 'ery', x: 520, y: 336, label: 'Eritrocito', color: 'var(--l-ery)' },
  { id: 'plq', x: 610, y: 336, label: 'Plaquetas', color: 'var(--l-meg)' },
]
const EDGES: [string, string][] = [
  ['hsc', 'mpp'], ['mpp', 'cmp'], ['mpp', 'clp'], ['cmp', 'gmp'], ['cmp', 'mep'],
  ['gmp', 'cfug'], ['gmp', 'cfum'], ['gmp', 'cfueo'], ['gmp', 'cfuba'], ['gmp', 'mcp'], ['mep', 'cfue'], ['mep', 'cfumeg'],
  ['cfug', 'neu'], ['cfum', 'mono'], ['cfueo', 'eos'], ['cfuba', 'baso'], ['mcp', 'mast'], ['cfue', 'ery'], ['cfumeg', 'plq'],
]
const NM = new Map(NODES.map((n) => [n.id, n]))

type Rec = 'RTK' | 'tipo I' | 'IL-1R'
interface F { id: string; name: string; rec: Rec; targets: string[] }
const EARLY: F[] = [
  { id: 'flt3l', name: 'FLT3L', rec: 'RTK', targets: ['hsc', 'mpp', 'clp'] },
  { id: 'scf', name: 'SCF', rec: 'RTK', targets: ['hsc', 'mpp', 'cmp', 'mcp'] },
  { id: 'il3', name: 'IL-3', rec: 'tipo I', targets: ['mpp', 'cmp', 'gmp', 'mep'] },
  { id: 'gmcsf', name: 'GM-CSF', rec: 'tipo I', targets: ['cmp', 'gmp', 'cfug', 'cfum', 'cfueo'] },
  { id: 'il6', name: 'IL-6', rec: 'tipo I', targets: ['hsc', 'mpp', 'cmp'] },
  { id: 'il11', name: 'IL-11', rec: 'tipo I', targets: ['hsc', 'mpp', 'cfumeg'] },
  { id: 'tpo', name: 'TPO', rec: 'tipo I', targets: ['hsc', 'mpp', 'mep', 'cfumeg'] },
  { id: 'il1', name: 'IL-1', rec: 'IL-1R', targets: ['hsc', 'mpp'] },
]
const LATE: { id: string; name: string; from: string; to: string }[] = [
  { id: 'gcsf', name: 'G-CSF', from: 'cfug', to: 'neu' },
  { id: 'mcsf', name: 'M-CSF', from: 'cfum', to: 'mono' },
  { id: 'il5', name: 'IL-5', from: 'cfueo', to: 'eos' },
  { id: 'il3b', name: 'IL-3', from: 'cfuba', to: 'baso' },
  { id: 'scfb', name: 'SCF', from: 'mcp', to: 'mast' },
  { id: 'epo', name: 'EPO', from: 'cfue', to: 'ery' },
  { id: 'tpob', name: 'TPO', from: 'cfumeg', to: 'plq' },
]

export function GrowthFactorLevels() {
  const [mode, setMode] = useState<'temprano' | 'tardio'>('temprano')
  const [early, setEarly] = useState<Set<string>>(new Set(['scf', 'il3']))
  const [late, setLate] = useState('gcsf')
  const toggle = (id: string) => {
    const s = new Set(early)
    if (s.has(id)) s.delete(id)
    else s.add(id)
    setEarly(s)
  }
  const sel = EARLY.filter((f) => early.has(f.id))
  const lit = new Set<string>()
  if (mode === 'temprano') sel.forEach((f) => f.targets.forEach((t) => lit.add(t)))
  else { const l = LATE.find((x) => x.id === late)!; lit.add(l.from); lit.add(l.to) }
  const nRTK = sel.filter((f) => f.rec === 'RTK').length
  const nI = sel.filter((f) => f.rec === 'tipo I').length
  const verdict = sel.length === 0 ? { t: 'Sin factores: los progenitores tempranos no proliferan.', c: 'var(--text-3)', v: 0.05 }
    : sel.length === 1 ? { t: 'Un solo factor temprano: respuesta escasa («solos no hacen mucho»).', c: 'var(--warn)', v: 0.25 }
    : nRTK > 0 && nI > 0 ? { t: 'Ligando de receptor tirosina cinasa + citocina de receptor tipo I: sinergia fuerte.', c: 'var(--ok)', v: 0.92 }
    : { t: 'Varios factores del mismo tipo de receptor: efecto más bien aditivo.', c: 'var(--info)', v: 0.5 }
  const lateF = LATE.find((x) => x.id === late)!

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 8 }}>
        <div className="seg">
          <button className={mode === 'temprano' ? 'on' : ''} onClick={() => setMode('temprano')}>1 · Factores tempranos</button>
          <button className={mode === 'tardio' ? 'on' : ''} onClick={() => setMode('tardio')}>2 · Factores tardíos</button>
        </div>
      </div>
      {mode === 'temprano' ? (
        <div className="btn-row" style={{ marginBottom: 6 }}>
          <span className="small muted">Combina factores (clic para añadir o quitar):</span>
          {EARLY.map((f) => (
            <button key={f.id} className={`btn sm ${early.has(f.id) ? 'on' : ''}`} onClick={() => toggle(f.id)} title={`Receptor: ${f.rec}`}>
              {f.name} <span className="muted" style={{ fontSize: '.72rem' }}>· {f.rec}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="btn-row" style={{ marginBottom: 6 }}>
          <span className="small muted">Elige un factor tardío:</span>
          {LATE.map((f) => <button key={f.id} className={`btn sm ${late === f.id ? 'on' : ''}`} onClick={() => setLate(f.id)}>{f.name}</button>)}
        </div>
      )}
      <svg viewBox="0 0 760 380" style={{ width: '100%' }} role="img" aria-label="Factores de crecimiento tempranos y tardíos sobre la jerarquía mieloide">
        {EDGES.map(([a, b]) => {
          const A = NM.get(a)!, B = NM.get(b)!
          const on = lit.has(a) && lit.has(b)
          return <line key={a + b} x1={A.x} y1={A.y + 14} x2={B.x} y2={B.y - 14} stroke={on ? B.color : 'var(--border-strong)'} strokeWidth={on ? 3.2 : 1.6} />
        })}
        {mode === 'tardio' && (() => {
          const A = NM.get(lateF.from)!, B = NM.get(lateF.to)!
          return (
            <g>
              <rect x={A.x + 6} y={(A.y + B.y) / 2 - 11} width={58} height={22} rx={11} fill="var(--warn)" />
              <text x={A.x + 35} y={(A.y + B.y) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{lateF.name}</text>
            </g>
          )
        })()}
        {NODES.map((n) => {
          const on = lit.has(n.id)
          const w = n.label.length > 6 ? 84 : 66
          return (
            <g key={n.id} opacity={on ? 1 : 0.5} style={{ transition: 'opacity .25s' }}>
              <rect x={n.x - w / 2} y={n.y - 14} width={w} height={28} rx={14} fill={on ? n.color : 'var(--bg-elev)'} stroke={n.color} strokeWidth={2} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={12.5} fontWeight={700}
                fill={on ? '#fff' : 'var(--text)'} stroke={on ? 'rgba(0,0,0,.4)' : 'none'} strokeWidth={on ? 3 : 0} paintOrder="stroke">{n.label}</text>
            </g>
          )
        })}
        {mode === 'temprano' && (
          <g transform="translate(470 40)">
            <text x={0} y={0} fontSize={13} fontWeight={700} className="svg-text">Proliferación de CMP/GMP</text>
            <rect x={0} y={10} width={260} height={16} rx={5} fill="var(--bg-sunken)" stroke="var(--border)" />
            <rect x={0} y={10} width={260 * verdict.v} height={16} rx={5} fill={verdict.c} style={{ transition: 'width .3s' }} />
            <text x={0} y={44} fontSize={11.5} className="svg-muted">esquema cualitativo, no medido</text>
          </g>
        )}
        <text x={18} y={374} fontSize={11.5} className="svg-muted">* El mastocito termina de madurar en los tejidos. Dianas orientativas.</text>
      </svg>
      <p className="small" style={{ marginTop: 4, minHeight: 40 }}>
        {mode === 'temprano'
          ? <><b style={{ color: verdict.c }}>{verdict.t}</b> Los factores tempranos actúan sobre varios linajes y amplifican a los progenitores multipotentes, pero casi nunca solos.</>
          : <><b>{lateF.name}</b>: {NM.get(lateF.from)!.label} → {NM.get(lateF.to)!.label}. Los factores tardíos son específicos de un linaje y llevan al progenitor comprometido hasta la célula madura.</>}
      </p>
    </div>
  )
}
