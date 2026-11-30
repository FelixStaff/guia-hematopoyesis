import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 0,
  quiz: [
    {
      q: '¿Qué son los «elementos formes» de la sangre?',
      options: ['Las proteínas del plasma', 'Eritrocitos, leucocitos y plaquetas', 'Solo los eritrocitos', 'Las células de la médula ósea'],
      answer: 1,
      explain: 'Los elementos formes son los componentes celulares (y las plaquetas, que son fragmentos celulares) suspendidos en el plasma.',
    },
    {
      q: 'Un citoplasma «intensamente basófilo» indica sobre todo…',
      options: ['Mucha hemoglobina', 'Muchos ribosomas (ARN)', 'Muchos lípidos', 'Que la célula está muerta'],
      answer: 1,
      explain: 'El ARN de los ribosomas es ácido y capta los colorantes básicos (azules). Basofilia citoplasmática = fábrica de proteínas activa.',
    },
    {
      q: '¿Por qué la hemoglobina se tiñe de rosa con eosina?',
      options: [
        'Porque la eosina es un colorante básico que se une a ácidos',
        'Porque la eosina (ácida, con carga −) se une a proteínas con carga + como la hemoglobina',
        'Porque la hemoglobina contiene ADN',
        'Porque el hierro es rosa',
      ],
      answer: 1,
      explain: 'La eosina es un colorante ácido (aniónico). Lo que la capta se llama acidófilo o eosinófilo.',
    },
    {
      q: 'Una célula con núcleo de cromatina laxa y nucléolos visibles probablemente es…',
      options: ['Madura y en reposo', 'Joven, con alta actividad de síntesis', 'Apoptótica', 'Un eritrocito'],
      answer: 1,
      explain: 'La cromatina laxa indica muchos genes activos y el nucléolo indica que fabrica ribosomas: rasgos de célula inmadura (blasto).',
    },
    {
      q: '¿Qué es la endomitosis?',
      options: [
        'Una mitosis muy rápida',
        'La replicación del ADN sin división nuclear ni celular',
        'La salida del ciclo celular a G0',
        'La muerte programada de la célula',
      ],
      answer: 1,
      explain: 'Cada ronda duplica la ploidía (2n → 4n → 8n…). Es característica de los megacariocitos.',
    },
    {
      q: '¿Qué significa que una CMHem esté en G0?',
      options: ['Que está muerta', 'Que está en reposo, fuera del ciclo de división', 'Que se está dividiendo', 'Que perdió el núcleo'],
      answer: 1,
      explain: 'G0 es un estado de quiescencia: la célula está viva pero no se prepara para dividirse. Muchas CMHem están en G0.',
    },
    {
      q: '¿Qué técnica y qué preparación se usan para ver el detalle de las células de la médula en las Figs. 6, 9 y 13?',
      options: ['HE sobre cortes', 'Metanol-Giemsa sobre frotis', 'Plata sobre cortes', 'Sin tinción'],
      answer: 1,
      explain: 'Las tinciones tipo Romanowsky (Giemsa, May Grünwald-Giemsa) sobre frotis muestran cromatina, gránulos y color citoplasmático. La HE sobre cortes (Fig. 1) muestra la arquitectura del órgano.',
    },
    {
      q: '¿Cuál de estas células es la más grande?',
      options: ['Neutrófilo', 'Eritrocito', 'Megacariocito', 'Linfocito pequeño'],
      answer: 2,
      explain: 'El megacariocito mide 100–200 µm (dato del capítulo); un eritrocito ≈ 7 µm y un neutrófilo ≈ 12–15 µm.',
    },
    {
      q: '¿Qué significa el prefijo «meta-» en «metamielocito»?',
      options: ['Antes de', 'Después de', 'Grande', 'Núcleo'],
      answer: 1,
      explain: 'Meta- = después de: el metamielocito viene después del mielocito. Pro- = antes de (el promielocito viene antes).',
    },
    {
      q: 'Una célula responde a una citocina solo si…',
      options: ['Está cerca de un vaso', 'Tiene el receptor específico de esa citocina', 'Es una célula madre', 'Está en G0'],
      answer: 1,
      explain: 'Las citocinas actúan sobre receptores; las células sin el receptor no «escuchan» la señal (como en un sistema publish/subscribe).',
    },
  ],
  cards: [
    { id: 'm0-1', module: 0, front: 'Componentes de la sangre', back: 'Plasma (~55 %, líquido) + elementos formes: eritrocitos, leucocitos (granulocitos y agranulocitos) y plaquetas.' },
    { id: 'm0-2', module: 0, front: 'Granulocitos vs. agranulocitos', back: 'Granulocitos (gránulos específicos): neutrófilo, eosinófilo, basófilo. Agranulocitos: monocito y linfocito.' },
    { id: 'm0-3', module: 0, front: 'Basófilo (adjetivo): ¿qué estructuras lo son y por qué?', back: 'Las que captan colorantes básicos (azules): ácidos nucleicos (ADN del núcleo, ARN de los ribosomas), porque tienen carga negativa.' },
    { id: 'm0-4', module: 0, front: 'Acidófilo / eosinófilo (adjetivo)', back: 'Que capta la eosina (colorante ácido, rosa): proteínas con carga +, como la hemoglobina.' },
    { id: 'm0-5', module: 0, front: 'Cromatina laxa vs. densa', back: 'Laxa (fina, clara) = genes activos, célula joven. Densa (grumosa, oscura) = célula madura o en reposo. Picnótica = condensada al máximo.' },
    { id: 'm0-6', module: 0, front: '¿Qué indica un nucléolo visible?', back: 'Que la célula fabrica ribosomas activamente: típico de células inmaduras (blastos).' },
    { id: 'm0-7', module: 0, front: '¿Por qué el Golgi se ve como una zona pálida?', back: 'Porque no capta ni el colorante básico ni el ácido: queda como un halo claro junto al núcleo.' },
    { id: 'm0-8', module: 0, front: 'HE vs. Giemsa', back: 'HE: cortes, muestra la arquitectura (Fig. 1). Giemsa / MG-G: frotis, muestra el detalle celular (cromatina, gránulos, color del citoplasma).' },
    { id: 'm0-9', module: 0, front: 'Mitosis, G0, endomitosis, apoptosis', back: 'Mitosis: división en dos. G0: reposo fuera del ciclo. Endomitosis: replica el ADN sin dividirse (ploidía ×2). Apoptosis: muerte programada (caspasas).' },
    { id: 'm0-10', module: 0, front: '¿Qué es una citocina?', back: 'Proteína señalizadora secretada por una célula que actúa sobre los receptores de otras células; puede estimular o inhibir la proliferación y la diferenciación.' },
    { id: 'm0-11', module: 0, front: '-blasto, -cito, -poyesis, -filo', back: '-blasto: célula inmadura. -cito: célula. -poyesis: formación. -filo: afín a.' },
    { id: 'm0-12', module: 0, front: 'Tamaños de referencia', back: 'Plaqueta 2–4 µm · eritrocito ≈ 7 µm · linfocito pequeño 7–9 µm · neutrófilo 12–15 µm · monocito 15–20 µm · megacariocito 100–200 µm.' },
  ],
}
