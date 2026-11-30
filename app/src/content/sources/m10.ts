import type { Source } from '../types'

// Fuentes externas del módulo 10 (trombopoyesis). Datos humanos/murinos señalados como tales en el texto.
export const sources: Source[] = [
  { id: 'noetzli-2019', cite: 'Noetzli, French y Machlus (2019)', title: 'New insights into the differentiation of megakaryocytes from hematopoietic progenitors (Arterioscler Thromb Vasc Biol 39:1288–1300)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6594866/', kind: 'artículo de revisión',
    note: 'Ploidía media de 16N, observada hasta 128N; TPO y c-Mpl (clonados en 1994); megacariocitos que derivan directamente de la HSC.' },
  { id: 'machlus-2013', cite: 'Machlus e Italiano (2013)', title: 'The incredible journey: From megakaryocyte development to platelet formation (J Cell Biol 201:785–796)', url: 'https://rupress.org/jcb/article/201/6/785/37254/The-incredible-journey-From-megakaryocyte', kind: 'artículo de revisión',
    note: 'Ploidía de 4n a 128n; la endomitosis se debe a un fallo tardío de la citocinesis; plaquetas humanas de 1–3 µm que viven 7–10 días; proplaquetas.' },
  { id: 'kaushansky-2005', cite: 'Kaushansky (2005)', title: 'The molecular mechanisms that control thrombopoiesis (J Clin Invest 115:3339–3347)', url: 'https://www.jci.org/articles/view/26674', kind: 'artículo de revisión',
    note: 'TPO sobre todo hepática; las plaquetas captan y destruyen la TPO mediante c-Mpl, de modo que su nivel es inverso a la masa de plaquetas y megacariocitos.' },
  { id: 'lefrancais-2017', cite: 'Lefrançais et al. (2017)', title: 'The lung is a site of platelet biogenesis and a reservoir for haematopoietic progenitors (Nature 544:105–109)', url: 'https://escholarship.org/uc/item/1mg1s5kf', kind: 'artículo original',
    note: 'En ratones: megacariocitos de la MO liberan plaquetas en la microcirculación pulmonar (~50 % de la producción, >10 millones/h); estimaciones previas de 200–10 000 plaquetas por megacariocito.' },
  { id: 'woolthuis-2016', cite: 'Woolthuis y Park (2016)', title: 'Hematopoietic stem/progenitor cell commitment to the megakaryocyte lineage (Blood 127:1242–1248)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5003506/', kind: 'artículo de revisión',
    note: 'HSC sesgadas hacia megacariocitos (vWF+) y la vía directa; demostrado en ratones, no confirmado en humanos.' },
  { id: 'msd-plaquetas', cite: 'MSD Veterinary Manual', title: 'Platelets in Animals', url: 'https://www.msdvetmanual.com/circulatory-system/hematopoietic-system-introduction/platelets-in-animals', kind: 'manual',
    note: 'Producción bajo la TPO; hemostasia primaria, secundaria y terciaria; trombocitos nucleados de las aves; agregados en gatos; macrotrombocitopenia del Cavalier.' },
  { id: 'msd-trastornos', cite: 'MSD Veterinary Manual', title: 'Platelet Disorders in Animals', url: 'https://www.msdvetmanual.com/veterinary/circulatory-system/hemostatic-disorders/platelet-disorders-in-animals', kind: 'manual',
    note: 'Trombocitopenia inmunomediada (perros: hembras de mediana edad, Cocker), consumo (CID), Ehrlichia/Anaplasma; Cavalier King Charles: 30–50 % afectados, β1-tubulina; umbrales de sangrado.' },
  { id: 'eclinpath-numero', cite: 'eClinPath, Cornell University', title: 'Platelet number', url: 'https://eclinpath.com/hemostasis/disorders/platelet-numbers/', kind: 'libro abierto',
    note: 'Vida de las plaquetas en el perro ~5–7 días; el bazo alberga hasta 1/3 de la masa plaquetaria; TPO hepática; el caballo tiene recuentos normales más bajos.' },
  { id: 'eclinpath-recuento', cite: 'eClinPath, Cornell University', title: 'Platelet count', url: 'https://eclinpath.com/hematology/tests/platelet-count/', kind: 'libro abierto',
    note: 'Mecanismos de trombocitopenia; los gatos son «notorios» por formar agregados plaquetarios que falsean el recuento.' },
  { id: 'long-2025', cite: 'Long (2025)', title: "Blood smear review: a step-by-step guide to platelets in dogs and cats (Today's Veterinary Practice)", url: 'https://todaysveterinarypractice.com/cytology/blood-smear-review-a-step-by-step-guide-to-platelets-in-dogs-and-cats/', kind: 'artículo de revisión',
    note: 'Plaquetas de 2–4 µm en el perro; en el gato, desde 2 µm hasta el tamaño de un eritrocito; vida de 4–6 días en perro y gato; pseudotrombocitopenia por agregados.' },
  { id: 'msd-clinhem', cite: 'MSD Veterinary Manual', title: 'Clinical Hematology', url: 'https://www.msdvetmanual.com/clinical-pathology-and-procedures/diagnostic-procedures-for-the-private-practice-laboratory/clinical-hematology', kind: 'manual',
    note: 'Los «trombocitos» de aves y reptiles son células verdaderas, con núcleo.' },
]
