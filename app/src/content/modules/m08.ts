import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 8,
  quiz: [
    {
      q: 'Los monocitos son agranulocitos, pero ¿con qué células comparten origen?',
      options: ['Con los linfocitos (CML)', 'Con los granulocitos (UFC-GM)', 'Con los eritrocitos (UFC-E)', 'Con las plaquetas (UFC-Meg)'],
      answer: 1,
      explain: 'A pesar de ser agranulocitos, tienen un origen común con los granulocitos a partir de la UFC-GM.',
    },
    {
      q: '¿Sobre qué célula actúa el M-CSF en la Fig. 10?',
      options: ['UFC-GEMM', 'UFC-M', 'Monocito', 'Macrófago'],
      answer: 1,
      explain: 'En la Fig. 10 el M-CSF actúa sobre la UFC-M, que origina los monoblastos.',
    },
    {
      q: '¿Cuál es la secuencia correcta?',
      options: [
        'UFC-GM → UFC-M → monoblasto → promonocito → monocito → macrófago',
        'UFC-M → promonocito → monoblasto → macrófago → monocito',
        'UFC-E → monoblasto → monocito',
        'UFC-GM → mieloblasto → monocito',
      ],
      answer: 0,
      explain: 'Es la cadena de la Fig. 10 (precedida por la UFC-GEMM).',
    },
    {
      q: 'El monoblasto…',
      options: [
        'Tiene gránulos específicos abundantes',
        'Es muy similar al mieloblasto: citoplasma basófilo y núcleo grande con 1–2 nucléolos',
        'Tiene el núcleo en herradura',
        'No tiene núcleo',
      ],
      answer: 1,
      explain: 'Los monoblastos son muy similares a los mieloblastos.',
    },
    {
      q: '¿Qué estadio tiene GRAN potencial proliferativo y un núcleo con una pequeña indentación?',
      options: ['Monoblasto', 'Promonocito', 'Monocito', 'Macrófago'],
      answer: 1,
      explain: 'El promonocito: algo más pequeño que el monoblasto, núcleo con pequeña indentación y cromatina laxa.',
    },
    {
      q: '¿Por qué el citoplasma del promonocito es basófilo?',
      options: ['Por la hemoglobina', 'Por los gránulos específicos', 'Por la presencia de polirribosomas', 'Por la heparina'],
      answer: 2,
      explain: 'Su citoplasma es basófilo debido a la presencia de polirribosomas; además contiene gránulos inespecíficos.',
    },
    {
      q: '¿Qué diferencia a los macrófagos de los granulocitos en el tejido conectivo?',
      options: ['Los macrófagos no fagocitan', 'Los macrófagos pueden proliferar', 'Los macrófagos vuelven a la médula', 'Los macrófagos tienen 3–5 lóbulos'],
      answer: 1,
      explain: 'Los macrófagos, a diferencia de los granulocitos, pueden proliferar en el tejido conectivo.',
    },
    {
      q: '¿Dónde se diferencia el monocito a macrófago?',
      options: ['En la médula ósea', 'En el timo', 'En el tejido conectivo, tras migrar desde la sangre', 'En el sinusoide'],
      answer: 2,
      explain: 'Los monocitos migran del torrente sanguíneo al tejido conectivo y allí se diferencian a macrófagos.',
    },
    {
      q: '(Ampliación) Según el modelo actual (sobre todo en ratón), ¿de dónde procede la microglía?',
      options: [
        'De monocitos de la sangre que llegan continuamente',
        'De macrófagos primitivos del saco vitelino, y se mantiene por autorrenovación local',
        'De linfocitos T del timo',
        'De osteoclastos',
      ],
      answer: 1,
      explain: 'La microglía deriva de precursores del saco vitelino y se autorrenueva; muchos otros residentes vienen de monocitos fetales. En el intestino o en la inflamación, en cambio, los macrófagos sí proceden de monocitos de la sangre, como describe el capítulo.',
    },
    {
      q: '(Ampliación) ¿Qué diferencia cinética hay entre neutrófilos y monocitos en la médula ósea?',
      options: [
        'Los monocitos tienen una gran reserva medular; los neutrófilos, no',
        'Hay una gran reserva medular de neutrófilos (perro, gato), pero no hay reserva de monocitos',
        'Ninguno de los dos se almacena',
        'Ambos se almacenan durante meses',
      ],
      answer: 1,
      explain: 'Los neutrófilos maduros se almacenan en el pool posmitótico; los monocitos salen a la sangre en cuanto se forman y circulan ≈ 24–36 h.',
    },
  ],
  cards: [
    { id: 'm8-1', module: 8, front: 'Secuencia de la monocitopoyesis', back: 'UFC-GEMM → UFC-GM → UFC-M (M-CSF) → monoblasto → promonocito → monocito → (tejido) macrófago.' },
    { id: 'm8-2', module: 8, front: '¿Por qué los monocitos se agrupan con los granulocitos por su origen?', back: 'Porque ambos derivan de la UFC-GM, aunque los monocitos sean agranulocitos.' },
    { id: 'm8-3', module: 8, front: 'Monoblasto', back: 'Muy similar al mieloblasto. Citoplasma basófilo; núcleo grande con 1–2 nucléolos.' },
    { id: 'm8-4', module: 8, front: 'Promonocito', back: 'Gran potencial proliferativo. Algo más pequeño; núcleo con pequeña indentación y cromatina laxa; citoplasma basófilo (polirribosomas) con gránulos inespecíficos.' },
    { id: 'm8-5', module: 8, front: 'Monocito maduro', back: 'Capacidad fagocítica. Migra de la sangre al tejido conectivo y se diferencia a macrófago.' },
    { id: 'm8-6', module: 8, front: 'Macrófago vs. granulocito en el tejido', back: 'El macrófago puede proliferar en el tejido conectivo; el granulocito no.' },
    { id: 'm8-7', module: 8, front: 'Citocina de la UFC-M', back: 'M-CSF (CSF-1, factor estimulante de colonias de macrófagos): estimula la producción y diferenciación de los monocitos.' },
    { id: 'm8-8', module: 8, front: 'UFC-M: potencialidad', back: 'Unipotente: solo produce el linaje monocítico.' },
    { id: 'm8-9', module: 8, front: 'Mieloblasto vs. monoblasto (nucléolos)', back: 'Mieloblasto: 3–5 nucléolos. Monoblasto: 1–2 nucléolos. Morfológicamente son muy similares.' },
    { id: 'm8-10', module: 8, front: 'Tres ambientes del linaje monocítico', back: 'Médula ósea (de UFC-M a monocito) → sangre (monocito) → tejido conectivo (macrófago).' },
    { id: 'm8-11', module: 8, front: '(Ampliación) Monocitos clásicos vs. no clásicos', back: 'Clásicos: mayoría (humanos CD14++CD16−; ratón Ly6C alto), se reclutan a la inflamación, circulan ≈ 1 día en humanos. No clásicos: minoritarios (CD16++; Ly6C bajo), circulan ≈ 7 días y derivarían de los clásicos.' },
    { id: 'm8-12', module: 8, front: '(Ampliación) Origen de los macrófagos residentes', back: 'Saco vitelino → microglía; monocitos fetales → muchos residentes (hígado, pulmón), que se autorrenuevan; monocitos de la MO adulta → intestino, focos de inflamación (vía del capítulo); osteoclastos: ambos orígenes.' },
  ],
}
