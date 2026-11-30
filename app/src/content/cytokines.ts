// Tabla de regulación molecular de la hematopoyesis (pág. 195) como datos.
// `targets`: nodos del árbol (lineage.ts) sobre los que actúa. role 'main' = acción principal según la tabla;
// 'co' = coestimulación o acción secundaria mencionada en el texto o en las figuras.
// `producers` es contexto añadido (no figura en el PDF). EPO, TPO, G-CSF, GM-CSF e IL-3 se verificaron con las fuentes de
// src/content/sources/m05.ts; los productores de M-CSF, TGF-β y TNF-α son orientativos (conocimiento general, sin cita).

export interface Cytokine {
  id: string
  name: string
  full: string
  effect: 'stim' | 'inhib'
  activity: string
  targets: { node: string; role: 'main' | 'co'; inhib?: boolean }[]
  producers: string
  glossId: string
  note?: string
}

export const CYTOKINES: Cytokine[] = [
  {
    id: 'mcsf', name: 'CSF-1 o M-CSF', full: 'Factor estimulante de colonias 1 o de macrófagos', effect: 'stim',
    activity: 'Estimula la producción y diferenciación de los monocitos.',
    targets: [{ node: 'ufcm', role: 'main' }, { node: 'monocito', role: 'main' }],
    producers: 'Células estromales/fibroblastos, endotelio, macrófagos.', glossId: 'm-csf',
    note: 'En la Fig. 10 actúa sobre el paso UFC-GM → UFC-M.',
  },
  {
    id: 'gcsf', name: 'G-CSF', full: 'Factor estimulante de granulocitos', effect: 'stim',
    activity: 'Estimula la producción y diferenciación de los granulocitos. Coestimula los progenitores inmaduros junto con otras citocinas.',
    targets: [
      { node: 'ufcg', role: 'main' }, { node: 'neutrofilo', role: 'main' }, { node: 'eosinofilo', role: 'main' }, { node: 'basofilo', role: 'main' },
      { node: 'cmp', role: 'co' }, { node: 'gemm', role: 'co' },
    ],
    producers: 'Macrófagos, linfocitos T, endotelio y fibroblastos, tras estímulos inflamatorios (IL-1, TNF-α, LPS). En la infección bacteriana sistémica, el endotelio es una fuente principal (demostrado en ratón).', glossId: 'g-csf',
  },
  {
    id: 'gmcsf', name: 'GM-CSF', full: 'Factor estimulante de colonias de granulocitos-macrófagos', effect: 'stim',
    activity: 'Estimula a UFC-GM y la diferenciación de monocitos, neutrófilos, eosinófilos y basófilos.',
    targets: [
      { node: 'gm', role: 'main' }, { node: 'ufcg', role: 'main' }, { node: 'ufcm', role: 'main' },
      { node: 'monocito', role: 'main' }, { node: 'neutrofilo', role: 'main' }, { node: 'eosinofilo', role: 'main' }, { node: 'basofilo', role: 'main' },
    ],
    producers: 'Linfocitos T activados, macrófagos, endotelio y fibroblastos.', glossId: 'gm-csf',
  },
  {
    id: 'epo', name: 'EPO', full: 'Eritropoyetina', effect: 'stim',
    activity: 'Estimula la producción de eritrocitos.',
    targets: [{ node: 'cmhe', role: 'main' }, { node: 'ufce', role: 'main' }, { node: 'eritrocito', role: 'main' }, { node: 'mege', role: 'co' }],
    producers: 'Riñón: células de tipo fibroblasto intersticiales peritubulares (células REP) de la corteza profunda y la médula externa, en respuesta a la hipoxia vía HIF-2. El hígado es la fuente principal en el feto; en el adulto aporta EPO sobre todo en la hipoxia intensa.', glossId: 'epo',
    note: 'Fig. 5: actúa sobre CMHem-E y UFC-E. Fig. 12: junto con la TPO actúa sobre la UFC-MegE.',
  },
  {
    id: 'tpo', name: 'TPO', full: 'Trombopoyetina', effect: 'stim',
    activity: 'Regulador principal de proliferación y diferenciación de los megacariocitos. Coestimula a las células madre pluripotenciales. Promueve la eritropoyesis de forma sinérgica con la eritropoyetina.',
    targets: [
      { node: 'ufcmeg', role: 'main' }, { node: 'megacariocito', role: 'main' }, { node: 'plaqueta', role: 'main' }, { node: 'mege', role: 'main' },
      { node: 'cmhem', role: 'co' }, { node: 'cmp', role: 'co' }, { node: 'ufce', role: 'co' },
    ],
    producers: 'Hepatocitos. Clásicamente se consideró una producción constante, cuyo nivel libre regulan las plaquetas y los megacariocitos al captarla y degradarla (vía c-Mpl); hoy se sabe que la síntesis también se regula (plaquetas envejecidas captadas por el hígado, IL-6).', glossId: 'tpo',
  },
  {
    id: 'il3', name: 'IL-3', full: 'Interleucina 3', effect: 'stim',
    activity: 'Estimula la serie mieloide y también a la CMP.',
    targets: [
      { node: 'cmp', role: 'main' }, { node: 'gemm', role: 'main' }, { node: 'gm', role: 'main' }, { node: 'mege', role: 'main' },
      { node: 'ufcg', role: 'co' }, { node: 'ufcm', role: 'co' }, { node: 'cmhe', role: 'co' }, { node: 'ufcmeg', role: 'co' },
    ],
    producers: 'Sobre todo linfocitos T activados (y, en menor medida, otras células inmunitarias). Casi no se detecta en reposo: se produce en la inflamación.', glossId: 'il3',
  },
  {
    id: 'tgfb', name: 'TGF-β', full: 'Factor de crecimiento transformante β', effect: 'inhib',
    activity: 'Inhiben a los progenitores inmaduros pluripotenciales, pero estimulan a los maduros.',
    targets: [{ node: 'cmhem', role: 'main', inhib: true }, { node: 'cmp', role: 'main', inhib: true }],
    producers: 'Muchas células: plaquetas y megacariocitos, macrófagos, células del estroma.', glossId: 'tgf-b',
    note: 'El texto no especifica cuáles son los «maduros» estimulados; en el árbol solo se marcan las dianas inhibidas.',
  },
  {
    id: 'tnfa', name: 'TNF-α', full: 'Factor de necrosis tumoral α', effect: 'inhib',
    activity: 'Inhiben a los progenitores inmaduros pluripotenciales, pero estimulan a los maduros.',
    targets: [{ node: 'cmhem', role: 'main', inhib: true }, { node: 'cmp', role: 'main', inhib: true }],
    producers: 'Macrófagos activados y linfocitos T (sube en la inflamación).', glossId: 'tnf-a',
    note: 'Comparte fila con el TGF-β en la tabla original.',
  },
]

export const cytokine = (id: string) => CYTOKINES.find((c) => c.id === id)
export const cytokinesOn = (nodeId: string) => CYTOKINES.filter((c) => c.targets.some((t) => t.node === nodeId))
