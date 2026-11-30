// Vitamina K: γ-carboxilación (dominio Gla → Ca²⁺ → fosfatidilserina) y ciclo VKOR con warfarina.
// Diagrama propio.

import { useState } from 'react'

export function VitaminKCycle() {
  const [warf, setWarf] = useState(false)
  const W = 880, H = 364
  const ok = !warf
  const dim = (v: boolean) => (v ? 1 : 0.3)
  const arrow = (d: string, live: boolean, color: string, key: string) => (
    <path key={key} d={d} fill="none" stroke={live ? color : 'var(--border-strong)'} strokeWidth={live ? 3 : 2}
      strokeDasharray={live ? undefined : '6 4'} markerEnd={`url(#vk-${live ? 'on' : 'off'})`} className={live ? 'flow' : undefined} opacity={live ? 1 : 0.5} />
  )
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 12 }}>
        <button className={`btn ${warf ? '' : 'primary'}`} onClick={() => setWarf(false)}>Con vitamina K (normal)</button>
        <button className={`btn ${warf ? 'primary' : ''}`} onClick={() => setWarf(true)}>Con warfarina (bloquea la VKOR)</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Ciclo de la vitamina K y acción de la warfarina">
        <defs>
          <marker id="vk-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0e7f6e" /></marker>
          <marker id="vk-off" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#9a9a9a" /></marker>
        </defs>

        <rect x={14} y={14} width={W - 28} height={H - 28} rx={16} fill="var(--bg-sunken)" stroke="var(--border)" />
        <text x={36} y={44} fontSize={13.5} fontWeight={700} className="svg-text">Retículo endoplásmico del hepatocito</text>

        {/* ciclo: KH2 → KO → K → KH2 */}
        <g>
          <text x={350} y={74} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#0b7f6e">γ-glutamil-carboxilasa (GGCX)</text>
          <text x={350} y={92} textAnchor="middle" fontSize={11.5} className="svg-muted">+ O₂ + CO₂ · carboxila Glu → Gla</text>
          {/* GGCX: KH2 → KO, acoplada a la carboxilación */}
          {arrow('M 274 136 C 330 106, 400 106, 428 132', true, '#0e7f6e', 'a1')}

          <circle cx={230} cy={160} r={48} fill="#1f7a4d" opacity={0.92} />
          <text x={230} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">vit. K</text>
          <text x={230} y={174} textAnchor="middle" fontSize={11.5} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={2.5} paintOrder="stroke">hidroquinona</text>

          <circle cx={470} cy={160} r={48} fill="#7a5c13" opacity={0.92} />
          <text x={470} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">vit. K</text>
          <text x={470} y={174} textAnchor="middle" fontSize={11.5} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={2.5} paintOrder="stroke">2,3-epóxido</text>

          {/* VKOR: KO → KH2 */}
          {arrow('M 428 188 C 400 222, 330 222, 276 192', ok, '#0e7f6e', 'a2')}
          <text x={350} y={252} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ok ? '#0b7f6e' : 'var(--text-3)'}>VKOR (epóxido-reductasa, VKORC1)</text>
          <text x={350} y={270} textAnchor="middle" fontSize={11.5} className="svg-muted">recicla la vitamina: una molécula sirve muchas veces</text>
          {warf && (
            <g className="pulse">
              <line x1={306} y1={192} x2={394} y2={236} stroke="var(--bad)" strokeWidth={5} />
              <line x1={394} y1={192} x2={306} y2={236} stroke="var(--bad)" strokeWidth={5} />
              <rect x={286} y={292} width={128} height={30} rx={8} fill="var(--bad)" />
              <text x={350} y={312} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">WARFARINA</text>
            </g>
          )}
        </g>

        {/* salida: factores carboxilados */}
        <g opacity={dim(ok)}>
          <rect x={596} y={92} width={250} height={124} rx={14} fill="var(--bg-elev)" stroke="#0e7f6e" strokeWidth={2} />
          <text x={721} y={120} textAnchor="middle" fontSize={13} fontWeight={700} className="svg-text">Factores con dominio Gla</text>
          <text x={721} y={146} textAnchor="middle" fontSize={14} fontWeight={700} fill="#0b7f6e">II · VII · IX · X</text>
          <text x={721} y={170} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="#8b54c9">proteína C · proteína S</text>
          <text x={721} y={196} textAnchor="middle" fontSize={11.5} className="svg-muted">«1972 + C y S» para recordarlos</text>
        </g>
        {arrow('M 520 158 L 588 155', ok, '#0e7f6e', 'a3')}

        {!ok && (
          <g>
            <rect x={596} y={238} width={250} height={96} rx={14} fill="var(--bad-soft)" stroke="var(--bad)" />
            <text x={721} y={266} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--bad)">PIVKA: factores sin carboxilar</text>
            <text x={721} y={290} textAnchor="middle" fontSize={11.5} fill="var(--bad)">existen, pero no se anclan a la membrana</text>
            <text x={721} y={312} textAnchor="middle" fontSize={11.5} fill="var(--bad)">→ se alarga primero el TP (el VII dura poco)</text>
          </g>
        )}
      </svg>
      <p className="small muted" style={{ marginTop: 8 }}>
        La vitamina K no «es» un factor: es el <b>cofactor reducido</b> que la carboxilasa gasta (se oxida a epóxido) cada vez que añade un
        CO₂. La VKOR la devuelve a su forma útil; la warfarina bloquea ese reciclaje y el hígado se queda sin vitamina K reducida.
      </p>
    </div>
  )
}

/** Cómo el dominio Gla ancla el factor a la membrana de la plaqueta activada. */
export function GlaAnchor() {
  const [carb, setCarb] = useState(true)
  const W = 860, H = 290
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 12 }}>
        <button className={`btn ${carb ? 'primary' : ''}`} onClick={() => setCarb(true)}>Factor γ-carboxilado</button>
        <button className={`btn ${carb ? '' : 'primary'}`} onClick={() => setCarb(false)}>Sin carboxilar (falta vitamina K)</button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }} role="img" aria-label="Dominio Gla, calcio y fosfatidilserina">
        {/* membrana de la plaqueta activada */}
        <rect x={0} y={214} width={W} height={76} fill="#ead6f6" />
        <text x={24} y={276} fontSize={13} fontWeight={700} fill="#5e2d90">membrana de la plaqueta activada</text>
        {Array.from({ length: 26 }, (_, i) => (
          <g key={i}>
            <circle cx={20 + i * 33} cy={218} r={8} fill="#c0392b" />
            <text x={20 + i * 33} y={222} textAnchor="middle" fontSize={9} fontWeight={700} fill="#fff">−</text>
            <line x1={16 + i * 33} y1={226} x2={14 + i * 33} y2={252} stroke="#b07fd0" strokeWidth={2.5} />
            <line x1={24 + i * 33} y1={226} x2={26 + i * 33} y2={252} stroke="#b07fd0" strokeWidth={2.5} />
          </g>
        ))}
        <text x={W - 24} y={206} textAnchor="end" fontSize={12} fontWeight={700} fill="#8a1226">● fosfatidilserina (carga −), expuesta al activarse</text>

        {/* el factor */}
        <g style={{ transform: carb ? 'translate(0px, 0px)' : 'translate(180px, -120px)', transition: 'transform .6s ease' }}>
          <rect x={300} y={96} width={200} height={62} rx={14} fill="#3b6fd8" />
          <text x={400} y={124} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">factor II, VII, IX o X</text>
          <text x={400} y={144} textAnchor="middle" fontSize={11.5} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={2.5} paintOrder="stroke">(dominio catalítico)</text>
          {/* dominio Gla */}
          <rect x={340} y={158} width={120} height={28} rx={8} fill={carb ? '#0e7f6e' : '#9a9a9a'} />
          <text x={400} y={177} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#fff" stroke="rgba(0,0,0,.4)" strokeWidth={3} paintOrder="stroke">
            {carb ? 'dominio Gla (−−)' : 'dominio Glu (neutro)'}
          </text>
          {/* puentes de calcio */}
          {carb && [0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={352 + i * 32} cy={200} r={9} fill="#e0a800" stroke="#7a5a00" />
              <text x={352 + i * 32} y={204} textAnchor="middle" fontSize={9} fontWeight={700} fill="#3a2b00">Ca</text>
              <line x1={352 + i * 32} y1={190} x2={352 + i * 32} y2={186} stroke="#7a5a00" strokeWidth={2} />
              <line x1={352 + i * 32} y1={210} x2={352 + i * 32} y2={214} stroke="#7a5a00" strokeWidth={2} />
            </g>
          ))}
        </g>

        <text x={28} y={44} fontSize={13.5} fontWeight={700} className="svg-text">
          {carb
            ? 'Anclado: la reacción ocurre solo donde está la lesión, no en todo el torrente'
            : 'Suelto: el factor circula, pero sin puentes de Ca²⁺ no se concentra en la superficie y la reacción es ~1 000 veces más lenta'}
        </text>
        <text x={28} y={66} fontSize={12} className="svg-muted">
          La γ-carboxilación añade un segundo −COO⁻ a 9–12 glutamatos del extremo N: el dominio pasa de neutro a muy negativo.
        </text>
      </svg>
    </div>
  )
}
