// Secuencias de maduración de cada linaje, con las características del capítulo.
// ncRatio: fracción aproximada del área celular ocupada por el núcleo (para gráficos; estimación visual).
// basophilia: 1 = citoplasma intensamente basófilo, 0 = acidófilo/no basófilo.
// mitosis: capacidad de división del estadio.

export interface Stage {
  cellId: string
  name: string
  um: [number, number]
  umFromPdf: boolean
  nucleus: string
  nucleoli: string
  cytoplasm: string
  mitosis: 'sí' | 'alta' | 'baja' | 'no' | 'endomitosis' | '—'
  ncRatio: number
  basophilia: number
  hb?: number
  notes?: string
  where?: string
}

export const ERYTHRO: Stage[] = [
  { cellId: 'proeritroblasto', name: 'Proeritroblasto', um: [20, 25], umFromPdf: true,
    nucleus: 'Grande, central, cromatina laxa', nucleoli: '1–2', cytoplasm: 'Moderadamente basófilo', mitosis: 'sí',
    ncRatio: 0.62, basophilia: 0.7, hb: 0.02, notes: 'Célula grande y ovalada. Tras una división mitótica se diferencia a eritroblasto basófilo.' },
  { cellId: 'eritroblasto-basofilo', name: 'Eritroblasto basófilo', um: [16, 18], umFromPdf: true,
    nucleus: 'Más pequeño y más denso', nucleoli: 'Sin nucléolo evidente', cytoplasm: 'Intensamente basófilo, salvo un área pálida (complejo de Golgi)', mitosis: 'sí',
    ncRatio: 0.5, basophilia: 1, hb: 0.1, notes: 'Máxima basofilia: el citoplasma está lleno de polirribosomas que empiezan a fabricar hemoglobina.' },
  { cellId: 'eritroblasto-policromatofilo', name: 'Eritroblasto policromatófilo', um: [12, 15], umFromPdf: true,
    nucleus: 'Disminuye; ocupa ≈ la mitad del volumen celular', nucleoli: 'No', cytoplasm: 'Áreas basófilas (polirribosomas) + áreas acidófilas (hemoglobina)', mitosis: 'sí',
    ncRatio: 0.42, basophilia: 0.5, hb: 0.5, notes: '"Policromatofilia" = afinidad por muchos colores: azul y rosa a la vez → gris-violeta.' },
  { cellId: 'eritroblasto-ortocromatico', name: 'Eritroblasto ortocromático (normoblasto)', um: [10, 15], umFromPdf: true,
    nucleus: 'Pequeño, picnótico y excéntrico; será expulsado', nucleoli: 'No', cytoplasm: 'Acidófilo', mitosis: 'no',
    ncRatio: 0.15, basophilia: 0.1, hb: 0.9, notes: 'El núcleo se expulsa rodeado de un halo de citoplasma y lo fagocita el macrófago del islote eritroide.' },
  { cellId: 'reticulocito', name: 'Reticulocito', um: [7, 9], umFromPdf: false,
    nucleus: 'Sin núcleo', nucleoli: '—', cytoplasm: 'Acidófilo con algunos ribosomas y mitocondrias residuales', mitosis: 'no',
    ncRatio: 0, basophilia: 0.05, hb: 0.97, notes: 'Se libera a la circulación y madura en 24–48 h (al terminar de sintetizar hemoglobina). Hay una reserva permanente en la MO. Algo mayor que el eritrocito maduro (tamaño orientativo); el caballo casi no los libera a la sangre.' },
  { cellId: 'eritrocito', name: 'Eritrocito', um: [6.3, 7.7], umFromPdf: false,
    nucleus: 'Sin núcleo (mamíferos)', nucleoli: '—', cytoplasm: 'Acidófilo: solo hemoglobina', mitosis: 'no',
    ncRatio: 0, basophilia: 0, hb: 1, notes: 'Forma madura y funcional. Diámetro según la especie: perro ≈ 7 µm; caballo y gato ≈ 5–6 µm; bovino ≈ 5 µm; oveja ≈ 4,5 µm; cabra ≈ 3,4 µm, la más pequeña (Adili et al. 2016; eClinPath). Vive ~110–120 días en el perro y ~65–76 en el gato.' },
]

// Tamaños orientativos del linaje granulocítico y monocítico: ver los comentarios de cells.ts y src/content/sources/m07.ts y m08.ts.
export const GRANULO: Stage[] = [
  { cellId: 'mieloblasto', name: 'Mieloblasto', um: [12, 20], umFromPdf: false,
    nucleus: 'Grande, laxo', nucleoli: '3–5', cytoplasm: 'Intensamente basófilo, sin gránulos', mitosis: 'alta',
    ncRatio: 0.65, basophilia: 1 },
  { cellId: 'promielocito', name: 'Promielocito', um: [15, 23], umFromPdf: false,
    nucleus: 'Grande, esférico y excéntrico', nucleoli: 'Pueden verse', cytoplasm: 'Basófilo con regiones eosinofílicas donde están los gránulos primarios', mitosis: 'alta',
    ncRatio: 0.5, basophilia: 0.8, notes: 'Un poco más grande que el mieloblasto. Aparecen los gránulos primarios (azurófilos, con mieloperoxidasa).' },
  { cellId: 'mielocito', name: 'Mielocito', um: [10, 18], umFromPdf: false,
    nucleus: 'Más o menos esférico; se invagina más con cada división', nucleoli: 'Sin nucléolo evidente', cytoplasm: 'Basofilia leve', mitosis: 'baja',
    ncRatio: 0.48, basophilia: 0.45, notes: 'Más pequeño que el mieloblasto. Último estadio que se divide. Empieza a fabricar los gránulos específicos (secundarios).' },
  { cellId: 'metamielocito', name: 'Metamielocito', um: [10, 18], umFromPdf: false,
    nucleus: 'Arriñonado', nucleoli: 'No', cytoplasm: 'Levemente acidófilo, cargado de gránulos específicos', mitosis: 'no',
    ncRatio: 0.42, basophilia: 0.15, notes: 'Primera célula que puede distinguirse por tipo (neutrófilo / eosinófilo / basófilo) en frotis o cortes, por la abundancia de gránulos específicos.' },
  { cellId: 'banda', name: 'Célula en banda', um: [10, 14], umFromPdf: false,
    nucleus: 'Elongado, en herradura de caballo', nucleoli: 'No', cytoplasm: 'Con gránulos específicos', mitosis: 'no',
    ncRatio: 0.35, basophilia: 0.05 },
  { cellId: 'neutrofilo', name: 'Granulocito maduro (neutrófilo segmentado)', um: [10, 14], umFromPdf: false,
    nucleus: 'Lobulado: 3–5 lóbulos (neutrófilo)', nucleoli: 'No', cytoplasm: 'Gránulos que se tiñen débilmente', mitosis: 'no',
    ncRatio: 0.33, basophilia: 0, notes: 'Eosinófilos maduros: bilobulados. Basófilos maduros: también pueden serlo.' },
]

export const MONO: Stage[] = [
  { cellId: 'monoblasto', name: 'Monoblasto', um: [12, 20], umFromPdf: false,
    nucleus: 'Grande', nucleoli: '1–2', cytoplasm: 'Basófilo', mitosis: 'sí', ncRatio: 0.62, basophilia: 0.9,
    notes: 'Muy similar al mieloblasto.' },
  { cellId: 'promonocito', name: 'Promonocito', um: [10, 16], umFromPdf: false,
    nucleus: 'Con una pequeña indentación; cromatina laxa', nucleoli: '—', cytoplasm: 'Basófilo (polirribosomas) con gránulos inespecíficos', mitosis: 'alta',
    ncRatio: 0.55, basophilia: 0.75, notes: 'Gran potencial proliferativo; un poco más pequeño que el monoblasto.' },
  { cellId: 'monocito', name: 'Monocito', um: [12, 20], umFromPdf: false,
    nucleus: 'Arriñonado / en herradura', nucleoli: 'No', cytoplasm: 'Gris-azulado, con gránulos finos', mitosis: 'no', ncRatio: 0.45, basophilia: 0.4,
    notes: 'Capacidad fagocítica. No hay reserva medular de monocitos: salen al formarse, circulan ≈ 24–36 h y migran al tejido conectivo.' },
  { cellId: 'macrofago', name: 'Macrófago', um: [15, 25], umFromPdf: false,
    nucleus: 'Oval o arriñonado', nucleoli: '—', cytoplasm: 'Abundante, con vacuolas y lisosomas', mitosis: 'sí',
    ncRatio: 0.15, basophilia: 0.3, where: 'Tejido conectivo', notes: 'A diferencia de los granulocitos, puede proliferar en el tejido conectivo.' },
]

export const MEGA: Stage[] = [
  { cellId: 'megacarioblasto', name: 'Megacarioblasto', um: [15, 25], umFromPdf: true,
    nucleus: 'Único, arriñonado, no lobulado (al final empieza a lobularse)', nucleoli: '—', cytoplasm: 'Basófilo', mitosis: 'endomitosis',
    ncRatio: 0.6, basophilia: 0.9, notes: 'Aumenta de tamaño y realiza una serie de endomitosis.' },
  { cellId: 'promegacariocito', name: 'Promegacariocito', um: [40, 50], umFromPdf: true,
    nucleus: '2–4 lóbulos unidos por puentes de cromatina', nucleoli: '—', cytoplasm: 'Pierde basofilia: aparecen gránulos eosinofílicos', mitosis: 'endomitosis',
    ncRatio: 0.45, basophilia: 0.5, notes: 'Ploidía y tamaño mayores (~45 µm). Se acerca a los sinusoides.' },
  { cellId: 'megacariocito', name: 'Megacariocito', um: [100, 200], umFromPdf: true,
    nucleus: 'Multilobulado irregular', nucleoli: 'Sin nucléolos', cytoplasm: 'Eosinofílico con abundantes gránulos', mitosis: 'no',
    ncRatio: 0.2, basophilia: 0.1, where: 'Adyacente al endotelio sinusoidal', notes: 'Emite proplaquetas entre las células endoteliales.' },
  { cellId: 'plaqueta', name: 'Plaqueta', um: [2, 4], umFromPdf: false,
    nucleus: 'Sin núcleo (fragmento citoplasmático)', nucleoli: '—', cytoplasm: 'Granular', mitosis: 'no',
    ncRatio: 0, basophilia: 0.2, where: 'Sangre', notes: 'Proplaqueta → preplaquetas (en el sinusoide) → plaquetas.' },
]

export const LYMPH: Stage[] = [
  { cellId: 'linfoblasto', name: 'Linfocito inmaduro (pro / pre)', um: [9, 14], umFromPdf: false,
    nucleus: 'Esférico y laxo', nucleoli: 'Puede haber', cytoplasm: 'Escaso e intensamente basófilo (polirribosomas, algo de RER)', mitosis: 'sí',
    ncRatio: 0.75, basophilia: 1, notes: 'Pro-T/pre-T y pro-B/pre-B no se distinguen morfológicamente.' },
  { cellId: 'linfocito', name: 'Linfocito maduro (pequeño)', um: [6, 9], umFromPdf: false,
    nucleus: 'Indentado y denso', nucleoli: 'No', cytoplasm: 'Escaso anillo basófilo pálido', mitosis: 'no',
    ncRatio: 0.82, basophilia: 0.6, notes: 'Al final, la mayoría de los linfocitos de la MO son pequeños, con núcleo indentado y denso. En reposo no se divide, pero puede volver a proliferar al activarse (órganos linfoides secundarios).' },
]
