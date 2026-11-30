import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 18,
  quiz: [
    {
      q: '¿Qué azúcar añade la transferasa A al antígeno H para formar el antígeno A?',
      options: ['Fucosa', 'Galactosa', 'N-acetilgalactosamina', 'N-acetilglucosamina'],
      answer: 2,
      explain: 'La transferasa A añade N-acetilgalactosamina (α1-3) y la B, galactosa. La fucosa la añade antes FUT1 para formar el H; la N-acetilglucosamina forma parte del precursor.',
    },
    {
      q: '¿Por qué los eritrocitos del grupo O no tienen antígenos A ni B?',
      options: [
        'Porque no tienen antígeno H',
        'Porque el alelo O codifica una transferasa inactiva (deleción de una base), y el H queda sin modificar',
        'Porque el alelo O codifica una enzima que elimina los azúcares A y B',
        'Porque sus anticuerpos anti-A y anti-B destruyen esos antígenos',
      ],
      answer: 1,
      explain: 'El alelo O más común tiene la deleción c.261delG, que desplaza el marco de lectura y da una proteína truncada sin actividad. Por eso los eritrocitos O son los más ricos en antígeno H.',
    },
    {
      q: 'Madre AO y padre BO. ¿Cuál es la probabilidad de que un hijo sea del grupo O?',
      options: ['0', '1/4', '1/2', '3/4'],
      answer: 1,
      explain: 'El cuadro de Punnett {A, O} × {B, O} da AB, AO, BO y OO, cada uno con probabilidad 1/4. Solo OO es fenotipo O.',
    },
    {
      q: 'Una persona con fenotipo Bombay se tipifica como O en la prueba directa. ¿Qué la distingue de una persona O?',
      options: [
        'Tiene anti-D natural',
        'Tiene anti-H en el plasma, que destruye incluso eritrocitos O',
        'Sus eritrocitos tienen más antígeno H que los del grupo O',
        'No tiene anticuerpos anti-A ni anti-B',
      ],
      answer: 1,
      explain: 'Sin FUT1/FUT2 funcionales no hay antígeno H, así que no se forman A ni B y el plasma tiene anti-A, anti-B y anti-H. Solo puede recibir sangre Bombay.',
    },
    {
      q: '¿Qué afirmación sobre los anticuerpos anti-A y anti-B es correcta?',
      options: [
        'Son IgG que aparecen solo tras una transfusión incompatible',
        'Son sobre todo IgM, aparecen sin exposición a sangre ajena a partir de los 3–6 meses, y cruzan poco la placenta',
        'Están presentes al nacer y los fabrica el propio feto',
        'Son iguales en todos los grupos sanguíneos',
      ],
      answer: 1,
      explain: 'Son anticuerpos «naturales», sobre todo IgM, contra el antígeno A/B ausente. La explicación clásica es la exposición a azúcares parecidos de bacterias intestinales y alimentos. La IgM no cruza la placenta.',
    },
    {
      q: '¿Por qué el anti-D no es un anticuerpo natural?',
      options: [
        'Porque el antígeno D es un carbohidrato',
        'Porque D es una proteína exclusiva del eritrocito sin imitadores ambientales: el anti-D solo aparece tras exposición a eritrocitos D⁺',
        'Porque las personas Rh⁻ no tienen linfocitos B',
        'Porque el anti-D es IgM',
      ],
      answer: 1,
      explain: 'RhD es una proteína transmembrana de 12 pasos presente solo en la línea eritroide. El anti-D se forma tras una transfusión o un embarazo, depende de los linfocitos T y es IgG.',
    },
    {
      q: 'En la enfermedad hemolítica por Rh, ¿por qué el primer hijo Rh⁺ de una madre Rh⁻ casi nunca se afecta?',
      options: [
        'Porque el primer feto es siempre Rh⁻',
        'Porque la sensibilización suele ocurrir en el parto y la respuesta primaria es lenta; los anticuerpos llegan cuando el hijo ya nació',
        'Porque la IgG no cruza la placenta en el primer embarazo',
        'Porque el feto no expresa D hasta después de nacer',
      ],
      answer: 1,
      explain: 'El evento sensibilizante principal es el parto. La respuesta primaria (IgM y luego IgG) tarda semanas. En el embarazo siguiente, la memoria produce rápidamente IgG, que cruza la placenta por el FcRn.',
    },
    {
      q: '¿Cuándo se administra la inmunoglobulina anti-D (RhIG) a una madre Rh⁻ no sensibilizada?',
      options: [
        'Solo si el hijo ya tiene anemia',
        'Hacia la semana 28 y en las 72 h siguientes al parto de un hijo Rh⁺ (y tras eventos sensibilizantes)',
        'Solo antes del primer embarazo',
        'Cuando la madre ya tiene anti-D, para neutralizarlo',
      ],
      answer: 1,
      explain: 'La RhIG es prevención: retira los eritrocitos fetales D⁺ antes de que el sistema inmunitario materno responda. Se repite en cada embarazo y no sirve si la madre ya está sensibilizada.',
    },
    {
      q: 'En la placa de tipificación hay aglutinación con anti-B y anti-D, y en la prueba inversa aglutinan las células A₁. ¿Qué grupo es?',
      options: ['A⁺', 'B⁺', 'B⁻', 'AB⁺'],
      answer: 1,
      explain: 'Directa: antígenos {B, D}. Inversa: el plasma tiene anti-A (aglutina células A₁) y no anti-B. Las dos pruebas concuerdan: B⁺.',
    },
    {
      q: '¿Qué detecta la prueba de Coombs directa?',
      options: [
        'Anticuerpos libres en el suero del paciente',
        'El grupo ABO del paciente',
        'Anticuerpos (o complemento) ya unidos in vivo a los eritrocitos del paciente',
        'La cantidad de hemoglobina de los eritrocitos',
      ],
      answer: 2,
      explain: 'La directa usa los eritrocitos lavados del paciente y una antiglobulina. La indirecta busca anticuerpos libres en el suero incubándolo con eritrocitos reactivo.',
    },
    {
      q: '¿Quién es el donador universal de plasma y por qué?',
      options: [
        'O⁻, porque no tiene antígenos',
        'AB, porque su plasma no tiene anti-A ni anti-B',
        'O⁺, porque es el grupo más frecuente',
        'A, porque solo tiene anti-B',
      ],
      answer: 1,
      explain: 'En el plasma viajan anticuerpos. El plasma AB no tiene anti-A ni anti-B, así que no ataca los eritrocitos de ningún receptor. En los eritrocitos la lógica se invierte: el O⁻ es el donador universal.',
    },
    {
      q: '¿Qué hemocomponente se conserva a 20–24 °C en agitación continua?',
      options: ['Paquete globular', 'Plasma fresco congelado', 'Concentrado plaquetario', 'Crioprecipitado'],
      answer: 2,
      explain: 'Las plaquetas se activan y se dañan con el frío. El paquete globular va a 1–6 °C; el PFC y el crioprecipitado, congelados a ≤ −18 °C.',
    },
  ],
  cards: [
    { id: 'm18-antigeno-tipos', module: 18, front: 'Antígenos de grupo sanguíneo de carbohidrato frente a proteicos: ¿qué codifica el gen?', back: 'Carbohidrato (ABO, H, Lewis): el gen codifica una enzima (glicosiltransferasa) que añade un azúcar. Proteico (Rh, Kell, Duffy, Kidd, MNS): el gen codifica la propia proteína y el antígeno es su secuencia.' },
    { id: 'm18-isbt', module: 18, front: '¿Cuántos sistemas de grupo sanguíneo reconoce la ISBT?', back: 'Apuntes: ~36 sistemas y >300 antígenos. ISBT 2025: 48 sistemas y 371 antígenos; su página (sept. 2026): 49 sistemas y 400 antígenos. La lista crece casi cada año.' },
    { id: 'm18-biosintesis', module: 18, front: 'Biosíntesis de los antígenos ABO', back: 'Precursor (Gal-GlcNAc) → H: FUT1 añade fucosa α1-2 → A: transferasa A añade N-acetilgalactosamina α1-3; B: transferasa B añade galactosa α1-3; O: transferasa inactiva, queda H.' },
    { id: 'm18-genetica-abo', module: 18, front: 'Gen ABO: localización, alelos y tipo de herencia', back: 'Cromosoma 9q34. Alelos A, B y O → 6 genotipos y 4 fenotipos. A y B codominantes; O recesivo (deleción c.261delG → proteína truncada). A y B difieren en 4 aminoácidos.' },
    { id: 'm18-bombay', module: 18, front: 'Fenotipo Bombay', back: 'FUT1 y FUT2 inactivos (hh): sin antígeno H no se forman A ni B. Se tipifica como O, pero tiene anti-A, anti-B y anti-H; solo recibe sangre Bombay. Ejemplo de epistasia.' },
    { id: 'm18-anticuerpos-naturales', module: 18, front: 'Tabla antígeno/anticuerpo del sistema ABO', back: 'A: antígeno A, anti-B. B: antígeno B, anti-A. AB: A y B, sin anticuerpos. O: sin A ni B (mucho H), anti-A y anti-B. Anticuerpos naturales, sobre todo IgM, desde los 3–6 meses; explicación clásica: azúcares parecidos de la microbiota y los alimentos.' },
    { id: 'm18-rh', module: 18, front: 'Sistema Rh: genes, proteína y significado de Rh⁺/Rh⁻', back: 'Genes RHD y RHCE (cromosoma 1). RhD: proteína de 12 pasos transmembrana, en complejo con RhAG. Rh⁺ = tiene D; Rh⁻ = no lo tiene (en europeos, deleción del RHD). Anti-D: inmune, IgG.' },
    { id: 'm18-ehfrn', module: 18, front: 'Secuencia de la enfermedad hemolítica por Rh', back: 'Madre Rh⁻ + feto Rh⁺ → evento sensibilizante (parto) → sensibilización (IgM, IgG, memoria) → embarazo siguiente: respuesta secundaria → IgG cruza la placenta (FcRn) → hemólisis fetal, anemia, bilirrubina, eritroblastos.' },
    { id: 'm18-rhig', module: 18, front: 'RhIG (RhoGAM): cuándo y cómo actúa', back: 'IgG anti-D a la madre Rh⁻ no sensibilizada hacia la semana 28 y ≤ 72 h tras el parto de un hijo Rh⁺. Retira los eritrocitos fetales D⁺ antes de que haya respuesta y memoria. Se repite en cada embarazo.' },
    { id: 'm18-tipificacion', module: 18, front: 'Tipificación directa frente a inversa', back: 'Directa (globular): eritrocitos del paciente + anti-A, anti-B, anti-D → antígenos. Inversa (sérica): plasma + células A₁ y B → anticuerpos. Deben concordar; Rh solo directa. Coombs directo: IgG ya unida; indirecto: IgG libre.' },
    { id: 'm18-compatibilidad', module: 18, front: 'Compatibilidad de eritrocitos y de plasma como conjuntos', back: 'Eritrocitos: Ag(donador) ⊆ Ag(receptor) → O⁻ donador universal, AB⁺ receptor universal. Plasma: Ag(receptor) ⊆ Ag(donador) → AB donador universal de plasma, O receptor universal.' },
    { id: 'm18-hemocomponentes', module: 18, front: 'Hemocomponentes: volumen y conservación', back: 'Sangre total ~500 mL. Paquete globular ~250–300 mL, 1–6 °C hasta 42 d (+1 g/dL Hb, +3 % Hto). Plaquetas 20–24 °C en agitación, 5–7 d. PFC ~200 mL, ≤ −18 °C. Crio ~15 mL: fibrinógeno, FVIII, FvW, FXIII.' },
  ],
}
