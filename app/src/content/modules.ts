// Recorrido de aprendizaje: orden, metadatos y secciones (para búsqueda y navegación).

export interface ModuleMeta {
  num: number
  slug: string
  title: string
  short: string
  subtitle: string
  minutes: number
  pdfPages: string // páginas del capítulo original que cubre ('—' si es material extra)
  group: 'Fundamentos' | 'El órgano' | 'Desarrollo' | 'Linajes' | 'Cierre'
  sections: { id: string; title: string }[]
}

export const MODULES: ModuleMeta[] = [
  {
    num: 0, slug: 'kit-de-supervivencia', title: 'Kit de supervivencia', short: 'Kit de supervivencia',
    subtitle: 'Lo que el capítulo da por sabido: sangre, células, tinciones, núcleo, ciclo celular.',
    minutes: 35, pdfPages: '— (material extra)', group: 'Fundamentos',
    sections: [
      { id: 'mapa', title: 'Mapa del capítulo' },
      { id: 'sangre', title: '¿Qué es la sangre?' },
      { id: 'celulas-maduras', title: 'Las células maduras de la sangre' },
      { id: 'escala', title: 'Escala: el micrómetro' },
      { id: 'anatomia-celula', title: 'Anatomía mínima de una célula' },
      { id: 'tinciones', title: 'Tinciones: basófilo, acidófilo y neutro' },
      { id: 'ciclo', title: 'Ciclo celular, mitosis, endomitosis y apoptosis' },
      { id: 'comunicacion', title: 'Comunicación celular: citocinas y receptores' },
      { id: 'vocabulario', title: 'Vocabulario de raíces griegas' },
    ],
  },
  {
    num: 1, slug: 'celulas-madre', title: 'Células madre y unidades formadoras de colonias', short: 'Células madre y UFC',
    subtitle: 'La CMHem, la autorrenovación y la restricción progresiva de la potencialidad.',
    minutes: 30, pdfPages: '188', group: 'Fundamentos',
    sections: [
      { id: 'introduccion', title: 'Introducción: qué es la hematopoyesis' },
      { id: 'cmhem', title: 'La célula madre hematopoyética pluripotente' },
      { id: 'autorrenovacion', title: 'Autorrenovación y división asimétrica' },
      { id: 'potencialidad', title: 'Restricción progresiva de la potencialidad' },
      { id: 'ufc', title: 'Unidades formadoras de colonias (UFC)' },
      { id: 'demostrar', title: 'Cómo se demuestra que algo es una célula madre' },
      { id: 'nomenclatura', title: 'Cómo leer las siglas' },
      { id: 'equivalencias', title: 'Equivalencias con la nomenclatura moderna (HSC, CMP, GMP…)' },
    ],
  },
  {
    num: 2, slug: 'medula-osea', title: 'La médula ósea: estructura', short: 'Médula ósea',
    subtitle: 'Dónde está, MO roja y amarilla, compartimento hematopoyético y vascular.',
    minutes: 40, pdfPages: '189–191', group: 'El órgano',
    sections: [
      { id: 'ubicacion', title: 'Ubicación' },
      { id: 'roja-amarilla', title: 'Médula roja y médula amarilla' },
      { id: 'compartimentos', title: 'Dos compartimentos' },
      { id: 'hematopoyetico', title: 'Compartimento hematopoyético' },
      { id: 'vascular', title: 'Compartimento vascular' },
      { id: 'adventicias', title: 'Células reticulares adventicias' },
      { id: 'migracion', title: 'Salida de las células a la sangre' },
      { id: 'nicho', title: 'Ampliación: el nicho de la MO hoy (CAR/LepR+, CXCL12 y movilización)' },
      { id: 'organo-linfoide', title: 'La MO como órgano linfoide primario' },
      { id: 'micrografia', title: 'Practicar con la microfotografía' },
      { id: 'diagnostico', title: 'Ampliación: la MO como herramienta diagnóstica en veterinaria' },
    ],
  },
  {
    num: 3, slug: 'hematopoyesis-prenatal', title: 'Hematopoyesis prenatal', short: 'Hematopoyesis prenatal',
    subtitle: 'Fases vitelina, hepática (hepatoesplénica) y medular.',
    minutes: 35, pdfPages: '191–193', group: 'Desarrollo',
    sections: [
      { id: 'vista-general', title: 'Vista general: tres fases que se solapan' },
      { id: 'vitelina', title: 'Fase vitelina' },
      { id: 'hemoglobinas', title: 'Hemoglobinas embrionaria, fetal y adulta' },
      { id: 'agm', title: 'Región AGM y células endoteliales hemogénicas' },
      { id: 'oleadas', title: 'Ampliación: las tres oleadas embrionarias (primitiva, EMP y CMHem)' },
      { id: 'hepatica', title: 'Fase hepática (hepatoesplénica)' },
      { id: 'linfocitos-fetales', title: 'Los primeros linfocitos' },
      { id: 'medular', title: 'Fase medular' },
      { id: 'comparacion', title: 'Las tres fases comparadas' },
    ],
  },
  {
    num: 4, slug: 'hematopoyesis-posnatal', title: 'Hematopoyesis posnatal y árbol de linajes', short: 'Posnatal y árbol de linajes',
    subtitle: 'De la CMHem a cada célula madura: el mapa completo.',
    minutes: 35, pdfPages: '193–194', group: 'Desarrollo',
    sections: [
      { id: 'quiescencia', title: 'CMHem: pocas y en reposo (G0)' },
      { id: 'dos-ramas', title: 'La primera bifurcación: linfoide vs. mieloide' },
      { id: 'arbol', title: 'El árbol de linajes interactivo' },
      { id: 'rama-linfoide', title: 'Rama linfoide: CMLT y CMLB' },
      { id: 'rama-mieloide', title: 'Rama mieloide: UFC-GEMM, UFC-MegE y UFC-GM' },
      { id: 'potencias', title: 'Tabla de potencialidades' },
      { id: 'modelo-moderno', title: 'Más allá del árbol: el modelo moderno de la jerarquía' },
    ],
  },
  {
    num: 5, slug: 'regulacion', title: 'Regulación: citocinas y factores de crecimiento', short: 'Regulación (citocinas)',
    subtitle: 'Quién da las órdenes, a quién y cómo se controla la producción.',
    minutes: 45, pdfPages: '194–195', group: 'Desarrollo',
    sections: [
      { id: 'quien-secreta', title: 'Quién secreta las citocinas' },
      { id: 'tabla', title: 'La tabla de regulación' },
      { id: 'red', title: 'Red citocina → diana' },
      { id: 'epo-lazo', title: 'El lazo de realimentación de la EPO' },
      { id: 'epo-molecular', title: 'Circuito molecular de la EPO: del sensor de O₂ al receptor' },
      { id: 'simulador', title: 'Simulador: hemorragia y recuperación' },
    ],
  },
  {
    num: 6, slug: 'eritropoyesis', title: 'Eritropoyesis', short: 'Eritropoyesis',
    subtitle: 'Del proeritroblasto al eritrocito: tamaño ↓, núcleo fuera, hemoglobina ↑.',
    minutes: 60, pdfPages: '195–197', group: 'Linajes',
    sections: [
      { id: 'origen', title: 'Origen: UFC-GEMM → CMHem-E → UFC-E' },
      { id: 'tendencias', title: 'Las tres tendencias del proceso' },
      { id: 'morfometro', title: 'Morfómetro eritroide' },
      { id: 'estadios', title: 'Estadio por estadio' },
      { id: 'hierro-hemo', title: 'Hierro, hemo y hemoglobina' },
      { id: 'enucleacion', title: 'Expulsión del núcleo e islote eritroide' },
      { id: 'reticulocitos', title: 'Reticulocitos y reserva medular' },
      { id: 'anemia-regenerativa', title: 'Anemia regenerativa y no regenerativa' },
      { id: 'micrografias', title: 'Reconocer en el microscopio' },
    ],
  },
  {
    num: 7, slug: 'granulopoyesis', title: 'Leucopoyesis I: granulopoyesis', short: 'Granulopoyesis',
    subtitle: 'Neutrófilos, eosinófilos y basófilos: gránulos y núcleos que se segmentan.',
    minutes: 45, pdfPages: '198–199', group: 'Linajes',
    sections: [
      { id: 'leucopoyesis', title: 'Leucopoyesis: granulo- y agranulopoyesis' },
      { id: 'secuencia', title: 'La secuencia de estadios' },
      { id: 'morfometro', title: 'Morfómetro granulocítico' },
      { id: 'estadios', title: 'Estadio por estadio' },
      { id: 'tres-ramas', title: 'Las tres ramas: neutrófilo, eosinófilo, basófilo' },
      { id: 'reservas', title: 'Reservas marginal y circulante' },
      { id: 'cinetica', title: 'Ampliación: la granulopoyesis como sistema de compartimentos' },
      { id: 'simulador', title: 'Simulador de compartimentos' },
      { id: 'leucograma', title: 'Ampliación: el leucograma veterinario' },
      { id: 'micrografias', title: 'Reconocer en el microscopio' },
    ],
  },
  {
    num: 8, slug: 'monocitopoyesis', title: 'Leucopoyesis II: monocitopoyesis', short: 'Monocitopoyesis',
    subtitle: 'Agranulocitos de origen mieloide: monoblasto → monocito → macrófago.',
    minutes: 20, pdfPages: '200', group: 'Linajes',
    sections: [
      { id: 'origen', title: 'Origen común con los granulocitos' },
      { id: 'estadios', title: 'Estadio por estadio' },
      { id: 'subpoblaciones', title: 'Ampliación: monocitos clásicos y no clásicos' },
      { id: 'macrofago', title: 'Del monocito al macrófago' },
      { id: 'origen-macrofagos', title: 'Ampliación: el origen de los macrófagos residentes' },
      { id: 'comparacion', title: 'Monocitos vs. granulocitos' },
    ],
  },
  {
    num: 9, slug: 'linfopoyesis', title: 'Leucopoyesis III: linfopoyesis', short: 'Linfopoyesis',
    subtitle: 'Linfocitos B, T y NK; selección positiva y negativa en el timo.',
    minutes: 40, pdfPages: '201–202', group: 'Linajes',
    sections: [
      { id: 'general', title: 'Rasgos generales' },
      { id: 'arbol', title: 'El árbol linfoide (Fig. 11)' },
      { id: 'linfopoyesis-b', title: 'Linfopoyesis B' },
      { id: 'linfopoyesis-t', title: 'Linfopoyesis T' },
      { id: 'seleccion', title: 'Selección positiva y negativa' },
      { id: 'diversidad', title: 'Ampliación: por qué hay que seleccionar (V(D)J)' },
      { id: 'timo-detalle', title: 'Ampliación: el timo en detalle (DN → DP → SP)' },
      { id: 'simulador', title: 'Simulador: el timo como filtro' },
      { id: 'nk', title: 'Linfocitos NK' },
      { id: 'organos', title: 'Órganos linfoides según la especie' },
    ],
  },
  {
    num: 10, slug: 'trombopoyesis', title: 'Trombopoyesis', short: 'Trombopoyesis',
    subtitle: 'Megacariocitos gigantes, endomitosis y la fábrica de plaquetas.',
    minutes: 35, pdfPages: '202–204', group: 'Linajes',
    sections: [
      { id: 'origen', title: 'Origen: UFC-MegE → UFC-Meg' },
      { id: 'endomitosis', title: 'Endomitosis: crecer sin dividirse' },
      { id: 'estadios', title: 'Estadio por estadio' },
      { id: 'plaquetas', title: 'Formación de plaquetas' },
      { id: 'regulacion-moderna', title: 'Ampliación: TPO, c-Mpl y nuevas rutas' },
      { id: 'clinica', title: 'Ampliación: función de la plaqueta y clínica' },
      { id: 'escala', title: 'Comparación de escala' },
      { id: 'micrografias', title: 'Reconocer en el microscopio' },
    ],
  },
  {
    num: 11, slug: 'sintesis', title: 'Síntesis y repaso final', short: 'Síntesis',
    subtitle: 'Patrones comunes, comparación de linajes, errores típicos y referencias.',
    minutes: 30, pdfPages: '204–205', group: 'Cierre',
    sections: [
      { id: 'patrones', title: 'Patrones comunes a todos los linajes' },
      { id: 'comparativa', title: 'Tabla comparativa de linajes' },
      { id: 'ciclo-vida', title: 'Ciclo de vida: de la médula al tejido' },
      { id: 'escala', title: 'Todas las células a escala' },
      { id: 'cifras', title: 'Todas las cifras del capítulo' },
      { id: 'especies', title: 'Diferencias entre especies' },
      { id: 'valores-referencia', title: 'Ampliación: valores de referencia por especie' },
      { id: 'erratas', title: 'Inconsistencias del texto original' },
      { id: 'referencias', title: 'Referencias' },
    ],
  },
]

export const moduleBySlug = (slug: string) => MODULES.find((m) => m.slug === slug)
export const moduleByNum = (n: number) => MODULES.find((m) => m.num === n)
