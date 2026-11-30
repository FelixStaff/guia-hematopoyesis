import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 14,
  quiz: [
    {
      q: '¿En qué estado de oxidación cruza el hierro las membranas (DMT1, ferroportina) y en cuál viaja unido a la transferrina?',
      options: [
        'Cruza como Fe³⁺ y viaja como Fe²⁺',
        'Cruza como Fe²⁺ y viaja como Fe³⁺',
        'Siempre como Fe²⁺',
        'Siempre como Fe³⁺',
      ],
      answer: 1,
      explain: 'El Fe²⁺ (ferroso) es la forma funcional y la que usan los transportadores de membrana; el Fe³⁺ (férrico) es la forma de transporte (transferrina, 2 Fe³⁺) y de depósito (ferritina, hemosiderina). Por eso hay una reductasa antes de cada entrada y una ferroxidasa después de cada salida.',
    },
    {
      q: 'Un adulto absorbe 1–2 mg de hierro al día. ¿De dónde sale la mayor parte de los ~20–25 mg que usa cada día la médula eritroide?',
      options: [
        'De la absorción intestinal, que se multiplica por diez durante la noche',
        'Del reciclaje del hierro de los eritrocitos viejos por los macrófagos',
        'De la excreción renal invertida',
        'De la mioglobina muscular',
      ],
      answer: 1,
      explain: 'Los macrófagos (bazo, hígado, médula) fagocitan los eritrocitos senescentes, liberan el hierro del hemo con la hemo oxigenasa y lo devuelven al plasma por la ferroportina: 20–25 mg/día, unas 10–20 veces lo que se absorbe.',
    },
    {
      q: '¿Por qué se dice que el organismo regula el hierro «solo en la entrada»?',
      options: [
        'Porque el riñón excreta exactamente el hierro sobrante',
        'Porque no existe una vía de excreción regulada: las pérdidas (descamación, sangrado) no se ajustan, así que solo se controla la absorción',
        'Porque el hígado convierte el exceso de hierro en bilirrubina',
        'Porque la transferrina elimina el hierro por la bilis cuando está saturada',
      ],
      answer: 1,
      explain: 'En el balance dF/dt = absorción − pérdidas, las pérdidas (1–2 mg/día) no están reguladas. El único término de control es la absorción, que la hepcidina ajusta a través de la ferroportina.',
    },
    {
      q: '¿Qué proteína reduce el Fe³⁺ de la dieta a Fe²⁺ en el borde en cepillo del duodeno?',
      options: ['Hefestina', 'Ceruloplasmina', 'Dcytb (citocromo b duodenal)', 'Ferroportina'],
      answer: 2,
      explain: 'La Dcytb es una ferrirreductasa apical. La hefestina y la ceruloplasmina hacen lo contrario (oxidan Fe²⁺ → Fe³⁺) y la ferroportina es el exportador basolateral.',
    },
    {
      q: 'En el endosoma del eritroblasto, ¿qué ocurre después de que el pH ácido libera el hierro de la transferrina?',
      options: [
        'La ferroportina lo saca al plasma',
        'La STEAP3 lo reduce a Fe²⁺ y el DMT1 lo pasa al citosol; la apotransferrina vuelve a la superficie con el TfR1',
        'La transferrina se degrada en el lisosoma junto con el receptor',
        'El Fe³⁺ entra directamente en la mitocondria',
      ],
      answer: 1,
      explain: 'STEAP3 es la ferrirreductasa del endosoma; DMT1 transporta el Fe²⁺. La apotransferrina sigue unida al TfR1 a pH ácido, regresa a la membrana y se suelta a pH 7,4: ambos se reciclan.',
    },
    {
      q: 'Tras una hemorragia, la EPO aumenta. ¿Qué ocurre con la hepcidina y por qué?',
      options: [
        'Sube, porque la EPO estimula directamente el hepatocito',
        'Baja, porque los eritroblastos estimulados secretan eritroferrona, que reprime la hepcidina; así aumenta la ferroportina y llega más hierro al plasma',
        'No cambia: la hepcidina solo responde a la inflamación',
        'Baja, porque la transferrina se satura',
      ],
      answer: 1,
      explain: 'La eritroferrona (ERFE) es la señal de demanda de la médula. Menos hepcidina → menos degradación de ferroportina → más absorción y más liberación desde los macrófagos.',
    },
    {
      q: '¿Cuál de estas señales AUMENTA la producción de hepcidina?',
      options: ['La hipoxia', 'La eritroferrona', 'La IL-6 (inflamación)', 'La matriptasa 2 (TMPRSS6)'],
      answer: 2,
      explain: 'La IL-6 activa la vía JAK2–STAT3 del hepatocito y sube la hepcidina (además de las reservas altas y la saturación alta de transferrina, vía BMP6–SMAD, HFE y TfR2). La hipoxia, la eritroferrona y la matriptasa 2 la reducen.',
    },
    {
      q: 'Una célula se queda con poco hierro. Según el sistema IRP/IRE, ¿qué ocurre?',
      options: [
        'Sube la traducción de ferritina y baja la de TfR1',
        'Las IRP se unen a los IRE: baja la traducción de ferritina, ferroportina y ALAS2 (IRE en 5′) y se estabiliza el ARNm del TfR1 (IRE en 3′)',
        'Las IRP se degradan y todos los ARNm se traducen más',
        'Solo cambia la transcripción del gen del TfR1',
      ],
      answer: 1,
      explain: 'Una misma señal (IRP unida) tiene efectos opuestos según la posición del IRE: en el 5′ impide la entrada del ribosoma; en el 3′ protege el ARNm de una endonucleasa. Resultado: captar más, guardar y exportar menos.',
    },
    {
      q: '¿Dónde se une el complejo factor intrínseco–B12 a su receptor (cubam)?',
      options: ['En el estómago', 'En el duodeno', 'En el íleon terminal', 'En el colon'],
      answer: 2,
      explain: 'La B12 se une primero a la haptocorrina (estómago), pasa al factor intrínseco en el duodeno tras la digestión de la haptocorrina por las proteasas pancreáticas, y el complejo FI–B12 se capta en el íleon terminal por el cubam (cubilina + amnionless). En sangre viaja con la transcobalamina.',
    },
    {
      q: '¿Por qué la falta de vitamina B12 frena la síntesis de dTMP aunque el folato de la dieta sea normal?',
      options: [
        'Porque la B12 es el cofactor de la timidilato sintasa',
        'Porque sin la metionina sintasa (dependiente de B12) el folato queda atrapado como 5-metil-THF, que no puede volver a THF, y falta 5,10-metileno-THF para la timidilato sintasa',
        'Porque la B12 es necesaria para absorber el folato en el yeyuno',
        'Porque la B12 inhibe la DHFR',
      ],
      answer: 1,
      explain: 'Es la «trampa del metilfolato»: la reacción que forma 5-metil-THF (MTHFR) es irreversible y la única salida es la metionina sintasa con metilcobalamina. Sin B12 hay folato, pero en la forma equivocada.',
    },
  ],
  cards: [
    { id: 'm14-fe2-fe3', module: 14, front: 'Fe²⁺ frente a Fe³⁺: ¿cuál es cuál?', back: 'Fe²⁺ (ferroso): forma funcional (hemo) y la que cruza membranas (DMT1, ferroportina); libre es tóxico. Fe³⁺ (férrico): transporte (transferrina) y depósito (ferritina soluble, hemosiderina insoluble).' },
    { id: 'm14-balance', module: 14, front: 'Balance de hierro de un adulto (cifras clave)', back: 'Total ~3–5 g (≈ 3,8 g varón, 2,3 g mujer), 2/3 en la Hb. Absorción = pérdidas = 1–2 mg/día. Reciclaje por macrófagos 20–25 mg/día. Plasma: 3–4 mg en transferrina. No hay excreción regulada.' },
    { id: 'm14-absorcion', module: 14, front: 'Absorción del hierro no hemo: proteínas en orden', back: 'Duodeno y yeyuno proximal. Dcytb (Fe³⁺ → Fe²⁺) → DMT1 (con H⁺) → citosol → ferritina (se pierde al descamarse) o ferroportina (salida) → hefestina (Fe²⁺ → Fe³⁺, Cu) → transferrina. El hemo entra entero y la hemo oxigenasa libera su Fe²⁺.' },
    { id: 'm14-tfr1', module: 14, front: 'Ciclo de la transferrina y el TfR1', back: 'Holo-Tf (2 Fe³⁺) + TfR1 a pH 7,4 → endocitosis (clatrina) → endosoma ácido (H⁺-ATPasa) libera Fe³⁺ → STEAP3 (ferrirreductasa) → Fe²⁺ → DMT1 → citosol → mitoferrina 1 → mitocondria (ferroquelatasa → hemo). Apo-Tf + TfR1 vuelven a la superficie.' },
    { id: 'm14-ferritina', module: 14, front: 'Ferritina y hemosiderina', back: 'Ferritina: cáscara de 24 cadenas H (ferroxidasa) y L; hasta ~4500 Fe³⁺ solubles; hígado, bazo y MO. Hemosiderina: ferritina degradada en lisosomas, depósito secundario insoluble cuando sobra hierro.' },
    { id: 'm14-hepcidina', module: 14, front: 'Hepcidina: origen, diana y efecto', back: 'Péptido del hepatocito. Se une a la ferroportina y provoca su internalización y degradación (enterocito, macrófago, hepatocito) → baja la absorción y la liberación de hierro → baja el hierro plasmático.' },
    { id: 'm14-hep-regulacion', module: 14, front: 'Reguladores de la hepcidina (↑ y ↓)', back: '↑: reservas altas (BMP6 → HJV → SMAD), saturación de Tf alta (HFE, TfR2), inflamación (IL-6 → STAT3). ↓: eritropoyesis (EPO → eritroferrona), hipoxia (sobre todo vía EPO), matriptasa 2 (TMPRSS6), ferropenia.' },
    { id: 'm14-irp', module: 14, front: 'IRP/IRE con hierro bajo', back: 'IRP1 (sin centro [4Fe–4S]) e IRP2 (no degradada por FBXL5) se unen a los IRE. IRE en 5′ (ferritina, ferroportina, ALAS2) → traducción bloqueada. IRE en 3′ (TfR1) → ARNm estable → más receptor.' },
    { id: 'm14-b12-absorcion', module: 14, front: 'Ruta de la vitamina B12', back: 'Alimento animal → ácido libera B12 → haptocorrina (proteína R) → duodeno: proteasas pancreáticas degradan la haptocorrina → factor intrínseco (células parietales) → íleon terminal: cubam (cubilina + amnionless, Ca²⁺) → transcobalamina (TC) → células; depósito hepático (años).' },
    { id: 'm14-b12-enzimas', module: 14, front: 'Las dos enzimas humanas que usan B12', back: 'Metionina sintasa (metilcobalamina, citosol): 5-metil-THF + homocisteína → THF + metionina. Metilmalonil-CoA mutasa (adenosilcobalamina, mitocondria): metilmalonil-CoA → succinil-CoA.' },
    { id: 'm14-folato', module: 14, front: 'Folato: absorción y ciclo del timidilato', back: 'Poliglutamatos → monoglutamatos (glutamato carboxipeptidasa II) → PCFT en duodeno/yeyuno proximal → circula como 5-MTHF. 5-MTHF → (metionina sintasa + B12) → THF → 5,10-metileno-THF → timidilato sintasa (dUMP → dTMP) → DHF → DHFR (NADPH) → THF. Sin B12, el folato queda atrapado como 5-metil-THF (MTHFR irreversible): trampa del metilfolato.' },
    { id: 'm14-megaloblasto', module: 14, front: 'Asincronía núcleo-citoplasma y anemia megaloblástica', back: 'Sin B12 o folato se frena la síntesis de ADN, pero la de Hb sigue: núcleo inmaduro con citoplasma maduro (megaloblasto). Muchos mueren por apoptosis en la médula (eritropoyesis ineficaz, «destrucción intramedular»); los que salen son macrocíticos.' },
  ],
}
