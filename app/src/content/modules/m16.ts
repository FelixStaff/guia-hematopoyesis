import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 16,
  quiz: [
    {
      q: 'Un adulto produce ~2 × 10¹¹ eritrocitos al día y cada uno vive ~120 días. ¿Qué masa eritrocitaria predice la ley de Little (N = P·τ)?',
      options: ['~2 × 10¹¹', '~2,4 × 10¹³', '~2,4 × 10¹⁶', '~1,7 × 10⁹'],
      answer: 1,
      explain: '2 × 10¹¹/día × 120 días = 2,4 × 10¹³, que coincide con lo medido: ~5 × 10¹²/L × 5 L ≈ 2,5 × 10¹³.',
    },
    {
      q: 'Si la producción de una línea celular se duplica de golpe, ¿cuál alcanza antes su nuevo equilibrio?',
      options: ['Los eritrocitos', 'Las plaquetas', 'Los neutrófilos en sangre', 'Todas a la vez'],
      answer: 2,
      explain: 'El tiempo de permanencia es la constante de tiempo del sistema: horas para el neutrófilo en sangre, ~10 días para las plaquetas y ~120 días para los eritrocitos.',
    },
    {
      q: 'Hto 45 %, eritrocitos 5,0 × 10⁶/µL y Hb 15 g/dL. ¿Cuál es el VCM?',
      options: ['30 fL', '33 fL', '90 fL', '45 fL'],
      answer: 2,
      explain: 'VCM = Hto × 10 / eritrocitos = 45 × 10 / 5 = 90 fL. (HCM = 30 pg y CHCM = 33 g/dL.)',
    },
    {
      q: '¿Qué índice se obtiene dividiendo la HCM entre el VCM (× 100)?',
      options: ['El RDW', 'La CHCM', 'El hematocrito', 'La cuenta corregida de reticulocitos'],
      answer: 1,
      explain: 'CHCM = Hb/Hto × 100 = (Hb/eritrocitos)/(Hto/eritrocitos) × 100 = HCM/VCM × 100: solo dos de los tres índices son independientes.',
    },
    {
      q: 'Una población de eritrocitos pequeños pero todos iguales tendrá…',
      options: ['VCM bajo y RDW alto', 'VCM bajo y RDW normal', 'VCM alto y RDW alto', 'VCM normal y RDW alto'],
      answer: 1,
      explain: 'El RDW mide la dispersión, no la media. Una microcitosis homogénea (el ejemplo del curso es el rasgo talasémico) tiene RDW normal; la mezcla de células viejas normales y nuevas pequeñas sube el RDW.',
    },
    {
      q: 'Hto del paciente 15 %, reticulocitos 3 %, Hto normal 45 %. ¿Cuánto vale la cuenta corregida de reticulocitos?',
      options: ['9 %', '3 %', '1 %', '0,33 %'],
      answer: 2,
      explain: 'CCR = 3 × 15/45 = 1 %: dentro de lo normal pese a la anemia, así que la médula NO está produciendo más (no productiva). Es el ejemplo de los apuntes.',
    },
    {
      q: '¿Por qué la fracción normal de reticulocitos ronda el 1 %?',
      options: [
        'Porque la médula solo libera el 1 % de sus células',
        'Porque circulan ~1 día y los eritrocitos ~120: τ_ret/τ_eri ≈ 1/120 ≈ 0,8 %',
        'Porque el 99 % se destruye en el bazo',
        'Porque la EPO solo actúa sobre el 1 % de los progenitores',
      ],
      answer: 1,
      explain: 'Con la misma producción P, N_ret/N_eri = τ_ret/τ_eri. Por eso el recuento absoluto de reticulocitos es una medida de la producción reciente.',
    },
    {
      q: 'Los neutrófilos bajan de 4,4 a 1,2 × 10³/µL y los linfocitos siguen en 2,5 × 10³/µL. ¿Qué pasa con el porcentaje de linfocitos?',
      options: ['No cambia', 'Baja', 'Sube, aunque su número absoluto no cambió', 'Sube porque la médula fabrica más linfocitos'],
      answer: 2,
      explain: 'Los porcentajes son datos composicionales que suman 100: si baja un componente, suben los demás (efecto de cierre). Es una linfocitosis relativa; por eso importan los valores absolutos.',
    },
    {
      q: '¿Por qué un lactante de 2–3 meses sano tiene la Hb más baja que al nacer?',
      options: [
        'Por falta de hierro en la leche',
        'Porque, al respirar, la oxigenación sube, la EPO cae y la eritropoyesis casi se detiene mientras los eritrocitos fetales envejecen',
        'Porque la HbF se destruye toda el primer día',
        'Porque la médula aún no está formada',
      ],
      answer: 1,
      explain: 'Es el nadir fisiológico (9–11 g/dL a los 2–3 meses): una consecuencia del lazo O₂–EPO, no una enfermedad.',
    },
    {
      q: 'En el principio de Coulter, ¿qué indica la altura de cada pulso eléctrico?',
      options: ['La granularidad de la célula', 'La concentración de Hb', 'El volumen de la célula', 'El tipo de leucocito'],
      answer: 2,
      explain: 'La célula desplaza electrolito y sube la resistencia de la abertura en proporción a su volumen. El número de pulsos da el recuento; su altura, el volumen (VCM, RDW, VPM).',
    },
  ],
  cards: [
    { id: 'm16-bh', module: 16, front: '¿Qué es la biometría hemática (BH) y con qué anticoagulante se toma?', back: 'El hemograma (CBC): recuento y medida de las células de la sangre (series roja, blanca y plaquetaria). Sangre total en tubo con EDTA (lila), que quela el Ca²⁺.' },
    { id: 'm16-produccion', module: 16, front: 'Producción diaria de un adulto: eritrocitos, neutrófilos y plaquetas', back: 'Eritrocitos ~2 × 10¹¹/día (~2 millones/s); neutrófilos ~5–10 × 10¹⁰/día; plaquetas ~10¹¹/día (ampliable más de 10 veces).' },
    { id: 'm16-little', module: 16, front: 'Ley de Little aplicada a la sangre', back: 'N = P · τ: masa = producción × tiempo de permanencia. Si la muerte es exponencial, τ = t½/ln 2. τ también es la constante de tiempo de la respuesta.' },
    { id: 'm16-valores-roja', module: 16, front: 'Serie roja del adulto (apuntes del curso), hombre / mujer', back: 'Hb 13–18 / 12–15 g/dL · Hto 42–52 / 37–47 % · eritrocitos 4,5–6,0 / 4,0–5,4 × 10⁶/µL.' },
    { id: 'm16-indices', module: 16, front: 'Fórmulas y valores de VCM, HCM y CHCM', back: 'VCM = Hto×10/eritrocitos (80–100 fL); HCM = Hb×10/eritrocitos (27–33 pg); CHCM = Hb×100/Hto (32–36 g/dL).' },
    { id: 'm16-rdw', module: 16, front: '¿Qué es el RDW y qué no mide?', back: 'RDW-CV = DE de los volúmenes / VCM × 100 (11–15 %): mide la anisocitosis (tamaños). No mide la poiquilocitosis (formas), que se ve en el frotis. RDW normal ≠ paciente sano.' },
    { id: 'm16-ccr', module: 16, front: 'Cuenta corregida de reticulocitos', back: 'CCR = % reticulocitos × Hto del paciente / Hto normal (~45 %). Productiva = médula que responde; no productiva = no aumenta pese a la anemia. Normal: 0,5–2,5 %.' },
    { id: 'm16-ret-little', module: 16, front: '¿Por qué los reticulocitos miden la producción?', back: 'Circulan ~1 día: su número es la producción del último día (P ≈ N_ret/τ_ret). Con eritrocitos de 120 días, la fracción esperada es ≈ 1/120 ≈ 0,8 %.' },
    { id: 'm16-formula', module: 16, front: 'Fórmula leucocitaria del adulto (curso)', back: 'Leucocitos 7,4 (4,5–11,0) × 10³/µL; neutrófilos 4,4 (1,8–7,7), 59 %; linfocitos 2,5 (1,0–4,8), 34 %; monocitos 0,3, 4 %; eosinófilos 0,2, 3 %; basófilos 0–1 %.' },
    { id: 'm16-absolutos', module: 16, front: '¿Por qué importan los valores absolutos de la cuenta diferencial?', back: 'Los % son datos composicionales (suman 100): si un tipo cambia, cambian los % de todos (efecto de cierre). Absoluto = % × leucocitos totales.' },
    { id: 'm16-edad-sexo', module: 16, front: 'Variación fisiológica: recién nacido, lactante, niño, sexo, altitud', back: 'RN: Hb ~16,5–18,5 g/dL y HbF; nadir de 9–11 g/dL a los 2–3 meses (cae la EPO); linfocitos predominantes hasta ~5 años; hombre: andrógenos → EPO ↑ y hepcidina ↓; altitud: hipoxia → EPO ↑.' },
    { id: 'm16-analizador', module: 16, front: 'Tres principios del analizador hematológico', back: 'Impedancia/Coulter (pulso ∝ volumen: recuento, VCM, RDW, VPM); dispersión de luz (FSC = tamaño, SSC = granularidad: diferencial); fotometría de la Hb (HiCN 540 nm o SLS 555 nm). Hto calculado = VCM × eritrocitos / 10.' },
  ],
}
