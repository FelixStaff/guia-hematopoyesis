// Cronología de la respuesta regenerativa tras una hemorragia aguda, por especie.
// Fuentes: Neelakantan et al. 2009 (EPO en ovejas), MSD Vet Manual y USask (reticulocitos), eClinPath (gato y caballo).

import { useState } from 'react'

type Sp = 'perro' | 'gato' | 'caballo' | 'rumiante'

interface Bar { label: string; from: number; to: number; peak?: [number, number]; color: string; note: string }

const ROWS: Record<Sp, Bar[]> = {
  perro: [
    { label: 'EPO plasmática', from: 0.2, to: 10, peak: [0.5, 2.6], color: 'var(--warn)', note: 'Sube en horas; pico a los ~0,5–2,6 días (dato en ovejas).' },
    { label: 'Reticulocitos', from: 3, to: 21, peak: [7, 10], color: 'var(--l-ery)', note: 'Visibles a los 3–4 días; pico a los ~7–10 días.' },
  ],
  gato: [
    { label: 'EPO plasmática', from: 0.2, to: 10, peak: [0.5, 2.6], color: 'var(--warn)', note: 'Sube en horas; pico a los ~0,5–2,6 días (dato en ovejas).' },
    { label: 'Reticulocitos agregados', from: 2, to: 16, peak: [3, 11], color: 'var(--l-ery)', note: 'Reflejan la producción actual; pasan a punteados en 12–24 h.' },
    { label: 'Reticulocitos punteados', from: 4, to: 30, peak: [4, 13], color: 'var(--l-mono)', note: 'Viven ~7 días (hasta 21): indican regeneración pasada.' },
  ],
  caballo: [
    { label: 'EPO plasmática', from: 0.2, to: 10, peak: [0.5, 2.6], color: 'var(--warn)', note: 'Sube en horas (dato en ovejas).' },
    { label: 'Reticulocitos en sangre', from: 0, to: 0, color: 'var(--l-ery)', note: 'Casi nulos: la médula los retiene hasta que maduran.' },
    { label: 'Macrocitos (VCM, RDW ↑)', from: 14, to: 42, peak: [21, 28], color: 'var(--l-meg)', note: 'VCM y RDW suben hacia el día 14, pico a los 21–28 y vuelven a la base hacia el día 42.' },
  ],
  rumiante: [
    { label: 'EPO plasmática', from: 0.2, to: 10, peak: [0.5, 2.6], color: 'var(--warn)', note: 'Pico a los 0,5–2,6 días en ovejas flebotomizadas.' },
    { label: 'Policromatófilos / reticulocitos', from: 3, to: 21, peak: [7, 10], color: 'var(--l-ery)', note: 'Ausentes en salud; aparecen en anemias intensas (en ovejas, pico de reticulocitos al día 8).' },
  ],
}

export function RegenTimeline() {
  const [sp, setSp] = useState<Sp>('perro')
  const rows = ROWS[sp]
  const W = 860, pl = 210, pr = 20, D = 42
  const x = (d: number) => pl + (d / D) * (W - pl - pr)
  const rowH = 56, top = 34
  const Hh = top + rows.length * rowH + 40
  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        {(['perro', 'gato', 'caballo', 'rumiante'] as Sp[]).map((s) => (
          <button key={s} className={`btn sm ${sp === s ? 'on' : ''}`} onClick={() => setSp(s)}>{s === 'rumiante' ? 'Rumiantes' : s[0].toUpperCase() + s.slice(1)}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${Hh}`} style={{ width: '100%' }} role="img" aria-label="Cronología de la respuesta regenerativa">
        {[0, 3, 7, 14, 21, 28, 35, 42].map((d) => (
          <g key={d}>
            <line x1={x(d)} x2={x(d)} y1={top - 8} y2={Hh - 34} stroke="var(--border)" strokeDasharray={d === 0 ? undefined : '3 4'} />
            <text x={x(d)} y={Hh - 18} fontSize={12.5} textAnchor="middle" className="svg-muted">{d}</text>
          </g>
        ))}
        <text x={x(D / 2)} y={Hh - 2} fontSize={12.5} textAnchor="middle" className="svg-muted">días tras la hemorragia</text>
        <text x={x(0) + 4} y={top - 14} fontSize={12.5} fontWeight={700} fill="var(--bad)">hemorragia</text>
        {rows.map((r, i) => {
          const y = top + i * rowH
          return (
            <g key={r.label}>
              <text x={pl - 10} y={y + 20} fontSize={14} fontWeight={700} textAnchor="end" className="svg-text">{r.label}</text>
              {r.to > r.from ? (
                <>
                  <rect x={x(r.from)} y={y + 8} width={x(r.to) - x(r.from)} height={18} rx={9} fill={r.color} opacity={0.28} />
                  {r.peak && <rect x={x(r.peak[0])} y={y + 8} width={Math.max(6, x(r.peak[1]) - x(r.peak[0]))} height={18} rx={9} fill={r.color} />}
                </>
              ) : (
                <text x={x(0) + 8} y={y + 22} fontSize={13} fill="var(--bad)" fontWeight={700}>≈ 0 (no sirven para evaluar)</text>
              )}
              <text x={pl - 10} y={y + 40} fontSize={11.5} textAnchor="end" className="svg-muted">{r.peak ? 'banda oscura = pico' : ''}</text>
              <text x={pl + 4} y={y + 44} fontSize={12} className="svg-muted">{r.note}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
