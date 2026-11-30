// Catálogo de células: aspecto (para CellGlyph) + tamaño en µm.
// `um` = tamaño PRINCIPAL. Desde la adaptación a Medicina es el valor HUMANO siempre que hay una fuente humana abierta
// (atlas de Taylor y Doty en LibreTexts, OpenStax A&P 2e §18.3–18.4, Patel et al. 2005); `human: true` lo marca.
// `pdfSize: true` = el tamaño figura en el capítulo veterinario (y se usa como principal porque no hay un dato humano mejor).
// `sizeNote` = los otros valores (PDF veterinario, perro…), para mostrarlos en las fichas.

import type { CellSpec } from '../components/diagrams/CellGlyph'

export type Lineage = 'stem' | 'ery' | 'gran' | 'mono' | 'meg' | 'lymph'

export interface CellDef {
  id: string
  name: string
  lineage: Lineage
  um: [number, number]
  pdfSize: boolean
  /** el tamaño principal es humano */
  human?: boolean
  /** otros tamaños (PDF veterinario, perro…) */
  sizeNote?: string
  spec: CellSpec
}

export const LINEAGE_COLOR: Record<Lineage, string> = {
  stem: 'var(--l-stem)', ery: 'var(--l-ery)', gran: 'var(--l-gran)', mono: 'var(--l-mono)', meg: 'var(--l-meg)', lymph: 'var(--l-lymph)',
}
export const LINEAGE_NAME: Record<Lineage, string> = {
  stem: 'Células madre / progenitores', ery: 'Eritroide', gran: 'Granulocítico', mono: 'Monocítico', meg: 'Megacariocítico', lymph: 'Linfoide',
}

const progenitor = (cyto = 0.15): CellSpec => ({ cyto, nucleus: { shape: 'round', r: 0.72, density: 0.25, nucleoli: 1 } })

export const CELLS: Record<string, CellDef> = {
  // ── Progenitores (morfológicamente indistinguibles: se parecen a linfocitos pequeños-medianos) ──
  cmhem: { id: 'cmhem', name: 'CMHem', lineage: 'stem', um: [8, 10], pdfSize: false, spec: { cyto: 0.2, nucleus: { shape: 'round', r: 0.74, density: 0.35, nucleoli: 1 } } },
  progenitor: { id: 'progenitor', name: 'Progenitor (UFC)', lineage: 'stem', um: [8, 12], pdfSize: false, spec: progenitor() },

  // ── Eritroide ──
  proeritroblasto: { id: 'proeritroblasto', name: 'Proeritroblasto', lineage: 'ery', um: [14, 19], pdfSize: false, human: true, sizeNote: 'PDF (veterinario): 20–25 µm',
    spec: { cyto: 0.12, shape: 'oval', nucleus: { shape: 'round', r: 0.74, density: 0.2, nucleoli: 2 } } },
  'eritroblasto-basofilo': { id: 'eritroblasto-basofilo', name: 'Eritroblasto basófilo', lineage: 'ery', um: [12, 15], pdfSize: false, human: true, sizeNote: 'PDF (veterinario): 16–18 µm',
    spec: { cyto: 0.0, golgi: true, nucleus: { shape: 'round', r: 0.62, density: 0.5, nucleoli: 0, dx: -0.08 } } },
  'eritroblasto-policromatofilo': { id: 'eritroblasto-policromatofilo', name: 'Eritroblasto policromatófilo', lineage: 'ery', um: [10, 15], pdfSize: false, human: true, sizeNote: 'PDF (veterinario): 12–15 µm',
    spec: { cyto: 0.5, nucleus: { shape: 'round', r: 0.55, density: 0.72 } } },
  'eritroblasto-ortocromatico': { id: 'eritroblasto-ortocromatico', name: 'Eritroblasto ortocromático (normoblasto)', lineage: 'ery', um: [8, 12], pdfSize: false, human: true, sizeNote: 'PDF (veterinario): 10–15 µm',
    spec: { cyto: 0.9, nucleus: { shape: 'pyknotic', r: 0.34, density: 1, dx: 0.3, dy: -0.1 } } },
  reticulocito: { id: 'reticulocito', name: 'Reticulocito', lineage: 'ery', um: [7, 10], pdfSize: false, human: true, sizeNote: 'Algo mayor que el eritrocito maduro', // humano: 7–10 µm (Taylor y Doty)
    spec: { cyto: 0.82, shape: 'retic' } },
  eritrocito: { id: 'eritrocito', name: 'Eritrocito', lineage: 'ery', um: [7.5, 8], pdfSize: false, human: true, sizeNote: 'Perro: 6,3–7,7 µm; gato y caballo ≈ 5–6; cabra ≈ 3,4', // humano ≈ 7–8 µm (OpenStax), 7,8 en los apuntes del curso; perro 6,3–7,7 (Adili et al. 2016)
    spec: { cyto: 1, shape: 'rbc' } },

  // ── Granulocítico ──
  // Tamaños HUMANOS (revisados con fuentes, ver src/content/sources/m07.ts y m16.ts): precursores según el atlas de hematología
  // humana de Taylor y Doty (LibreTexts); neutrófilo y banda de perro y gato ≈ 10–14 µm, valor medio 12 µm (Metcalf, Today's Vet Practice 2025; Schlemmer y Garner 2025, citada en M00, dan ≈ 10–12 µm en el perro) — dato veterinario;
  // eosinófilo y basófilo 10–16 µm (atlas humano).
  mieloblasto: { id: 'mieloblasto', human: true, name: 'Mieloblasto', lineage: 'gran', um: [12, 20], pdfSize: false,
    spec: { cyto: 0.02, nucleus: { shape: 'round', r: 0.72, density: 0.15, nucleoli: 4 } } },
  promielocito: { id: 'promielocito', human: true, name: 'Promielocito', lineage: 'gran', um: [15, 23], pdfSize: false,
    spec: { cyto: 0.22, nucleus: { shape: 'round', r: 0.6, density: 0.3, nucleoli: 1, dx: -0.22 }, granules: { type: 'primary', n: 40 } } },
  mielocito: { id: 'mielocito', human: true, name: 'Mielocito', lineage: 'gran', um: [10, 18], pdfSize: false,
    spec: { cyto: 0.42, nucleus: { shape: 'indented', r: 0.58, density: 0.5, dx: -0.12 }, granules: { type: 'fine', n: 50 } } },
  metamielocito: { id: 'metamielocito', human: true, name: 'Metamielocito (neutrófilo)', lineage: 'gran', um: [10, 18], pdfSize: false,
    spec: { cyto: 0.62, cytoColor: '#e7cfd9', nucleus: { shape: 'kidney', r: 0.56, density: 0.65 }, granules: { type: 'neutro', n: 60 } } },
  banda: { id: 'banda', name: 'Neutrófilo en banda', lineage: 'gran', um: [10, 14], pdfSize: false, human: true, sizeNote: 'Atlas humano: 10–16 µm; perro y gato ≈ 10–14',
    spec: { cyto: 0.62, cytoColor: '#ecd8e0', nucleus: { shape: 'horseshoe', r: 0.62, density: 0.8 }, granules: { type: 'neutro', n: 60 } } },
  neutrofilo: { id: 'neutrofilo', name: 'Neutrófilo segmentado', lineage: 'gran', um: [10, 12], pdfSize: false, human: true, sizeNote: 'OpenStax y apuntes del curso: 10–12 µm; atlas humano 10–16; perro ≈ 10–12',
    spec: { cyto: 0.62, cytoColor: '#eedde4', nucleus: { shape: 'segmented', r: 0.68, density: 0.88, lobes: 4 }, granules: { type: 'neutro', n: 60 } } },
  'metamielocito-eosinofilo': { id: 'metamielocito-eosinofilo', name: 'Metamielocito eosinófilo', lineage: 'gran', um: [10, 18], pdfSize: false,
    spec: { cyto: 0.7, cytoColor: '#eccdd0', nucleus: { shape: 'kidney', r: 0.52, density: 0.65 }, granules: { type: 'eosino', n: 45 } } },
  eosinofilo: { id: 'eosinofilo', name: 'Eosinófilo maduro', lineage: 'gran', um: [10, 16], pdfSize: false, human: true, sizeNote: 'Atlas humano: 10–16 µm; OpenStax: 10–12',
    spec: { cyto: 0.7, cytoColor: '#eed3d4', nucleus: { shape: 'bilobed', r: 0.56, density: 0.85 }, granules: { type: 'eosino', n: 55 } } },
  'metamielocito-basofilo': { id: 'metamielocito-basofilo', name: 'Metamielocito basófilo', lineage: 'gran', um: [10, 18], pdfSize: false,
    spec: { cyto: 0.45, cytoColor: '#d9cfe6', nucleus: { shape: 'kidney', r: 0.52, density: 0.6 }, granules: { type: 'baso', n: 34 } } },
  basofilo: { id: 'basofilo', name: 'Basófilo maduro', lineage: 'gran', um: [10, 14], pdfSize: false, human: true, sizeNote: 'Atlas humano: 10–16 µm; OpenStax: 8–10',
    spec: { cyto: 0.45, cytoColor: '#d8d0e8', nucleus: { shape: 'segmented', r: 0.6, density: 0.75, lobes: 3 }, granules: { type: 'baso', n: 30 } } },

  // ── Monocítico ──
  // Monoblasto, promonocito y monocito: atlas de hematología humana de Taylor y Doty (LibreTexts). Macrófago: muy variable;
  // macrófago alveolar humano ≈ 21 µm, de mono ≈ 15 µm, de roedores más pequeño (Krombach et al. 1997, vía BioNumbers).
  monoblasto: { id: 'monoblasto', human: true, name: 'Monoblasto', lineage: 'mono', um: [12, 20], pdfSize: false,
    spec: { cyto: 0.08, nucleus: { shape: 'round', r: 0.7, density: 0.2, nucleoli: 2 } } },
  promonocito: { id: 'promonocito', human: true, name: 'Promonocito', lineage: 'mono', um: [10, 16], pdfSize: false,
    spec: { cyto: 0.2, nucleus: { shape: 'indented', r: 0.64, density: 0.28 }, granules: { type: 'nonspecific', n: 22 } } },
  monocito: { id: 'monocito', name: 'Monocito', lineage: 'mono', um: [12, 20], pdfSize: false, human: true, sizeNote: 'OpenStax y atlas humano: 12–20 µm; apuntes del curso ≈ 18; perro ≈ 15–20',
    spec: { cyto: 0.3, cytoColor: '#b9bcd9', shape: 'irregular', nucleus: { shape: 'kidney', r: 0.6, density: 0.45, dx: -0.05 }, granules: { type: 'nonspecific', n: 26 } } },
  macrofago: { id: 'macrofago', name: 'Macrófago', lineage: 'mono', um: [15, 25], pdfSize: false, human: true, sizeNote: 'Muy variable; alveolar humano ≈ 21 µm',
    spec: { cyto: 0.4, cytoColor: '#c8c3dc', shape: 'macrophage', nucleus: { shape: 'oval', r: 0.36, density: 0.45, dx: -0.1 }, granules: { type: 'nonspecific', n: 40 } } },

  // ── Linfoide ── (tamaños orientativos verificados con StatPearls, datos humanos: linfocitos pequeños 6–9 µm, grandes 9–15 µm;
  //    célula plasmática 14–20 µm. Ver src/content/sources/m09.ts)
  'linfoblasto': { id: 'linfoblasto', name: 'Precursor linfoide (pro/pre)', lineage: 'lymph', um: [9, 14], pdfSize: false,
    spec: { cyto: 0.05, nucleus: { shape: 'round', r: 0.78, density: 0.35, nucleoli: 1 } } },
  linfocito: { id: 'linfocito', name: 'Linfocito pequeño', lineage: 'lymph', um: [6, 9], pdfSize: false, human: true, sizeNote: 'Linfocito grande: 10–14 µm (OpenStax); apuntes del curso: 6–15 µm',
    spec: { cyto: 0.15, cytoColor: '#8fa6dc', nucleus: { shape: 'indented', r: 0.82, density: 0.9, dx: 0.04 } } },
  'linfocito-t': { id: 'linfocito-t', name: 'Linfocito T', lineage: 'lymph', um: [6, 9], pdfSize: false, human: true,
    spec: { cyto: 0.15, cytoColor: '#8fa6dc', nucleus: { shape: 'round', r: 0.82, density: 0.9 } } },
  'linfocito-b': { id: 'linfocito-b', name: 'Linfocito B', lineage: 'lymph', um: [6, 9], pdfSize: false, human: true,
    spec: { cyto: 0.15, cytoColor: '#8fa6dc', nucleus: { shape: 'round', r: 0.8, density: 0.88, dx: -0.04 } } },
  nk: { id: 'nk', name: 'Linfocito NK', lineage: 'lymph', um: [10, 14], pdfSize: false, human: true, sizeNote: 'Linfocito grande granular (OpenStax: linfocitos grandes 10–14 µm)',
    spec: { cyto: 0.2, cytoColor: '#a9b8e2', nucleus: { shape: 'indented', r: 0.6, density: 0.75, dx: -0.12 }, granules: { type: 'primary', n: 12 } } },
  'celula-plasmatica': { id: 'celula-plasmatica', name: 'Célula plasmática', lineage: 'lymph', um: [14, 20], pdfSize: false, human: true,
    spec: { cyto: 0.0, shape: 'plasma', golgi: true, nucleus: { shape: 'round', r: 0.42, density: 0.8, dx: -0.42 } } },

  // ── Megacariocítico ── Megacarioblasto y promegacariocito: PDF (dentro de los rangos humanos del atlas: 15–50 y 20–80 µm).
  //    Megacariocito humano 50–100 µm (OpenStax; ~100 µm en Patel et al. 2005; el PDF da 100–200). Plaqueta humana 2–3 µm
  //    (Patel et al. 2005; apuntes del curso). Ver src/content/sources/m10.ts.
  megacarioblasto: { id: 'megacarioblasto', name: 'Megacarioblasto', lineage: 'meg', um: [15, 25], pdfSize: true, sizeNote: 'Atlas humano: 15–50 µm',
    spec: { cyto: 0.05, nucleus: { shape: 'kidney', r: 0.72, density: 0.45 } } },
  promegacariocito: { id: 'promegacariocito', name: 'Promegacariocito', lineage: 'meg', um: [40, 50], pdfSize: true, sizeNote: 'Atlas humano: 20–80 µm',
    spec: { cyto: 0.35, nucleus: { shape: 'lobulating', r: 0.62, density: 0.6, lobes: 3 }, granules: { type: 'mega', n: 60 } } },
  megacariocito: { id: 'megacariocito', name: 'Megacariocito', lineage: 'meg', um: [50, 100], pdfSize: false, human: true, sizeNote: 'PDF (veterinario): 100–200 µm; atlas humano 35–160',
    spec: { cyto: 0.78, cytoColor: '#e2b6cc', shape: 'irregular', nucleus: { shape: 'multilobed', r: 0.42, density: 0.75, lobes: 8 }, granules: { type: 'mega', n: 260 } } },
  plaqueta: { id: 'plaqueta', name: 'Plaqueta', lineage: 'meg', um: [2, 3], pdfSize: false, human: true, sizeNote: 'OpenStax: 2–4 µm; perro 2–4; gato hasta el tamaño de un eritrocito',
    spec: { cyto: 0.4, shape: 'platelet', granules: { type: 'primary', n: 5 } } },
}

export const cell = (id: string) => CELLS[id]
