import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 11,
  quiz: [
    {
      q: '¿Cuál de estas tendencias NO es general a todos los linajes?',
      options: ['La cromatina se condensa', 'Los nucléolos desaparecen', 'El tamaño celular disminuye', 'Se pierde la basofilia del citoplasma'],
      answer: 2,
      explain: 'El linaje megacariocítico aumenta enormemente de tamaño por endomitosis: el megacariocito humano mide 50–100 µm (capítulo: 15–25 → 45 → 100–200 µm). El monocito también crece al hacerse macrófago.',
    },
    {
      q: '¿Qué célula madura conserva la capacidad de proliferar en el tejido conectivo?',
      options: ['Neutrófilo', 'Eosinófilo', 'Macrófago', 'Eritrocito'],
      answer: 2,
      explain: 'El texto destaca que los macrófagos, a diferencia de los granulocitos, pueden proliferar en el tejido conectivo.',
    },
    {
      q: '¿Dónde maduran los linfocitos B de un bovino, según el capítulo?',
      options: ['En el timo', 'En la bolsa de Fabricio', 'En las placas de Peyer', 'En el hígado adulto'],
      answer: 2,
      explain: 'En los rumiantes las CMLB se trasladan a las placas de Peyer (y en los cerdos la linfopoyesis B continúa allí). La bolsa de Fabricio es exclusiva de las aves.',
    },
    {
      q: '¿Qué par de valores corresponde a la cobertura de los sinusoides por células adventicias?',
      options: ['Ratón 1/4; perro 2/3', 'Ratón 2/3; perro 1/4', 'Ambos 1/2', 'Ratón 70 %; perro 95 %'],
      answer: 1,
      explain: 'En el ratón cubren ~2/3 de la longitud de los sinusoides; en el perro solo ~1/4 de la superficie, lo que deja más superficie para liberar células.',
    },
    {
      q: 'Ordena por tamaño, de menor a mayor: megacarioblasto, promegacariocito, eritroblasto basófilo, megacariocito.',
      options: [
        'Eritroblasto basófilo (humano 12–15; capítulo 16–18) < megacarioblasto (15–25) < promegacariocito (45) < megacariocito (humano 50–100; capítulo 100–200)',
        'Megacarioblasto < eritroblasto basófilo < megacariocito < promegacariocito',
        'Promegacariocito < megacarioblasto < megacariocito < eritroblasto basófilo',
        'Todos miden lo mismo',
      ],
      answer: 0,
      explain: 'El orden es el mismo con las cifras humanas y con las del capítulo (megacarioblasto y promegacariocito, del PDF). Con las del capítulo, el eritroblasto basófilo y el megacarioblasto se solapan, pero el rango del megacarioblasto llega más alto.',
    },
    {
      q: '¿Cuál es el último estadio con capacidad proliferativa en la granulopoyesis?',
      options: ['Promielocito', 'Mielocito', 'Metamielocito', 'Banda'],
      answer: 1,
      explain: 'El mielocito tiene baja actividad mitótica; el metamielocito «no posee capacidad proliferativa».',
    },
    {
      q: '¿Qué afirma el capítulo sobre el porcentaje de timocitos eliminados?',
      options: ['Alrededor del 5 %', 'Alrededor del 50 %', 'Más del 95 %', 'Ninguno'],
      answer: 2,
      explain: 'La selección positiva y la negativa eliminan a más del 95 % de las células.',
    },
    {
      q: '¿Qué afirmación sobre la nomenclatura del texto es correcta?',
      options: [
        '«CMP» siempre significa lo mismo en todo el capítulo',
        'La UFC-GEMM se autorrenueva',
        'Las UFC-GEMM y las CML son, en sentido estricto, multipotentes, aunque el texto las llama pluripotentes',
        'La Fig. 11 muestra dónde actúa el G-CSF',
      ],
      answer: 2,
      explain: 'Ver el apartado «Inconsistencias del texto original».',
    },
    {
      q: '¿Cuál es el orden de magnitud de la vida en sangre de las principales células humanas?',
      options: ['Eritrocito ~120 d > plaqueta ~7–10 d > monocito ~1–3 d > neutrófilo < 1 d', 'Todas viven ~120 días', 'Neutrófilo > plaqueta > eritrocito', 'Plaqueta ~120 d > eritrocito ~10 d'],
      answer: 0,
      explain: 'Eritrocito ~120 días; plaqueta 7–10 días; monocito clásico ~1 día (hasta ~3); neutrófilo horas (semivida de ~7–19 h).',
    },
    {
      q: '¿Qué módulo de Medicina explica por qué el VCM baja cuando falta hierro?',
      options: ['Hemostasia', 'Hierro, B12 y folato (y hemograma)', 'Grupos sanguíneos', 'Sistema inmunitario'],
      answer: 1,
      explain: 'La falta de hierro frena la síntesis de hemo; el eritroblasto sigue dividiéndose y sale pequeño. Los índices se estudian en el módulo de hemograma.',
    },
  ],
  cards: [
    { id: 'm11-1', module: 11, front: 'Cuatro tendencias comunes de la maduración', back: 'Tamaño ↓; cromatina más densa y nucléolos que desaparecen; pérdida de basofilia (ganan el color de su producto); pérdida de la capacidad mitótica.' },
    { id: 'm11-2', module: 11, front: 'Excepciones a «el tamaño disminuye»', back: 'Megacariocito (endomitosis: 50–100 µm en el humano; capítulo: 100–200 µm) y monocito → macrófago.' },
    { id: 'm11-3', module: 11, front: 'Primer estadio que ya no se divide en cada linaje', back: 'Eritroide: ortocromático. Granulocítico: metamielocito. Monocítico: monocito (el macrófago vuelve a proliferar). Megacariocítico: no hay mitosis, solo endomitosis.' },
    { id: 'm11-4', module: 11, front: 'Cifras de las adventicias: ratón vs. perro', back: 'Ratón: ~2/3 de la longitud de los sinusoides. Perro: ~1/4 de la superficie → más superficie de liberación.' },
    { id: 'm11-5', module: 11, front: 'Órganos de maduración de los linfocitos B según la especie', back: 'MO (mayoría de mamíferos); placas de Peyer (rumiantes, cerdos); bolsa de Fabricio (aves).' },
    { id: 'm11-6', module: 11, front: 'Tiempos de los granulocitos', back: 'Curso: < 12 h en sangre y 1–2 días en el tejido. (Capítulo veterinario: 12–24 h en sangre y de unas horas a dos semanas en el tejido conectivo.)' },
    { id: 'm11-7', module: 11, front: 'Tamaños del linaje megacariocítico', back: 'Megacariocito humano 50–100 µm (capítulo: 100–200). Según el capítulo, megacarioblasto 15–25 µm y promegacariocito 45 µm.' },
    { id: 'm11-8', module: 11, front: '¿Qué roedores mantienen la hematopoyesis esplénica toda la vida?', back: 'Algunas especies de roedores (según el capítulo); en el resto, el bazo solo la retoma en condiciones patológicas.' },
    { id: 'm11-9', module: 11, front: '(Ampliación) Vida del eritrocito por especie', back: 'Perro 110–120 d; gato 65–76 d; caballo 140–150 d; bovino ~160 d (eClinPath).' },
    { id: 'm11-10', module: 11, front: '(Ampliación) ¿Por qué no hay «un» valor normal de plaquetas?', back: 'Varía con la especie (el caballo tiene recuentos más bajos) y con el laboratorio: hay que usar los intervalos del laboratorio que hizo el análisis.' },
    { id: 'm11-h1', module: 11, front: 'Vida en sangre de las células humanas', back: 'Eritrocito ~120 días; plaqueta 7–10 días (1/3 en el bazo); monocito clásico ~1 día; neutrófilo horas (t½ ~7–19 h); linfocitos de memoria, años.' },
    { id: 'm11-h2', module: 11, front: 'Valores de referencia del adulto humano (curso)', back: 'Hb H 13–18 / M 12–15 g/dL; Hto 42–52 / 37–47 %; eritrocitos 4,5–6,0 / 4,0–5,4 × 10⁶/µL; leucocitos 4,5–11,0 × 10³/µL; plaquetas ~150–400 × 10⁹/L.' },
  ],
}
