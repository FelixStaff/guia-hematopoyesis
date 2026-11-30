// Diagramas del módulo «Sistema inmunitario» (1/4): galería de células y detector de patrones (PAMP/DAMP → PRR).

import { useState, type ReactNode } from 'react'
import { CELLS } from '../../content/cells'
import { CellGlyph, type CellSpec } from './CellGlyph'

/* ───────────────────────── 1 · Galería de células inmunitarias ───────────────────────── */

type Tag = 'fagocito' | 'granulocito' | 'apc' | 'linfocito' | 'innata' | 'adaptativa'

const TAG_LABEL: Record<Tag, string> = {
  fagocito: 'Fagocitos',
  granulocito: 'Granulocitos y mastocitos',
  apc: 'APC',
  linfocito: 'Linfocitos',
  innata: 'Innata',
  adaptativa: 'Adaptativa',
}

// Células que no están en el catálogo CELLS (no se edita cells.ts): mastocito y célula dendrítica.
const MAST_SPEC: CellSpec = { cyto: 0.45, cytoColor: '#d6cbe6', shape: 'oval', nucleus: { shape: 'oval', r: 0.36, density: 0.6 }, granules: { type: 'baso', n: 70 } }
const DC_SPEC: CellSpec = { cyto: 0.35, cytoColor: '#c9cde6', shape: 'irregular', nucleus: { shape: 'kidney', r: 0.45, density: 0.5, dx: -0.05 } }

interface ImmCell {
  id: string
  name: string
  spec: CellSpec
  dendritic?: boolean
  tags: Tag[]
  where: string
  origin: string
  markers: string
  role: ReactNode
}

const IMM_CELLS: ImmCell[] = [
  { id: 'neutrofilo', name: 'Neutrófilo', spec: CELLS.neutrofilo.spec, tags: ['fagocito', 'granulocito', 'innata'],
    where: 'Sangre (el leucocito más abundante: ~50–70 %) → tejido inflamado en minutos u horas',
    origin: 'Mieloide (granulopoyesis, módulo de granulopoyesis)', markers: 'CD15, CD16, CD66b',
    role: <>Primer fagocito en llegar. Mata con el <b>estallido respiratorio</b> (NADPH oxidasa → especies reactivas de O₂; la mieloperoxidasa forma HOCl), con el contenido de sus gránulos y con las <b>NET</b> (redes de ADN y proteínas antimicrobianas). Vida corta: muere en el foco y forma el pus.</> },
  { id: 'monocito', name: 'Monocito', spec: CELLS.monocito.spec, tags: ['fagocito', 'innata'],
    where: 'Sangre (unos pocos % de los leucocitos); sale a los tejidos', origin: 'Mieloide (monocitopoyesis)', markers: 'CD14 (clásico), CD16 (no clásico)',
    role: <>Fagocito circulante. Al entrar en un tejido inflamado se diferencia a <b>macrófago</b> o a <b>célula dendrítica</b> inflamatoria.</> },
  { id: 'macrofago', name: 'Macrófago', spec: CELLS.macrofago.spec, tags: ['fagocito', 'apc', 'innata'],
    where: 'Residente en todos los tejidos (Kupffer en el hígado, alveolar, microglía, pulpa roja del bazo, senos del ganglio)',
    origin: 'Monocito o progenitores embrionarios (residentes)', markers: 'CD68, CD14, CD163',
    role: <>Fagocito de vida larga y <b>centinela</b>: detecta microbios con sus PRR y libera <b>IL-1, TNF-α e IL-6</b>, que inician la inflamación. Presenta antígeno en MHC II a los T CD4⁺ ya activados (que a su vez lo «activan» con IFN-γ). Limpia células muertas y eritrocitos viejos.</> },
  { id: 'dendritica', name: 'Célula dendrítica', spec: DC_SPEC, dendritic: true, tags: ['apc', 'innata'],
    where: 'Epitelios y tejidos (p. ej., Langerhans en la piel) → por la linfa aferente → paracorteza del ganglio',
    origin: 'Mieloide (progenitor de dendríticas); hay también un tipo plasmacitoide', markers: 'CD11c, MHC II muy alto; CD80/CD86 tras activarse',
    role: <>La <b>APC profesional</b> por excelencia y el <b>puente entre innata y adaptativa</b>: captura antígeno en el tejido, madura al detectar PAMP, viaja al ganglio y es la única capaz de activar a los <b>linfocitos T vírgenes</b> (péptido-MHC + coestimulación).</> },
  { id: 'eosinofilo', name: 'Eosinófilo', spec: CELLS.eosinofilo.spec, tags: ['granulocito', 'innata'],
    where: 'Sangre (~1–4 %) y mucosas (intestino, vías respiratorias)', origin: 'Mieloide (IL-5)', markers: 'Siglec-8, CCR3',
    role: <>Defensa frente a <b>helmintos</b> (parásitos demasiado grandes para fagocitarlos): libera proteínas catiónicas tóxicas (proteína básica mayor). Participa en las reacciones alérgicas.</> },
  { id: 'basofilo', name: 'Basófilo', spec: CELLS.basofilo.spec, tags: ['granulocito', 'innata'],
    where: 'Sangre (< 1 %); entra al tejido en la inflamación alérgica', origin: 'Mieloide (IL-3)', markers: 'FcεRI, CD123',
    role: <>Gránulos con <b>histamina</b> y heparina. Une IgE por su receptor FcεRI: al reconocer el alérgeno libera mediadores (vasodilatación, permeabilidad). Se parece funcionalmente al mastocito.</> },
  { id: 'mastocito', name: 'Mastocito', spec: MAST_SPEC, tags: ['granulocito', 'innata'],
    where: 'Fijo en los tejidos (piel, mucosas, alrededor de los vasos); no circula maduro', origin: 'Mieloide (SCF/KIT); madura en el tejido', markers: 'CD117 (KIT), FcεRI',
    role: <>Centinela de la puerta: al detectar daño, PAMP, anafilotoxinas (C3a, C5a) o IgE + alérgeno <b>desgranula</b> histamina, TNF-α y mediadores lipídicos → vasodilatación y aumento de permeabilidad, los primeros minutos de la inflamación.</> },
  { id: 'nk', name: 'Linfocito NK', spec: CELLS.nk.spec, tags: ['linfocito', 'innata'],
    where: 'Sangre (una minoría de los linfocitos; ≈ 5 % según los apuntes del curso), bazo, hígado', origin: 'Linfoide (se diferencia en la MO)', markers: 'CD56, CD16; sin CD3',
    role: <>Linfocito de la inmunidad <b>innata</b>: sin receptor clonal. Mata con <b>perforina y granzimas</b> a células que perdieron MHC I («falta de lo propio») o que expresan señales de estrés; también mata células cubiertas de IgG (ADCC, vía CD16). Fuente temprana de IFN-γ.</> },
  { id: 'cd4', name: 'Linfocito T CD4⁺', spec: CELLS['linfocito-t'].spec, tags: ['linfocito', 'adaptativa'],
    where: 'Sangre, paracorteza del ganglio, PALS del bazo; recircula', origin: 'Linfoide; madura en el timo', markers: 'CD3, CD4, TCR',
    role: <>«Ayudador» (<i>helper</i>): <b>reconoce péptidos presentados en MHC II</b> y, mediante citocinas y CD40L, ayuda a los linfocitos B (cambio de clase, memoria) y activa a los macrófagos. Subtipos (Th1, Th2, Th17, Tfh, Treg) según las citocinas que produce.</> },
  { id: 'cd8', name: 'Linfocito T CD8⁺', spec: CELLS['linfocito-t'].spec, tags: ['linfocito', 'adaptativa'],
    where: 'Sangre, órganos linfoides; migra al tejido infectado', origin: 'Linfoide; madura en el timo', markers: 'CD3, CD8, TCR',
    role: <>Citotóxico: <b>reconoce péptidos presentados en MHC I</b> (proteínas de la propia célula, p. ej., virales o tumorales) y mata a esa célula con <b>perforinas y granzimas</b> (o Fas-L), sin dañar a las vecinas.</> },
  { id: 'linfocito-b', name: 'Linfocito B', spec: CELLS['linfocito-b'].spec, tags: ['linfocito', 'apc', 'adaptativa'],
    where: 'Folículos de ganglios, bazo y MALT; recircula', origin: 'Linfoide; madura en la MO', markers: 'CD19, CD20, BCR (IgM + IgD)',
    role: <>Reconoce el antígeno <b>nativo</b> (sin procesar) con su BCR, lo internaliza y lo presenta en <b>MHC II</b> al T CD4⁺, que le da ayuda. Con ella se diferencia en célula plasmática o en B de memoria.</> },
  { id: 'plasmatica', name: 'Célula plasmática', spec: CELLS['celula-plasmatica'].spec, tags: ['linfocito', 'adaptativa'],
    where: 'Médula del ganglio, pulpa roja, mucosas; las de vida larga, en la MO', origin: 'Linfocito B activado', markers: 'CD138, CD38; pierde CD20',
    role: <>«Fábrica» de <b>anticuerpos</b>: RER abundante (citoplasma basófilo) y Golgi visible. Secreta el anticuerpo con la misma especificidad que el BCR de su B de origen.</> },
]

export function ImmuneCellGallery() {
  const [filter, setFilter] = useState<Tag | 'todas'>('todas')
  const [sel, setSel] = useState('dendritica')
  const s = IMM_CELLS.find((c) => c.id === sel)!
  const on = (c: ImmCell) => filter === 'todas' || c.tags.includes(filter)

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10 }}>
        <div className="seg" role="group" aria-label="Filtrar células">
          <button className={filter === 'todas' ? 'on' : ''} onClick={() => setFilter('todas')}>Todas</button>
          {(['fagocito', 'granulocito', 'apc', 'linfocito'] as Tag[]).map((t) => (
            <button key={t} className={filter === t ? 'on' : ''} onClick={() => setFilter(t)}>{TAG_LABEL[t]}</button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Filtrar por tipo de inmunidad">
          {(['innata', 'adaptativa'] as Tag[]).map((t) => (
            <button key={t} className={filter === t ? 'on' : ''} onClick={() => setFilter(t)}>{TAG_LABEL[t]}</button>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))', gap: 8 }}>
        {IMM_CELLS.map((c, k) => (
          <button
            key={c.id}
            onClick={() => setSel(c.id)}
            className="card"
            style={{
              padding: '8px 4px 6px', cursor: 'pointer', textAlign: 'center', opacity: on(c) ? 1 : 0.28,
              borderColor: sel === c.id ? 'var(--accent)' : undefined, borderWidth: sel === c.id ? 2 : undefined, transition: 'opacity .25s',
            }}
            aria-pressed={sel === c.id}
          >
            <svg viewBox="0 0 100 100" width={70} height={70} aria-hidden>
              {c.dendritic && <Dendrites />}
              <CellGlyph spec={c.spec} cx={50} cy={50} r={c.spec.shape === 'macrophage' ? 36 : c.dendritic ? 30 : 40} seed={k + 3} />
            </svg>
            <div style={{ fontSize: '.8rem', fontWeight: 600, lineHeight: 1.2, color: 'var(--text)' }}>{c.name}</div>
          </button>
        ))}
      </div>
      <div className="card" style={{ marginTop: 12 }}>
        <div className="btn-row" style={{ gap: 6, marginBottom: 4 }}>
          <h4 style={{ fontSize: '1.08rem', margin: 0 }}>{s.name}</h4>
          {s.tags.map((t) => <span key={t} className="pill" style={{ background: 'var(--bg-sunken)', color: 'var(--text-2)' }}>{TAG_LABEL[t]}</span>)}
        </div>
        <dl className="kv" style={{ margin: '6px 0 10px' }}>
          <dt>Dónde</dt><dd>{s.where}</dd>
          <dt>Origen</dt><dd>{s.origin}</dd>
          <dt>Marcadores</dt><dd>{s.markers}</dd>
        </dl>
        <p style={{ fontSize: '.92rem', margin: 0 }}>{s.role}</p>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        Dibujos esquemáticos con el mismo «motor» que el resto de la guía (tinción tipo Romanowsky). Los porcentajes son del adulto humano y orientativos; los valores de referencia están en el módulo del hemograma.
      </p>
    </div>
  )
}

function Dendrites() {
  const arms = [[-44, -20], [-30, -42], [8, -46], [40, -30], [46, 8], [30, 40], [-6, 46], [-40, 26]]
  return (
    <g stroke="#b4b9dc" strokeWidth={7} strokeLinecap="round" fill="none">
      {arms.map(([dx, dy], i) => (
        <path key={i} d={`M50 50 q ${dx * 0.4} ${dy * 0.7} ${dx} ${dy}`} />
      ))}
    </g>
  )
}

/* ───────────────────────── 2 · Detector de patrones: PAMP/DAMP → PRR ───────────────────────── */

type Loc = 'membrana' | 'endosoma' | 'citosol'

interface Pattern {
  id: string
  label: string
  kind: 'PAMP' | 'DAMP'
  source: string
  receptor: string
  family: string
  loc: Loc
  out: string
  /** id del receptor dibujado que se ilumina */
  rx: string[]
}

const PATTERNS: Pattern[] = [
  { id: 'lps', label: 'LPS', kind: 'PAMP', source: 'Pared de bacterias gramnegativas', receptor: 'TLR4 (con MD-2 y CD14)', family: 'TLR', loc: 'membrana', rx: ['tlr4'],
    out: 'NF-κB → TNF-α, IL-1β, IL-6 (inflamación, fiebre, fase aguda).' },
  { id: 'lipo', label: 'Lipoproteínas', kind: 'PAMP', source: 'Bacterias grampositivas (y otras)', receptor: 'TLR2 (con TLR1 o TLR6)', family: 'TLR', loc: 'membrana', rx: ['tlr2'],
    out: 'NF-κB → citocinas inflamatorias.' },
  { id: 'flag', label: 'Flagelina', kind: 'PAMP', source: 'Flagelo bacteriano', receptor: 'TLR5', family: 'TLR', loc: 'membrana', rx: ['tlr5'],
    out: 'NF-κB → citocinas inflamatorias.' },
  { id: 'manosa', label: 'Manosa / β-glucano', kind: 'PAMP', source: 'Hongos y bacterias (azúcares de superficie)', receptor: 'Lectinas tipo C (dectina-1, receptor de manosa)', family: 'Lectina', loc: 'membrana', rx: ['clr'],
    out: 'Fagocitosis y citocinas. La lectina soluble MBL, que une los mismos azúcares, activa el complemento.' },
  { id: 'arndc', label: 'ARN de doble cadena', kind: 'PAMP', source: 'Virus', receptor: 'TLR3 (endosoma) y RIG-I/MDA5 (citosol)', family: 'TLR y RLR', loc: 'endosoma', rx: ['tlr3', 'rig'],
    out: 'IRF3/IRF7 → interferones de tipo I (IFN-α/β): estado antiviral en las células vecinas.' },
  { id: 'arnmc', label: 'ARN monocatenario', kind: 'PAMP', source: 'Virus de ARN', receptor: 'TLR7 y TLR8', family: 'TLR', loc: 'endosoma', rx: ['tlr7'],
    out: 'IFN de tipo I (sobre todo en las dendríticas plasmacitoides) y citocinas.' },
  { id: 'cpg', label: 'ADN CpG no metilado', kind: 'PAMP', source: 'Bacterias y virus de ADN', receptor: 'TLR9', family: 'TLR', loc: 'endosoma', rx: ['tlr9'],
    out: 'IFN de tipo I y citocinas inflamatorias.' },
  { id: 'mdp', label: 'Peptidoglucano (MDP)', kind: 'PAMP', source: 'Fragmentos de pared bacteriana dentro de la célula', receptor: 'NOD1 / NOD2', family: 'NLR', loc: 'citosol', rx: ['nod'],
    out: 'NF-κB → citocinas; defensa de los epitelios intestinales.' },
  { id: 'atp', label: 'ATP extracelular, cristales', kind: 'DAMP', source: 'Células propias dañadas o necróticas (también urato)', receptor: 'NLRP3 (inflamasoma)', family: 'NLR', loc: 'citosol', rx: ['nlrp3'],
    out: 'Caspasa-1 → corta pro-IL-1β y pro-IL-18 a sus formas activas (inflamación «estéril», sin microbio).' },
  { id: 'hmgb1', label: 'HMGB1', kind: 'DAMP', source: 'Proteína nuclear liberada por células necróticas', receptor: 'TLR4 y RAGE', family: 'TLR', loc: 'membrana', rx: ['tlr4'],
    out: 'Señal de «daño»: inflamación aunque no haya infección.' },
]

// Receptores dibujados: posición y etiqueta
const RX: Record<string, { x: number; y: number; label: string; loc: Loc; rot?: number }> = {
  tlr2: { x: 200, y: 62, label: 'TLR2', loc: 'membrana' },
  tlr4: { x: 290, y: 52, label: 'TLR4', loc: 'membrana' },
  tlr5: { x: 380, y: 50, label: 'TLR5', loc: 'membrana' },
  clr: { x: 470, y: 55, label: 'Lectina C', loc: 'membrana' },
  tlr3: { x: 168, y: 196, label: 'TLR3', loc: 'endosoma' },
  tlr7: { x: 222, y: 236, label: 'TLR7/8', loc: 'endosoma' },
  tlr9: { x: 150, y: 250, label: 'TLR9', loc: 'endosoma' },
  nod: { x: 380, y: 170, label: 'NOD1/2', loc: 'citosol' },
  nlrp3: { x: 470, y: 205, label: 'NLRP3', loc: 'citosol' },
  rig: { x: 340, y: 250, label: 'RIG-I', loc: 'citosol' },
}

export function PatternDetector() {
  const [sel, setSel] = useState('lps')
  const p = PATTERNS.find((x) => x.id === sel)!
  const lit = new Set(p.rx)
  const DARK = '#1d2433'

  return (
    <div>
      <div className="btn-row" style={{ marginBottom: 10, gap: 6 }}>
        {PATTERNS.map((x) => (
          <button key={x.id} className={`btn sm ${sel === x.id ? 'on' : ''}`} onClick={() => setSel(x.id)}>
            <span className="pill" style={{ background: x.kind === 'PAMP' ? 'var(--info-soft)' : 'var(--warn-soft)', color: x.kind === 'PAMP' ? 'var(--info)' : 'var(--warn)', marginRight: 4 }}>{x.kind}</span>
            {x.label}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 640 340" style={{ width: '100%', maxHeight: 400 }} role="img" aria-label="Receptores de reconocimiento de patrones en una célula">
        {/* exterior */}
        <text x={14} y={22} fontSize={12} className="svg-muted">EXTERIOR</text>
        {/* célula */}
        <path d="M60 70 Q 60 40 100 40 L 560 40 Q 600 40 600 70 L 600 300 Q 600 330 560 330 L 100 330 Q 60 330 60 300 Z" fill="#f1ecf7" stroke="#9b8bc0" strokeWidth={3} />
        <text x={585} y={128} fontSize={12} textAnchor="end" fill="#6b5b94">CITOSOL</text>
        {/* núcleo */}
        <ellipse cx={520} cy={290} rx={70} ry={34} fill="#d9cdee" stroke="#7a62ad" strokeWidth={2} />
        <text x={520} y={286} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={600}>Núcleo</text>
        <text x={520} y={302} fontSize={11} textAnchor="middle" fill={DARK}>NF-κB · IRF → genes</text>
        {/* endosoma */}
        <ellipse cx={185} cy={228} rx={80} ry={56} fill={p.loc === 'endosoma' ? '#ffe9b8' : '#e8e1f2'} stroke="#9b8bc0" strokeWidth={2} />
        <text x={185} y={292} fontSize={12} textAnchor="middle" fill="#6b5b94">ENDOSOMA</text>
        {/* membrana resaltada */}
        {p.loc === 'membrana' && <path d="M60 70 Q 60 40 100 40 L 560 40 Q 600 40 600 70" fill="none" stroke="#e0a500" strokeWidth={6} opacity={0.7} />}
        {p.loc === 'citosol' && <rect x={300} y={140} width={240} height={135} rx={16} fill="#ffe9b8" opacity={0.55} />}
        {/* receptores */}
        {Object.entries(RX).map(([id, r]) => {
          const on = lit.has(id)
          const col = on ? '#c0392b' : '#8a7fa8'
          if (r.loc === 'membrana') {
            return (
              <g key={id}>
                <path d={`M${r.x - 7} ${r.y - 12} q -6 -18 -16 -24 M${r.x + 7} ${r.y - 12} q 6 -18 16 -24`} stroke={col} strokeWidth={on ? 5 : 3.5} fill="none" strokeLinecap="round" />
                <rect x={r.x - 8} y={r.y - 14} width={16} height={30} rx={4} fill={col} />
                <text x={r.x} y={r.y + 32} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={on ? 700 : 500}>{r.label}</text>
              </g>
            )
          }
          return (
            <g key={id}>
              <circle cx={r.x} cy={r.y} r={on ? 13 : 10} fill={col} />
              <text x={r.x} y={r.y + 26} fontSize={12} textAnchor="middle" fill={DARK} fontWeight={on ? 700 : 500}>{r.label}</text>
            </g>
          )
        })}
        {/* ligando dibujado junto a cada receptor iluminado */}
        {p.rx.map((id) => {
          const r = RX[id]
          const lx = r.loc === 'membrana' ? r.x : r.x - 20
          const ly = r.loc === 'membrana' ? r.y - 46 : r.y - 18
          return p.kind === 'PAMP'
            ? <polygon key={id} points={`${lx},${ly - 9} ${lx + 9},${ly + 7} ${lx - 9},${ly + 7}`} fill="#2f6fb7" stroke="#fff" strokeWidth={1.5} className="pulse" />
            : <rect key={id} x={lx - 8} y={ly - 8} width={16} height={16} fill="#b7791f" stroke="#fff" strokeWidth={1.5} transform={`rotate(45 ${lx} ${ly})`} className="pulse" />
        })}
        {/* señal al núcleo */}
        {p.rx.map((id) => {
          const r = RX[id]
          return <path key={'s' + id} d={`M${r.x} ${r.y + (r.loc === 'membrana' ? 40 : 18)} Q ${(r.x + 520) / 2} ${Math.max(r.y + 60, 200)} 500 258`} stroke="#c0392b" strokeWidth={2.5} fill="none" className="flow" />
        })}
      </svg>
      <div className="card" style={{ marginTop: 8 }}>
        <dl className="kv">
          <dt>Patrón</dt><dd><b>{p.label}</b> ({p.kind === 'PAMP' ? 'patrón molecular asociado a patógenos/microbios' : 'patrón molecular asociado a daño'}) · {p.source}</dd>
          <dt>Receptor (PRR)</dt><dd>{p.receptor} · familia <b>{p.family}</b> · {p.loc}</dd>
          <dt>Respuesta</dt><dd>{p.out}</dd>
        </dl>
      </div>
      <p className="muted small" style={{ marginTop: 8 }}>
        La ubicación del receptor tiene lógica: los que detectan componentes de la superficie microbiana están en la membrana; los que detectan ácidos nucleicos, en el endosoma (donde se digiere lo fagocitado) o en el citosol (donde se replica un virus). Esquema simplificado.
      </p>
    </div>
  )
}
