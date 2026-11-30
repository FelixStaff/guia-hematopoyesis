// Fibrinólisis: plasminógeno → plasmina, activadores (tPA, uPA) e inhibidores (PAI-1/2, α2-antiplasmina, TAFI).
// Modelo de juguete: la "velocidad de lisis" es un producto de factores. Diagrama propio.

import { useState } from 'react'

interface Knob { id: string; label: string; sub: string; kind: 'act' | 'inh'; on: boolean }

const INIT: Knob[] = [
  { id: 'tpa', label: 'tPA', sub: 'endotelio; solo es eficaz pegado a la fibrina', kind: 'act', on: true },
  { id: 'upa', label: 'uPA (uroquinasa)', sub: 'endotelio, monocitos, epitelio renal; extravascular', kind: 'act', on: false },
  { id: 'pai', label: 'PAI-1 / PAI-2', sub: 'serpinas que bloquean el tPA y el uPA', kind: 'inh', on: false },
  { id: 'a2ap', label: 'α2-antiplasmina', sub: 'serpina hepática; neutraliza la plasmina libre 1:1', kind: 'inh', on: true },
  { id: 'tafi', label: 'TAFI (carboxipeptidasa B2)', sub: 'la activa la trombina–trombomodulina; recorta las lisinas de la fibrina', kind: 'inh', on: false },
]

export function FibrinolysisDiagram() {
  const [k, setK] = useState(INIT)
  const is = (id: string) => k.find((x) => x.id === id)!.on
  const toggle = (id: string) => setK((p) => p.map((x) => (x.id === id ? { ...x, on: !x.on } : x)))

  // modelo multiplicativo sencillo
  let v = (is('tpa') ? 1 : 0) + (is('upa') ? 0.35 : 0)
  if (is('pai')) v *= 0.25
  if (is('tafi')) v *= 0.45
  if (is('a2ap')) v *= 0.55
  const vClamped = Math.min(1, v)
  const estado = v === 0 ? 'El coágulo no se disuelve: sin activador no hay plasmina.'
    : v < 0.2 ? 'Lisis muy lenta: el coágulo persiste (riesgo de que el trombo no se aclare).'
      : v < 0.6 ? 'Lisis controlada: es la situación fisiológica, el coágulo se retira a medida que la pared cicatriza.'
        : 'Lisis rápida: el coágulo se deshace antes de tiempo y puede volver a sangrar.'

  const W = 880, H = 300
  const on = (b: boolean, c: string) => (b ? c : 'var(--border-strong)')

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 14 }}>
        {k.map((x) => (
          <button key={x.id} className={`btn sm ${x.on ? 'on' : ''}`} onClick={() => toggle(x.id)} title={x.sub}>
            <span className="swatch" style={{ background: x.kind === 'act' ? 'var(--ok)' : 'var(--bad)' }} />
            {x.label} {x.on ? '· activo' : '· ausente'}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Sistema fibrinolítico">
        <defs>
          <marker id="fb-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0e7f6e" /></marker>
          <marker id="fb-off" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#9a9a9a" /></marker>
        </defs>

        {/* plasminógeno */}
        <rect x={20} y={118} width={150} height={56} rx={12} fill="var(--bg-elev)" stroke="#3b6fd8" strokeWidth={2} />
        <text x={95} y={138} textAnchor="middle" fontSize={13.5} fontWeight={700} className="svg-text">plasminógeno</text>
        <text x={95} y={154} textAnchor="middle" fontSize={10} className="svg-muted">se fija a las lisinas</text>
        <text x={95} y={166} textAnchor="middle" fontSize={10} className="svg-muted">que expone la fibrina</text>

        {/* activadores */}
        <path d={`M 170 146 L 282 146`} stroke={on(v > 0, '#0e7f6e')} strokeWidth={v > 0 ? 3.2 : 2} strokeDasharray={v > 0 ? undefined : '6 4'} markerEnd={`url(#fb-${v > 0 ? 'on' : 'off'})`} className={v > 0 ? 'flow' : undefined} />
        <text x={226} y={116} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={is('tpa') ? '#0b7f6e' : 'var(--text-3)'}>tPA</text>
        <text x={226} y={180} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={is('upa') ? '#0b7f6e' : 'var(--text-3)'}>uPA</text>
        {is('pai') && (
          <g className="pulse">
            <line x1={200} y1={128} x2={252} y2={166} stroke="var(--bad)" strokeWidth={4} />
            <line x1={252} y1={128} x2={200} y2={166} stroke="var(--bad)" strokeWidth={4} />
            <text x={226} y={210} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--bad)">PAI-1 / PAI-2</text>
          </g>
        )}

        {/* plasmina */}
        <circle cx={330} cy={146} r={46} fill={v > 0 ? '#b3263e' : 'var(--bg-sunken)'} stroke="#8a1226" strokeWidth={2} opacity={v > 0 ? 0.92 : 0.6} />
        <text x={330} y={151} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={v > 0 ? '#fff' : 'var(--text-3)'} stroke={v > 0 ? 'rgba(0,0,0,.4)' : undefined} strokeWidth={v > 0 ? 3 : undefined} paintOrder="stroke">plasmina</text>
        {is('a2ap') && (
          <g>
            <line x1={330} y1={210} x2={330} y2={190} stroke="var(--bad)" strokeWidth={3} />
            <rect x={262} y={212} width={136} height={26} rx={8} fill="var(--bad-soft)" stroke="var(--bad)" />
            <text x={330} y={230} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--bad)">α2-antiplasmina</text>
            <text x={330} y={256} textAnchor="middle" fontSize={10.5} className="svg-muted">la plasmina pegada a la fibrina está protegida</text>
          </g>
        )}

        {/* coágulo */}
        <g>
          <rect x={430} y={66} width={200} height={160} rx={16} fill="#ead6f6" stroke="#8b54c9" strokeWidth={2} />
          <text x={530} y={56} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">coágulo de fibrina</text>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={440} y1={80 + i * 18} x2={620} y2={92 + i * 16} stroke="#6b4aa0" strokeWidth={3}
              opacity={Math.max(0.12, 1 - vClamped * (i % 3 === 0 ? 1.4 : 0.6))} style={{ transition: 'opacity .4s' }} />
          ))}
          {is('tafi') && (
            <g className="pulse">
              <rect x={444} y={232} width={172} height={26} rx={8} fill="var(--bad-soft)" stroke="var(--bad)" />
              <text x={530} y={250} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--bad)">TAFIa quita las lisinas</text>
            </g>
          )}
        </g>
        <path d="M 378 146 L 422 146" stroke={on(v > 0, '#0e7f6e')} strokeWidth={v > 0 ? 3.2 : 2} markerEnd={`url(#fb-${v > 0 ? 'on' : 'off'})`} strokeDasharray={v > 0 ? undefined : '6 4'} />

        {/* productos */}
        <path d="M 634 146 L 690 146" stroke={on(v > 0, '#0e7f6e')} strokeWidth={v > 0 ? 3.2 : 2} markerEnd={`url(#fb-${v > 0 ? 'on' : 'off'})`} strokeDasharray={v > 0 ? undefined : '6 4'} />
        <rect x={694} y={104} width={166} height={84} rx={12} fill="var(--bg-elev)" stroke="#c2690f" strokeWidth={2} opacity={v > 0 ? 1 : 0.45} />
        <text x={777} y={130} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">PDF</text>
        <text x={777} y={150} textAnchor="middle" fontSize={11.5} className="svg-muted">productos de degradación</text>
        <text x={777} y={174} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b3263e">dímero D</text>
      </svg>

      <div className="range-row" style={{ gridTemplateColumns: '170px 1fr 70px', marginTop: 10 }}>
        <span>velocidad de lisis</span>
        <div style={{ height: 14, borderRadius: 7, background: 'var(--bg-sunken)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ width: `${vClamped * 100}%`, height: '100%', background: 'var(--accent)', transition: 'width .3s' }} />
        </div>
        <output>{(v).toFixed(2)}×</output>
      </div>
      <p className="small" style={{ marginTop: 6 }}><b>{estado}</b></p>
      <p className="small muted" style={{ marginTop: 4 }}>
        Modelo de juguete: <i>v</i> = (tPA + 0,35·uPA) × 0,25<sup>PAI</sup> × 0,45<sup>TAFI</sup> × 0,55<sup>α2-AP</sup>. Los números son
        ilustrativos; lo que importa es que los inhibidores actúan <b>en cascada multiplicativa</b> y en puntos distintos (sobre el
        activador, sobre la enzima y sobre el sustrato).
      </p>
    </div>
  )
}
