import type { Source } from '../types'

// Fuentes externas del módulo 17 (hemostasia, coagulación, fibrinólisis y fármacos).
// Todos los datos son humanos salvo que se indique lo contrario en el texto.
export const sources: Source[] = [
  {
    id: 'statpearls-cascada', cite: 'Chaudhry, Killeen y Babiker (2025)',
    title: 'Physiology, Coagulation Pathways (StatPearls, NCBI Bookshelf)',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK482253/', kind: 'libro abierto',
    note: 'Vías intrínseca, extrínseca y común; convergencia en el factor X; estabilización del tapón plaquetario con la malla de fibrina.',
  },
  {
    id: 'palta-2014', cite: 'Palta, Saroa y Palta (2014)',
    title: 'Overview of the coagulation system (Indian J Anaesth 58:515–523)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4260295/', kind: 'artículo de revisión',
    note: 'Revisión general: adhesión por vWF–GPIb, gránulos α y δ, modelo celular (iniciación, amplificación, propagación, estabilización), antitrombina, TFPI, vía de la proteína C, TAFI y nomenclatura de los factores.',
  },
  {
    id: 'hoffman-2001', cite: 'Hoffman y Monroe (2001)',
    title: 'A cell-based model of hemostasis (Thromb Haemost 85:958–965)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/11434702/', kind: 'artículo de revisión',
    note: 'Artículo original del modelo celular en tres fases sobre superficies celulares distintas. Aquí se cita por el resumen de PubMed; el contenido se desarrolló con la revisión de Palta (2014).',
  },
  {
    id: 'smith-2015', cite: 'Smith, Travers y Morrissey (2015)',
    title: 'How it all starts: initiation of the clotting cascade (Crit Rev Biochem Mol Biol 50:326–336)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4826570/', kind: 'artículo de revisión',
    note: 'Solo la vía del factor tisular funciona en la hemostasia normal; la vía de contacto contribuye a la trombosis y a la defensa antimicrobiana. Isoformas TFPIα (32 kDa) y TFPIβ (22 kDa) y sus dominios Kunitz.',
  },
  {
    id: 'yun-2016', cite: 'Yun, Sim, Goh, Park y Han (2016)',
    title: 'Platelet Activation: The Mechanisms and Potential Biomarkers (Biomed Res Int 2016:9060143)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4925965/', kind: 'artículo de revisión',
    note: 'Con cizalla alta el vWF hace de puente entre el colágeno y el complejo GPIb-IX-V; el colágeno también une GPIa/IIa y GPVI. ADP, TXA₂ y trombina actúan por receptores acoplados a proteína G; PAR-1 responde a concentraciones bajas de trombina y PAR-4 a altas.',
  },
  {
    id: 'weisel-2017', cite: 'Weisel y Litvinov (2017)',
    title: 'Fibrin Formation, Structure and Properties (Subcell Biochem 82:405–456)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5536120/', kind: 'artículo de revisión',
    note: 'Fibrinógeno de 340 kDa y ~45 nm; la trombina corta FpA y después FpB; los «pomos» del dominio central encajan en los «huecos» de los extremos → protofibrillas medio escalonadas; entrecruzamiento γ–γ por el factor XIIIa.',
  },
  {
    id: 'chapin-2015', cite: 'Chapin y Hajjar (2015)',
    title: 'Fibrinolysis and the control of blood coagulation (Blood Rev 29:17–24)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4314363/', kind: 'artículo de revisión',
    note: 'Plasminógeno → plasmina por tPA o uPA; PAI-1, PAI-2 y α2-antiplasmina (unión 1:1; la plasmina unida a la fibrina está protegida); TAFI recorta las lisinas; origen del dímero D.',
  },
  {
    id: 'tie-2016', cite: 'Tie y Stafford (2016)',
    title: 'Structural and functional insights into enzymes of the vitamin K cycle (J Thromb Haemost 14:236–247)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5073812/', kind: 'artículo de revisión',
    note: 'La γ-carboxilación convierte glutamatos en γ-carboxiglutamato (Gla) en los factores II, VII, IX y X y en las proteínas C, S y Z; enzimas GGCX, VKOR y VKR en el retículo endoplásmico; la VKOR es la diana sensible a la warfarina.',
  },
  {
    id: 'openstax-hemostasia', cite: 'OpenStax, Anatomy and Physiology 2e, §18.5',
    title: 'Hemostasis', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/18-5-hemostasis', kind: 'libro abierto',
    note: 'Tres pasos (espasmo vascular, tapón plaquetario, coagulación); endotelinas y duración del espasmo; factores dependientes de vitamina K (II, VII, IX, X); la vía extrínseca tarda segundos y la intrínseca, minutos.',
  },
  {
    id: 'openstax-anticoag', cite: 'OpenStax, Pharmacology for Nurses, §20.2',
    title: 'Anticoagulants', url: 'https://openstax.org/books/pharmacology/pages/20-2-anticoagulants', kind: 'libro abierto',
    note: 'Heparina no fraccionada (antitrombina → IIa, Xa, IXa, XIa, XIIa) frente a enoxaparina (sobre todo anti-Xa); dabigatrán, argatrobán y bivalirudina; rivaroxabán, apixabán y edoxabán; control con TTPa, INR (2–3) y actividad anti-Xa.',
  },
  {
    id: 'openstax-antiplaq', cite: 'OpenStax, Pharmacology for Nurses, §20.3',
    title: 'Antiplatelets', url: 'https://openstax.org/books/pharmacology/pages/20-3-antiplatelets', kind: 'libro abierto',
    note: 'Aspirina y la COX plaquetaria; clopidogrel y prasugrel como profármacos (CYP2C19), ticagrelor y cangrelor directos; eptifibatida bloquea el paso final de la agregación.',
  },
  {
    id: 'statpearls-warfarina', cite: 'Patel, Singh, Preuss y Patel (StatPearls)',
    title: 'Warfarin', url: 'https://www.ncbi.nlm.nih.gov/books/NBK470313/', kind: 'libro abierto',
    note: 'La warfarina es un inhibidor competitivo de la VKORC1, la enzima que regenera la vitamina K activa.',
  },
  {
    id: 'statpearls-heparina', cite: 'Patel y Huang (StatPearls)',
    title: 'Heparin', url: 'https://www.ncbi.nlm.nih.gov/books/NBK538247/', kind: 'libro abierto',
    note: 'La heparina se une a la antitrombina III y le induce un cambio de conformación que potencia la inactivación de la trombina (IIa) y del factor Xa.',
  },
  {
    id: 'statpearls-hbpm', cite: 'Patel y Varacallo (StatPearls)',
    title: 'Low-Molecular-Weight Heparin (LMWH)', url: 'https://www.ncbi.nlm.nih.gov/books/NBK525957/', kind: 'libro abierto',
    note: 'Las HBPM anticoagulan activando la antitrombina III, que se une al factor Xa y lo inhibe; peso molecular medio de la enoxaparina 4 000–5 000 Da y menor actividad anti-IIa que la heparina no fraccionada.',
  },
  {
    id: 'statpearls-antiplaq', cite: 'Iqbal, Lopez y Hai (StatPearls)',
    title: 'Antiplatelet Medications', url: 'https://www.ncbi.nlm.nih.gov/books/NBK537062/', kind: 'libro abierto',
    note: 'Clasificación: tienopiridinas e inhibidores de P2Y₁₂ (clopidogrel, prasugrel, ticagrelor, ticlopidina; cangrelor i.v. reversible), inhibidores de GPIIb/IIIa (abciximab, eptifibatida, tirofibán) y antagonistas de PAR-1 (vorapaxar).',
  },
  {
    id: 'statpearls-tp', cite: 'Zubair, Yang y Moosavi (StatPearls)',
    title: 'Prothrombin Time', url: 'https://www.ncbi.nlm.nih.gov/books/NBK544269/', kind: 'libro abierto',
    note: 'El TP evalúa las vías extrínseca y común y detecta déficits de II, V, VII y X y de fibrinógeno; se usa para vigilar la warfarina (INR).',
  },
  {
    id: 'statpearls-ttpa', cite: 'Rountree, Yaker y Lopez (StatPearls)',
    title: 'Partial Thromboplastin Time', url: 'https://www.ncbi.nlm.nih.gov/books/NBK507772/', kind: 'libro abierto',
    note: 'El TTPa refleja la vía intrínseca (y la común); tiempo de coagulación estándar en torno a 35 s, con variación entre laboratorios; se informa junto con el TP y el INR.',
  },
]
