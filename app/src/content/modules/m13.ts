import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 13,
  quiz: [
    {
      q: '¿Qué residuo de la globina se une directamente al Fe²⁺ del hemo como quinto ligando?',
      options: ['La His E7 (distal)', 'La His F8 (proximal)', 'La Cys93 de la β', 'La Lys82 de la β'],
      answer: 1,
      explain: 'La His F8 (proximal) es el quinto ligando del Fe²⁺; el sexto queda libre para el O₂. La His E7 (distal) está al otro lado del hemo y estabiliza el O₂ unido sin tocar el hierro.',
    },
    {
      q: '¿Qué enzima cataliza el paso limitante de la síntesis del hemo en el eritroblasto y qué cofactor necesita?',
      options: ['Ferroquelatasa; vitamina B12', 'ALAS2; piridoxal 5′-fosfato (vitamina B6)', 'ALA deshidratasa; ácido fólico', 'Hemo oxigenasa; NADPH'],
      answer: 1,
      explain: 'La ALA sintasa eritroide (ALAS2) condensa glicina y succinil-CoA en la mitocondria y usa piridoxal 5′-fosfato (vitamina B6) como cofactor.',
    },
    {
      q: 'Si un eritroblasto tiene poco hierro, ¿qué le ocurre a la ALAS2?',
      options: [
        'Se traduce más para compensar',
        'Las IRP se unen al IRE del extremo 5′ de su ARNm y bloquean su traducción',
        'El hemo la degrada',
        'Se transcribe más por GATA-1',
      ],
      answer: 1,
      explain: 'El IRE en el 5′ UTR de ALAS2 une las IRP cuando falta hierro y frena la traducción: no se fabrica protoporfirina si no habrá hierro para el último paso.',
    },
    {
      q: '¿En qué compartimentos ocurre la síntesis del hemo?',
      options: ['Todo en el citosol', 'Todo en la mitocondria', 'Empieza en la mitocondria, sigue en el citosol (pasos 2–5) y termina en la mitocondria (6–8)', 'En el retículo endoplásmico'],
      answer: 2,
      explain: 'El primer paso (ALAS2) y los tres últimos (CPOX, PPOX y ferroquelatasa) son mitocondriales; los cuatro intermedios, citosólicos.',
    },
    {
      q: '¿Cuál es el orden de los genes del locus β en el cromosoma 11?',
      options: ['β · δ · Aγ · Gγ · ε', 'LCR · ε · Gγ · Aγ · δ · β', 'LCR · ζ · α2 · α1', 'ε · β · γ · δ'],
      answer: 1,
      explain: 'De 5′ a 3′: LCR, ε, Gγ, Aγ, δ y β, el mismo orden en que se expresan durante el desarrollo. El locus α (cromosoma 16) es LCR · ζ · α2 · α1.',
    },
    {
      q: '¿Qué composición tiene la HbA₂ y qué proporción aproximada representa en el adulto?',
      options: ['α₂γ₂; ~70 %', 'ζ₂ε₂; ~2 %', 'α₂δ₂; ~2–3,5 %', 'α₂β₂; ~97 %'],
      answer: 2,
      explain: 'HbA₂ = α₂δ₂, una fracción minoritaria (~2–3,5 %) porque el gen δ se expresa poco. La HbA (α₂β₂) es ~95–98 % y la HbF (α₂γ₂) ≲ 1–2 %.',
    },
    {
      q: '¿Qué hacen BCL11A y LRF (ZBTB7A) en el eritroblasto adulto?',
      options: ['Activan la β-globina', 'Reprimen, de forma independiente, los genes γ (HbF)', 'Sintetizan hemo', 'Degradan la HbF ya formada'],
      answer: 1,
      explain: 'Ambos son represores de los genes γ que actúan con el complejo NuRD; si falta cualquiera de los dos, la γ se reactiva.',
    },
    {
      q: 'Con la ecuación de Hill, ¿qué representa el coeficiente n ≈ 2,7–2,8 de la HbA?',
      options: ['El número de sitios de unión', 'El grado de cooperatividad (pendiente de la curva en escala logarítmica)', 'La P₅₀ en mmHg', 'El número de moléculas de 2,3-BPG unidas'],
      answer: 1,
      explain: 'n mide la cooperatividad: 1 sería sin cooperatividad y 4 el máximo teórico para cuatro sitios. Es la pendiente del gráfico de Hill, ln(S/(1−S)) frente a ln p.',
    },
    {
      q: '¿Cuál de estos cambios desplaza la curva de disociación a la IZQUIERDA?',
      options: ['Aumento de la temperatura', 'Aumento del 2,3-BPG', 'Descenso del pH', 'Sustituir la HbA por HbF'],
      answer: 3,
      explain: 'La HbF une poco 2,3-BPG (Ser143 en lugar de His143 en la γ), así que tiene más afinidad (P₅₀ ~19 mmHg): curva a la izquierda. Los otros tres la desplazan a la derecha.',
    },
    {
      q: 'Con n = 2,7 y P₅₀ = 26,8 mmHg, la saturación es ~97 % a 100 mmHg y ~75 % a 40 mmHg. ¿Qué fracción de su O₂ entrega la Hb a un tejido en reposo?',
      options: ['~3 %', '~22–25 %', '~75 %', '~97 %'],
      answer: 1,
      explain: 'La descarga es la diferencia entre dos puntos de la curva: ΔS = S(100) − S(40) ≈ 0,97 − 0,75 ≈ 0,22.',
    },
  ],
  cards: [
    { id: 'm13-1', module: 13, front: 'Estructura de la HbA', back: 'Tetrámero α₂β₂ (dos dímeros αβ). Cada globina lleva un hemo = protoporfirina IX + Fe²⁺: hasta 4 O₂ por molécula. ~280 millones de Hb por eritrocito (curso; ~300 millones según OpenStax).' },
    { id: 'm13-2', module: 13, front: 'His proximal y distal', back: 'His F8 (proximal): 5.º ligando del Fe²⁺. His E7 (distal): al otro lado del hemo, estabiliza el O₂ unido sin unirse al Fe.' },
    { id: 'm13-3', module: 13, front: 'Estados T y R', back: 'T (tenso, desoxi): baja afinidad, estabilizado por puentes salinos y 2,3-BPG. R (relajado, oxi): alta afinidad. El Fe entra en el plano del hemo al unir O₂ y arrastra la hélice F.' },
    { id: 'm13-4', module: 13, front: 'Los 8 pasos del hemo y su compartimento', back: 'Mitocondria: 1 ALAS2 (glicina + succinil-CoA → ALA; B6). Citosol: 2 ALAD, 3 HMBS, 4 UROS, 5 UROD. Mitocondria: 6 CPOX, 7 PPOX, 8 ferroquelatasa (inserta Fe²⁺).' },
    { id: 'm13-5', module: 13, front: 'Regulación de ALAS2', back: 'Eritroide (GATA-1). IRE en el 5′ UTR: sin hierro, las IRP bloquean su traducción. ALAS1 (otros tejidos) la reprime el hemo. HRI acopla hemo y traducción de globinas.' },
    { id: 'm13-6', module: 13, front: 'Loci de globina', back: 'Cromosoma 16: LCR · ζ · α2 · α1. Cromosoma 11: LCR · ε · Gγ · Aγ · δ · β. Orden 5′→3′ = orden de expresión. El LCR forma un bucle con el promotor activo.' },
    { id: 'm13-7', module: 13, front: 'Hemoglobinas de cada etapa', back: 'Embrionarias: Gower 1 (ζ₂ε₂), Gower 2 (α₂ε₂), Portland (ζ₂γ₂). Fetal: HbF (α₂γ₂). Adulto: HbA (α₂β₂) ~95–98 %, HbA₂ (α₂δ₂) ~2–3,5 %, HbF ≲ 1–2 %.' },
    { id: 'm13-8', module: 13, front: 'Represores de la γ-globina', back: 'BCL11A (activado por KLF1) y LRF/ZBTB7A: actúan de forma independiente con NuRD sobre el promotor γ y el LCR. Sin ellos, la HbF se reactiva.' },
    { id: 'm13-9', module: 13, front: 'Ecuación de Hill', back: 'S = pⁿ/(P₅₀ⁿ + pⁿ); ln(S/(1−S)) = n ln p − n ln P₅₀. HbA: n ≈ 2,7–2,8; P₅₀ ≈ 26–27 mmHg. Pendiente máxima en p* = P₅₀((n−1)/(n+1))^(1/n) ≈ 20 mmHg.' },
    { id: 'm13-10', module: 13, front: 'MWC frente a KNF', back: 'MWC (concertado): las 4 subunidades cambian juntas (T o R). KNF (secuencial): cada subunidad cambia al unir O₂ e influye en las vecinas. Los datos se ajustan mejor al MWC.' },
    { id: 'm13-11', module: 13, front: 'Desplazan la curva a la derecha', back: '↓ pH y ↑ CO₂ (efecto Bohr), ↑ 2,3-BPG, ↑ temperatura → P₅₀ ↑, menos afinidad, más descarga en los tejidos.' },
    { id: 'm13-12', module: 13, front: 'Por qué la HbF tiene más afinidad', back: 'La γ tiene Ser143 en lugar de His143: el bolsillo une peor el 2,3-BPG → P₅₀ ~19 mmHg (HbA ~27). Toma O₂ de la sangre materna en la placenta.' },
  ],
}
