import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 15,
  quiz: [
    {
      q: '¿Por qué un eritrocito de ~90 fL puede atravesar una abertura mucho más estrecha que su diámetro?',
      options: [
        'Porque su membrana se estira mucho',
        'Porque tiene ~40 % más superficie que una esfera de igual volumen y puede cambiar de forma sin cambiar el volumen',
        'Porque pierde volumen al pasar',
        'Porque se divide en dos',
      ],
      answer: 1,
      explain: 'Una esfera de 90 fL tendría ~97 µm²; el eritrocito tiene ~130–140 µm². Esa superficie sobrante le permite deformarse sin estirar la bicapa, que casi no admite estiramiento.',
    },
    {
      q: '¿Qué proteína une la espectrina β a la banda 3 en el complejo vertical?',
      options: ['La proteína 4.1R', 'La anquirina', 'La glucoforina A', 'La aducina'],
      answer: 1,
      explain: 'Complejo vertical: banda 3 → anquirina → espectrina β, estabilizado por la proteína 4.2. La 4.1R pertenece al complejo de unión (horizontal) con la actina y la glucoforina C.',
    },
    {
      q: '¿Qué función atribuye el curso a las glucoforinas?',
      options: ['Transportar glucosa', 'Dar carga negativa a la superficie (ácido siálico) para que los eritrocitos no se peguen', 'Anclar la hemoglobina', 'Fabricar 2,3-BPG'],
      answer: 1,
      explain: 'Las glucoforinas A y C son sialoglucoproteínas: el ácido siálico aporta carga negativa y los eritrocitos se repelen. La C, además, ancla el complejo de unión.',
    },
    {
      q: '¿Por qué la fosfatidilserina está normalmente en la hemicapa interna?',
      options: ['Por difusión pasiva', 'Porque una flipasa dependiente de ATP (ATP11C) la devuelve continuamente', 'Porque la hemoglobina la atrae', 'Porque no puede atravesar la bicapa'],
      answer: 1,
      explain: 'Mantener la asimetría cuesta ATP. Si sube el Ca²⁺ (eriptosis, envejecimiento) una escramblasa expone la PS, que es una señal de «cómeme».',
    },
    {
      q: '¿Cuántos ATP netos por glucosa obtiene el eritrocito y de qué vía?',
      options: ['36 ATP, fosforilación oxidativa', '2 ATP, glucólisis anaerobia (Embden-Meyerhof)', '2 ATP, vía de las pentosas', '0 ATP: vive de reservas'],
      answer: 1,
      explain: 'Sin mitocondrias solo dispone de la glucólisis anaerobia: 2 ATP netos por glucosa, con lactato como producto final.',
    },
    {
      q: '¿Qué «cuesta» la derivación de Luebering-Rapoport?',
      options: ['NADPH', 'El ATP de la fosfoglicerato cinasa de cada triosa desviada', 'Glutatión', 'Hierro'],
      answer: 1,
      explain: 'El 1,3-BPG desviado a 2,3-BPG se salta la fosfoglicerato cinasa: ATP neto = 2(1 − f). Se intercambia energía por una mejor descarga de O₂.',
    },
    {
      q: '¿Qué enzima y qué cofactor mantienen la metahemoglobina por debajo del ~1 %?',
      options: ['G6PD y NADPH', 'NADH-citocromo b5 reductasa (con citocromo b5) y NADH glucolítico', 'Hemo oxigenasa y O₂', 'Glutatión peroxidasa y selenio'],
      answer: 1,
      explain: 'La «metahemoglobina reductasa» del curso es la citocromo b5 reductasa: pasa electrones del NADH al citocromo b5, que reduce el Fe³⁺ a Fe²⁺.',
    },
    {
      q: '¿Qué hace el CD47 del eritrocito?',
      options: ['Exporta hierro', 'Se une a SIRPα del macrófago e inhibe la fagocitosis («no me comas»)', 'Transporta CO₂', 'Activa el complemento'],
      answer: 1,
      explain: 'El CD47 es un marcador de «propio»; los eritrocitos sin CD47 son eliminados rápidamente por los macrófagos de la pulpa roja (ratón).',
    },
    {
      q: '¿En qué orden se transforma el hemo?',
      options: [
        'Bilirrubina → biliverdina → hemo → urobilinógeno',
        'Hemo → biliverdina → bilirrubina no conjugada (albúmina) → conjugada (UGT1A1) → urobilinógeno → estercobilina',
        'Hemo → estercobilina → bilirrubina → biliverdina',
        'Hemo → bilirrubina conjugada → biliverdina → albúmina',
      ],
      answer: 1,
      explain: 'Hemo oxigenasa → biliverdina (+ CO + Fe²⁺); biliverdina reductasa → bilirrubina no conjugada (con albúmina); UGT1A1 en el hígado → conjugada → bilis → bacterias → urobilinógeno → estercobilina / urobilina.',
    },
  ],
  cards: [
    { id: 'm15-1', module: 15, front: 'Eritrocito humano: forma y cifras', back: 'Disco bicóncavo anucleado de ~7,5–8 µm (7,8 µm en el curso), ~90 fL y ~130–140 µm². ~40 % más superficie que una esfera de igual volumen (97 µm²). Vida ~120 días.' },
    { id: 'm15-2', module: 15, front: 'El bazo como filtro', back: 'Para volver de los cordones a los senos, los eritrocitos atraviesan hendiduras interendoteliales estrechas. Con > 18 % de pérdida de superficie quedan atrapados (bazo humano perfundido).' },
    { id: 'm15-3', module: 15, front: 'Asimetría de los lípidos', back: 'Fuera: fosfatidilcolina y esfingomielina. Dentro: fosfatidiletanolamina y fosfatidilserina. La flipasa ATP11C (gasta ATP) mantiene la PS dentro; la escramblasa (Ca²⁺) la expone.' },
    { id: 'm15-4', module: 15, front: 'Banda 3', back: 'Proteína integral más abundante (dímero/tetrámero). Intercambio Cl⁻/HCO₃⁻; ancla el citoesqueleto vía anquirina; une Hb y enzimas glucolíticas.' },
    { id: 'm15-5', module: 15, front: 'Complejo vertical frente a horizontal', back: 'Vertical (cohesión membrana–red): banda 3 – anquirina – espectrina β + proteína 4.2. Horizontal (resistencia de la red): espectrina–espectrina y espectrina–actina–4.1R (+ aducina), anclado a la glucoforina C.' },
    { id: 'm15-6', module: 15, front: 'Espectrina', back: 'Heterodímeros α/β que forman tetrámeros cabeza con cabeza; red casi hexagonal con nudos de actina corta. Se pliega como un muelle y da deformabilidad y resistencia.' },
    { id: 'm15-7', module: 15, front: 'Las 4 vías metabólicas (nombres del curso)', back: 'Embden-Meyerhof (glucólisis anaerobia, 2 ATP, lactato); Luebering-Rapoport (2,3-BPG); hexosa monofosfato (G6PD → NADPH → GSH); metahemoglobina reductasa (NADH-citocromo b5 reductasa).' },
    { id: 'm15-8', module: 15, front: 'Eriptosis', back: 'Muerte programada del eritrocito: ↑ Ca²⁺ → exposición de PS, salida de K⁺ por el canal de Gardos (encogimiento), vesiculación. Retira células dañadas antes de que se rompan.' },
    { id: 'm15-9', module: 15, front: 'Señales de retirada del eritrocito viejo', back: '«Cómeme»: PS externa, agregados de banda 3 con anticuerpos naturales, rigidez. «No me comas»: CD47 → SIRPα (que con la edad deja de proteger).' },
    { id: 'm15-10', module: 15, front: 'Destrucción: dónde y cuánto (curso)', back: '~1 % al día. ~90 % extravascular (macrófagos de bazo, hígado y MO); ~10 % intravascular (la Hb libre se une a la haptoglobina y la capta CD163).' },
    { id: 'm15-11', module: 15, front: 'Catabolismo del hemo', back: 'HO-1 → biliverdina + CO + Fe²⁺ → biliverdina reductasa → bilirrubina no conjugada → albúmina → hígado (UGT1A1) → conjugada → bilis → urobilinógeno → estercobilina (heces) / urobilina (orina).' },
    { id: 'm15-12', module: 15, front: 'Ley de Little aplicada al eritrocito', back: 'L = λ·W: 2×10¹¹/día × 120 días ≈ 2,4×10¹³ eritrocitos (≈ 5 millones/µL × 5 L).' },
  ],
}
