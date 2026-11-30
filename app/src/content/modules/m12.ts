import type { ModuleReview } from '../types'

export const review: ModuleReview = {
  module: 12,
  quiz: [
    {
      q: '¿Por qué se dice que la decisión de linaje es, en última instancia, «transcripcional»?',
      options: [
        'Porque cada linaje tiene un genoma distinto',
        'Porque la identidad de la célula depende de qué genes encienden y apagan sus factores de transcripción; las citocinas actúan modificando esa red',
        'Porque las citocinas entran al núcleo y se unen al ADN',
        'Porque los eritrocitos no tienen núcleo',
      ],
      answer: 1,
      explain: 'Todas las células tienen el mismo genoma; lo que cambia es el programa de expresión, que fijan los factores de transcripción. Las citocinas llegan a esa red por receptores y vías de señalización.',
    },
    {
      q: 'Una citocina «instructiva», a diferencia de una «permisiva»…',
      options: [
        'Solo permite sobrevivir a las células que ya eligieron su linaje',
        'Cambia la probabilidad de elegir un linaje (p. ej., el M-CSF induce PU.1 en HSC de ratón)',
        'Inhibe a todas las células troncales',
        'No necesita receptor',
      ],
      answer: 1,
      explain: 'Permisiva = filtro de supervivencia (como la EPO sobre la CFU-E). Instructiva = inclina la decisión; se demostró en ratón para M-CSF y G-CSF (Rieger 2009; Mossadegh-Keller 2013).',
    },
    {
      q: 'Un ratón knockout sin PU.1…',
      options: [
        'Carece de eritrocitos y megacariocitos',
        'Carece de progenitores de linfocitos B y T, monocitos y granulocitos, pero tiene megacariocitos y progenitores eritroides',
        'Solo pierde los eosinófilos',
        'No tiene ningún defecto hematopoyético',
      ],
      answer: 1,
      explain: 'PU.1 es necesario para las ramas mieloide (GM) y linfoide; la rama eritro-megacariocítica depende de GATA1 (Scott et al. 1994).',
    },
    {
      q: '¿Qué factor de transcripción es necesario para que emerjan las HSC definitivas (sin él no hay hematopoyesis hepática fetal)?',
      options: ['KLF1', 'RUNX1', 'C/EBPε', 'Pax5'],
      answer: 1,
      explain: 'Los embriones sin RUNX1 tienen eritropoyesis primitiva del saco vitelino, pero ninguna hematopoyesis definitiva; mueren hacia E12,5 (Okuda et al. 1996).',
    },
    {
      q: 'En el modelo del interruptor PU.1–GATA1, ¿qué ingrediente crea la biestabilidad?',
      options: [
        'La degradación de las proteínas',
        'La represión mutua entre los dos factores (reforzada por la autoactivación)',
        'Que ambos factores sean iguales',
        'El ruido',
      ],
      answer: 1,
      explain: 'Con represión cruzada débil hay un solo atractor. La represión mutua (y la no linealidad de las funciones de Hill) crea dos estados estables; la autoactivación alta añade el estado «cebado».',
    },
    {
      q: 'Si una célula ya está en el atractor «GATA1 alto» y se retira el estímulo que la llevó allí, en el modelo…',
      options: ['Vuelve al estado cebado', 'Se queda en GATA1 alto: el sistema tiene memoria (histéresis)', 'Pasa a PU.1 alto', 'Oscila sin parar'],
      answer: 1,
      explain: 'Como un flip-flop: el estado persiste tras retirar la entrada. Es la base de que el linaje «no tenga vuelta atrás» en condiciones normales.',
    },
    {
      q: 'El receptor de la EPO…',
      options: [
        'Es un receptor tirosina cinasa con dominio cinasa propio',
        'Es un receptor de citocinas de tipo I sin actividad cinasa propia que usa JAK2 y STAT5',
        'Está acoplado a una proteína G',
        'Libera un fragmento intracelular por proteólisis, como Notch',
      ],
      answer: 1,
      explain: 'EPO-R y c-Mpl son homodímeros de tipo I asociados a JAK2. c-Kit y Flt3 son los receptores tirosina cinasa; CXCR4, el acoplado a proteína G.',
    },
    {
      q: '¿Cuál es la función principal de la señal CXCL12–CXCR4 en la médula ósea?',
      options: ['Estimular la eritropoyesis', 'Retener a las células troncales en el nicho y mantenerlas en reposo', 'Destruir plaquetas', 'Activar a los linfocitos T en el timo'],
      answer: 1,
      explain: 'Al eliminar CXCR4 en el ratón adulto caen mucho las HSC (Sugiyama et al. 2006); bloquearlo moviliza HSC a la sangre.',
    },
    {
      q: '¿Cuál es el inmunofenotipo de la célula troncal hematopoyética humana de largo plazo?',
      options: [
        'Lin⁻ Sca-1⁺ c-Kit⁺ CD150⁺ CD48⁻',
        'Lin⁻ CD34⁺ CD38⁻ CD90⁺ CD45RA⁻ CD49f⁺',
        'CD34⁺ CD38⁺ CD123⁺ CD45RA⁺',
        'CD45⁻ CD71⁺',
      ],
      answer: 1,
      explain: 'La primera opción es la HSC de ratón (LSK SLAM); la tercera, el GMP humano. CD38 separa lo troncal (CD38⁻) de lo comprometido (CD38⁺).',
    },
    {
      q: '(Concepto) Aplicar compuertas sucesivas en citometría de flujo equivale a…',
      options: [
        'Medir la función de la célula',
        'Recortar el espacio de marcadores con cortes paralelos a los ejes: la población final es un hiperrectángulo',
        'Secuenciar el genoma',
        'Contar colonias en metilcelulosa',
      ],
      answer: 1,
      explain: 'Cada compuerta es un umbral sobre una coordenada; la serie es un árbol de decisión. La identidad troncal se confirma después con un ensayo funcional (trasplante).',
    },
  ],
  cards: [
    { id: 'm12-1', module: 12, front: 'Programa intrínseco frente a ambiente', back: 'Intrínseco: red de factores de transcripción y cromatina, con memoria. Ambiente: citocinas, nicho, quimiocinas, que llegan por receptores y vías de señalización y modifican esa red.' },
    { id: 'm12-2', module: 12, front: 'Citocina permisiva frente a instructiva', back: 'Permisiva: solo deja sobrevivir y proliferar a las células ya comprometidas (filtro). Instructiva: inclina la decisión de linaje (M-CSF y G-CSF en ratón; el M-CSF induce PU.1).' },
    { id: 'm12-3', module: 12, front: 'Factores de la célula troncal y su knockout', back: 'RUNX1: sin hematopoyesis definitiva, muerte ~E12,5 (la primitiva sí existe). GATA2: letal por fallo de la hematopoyesis definitiva; heterocigotos con HSC menos longevas.' },
    { id: 'm12-4', module: 12, front: 'GATA1, FOG1 y KLF1', back: 'GATA1: eritroide y megacariocítico (knockout: anemia letal en E10,5–11,5). FOG1: cofactor de GATA1 (knockout: anemia + sin megacariocitos). KLF1: β-globina (knockout: muerte por anemia en el hígado fetal, tipo β-talasemia).' },
    { id: 'm12-5', module: 12, front: 'PU.1 y C/EBPα / C/EBPε', back: 'PU.1: mieloide y linfoide; dosis alta → macrófago, baja → granulocito y B. C/EBPα: paso a GMP y granulocitos (knockout sin neutrófilos ni eosinófilos; sin G-CSF-R). C/EBPε: maduración terminal del granulocito.' },
    { id: 'm12-6', module: 12, front: 'Factores de la línea B', back: 'Ikaros (LMPP → CLP; expresa Flt3) → E2A y EBF1 (especificación; knockout: bloqueo pre-pro-B) → Pax5 (compromiso; knockout: bloqueo pro-B y plasticidad). EBF1 + Pax5 = «doble cerrojo».' },
    { id: 'm12-7', module: 12, front: 'Factores de la línea T', back: 'Notch1 activado por DLL4 del epitelio tímico enciende Gata3, Tcf7 (TCF-1) y Hes1. Sin Notch1: no hay T y aparecen linfocitos B en el timo. BCL11B sella el compromiso T.' },
    { id: 'm12-8', module: 12, front: 'Interruptor PU.1–GATA1', back: 'Represión mutua + autoactivación → biestable (eritroide/Meg frente a GM), con un estado cebado de coexpresión. Bajar la autoactivación desestabiliza el estado cebado (bifurcación). Tiene memoria: un flip-flop SR genético.' },
    { id: 'm12-9', module: 12, front: 'Cuatro familias de receptores hematopoyéticos', back: 'Tipo I + JAK-STAT (EPO-R, c-Mpl, G-CSF-R, IL-7R/γc); tirosina cinasa (c-Kit/SCF, Flt3/Flt3L, c-Fms/M-CSF); acoplado a proteína G (CXCR4/CXCL12); Notch (contacto, proteólisis, NICD).' },
    { id: 'm12-10', module: 12, front: 'Pasos de la vía JAK-STAT', back: 'Ligando reorienta el receptor → JAK se transfosforilan → fosforilan el receptor → STAT se ancla (SH2), se fosforila y dimeriza → núcleo → genes. SOCS/CIS (inducidas por la vía) y SHP1 la apagan.' },
    { id: 'm12-11', module: 12, front: 'Célula troncal humana frente a ratón', back: 'Humano: Lin⁻ CD34⁺ CD38⁻ CD90⁺ CD45RA⁻ CD49f⁺ (CD34⁺ = 1–3 % de la MO; CD38⁻ = 1–10 % de las CD34⁺). Ratón: Lin⁻ Sca-1⁺ c-Kit⁺ (LSK) CD150⁺ CD48⁻, CD34 bajo. Sca-1 no existe en humanos.' },
    { id: 'm12-12', module: 12, front: '¿El linaje tiene vuelta atrás?', back: 'Normalmente no (memoria de la red de factores de transcripción), pero la irreversibilidad se mantiene activamente: pro-B sin Pax5 recuperan plasticidad; C/EBPα forzado convierte B en macrófagos.' },
  ],
}
