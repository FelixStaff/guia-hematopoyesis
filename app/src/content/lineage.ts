// Árbol de linajes hematopoyéticos como datos (Figs. 4 y 11 del capítulo + UFC-Meg de la trombopoyesis).

import type { Lineage } from './cells'

export type NodeKind = 'stem' | 'progenitor' | 'mature'
export type Potency = 'pluripotente' | 'multipotente' | 'bipotente' | 'tripotente' | 'unipotente' | 'célula madura'

export interface LNode {
  id: string
  label: string
  full: string
  aka?: string[]
  kind: NodeKind
  lineage: Lineage
  potency: Potency
  selfRenew: boolean
  children: string[]
  where: string
  module: number
  /** id en CELLS para dibujarla */
  cellId: string
  glossId?: string
  desc: string
}

export const LINEAGE_NODES: LNode[] = [
  { id: 'cmhem', label: 'CMHem', full: 'Célula madre hematopoyética pluripotente', kind: 'stem', lineage: 'stem', potency: 'pluripotente', selfRenew: true,
    children: ['cmp'], where: 'Médula ósea (nichos endostal y vascular); muchas en G0', module: 1, cellId: 'cmhem', glossId: 'cmhem',
    desc: 'Raíz de todo el árbol. Es la única célula que se autorrenueva: al dividirse, una hija sigue siendo CMHem y la otra empieza a diferenciarse. Es escasa y prolifera poco.' },
  { id: 'cmp', label: 'CMP / UFC-ML', full: 'Célula madre pluripotencial / unidad formadora de colonias mielolinfoides', aka: ['CMP', 'UFC-ML'], kind: 'progenitor', lineage: 'stem', potency: 'multipotente', selfRenew: false,
    children: ['gemm', 'pl'], where: 'Médula ósea', module: 4, cellId: 'progenitor', glossId: 'ufc-ml',
    desc: 'En la Fig. 4 es el primer descendiente de la CMHem, todavía capaz de originar las dos grandes ramas: la mieloide y la linfoide.' },
  { id: 'gemm', label: 'UFC-GEMM', full: 'Unidad formadora de colonias granulocítica, eritroide, monocítica y megacariocítica', aka: ['PM', 'progenitora mieloide'], kind: 'progenitor', lineage: 'stem', potency: 'multipotente', selfRenew: false,
    children: ['gm', 'mege'], where: 'Médula ósea', module: 4, cellId: 'progenitor', glossId: 'ufc-gemm',
    desc: 'Progenitor mieloide: origina colonias de todas las células mieloides. Da dos tipos de células madre: UFC-MegE y UFC-GM. No se autorrenueva.' },
  { id: 'gm', label: 'UFC-GM', full: 'Unidad formadora de colonias granulocítica-monocítica', aka: ['célula madre granulocítica-monocítica'], kind: 'progenitor', lineage: 'gran', potency: 'bipotente', selfRenew: false,
    children: ['ufcg', 'ufcm'], where: 'Médula ósea', module: 7, cellId: 'progenitor', glossId: 'ufc-gm',
    desc: 'Origina la UFC de granulocitos y la UFC monocítica. Por eso monocitos y granulocitos comparten origen aunque los monocitos sean agranulocitos.' },
  { id: 'ufcg', label: 'UFC-G', full: 'Unidad formadora de colonias de granulocitos', kind: 'progenitor', lineage: 'gran', potency: 'tripotente', selfRenew: false,
    children: ['basofilo', 'eosinofilo', 'neutrofilo'], where: 'Médula ósea', module: 7, cellId: 'progenitor', glossId: 'ufc-g',
    desc: 'Forma tres colonias diferentes que originan los mieloblastos basófilos, eosinófilos y neutrófilos.' },
  { id: 'ufcm', label: 'UFC-M', full: 'Unidad formadora de colonias monocítica', kind: 'progenitor', lineage: 'mono', potency: 'unipotente', selfRenew: false,
    children: ['monocito'], where: 'Médula ósea', module: 8, cellId: 'progenitor', glossId: 'ufc-m',
    desc: 'Unipotente: origina los monoblastos, precursores de los monocitos. Estimulada por M-CSF.' },
  { id: 'mege', label: 'UFC-MegE', full: 'Unidad formadora de colonias megacariocítica-eritroide', aka: ['célula madre megacariocítica-eritroide'], kind: 'progenitor', lineage: 'stem', potency: 'bipotente', selfRenew: false,
    children: ['cmhe', 'ufcmeg'], where: 'Médula ósea', module: 10, cellId: 'progenitor', glossId: 'ufc-mege',
    desc: 'Bipotente: origina los linajes megacariocítico (plaquetas) y eritroide (eritrocitos).' },
  { id: 'cmhe', label: 'CMHem-E', full: 'Célula madre hematopoyética eritroide', kind: 'progenitor', lineage: 'ery', potency: 'unipotente', selfRenew: false,
    children: ['ufce'], where: 'Médula ósea', module: 6, cellId: 'progenitor', glossId: 'cmhem-e',
    desc: 'Unipotente, específica del linaje eritroide. Sensible a la EPO.' },
  { id: 'ufce', label: 'UFC-E', full: 'Unidad formadora de colonias eritroide', kind: 'progenitor', lineage: 'ery', potency: 'unipotente', selfRenew: false,
    children: ['eritrocito'], where: 'Médula ósea', module: 6, cellId: 'progenitor', glossId: 'ufc-e',
    desc: 'Por proliferación y diferenciación forma los proeritroblastos. Muy sensible a la EPO.' },
  { id: 'ufcmeg', label: 'UFC-Meg', full: 'Unidad formadora de colonias megacariocítica', kind: 'progenitor', lineage: 'meg', potency: 'unipotente', selfRenew: false,
    children: ['megacariocito'], where: 'Médula ósea', module: 10, cellId: 'progenitor', glossId: 'ufc-meg',
    desc: 'Aparece en el texto de la trombopoyesis (no en la Fig. 4): de ella derivan los megacarioblastos.' },
  { id: 'megacariocito', label: 'Megacariocito', full: 'Megacariocito', kind: 'progenitor', lineage: 'meg', potency: 'unipotente', selfRenew: false,
    children: ['plaqueta'], where: 'Médula ósea, junto al endotelio sinusoidal', module: 10, cellId: 'megacariocito', glossId: 'megacariocito',
    desc: 'Célula gigante (50–100 µm en el humano; capítulo: 100–200 µm), poliploide por endomitosis. No circula: fragmenta su citoplasma en proplaquetas hacia el sinusoide.' },
  { id: 'pl', label: 'PL / UFC-L', full: 'Progenitora linfoide (célula madre linfoide, CML)', aka: ['CML', 'PL', 'UFC-L'], kind: 'progenitor', lineage: 'lymph', potency: 'multipotente', selfRenew: false,
    children: ['cmlt', 'cmlb'], where: 'Médula ósea', module: 9, cellId: 'progenitor', glossId: 'pl',
    desc: 'Prolifera y origina las células madre unipotentes específicas de línea: CMLT y CMLB. No se autorrenueva.' },
  { id: 'cmlt', label: 'CMLT', full: 'Célula madre linfoide T', kind: 'progenitor', lineage: 'lymph', potency: 'bipotente', selfRenew: false,
    children: ['linfocito-t', 'nk'], where: 'MO → sangre → timo (linaje T); el linaje NK queda en la MO', module: 9, cellId: 'linfoblasto', glossId: 'cmlt',
    desc: 'El texto de la pág. 193 la llama unipotente (precursora de T); según la Fig. 11 y la pág. 201 también origina los NK, que se diferencian en la MO.' },
  { id: 'cmlb', label: 'CMLB', full: 'Célula madre linfoide B', kind: 'progenitor', lineage: 'lymph', potency: 'unipotente', selfRenew: false,
    children: ['linfocito-b'], where: 'MO (mayoría de mamíferos); placas de Peyer (rumiantes); bolsa de Fabricio (aves)', module: 9, cellId: 'linfoblasto', glossId: 'cmlb',
    desc: 'Precursora de los linfocitos B (pro-B → pre-B → linfocito B).' },
  { id: 'linfocito-b', label: 'Linfocito B', full: 'Linfocito B', kind: 'mature', lineage: 'lymph', potency: 'unipotente', selfRenew: false,
    children: ['plasmatica'], where: 'Sangre, tejidos y órganos linfoides secundarios', module: 9, cellId: 'linfocito-b', glossId: 'linfocito-b',
    desc: 'Circula desde la MO (o las placas de Peyer) a tejidos y órganos linfoides secundarios. Frente a una reacción inflamatoria puede diferenciarse a célula plasmática.' },

  // ── Células maduras (hojas) ──
  { id: 'basofilo', label: 'Basófilo', full: 'Basófilo', kind: 'mature', lineage: 'gran', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Sangre → tejido conectivo', module: 7, cellId: 'basofilo', glossId: 'basofilo', desc: 'Granulocito con gránulos afines a colorantes básicos.' },
  { id: 'eosinofilo', label: 'Eosinófilo', full: 'Eosinófilo', kind: 'mature', lineage: 'gran', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Sangre → tejido conectivo', module: 7, cellId: 'eosinofilo', glossId: 'eosinofilo', desc: 'Granulocito con gránulos afines a la eosina; maduro bilobulado.' },
  { id: 'neutrofilo', label: 'Neutrófilo', full: 'Neutrófilo (en banda → segmentado)', kind: 'mature', lineage: 'gran', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Sangre (reservas marginal y circulante) → tejido conectivo', module: 7, cellId: 'neutrofilo', glossId: 'neutrofilo', desc: 'La Fig. 4 muestra el neutrófilo en banda y el segmentado (3–5 lóbulos).' },
  { id: 'monocito', label: 'Monocito', full: 'Monocito (→ macrófago)', kind: 'mature', lineage: 'mono', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Sangre → tejido conectivo (macrófago)', module: 8, cellId: 'monocito', glossId: 'monocito', desc: 'Agranulocito fagocítico; en el tejido se diferencia a macrófago, que puede proliferar.' },
  { id: 'eritrocito', label: 'Eritrocito', full: 'Eritrocito (glóbulo rojo)', kind: 'mature', lineage: 'ery', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Sangre', module: 6, cellId: 'eritrocito', glossId: 'eritrocito', desc: 'Anucleado en mamíferos; acidófilo por la hemoglobina.' },
  { id: 'plaqueta', label: 'Plaquetas', full: 'Plaquetas', kind: 'mature', lineage: 'meg', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Sangre', module: 10, cellId: 'plaqueta', glossId: 'plaqueta', desc: 'Fragmentos citoplasmáticos del megacariocito (proplaqueta → preplaquetas → plaquetas).' },
  { id: 'linfocito-t', label: 'Linfocito T', full: 'Linfocito T', kind: 'mature', lineage: 'lymph', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Madura en el timo (pro-T → pre-T → T) → sangre y órganos linfoides', module: 9, cellId: 'linfocito-t', glossId: 'linfocito-t', desc: 'Selección positiva y negativa en el timo.' },
  { id: 'nk', label: 'NK', full: 'Linfocito natural killer', kind: 'mature', lineage: 'lymph', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Se diferencia en la MO', module: 9, cellId: 'nk', glossId: 'nk', desc: 'Sin receptores ni marcadores del linaje T; linfocito grande con gránulos.' },
  { id: 'plasmatica', label: 'C. plasmática', full: 'Célula plasmática', kind: 'mature', lineage: 'lymph', potency: 'célula madura', selfRenew: false, children: [],
    where: 'Tejidos (reacción inflamatoria)', module: 9, cellId: 'celula-plasmatica', glossId: 'celula-plasmatica', desc: 'Linfocito B diferenciado que sintetiza y secreta anticuerpos.' },
]

export const NODE = new Map(LINEAGE_NODES.map((n) => [n.id, n]))
export const PARENT = new Map<string, string>()
LINEAGE_NODES.forEach((n) => n.children.forEach((c) => PARENT.set(c, n.id)))

/** Células maduras finales (hojas), en el orden en que se dibujan. */
export const LEAVES = LINEAGE_NODES.filter((n) => n.children.length === 0).map((n) => n.id)

export function ancestors(id: string): string[] {
  const out: string[] = []
  let p = PARENT.get(id)
  while (p) { out.unshift(p); p = PARENT.get(p) }
  return out
}

export function descendants(id: string): string[] {
  const n = NODE.get(id)
  if (!n) return []
  return n.children.flatMap((c) => [c, ...descendants(c)])
}

/** Conjunto de destinos maduros alcanzables (hojas). Su tamaño es la "potencialidad". */
export function reachableLeaves(id: string): string[] {
  const n = NODE.get(id)
  if (!n) return []
  if (n.children.length === 0) return [id]
  return n.children.flatMap(reachableLeaves)
}
