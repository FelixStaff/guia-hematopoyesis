// La hemostasia como sistema de control: balanza procoagulante/anticoagulante
// y los cuatro frenos naturales del endotelio. Diagramas propios.

import { useState } from 'react'

/* ───────────── 1. Balanza del equilibrio hemostático ───────────── */

const PRO = [
  { id: 'ft', label: 'Factor tisular expuesto', w: 1.2 },
  { id: 'plt', label: 'Plaquetas y vWF', w: 1 },
  { id: 'fact', label: 'Factores de coagulación (hígado)', w: 1 },
  { id: 'txa2', label: 'TXA₂ y ADP', w: 0.8 },
]
const ANTI = [
  { id: 'at', label: 'Antitrombina + heparán sulfato', w: 1.2 },
  { id: 'pc', label: 'Proteína C / S + trombomodulina', w: 1 },
  { id: 'tfpi', label: 'TFPI', w: 0.8 },
  { id: 'endo', label: 'Prostaciclina y NO', w: 0.5 },
  { id: 'fibrinolisis', label: 'Fibrinólisis (tPA → plasmina)', w: 0.5 },
]

export function HemostasisBalance() {
  const [off, setOff] = useState<string[]>([])
  const on = (id: string) => !off.includes(id)
  const toggle = (id: string) => setOff((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const sum = (xs: typeof PRO) => xs.filter((x) => on(x.id)).reduce((a, b) => a + b.w, 0)
  const p = sum(PRO), a = sum(ANTI)
  const net = (p - a) / 5 // −1 … +1 aprox.
  const tilt = Math.max(-12, Math.min(12, -net * 26)) // el platillo más pesado baja
  const estado = Math.abs(net) < 0.08
    ? { t: 'Equilibrio', d: 'La sangre fluye líquida, pero puede coagular en un segundo donde haga falta.', c: 'var(--ok)' }
    : net > 0
      ? { t: 'Tendencia trombótica', d: 'Predominan los procoagulantes: el coágulo crecería más allá de la lesión.', c: 'var(--bad)' }
      : { t: 'Tendencia hemorrágica', d: 'Predominan los frenos: la lesión no se sella.', c: 'var(--warn)' }

  const W = 860, H = 230
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Balanza entre procoagulantes y anticoagulantes">
        {/* soporte */}
        <polygon points={`${W / 2 - 26},${H - 20} ${W / 2 + 26},${H - 20} ${W / 2},${H - 96}`} fill="var(--border-strong)" />
        <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: `${W / 2}px ${H - 96}px`, transition: 'transform .45s ease' }}>
          <line x1={W / 2 - 300} y1={H - 96} x2={W / 2 + 300} y2={H - 96} stroke="var(--text-2)" strokeWidth={7} strokeLinecap="round" />
          <circle cx={W / 2} cy={H - 96} r={10} fill="var(--text-2)" />
          {/* platillo procoagulante */}
          <g>
            <line x1={W / 2 - 240} y1={H - 96} x2={W / 2 - 240} y2={H - 60} stroke="var(--text-3)" strokeWidth={2} />
            <rect x={W / 2 - 330} y={H - 60} width={180} height={40} rx={10} fill="var(--bad-soft)" stroke="var(--bad)" />
            <text x={W / 2 - 240} y={H - 34} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--bad)">procoagulante {p.toFixed(1)}</text>
          </g>
          <g>
            <line x1={W / 2 + 240} y1={H - 96} x2={W / 2 + 240} y2={H - 60} stroke="var(--text-3)" strokeWidth={2} />
            <rect x={W / 2 + 150} y={H - 60} width={180} height={40} rx={10} fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={W / 2 + 240} y={H - 34} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--ok)">anticoagulante {a.toFixed(1)}</text>
          </g>
        </g>
        <text x={W / 2} y={36} textAnchor="middle" fontSize={16} fontWeight={700} fill={estado.c}>{estado.t}</text>
        <text x={W / 2} y={58} textAnchor="middle" fontSize={12.5} className="svg-muted">{estado.d}</text>
      </svg>

      <div className="grid-2" style={{ marginTop: 12 }}>
        <div>
          <p className="small" style={{ margin: '0 0 6px' }}><b style={{ color: 'var(--bad)' }}>Procoagulantes</b> (clic para quitar)</p>
          <div className="btn-row">
            {PRO.map((x) => <button key={x.id} className={`btn sm ${on(x.id) ? 'on' : ''}`} onClick={() => toggle(x.id)}>{x.label}</button>)}
          </div>
        </div>
        <div>
          <p className="small" style={{ margin: '0 0 6px' }}><b style={{ color: 'var(--ok)' }}>Anticoagulantes y fibrinólisis</b> (clic para quitar)</p>
          <div className="btn-row">
            {ANTI.map((x) => <button key={x.id} className={`btn sm ${on(x.id) ? 'on' : ''}`} onClick={() => toggle(x.id)}>{x.label}</button>)}
          </div>
        </div>
      </div>
      {off.length > 0 && <button className="btn sm" style={{ marginTop: 10 }} onClick={() => setOff([])}>Restablecer el equilibrio</button>}
    </div>
  )
}

/* ───────────── 2. Los cuatro frenos naturales ───────────── */

const BRAKES = [
  {
    id: 'at', name: 'Antitrombina + heparán sulfato', short: 'AT',
    blocks: ['iia', 'xa'],
    text: 'La antitrombina es una serpina: ofrece un «cebo» que la proteasa corta y que la deja atrapada en un complejo covalente irreversible. Inhibe sobre todo la trombina (IIa) y el Xa, y también IXa, XIa y XIIa. Sola es lenta; el heparán sulfato de la superficie endotelial (y la heparina farmacológica) la acelera unas mil veces. Por eso el endotelio sano es una superficie anticoagulante.',
    color: '#0e7f6e',
  },
  {
    id: 'tfpi', name: 'TFPI (inhibidor de la vía del factor tisular)', short: 'TFPI',
    blocks: ['ftviia', 'xa'],
    text: 'Lo produce el endotelio. Primero se une al Xa recién formado y luego ese dúo bloquea el complejo FT–VIIa. Es decir: apaga la chispa inicial en cuanto ha hecho su trabajo. Esa es la razón de que la fase de iniciación genere solo trazas de trombina y de que haga falta la amplificación sobre la plaqueta.',
    color: '#c2690f',
  },
  {
    id: 'pc', name: 'Proteína C / proteína S + trombomodulina', short: 'PC',
    blocks: ['va', 'viiia'],
    text: 'Es el lazo de realimentación negativa más elegante del sistema: la trombina que se escapa hacia el endotelio sano se une a la trombomodulina y cambia de personalidad —deja de cortar fibrinógeno y pasa a activar la proteína C (ayudada por el receptor endotelial EPCR)—. La proteína C activada, con la proteína S como cofactor, destruye los cofactores Va y VIIIa. La propia trombina ordena que se frene la producción de trombina.',
    color: '#8b54c9',
  },
  {
    id: 'endo', name: 'Prostaciclina (PGI₂) y óxido nítrico', short: 'PGI₂/NO',
    blocks: ['plaqueta'],
    text: 'El endotelio intacto fabrica prostaciclina (por la COX-2) y NO. Ambos suben el AMPc y el GMPc dentro de la plaqueta, bajan el Ca²⁺ citosólico y mantienen la GPIIb/IIIa en su forma inactiva: ni adhesión ni agregación. La PGI₂ es el antagonista fisiológico del tromboxano A₂, y el cociente TXA₂/PGI₂ decide si la agregación se queda confinada a la lesión.',
    color: '#b3263e',
  },
]

export function NaturalAnticoagulants() {
  const [sel, setSel] = useState('at')
  const b = BRAKES.find((x) => x.id === sel)!
  const W = 860, H = 300
  const hit = (id: string) => b.blocks.includes(id)
  const box = (id: string, x: number, y: number, w: number, label: string) => (
    <g opacity={hit(id) ? 1 : 0.45}>
      <rect x={x - w / 2} y={y - 20} width={w} height={40} rx={10} fill={hit(id) ? 'var(--bad-soft)' : 'var(--bg-elev)'} stroke={hit(id) ? 'var(--bad)' : 'var(--border-strong)'} strokeWidth={hit(id) ? 2.5 : 1.5} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={hit(id) ? 'var(--bad)' : 'var(--text-2)'}>{label}</text>
      {hit(id) && <text x={x + w / 2 + 10} y={y + 6} fontSize={17} fontWeight={800} fill={b.color}>⊣</text>}
    </g>
  )
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 14 }}>
        {BRAKES.map((x) => (
          <button key={x.id} className={`btn sm ${sel === x.id ? 'primary' : ''}`} onClick={() => setSel(x.id)}>{x.short}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Frenos naturales de la coagulación">
        <rect x={16} y={16} width={W - 32} height={H - 32} rx={16} fill="var(--bg-sunken)" stroke="var(--border)" />
        <text x={40} y={44} fontSize={13.5} fontWeight={700} className="svg-text">Qué bloquea este freno</text>
        {box('ftviia', 200, 100, 190, 'FT–VIIa (iniciación)')}
        {box('xa', 200, 180, 190, 'factor Xa')}
        {box('iia', 200, 250, 190, 'trombina (IIa)')}
        {box('viiia', 540, 100, 190, 'cofactor VIIIa')}
        {box('va', 540, 180, 190, 'cofactor Va')}
        {box('plaqueta', 540, 250, 190, 'activación plaquetaria')}
        <g>
          <circle cx={760} cy={168} r={52} fill={b.color} opacity={0.9} />
          <text x={760} y={166} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">{b.short}</text>
          <text x={760} y={186} textAnchor="middle" fontSize={11} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={2.5} paintOrder="stroke">freno</text>
        </g>
      </svg>
      <div className="card" style={{ marginTop: 12, borderLeft: `4px solid ${b.color}` }}>
        <h4>{b.name}</h4>
        <p>{b.text}</p>
      </div>
    </div>
  )
}
