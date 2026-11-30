// Diagramas complementarios del módulo 2: tipos de hueso, MO roja ⇄ amarilla, anatomía del estroma.

import { useMemo, useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph, rng } from './CellGlyph'

/* ═══════════════════════════════════════════════════════════════════════════
   Dónde se aloja la MO: hueso plano (entre trabéculas) vs. hueso largo (cavidad medular)
   ═══════════════════════════════════════════════════════════════════════════ */

export function BoneTypesDiagram() {
  const [sel, setSel] = useState<string | null>(null)
  const info: Record<string, ReactNode> = {
    compacto: <><b>Hueso compacto</b>: las placas externas densas del hueso. No contiene MO.</>,
    trabeculas: <><b>Trabéculas</b>: placas y columnas finas de hueso esponjoso. La MO ocupa los <b>espacios entre ellas</b>, en huesos planos como el <b>ilion</b> y el <b>esternón</b>.</>,
    mo: <><b>Médula ósea</b>: tejido blando que llena los espacios. Aquí está dibujada como MO roja.</>,
    cavidad: <><b>Cavidad medular</b> de la diáfisis de un hueso largo (como el <b>fémur</b> o el <b>húmero</b>): un gran «tubo» lleno de MO.</>,
    epifisis: <><b>Epífisis</b>: los extremos del hueso largo, formados por hueso esponjoso.</>,
    diafisis: <><b>Diáfisis</b>: la parte media, tubular. En el adulto, la MO roja persiste en la diáfisis del húmero y del fémur.</>,
  }
  const hv = (k: string) => ({ onMouseEnter: () => setSel(k), style: { cursor: 'help' } as const })
  const trab = useMemo(() => {
    const rand = rng(11)
    return Array.from({ length: 16 }).map(() => {
      const x = 50 + rand() * 260, y = 95 + rand() * 120
      return { x, y, a: 20 + rand() * 30, b: -10 + rand() * 20, c: 40 + rand() * 30, d: rand() * 30 - 15, w: 7 + rand() * 4 }
    })
  }, [])
  return (
    <div>
      <svg viewBox="0 0 860 300" style={{ width: '100%' }}>
        <text x={190} y={30} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Hueso plano (ilion, esternón)</text>
        <g {...hv('mo')}><rect x={40} y={80} width={300} height={150} fill="#c4283a" opacity={0.85} rx={6} /></g>
        <g {...hv('trabeculas')}>
          {trab.map((t, i) => <path key={i} d={`M${t.x} ${t.y} q ${t.a} ${t.b} ${t.c} ${t.d}`} stroke="#ddd3c4" strokeWidth={t.w} strokeLinecap="round" fill="none" />)}
        </g>
        <g {...hv('compacto')}>
          <rect x={30} y={50} width={320} height={32} rx={10} fill="#ece6dc" stroke="#8d8579" />
          <rect x={30} y={228} width={320} height={32} rx={10} fill="#ece6dc" stroke="#8d8579" />
        </g>
        <text x={190} y={286} textAnchor="middle" fontSize={12} className="svg-muted">MO entre las trabéculas del hueso esponjoso</text>

        <text x={620} y={30} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-text">Hueso largo (fémur, húmero)</text>
        <g {...hv('epifisis')}>
          <ellipse cx={440} cy={150} rx={48} ry={70} fill="#ece6dc" stroke="#8d8579" />
          <ellipse cx={800} cy={150} rx={48} ry={70} fill="#ece6dc" stroke="#8d8579" />
          <ellipse cx={440} cy={150} rx={30} ry={50} fill="#e4a94e" opacity={0.75} />
          <ellipse cx={800} cy={150} rx={30} ry={50} fill="#e4a94e" opacity={0.75} />
        </g>
        <g {...hv('diafisis')}><rect x={470} y={105} width={300} height={90} fill="#ece6dc" stroke="#8d8579" /></g>
        <g {...hv('cavidad')}><rect x={480} y={122} width={280} height={56} rx={20} fill="#c4283a" opacity={0.88} /></g>
        <text x={440} y={240} textAnchor="middle" fontSize={11.5} className="svg-muted">epífisis</text>
        <text x={620} y={220} textAnchor="middle" fontSize={11.5} className="svg-muted">diáfisis + cavidad medular</text>
        <text x={800} y={240} textAnchor="middle" fontSize={11.5} className="svg-muted">epífisis</text>
        <text x={620} y={286} textAnchor="middle" fontSize={12} className="svg-muted">MO dentro de la cavidad medular</text>
      </svg>
      <div className="card" style={{ minHeight: 56 }}>{sel ? <p>{info[sel]}</p> : <p className="muted">Pasa el cursor sobre las partes de cada hueso.</p>}</div>
      <p className="small muted" style={{ marginTop: 6 }}>
        Esquema genérico: el ocre de las epífisis solo las distingue de la diáfisis. En el adulto, la MO roja de los huesos largos se
        concentra hacia el extremo proximal (sección 2.2).
      </p>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   MO roja ⇄ MO amarilla (control continuo)
   ═══════════════════════════════════════════════════════════════════════════ */

export function RedYellowSlider() {
  const [fat, setFat] = useState(0.15)
  const W = 420, H = 300, cx = 210, cy = 150, R = 130
  const items = useMemo(() => {
    const rand = rng(77)
    const out: { x: number; y: number; r: number; fatOrder: number; cell: string }[] = []
    let tries = 0
    const pool = ['eritroblasto-policromatofilo', 'mielocito', 'proeritroblasto', 'metamielocito', 'banda', 'eritroblasto-ortocromatico', 'linfocito']
    while (out.length < 90 && tries < 4000) {
      tries++
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * (R - 14)
      const x = cx + d * Math.cos(a), y = cy + d * Math.sin(a)
      const r = 9 + rand() * 4
      if (out.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + r)) continue
      out.push({ x, y, r, fatOrder: rand(), cell: pool[Math.floor(rand() * pool.length)] })
    }
    return out
  }, [])
  const label = fat < 0.35 ? 'MO roja: hematopoyética' : fat < 0.7 ? 'Transición (mixta)' : 'MO amarilla: adiposa, sin capacidad hematopoyética'
  return (
    <div className="grid-2" style={{ alignItems: 'center' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 420 }}>
        <circle cx={cx} cy={cy} r={R + 12} fill="#ece6dc" stroke="#8d8579" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={R} fill={fat > 0.5 ? '#fbf1d2' : '#f6e3e7'} />
        {items.map((it, i) => it.fatOrder < fat
          ? <circle key={i} cx={it.x} cy={it.y} r={it.r * 1.25} fill="#fff8de" stroke="#e2c773" strokeWidth={1.4} />
          : <CellGlyph key={i} spec={CELLS[it.cell].spec} cx={it.x} cy={it.y} r={it.r * 0.8} seed={i} />)}
      </svg>
      <div>
        <div className="range-row" style={{ gridTemplateColumns: '130px 1fr 60px' }}>
          <span>Fracción de adipocitos</span>
          <input type="range" min={0} max={1} step={0.01} value={fat} onChange={(e) => setFat(+e.target.value)} />
          <output>{Math.round(fat * 100)} %</output>
        </div>
        <p style={{ fontWeight: 700, marginTop: 8 }}>{label}</p>
        <ul className="small">
          <li>Con la <b>edad</b>, la proporción de MO roja disminuye (el control se desplaza a la derecha).</li>
          <li>Tras una <b>gran pérdida de sangre</b>, parte de la MO amarilla se diferencia a roja (el control vuelve a la izquierda).</li>
          <li>Los adipocitos nuevos provienen de las <b>células reticulares adventicias</b>, que actúan como células madre.</li>
        </ul>
        <div className="btn-row">
          <button className="btn sm" onClick={() => setFat(0.12)}>Animal joven</button>
          <button className="btn sm" onClick={() => setFat(0.9)}>Sitio amarillo del adulto</button>
          <button className="btn sm" onClick={() => setFat(0.3)}>Tras una hemorragia</button>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   Anatomía rotulada de un cordón hematopoyético (parénquima + estroma)
   ═══════════════════════════════════════════════════════════════════════════ */

const STROMA_PARTS: { k: string; name: string; group: 'Parénquima' | 'Estroma'; text: string }[] = [
  { k: 'hem', name: 'Células hematopoyéticas', group: 'Parénquima', text: 'CMHem, UFC y células de los distintos linajes en maduración. Forman el parénquima, es decir, hacen la función del órgano.' },
  { k: 'ret', name: 'Célula reticular (estromal)', group: 'Estroma', text: 'Célula estrellada cuyas prolongaciones forman una red. Secreta colágeno III (fibras reticulares) y sustancias del microambiente que guían la diferenciación.' },
  { k: 'fib', name: 'Fibras reticulares', group: 'Estroma', text: 'Fibras finas de colágeno tipo III: un andamio tridimensional donde se apoyan las células.' },
  { k: 'mac', name: 'Macrófago', group: 'Estroma', text: 'Fagocita restos (por ejemplo, los núcleos expulsados en el islote eritroide) y participa en la regulación local.' },
  { k: 'adi', name: 'Adipocito', group: 'Estroma', text: 'Célula que almacena grasa. Hay pocos en la MO roja y predominan en la MO amarilla.' },
  { k: 'sf', name: 'Sustancia fundamental', group: 'Estroma', text: 'Matriz de proteoglicanos y glicoproteínas multiadhesivas (sobre todo fibronectina y laminina) que «pegan» las células al estroma.' },
]

export function StromaAnatomy() {
  const [sel, setSel] = useState('ret')
  const hl = (k: string) => (sel === k ? 1 : 0.3)
  const { hemPos, sfDots } = useMemo(() => {
    const rand = rng(5)
    return {
      hemPos: Array.from({ length: 22 }).map(() => ({ x: 60 + rand() * 440, y: 50 + rand() * 250 })),
      sfDots: Array.from({ length: 90 }).map(() => ({ x: 20 + rand() * 620, y: 20 + rand() * 310 })),
    }
  }, [])
  const pool = ['eritroblasto-basofilo', 'mielocito', 'eritroblasto-policromatofilo', 'promielocito', 'metamielocito', 'linfocito', 'proeritroblasto']
  return (
    <div className="grid-2" style={{ gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)', alignItems: 'start' }}>
      <svg viewBox="0 0 660 350" style={{ width: '100%' }}>
        <rect x={0} y={0} width={660} height={350} rx={10} fill="#f8f0f4" />
        <g opacity={hl('sf')}>{sfDots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={2.4} fill={i % 2 ? '#4f9e8f' : '#b97ab9'} />)}</g>
        <g opacity={hl('fib')}>
          {Array.from({ length: 8 }).map((_, i) => (
            <path key={i} d={`M ${i * 90} 0 C ${i * 90 + 70} 110, ${i * 90 - 40} 220, ${i * 90 + 40} 350`} stroke="#7a5aa3" strokeWidth={2.2} fill="none" />
          ))}
          <path d="M0 120 C 200 90, 400 190, 660 140" stroke="#7a5aa3" strokeWidth={2.2} fill="none" />
        </g>
        <g opacity={hl('adi')}>
          <circle cx={580} cy={270} r={50} fill="#fff8de" stroke="#d8bb5c" strokeWidth={2} />
          <path d="M 534 290 a 50 50 0 0 0 30 27" stroke="#6b4a1a" strokeWidth={5} fill="none" />
        </g>
        <g opacity={hl('ret')}>
          {[[200, 170], [430, 110]].map(([x, y], k) => (
            <g key={k}>
              {Array.from({ length: 6 }).map((_, i) => {
                const a = (i / 6) * Math.PI * 2 + k
                return <path key={i} d={`M ${x} ${y} q ${40 * Math.cos(a + 0.4)} ${40 * Math.sin(a + 0.4)} ${95 * Math.cos(a)} ${95 * Math.sin(a)}`} stroke="#b07cc9" strokeWidth={5} strokeLinecap="round" fill="none" />
              })}
              <ellipse cx={x} cy={y} rx={22} ry={15} fill="#b07cc9" />
              <ellipse cx={x} cy={y} rx={12} ry={8} fill="#5b2f7a" />
            </g>
          ))}
        </g>
        <g opacity={hl('hem')}>
          {hemPos.map((p, i) => <CellGlyph key={i} spec={CELLS[pool[i % pool.length]].spec} cx={p.x} cy={p.y} r={14} seed={i} />)}
        </g>
        <g opacity={hl('mac')}>
          <CellGlyph spec={CELLS.macrofago.spec} cx={330} cy={275} r={38} seed={9} />
        </g>
      </svg>
      <div style={{ display: 'grid', gap: 6 }}>
        {STROMA_PARTS.map((p) => (
          <button key={p.k} className={`btn ${sel === p.k ? 'on' : ''}`} style={{ justifyContent: 'flex-start', textAlign: 'left' }} onClick={() => setSel(p.k)} onMouseEnter={() => setSel(p.k)}>
            <span className="pill" style={{ background: p.group === 'Parénquima' ? 'var(--acido-soft)' : 'var(--baso-soft)', color: p.group === 'Parénquima' ? 'var(--acido)' : 'var(--baso)' }}>{p.group}</span>
            {p.name}
          </button>
        ))}
        <div className="card"><p>{STROMA_PARTS.find((p) => p.k === sel)!.text}</p></div>
      </div>
    </div>
  )
}
