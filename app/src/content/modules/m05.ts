import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 5,
  quiz: [
    {
      q: '¿Cuál de estas células NO aparece en el capítulo como secretora de citocinas reguladoras de la hematopoyesis?',
      options: ['Células reticulares adventicias', 'Osteoblastos', 'Eritrocitos maduros', 'Células del endostio'],
      answer: 2,
      explain: 'El texto menciona las células reticulares del compartimento vascular, las reticulares adventicias, las endoteliales, los osteoblastos y las células del endostio.',
    },
    {
      q: '¿Qué factor es el regulador principal de la proliferación y diferenciación de los megacariocitos?',
      options: ['EPO', 'TPO', 'G-CSF', 'M-CSF'],
      answer: 1,
      explain: 'La TPO (trombopoyetina) además coestimula a las células madre pluripotenciales y promueve la eritropoyesis en sinergia con la EPO.',
    },
    {
      q: 'El GM-CSF…',
      options: [
        'Estimula solo la producción de eritrocitos',
        'Estimula a UFC-GM y la diferenciación de monocitos, neutrófilos, eosinófilos y basófilos',
        'Inhibe a los progenitores inmaduros',
        'Estimula exclusivamente a los linfocitos B',
      ],
      answer: 1,
      explain: 'Fila 3 de la tabla.',
    },
    {
      q: '¿Qué hacen TGF-β y TNF-α según la tabla?',
      options: [
        'Estimulan a todas las células por igual',
        'Inhiben a los progenitores inmaduros pluripotenciales, pero estimulan a los maduros',
        'Estimulan solo la eritropoyesis',
        'Inhiben solo a los megacariocitos',
      ],
      answer: 1,
      explain: 'Son las dos filas rojas (inhibidores) de la tabla.',
    },
    {
      q: '¿Sobre qué actúa la IL-3?',
      options: ['Solo sobre los linfocitos T', 'Sobre la serie mieloide y también sobre la CMP', 'Solo sobre las plaquetas', 'Sobre los eritrocitos maduros'],
      answer: 1,
      explain: 'La IL-3 estimula la serie mieloide y también a la CMP: es un factor multilinaje.',
    },
    {
      q: '¿Qué citocina estimula la producción y diferenciación de los monocitos?',
      options: ['CSF-1 / M-CSF', 'TPO', 'TGF-β', 'EPO'],
      answer: 0,
      explain: 'CSF-1 = M-CSF, factor estimulante de colonias 1 o de macrófagos.',
    },
    {
      q: 'Además de estimular a los granulocitos, el G-CSF…',
      options: ['Inhibe a los monocitos', 'Coestimula a los progenitores inmaduros junto con otras citocinas', 'Produce plaquetas', 'Expulsa el núcleo del eritroblasto'],
      answer: 1,
      explain: 'Fila 2 de la tabla: «Coestimula los progenitores inmaduros junto con otras citocinas».',
    },
    {
      q: '(Concepto) En el lazo de la EPO, ¿qué ocurre cuando la masa de eritrocitos se recupera tras una hemorragia?',
      options: ['La EPO sigue subiendo indefinidamente', 'Aumenta el O₂ entregado y baja la secreción de EPO (realimentación negativa)', 'Se activa la TGF-β', 'Se vacía la médula'],
      answer: 1,
      explain: 'Es un lazo de realimentación negativa: la salida (más O₂) reduce la señal (EPO).',
    },
    {
      q: '(Concepto) ¿Para qué sirve la reserva medular de reticulocitos en este sistema de control?',
      options: [
        'Para reemplazar a la EPO',
        'Para cubrir el retardo de varios días que tarda la producción nueva en responder',
        'Para fabricar plaquetas',
        'No tiene función conocida',
      ],
      answer: 1,
      explain: 'Es una respuesta inmediata de capacidad limitada, que se libera en las hemorragias agudas mientras llega la respuesta lenta de la EPO.',
    },
    {
      q: '(Ampliación) ¿Qué molécula actúa como sensor de O₂ en las células productoras de EPO del riñón?',
      options: ['El propio receptor de la EPO', 'Las prolil-hidroxilasas (PHD), que necesitan O₂ para marcar a HIF-2α para su destrucción', 'La hemoglobina del riñón', 'El TGF-β'],
      answer: 1,
      explain: 'Las PHD usan O₂ como sustrato: con O₂ marcan a HIF-2α y la proteína VHL lo envía al proteasoma. En la hipoxia se frenan, HIF-2α se acumula y activa el gen de la EPO (Haase 2013).',
    },
    {
      q: '(Ampliación) ¿Cuál es el efecto principal de la EPO sobre la UFC-E?',
      options: ['Hacer que expulse el núcleo', 'Impedir su apoptosis (vía EPO-R → JAK2 → STAT5 → BCL-XL), de modo que sobrevivan más y terminen de madurar', 'Convertirla en megacariocito', 'Destruirla'],
      answer: 1,
      explain: 'La EPO actúa sobre todo como señal de supervivencia: la UFC-E depende de ella para no morir por apoptosis (Barminko et al. 2016).',
    },
    {
      q: '(Ampliación) Un gato con enfermedad renal crónica tiene una anemia no regenerativa. ¿Qué mecanismo explica mejor la acción del molidustat?',
      options: ['Es EPO recombinante felina', 'Inhibe las PHD y hace que el riñón produzca su propia EPO como si hubiera hipoxia', 'Aporta hierro', 'Estimula la liberación de la reserva de reticulocitos'],
      answer: 1,
      explain: 'El molidustat es un inhibidor de HIF-prolil-hidroxilasa: estabiliza HIF y aumenta la EPO endógena (FDA 2023; Boegel et al. 2024).',
    },
  ],
  cards: [
    { id: 'm5-1', module: 5, front: '¿Quién secreta las citocinas hematopoyéticas en la MO?', back: 'Células reticulares (del compartimento vascular), reticulares adventicias, endoteliales, osteoblastos y células del endostio.' },
    { id: 'm5-2', module: 5, front: 'CSF-1 / M-CSF', back: 'Factor estimulante de colonias 1 o de macrófagos: estimula la producción y diferenciación de los monocitos.' },
    { id: 'm5-3', module: 5, front: 'G-CSF', back: 'Estimula la producción y diferenciación de los granulocitos; coestimula los progenitores inmaduros junto con otras citocinas.' },
    { id: 'm5-4', module: 5, front: 'GM-CSF', back: 'Estimula a UFC-GM y la diferenciación de monocitos, neutrófilos, eosinófilos y basófilos.' },
    { id: 'm5-5', module: 5, front: 'EPO', back: 'Eritropoyetina: estimula la producción de eritrocitos (actúa sobre CMHem-E y UFC-E). Extra: la produce el riñón ante la hipoxia.' },
    { id: 'm5-6', module: 5, front: 'TPO', back: 'Regulador principal de los megacariocitos; coestimula células madre pluripotenciales; sinergia con la EPO en la eritropoyesis.' },
    { id: 'm5-7', module: 5, front: 'IL-3', back: 'Interleucina 3: estimula la serie mieloide y también a la CMP.' },
    { id: 'm5-8', module: 5, front: 'TGF-β y TNF-α', back: 'Inhibidores: inhiben a los progenitores inmaduros pluripotenciales, pero estimulan a los maduros.' },
    { id: 'm5-9', module: 5, front: '¿Cuántas filas tiene la tabla y cuántas son inhibidoras?', back: '8 filas: 6 estimulantes (M-CSF, G-CSF, GM-CSF, EPO, TPO, IL-3) y 2 inhibidoras (TGF-β, TNF-α).' },
    { id: 'm5-10', module: 5, front: 'Lazo de la EPO (concepto)', back: '↓O₂ → riñón ↑EPO → ↑proliferación eritroide → ↑masa de eritrocitos → ↑O₂ → ↓EPO. Realimentación negativa con retardo de días.' },
    { id: 'm5-11', module: 5, front: 'Factor multilinaje vs. específico de linaje', back: 'Multilinaje (IL-3, GM-CSF) actúa arriba en el árbol, sobre varias ramas; específico (EPO, M-CSF, G-CSF) actúa sobre una sola rama.' },
    { id: 'm5-12', module: 5, front: '(Ampliación) Cascada molecular de la EPO', back: 'Hipoxia → PHD inactivas → HIF-2α estable → núcleo (con HIF-β) → gen EPO en células REP del riñón → EPO en plasma (t½ 4–8 h) → EPO-R en la UFC-E → JAK2–STAT5 → BCL-XL: la UFC-E no muere por apoptosis.' },
    { id: 'm5-13', module: 5, front: '(Ampliación) ¿Por qué la ERC causa anemia y cómo se trata?', back: 'Las células REP se transforman en miofibroblastos y dejan de producir EPO → anemia no regenerativa (hasta 65 % de los gatos con ERC). Tratamiento: EPO recombinante o darbepoetina (riesgo de anticuerpos y aplasia pura) o inhibidores de PHD (molidustat en gatos).' },
  ],
}
