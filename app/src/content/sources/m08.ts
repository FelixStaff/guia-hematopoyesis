import type { Source } from '../types'

// Fuentes externas del módulo 8 (monocitopoyesis). Todas las URL salieron de búsquedas o se leyeron directamente.
export const sources: Source[] = [
  { id: 'msd-fisio', cite: 'Wood, R. D. — MSD Veterinary Manual', title: 'Physiology of Leukocytes in Animals', url: 'https://www.msdvetmanual.com/circulatory-system/leukocyte-disorders/physiology-of-leukocytes-in-animals', kind: 'manual',
    note: 'Los monocitos permanecen ≈ 24–36 h en la sangre y maduran a macrófagos en los tejidos' },
  { id: 'msd-wbc', cite: 'McQuinn, E. — MSD Veterinary Manual (2025)', title: 'White Blood Cells in Animals', url: 'https://www.msdvetmanual.com/circulatory-system/hematopoietic-system-introduction/white-blood-cells-in-animals', kind: 'manual',
    note: 'Los monocitos pueden circular hasta unos pocos días antes de pasar a los tejidos' },
  { id: 'eclinpath-wbc', cite: 'Cornell University — eClinPath', title: 'Individual WBC', url: 'https://eclinpath.com/?p=2312', kind: 'libro abierto',
    note: 'No hay reserva medular de monocitos; «histiocito» engloba macrófagos derivados de monocitos y células dendríticas' },
  { id: 'atlas-libretexts', cite: 'Taylor y Doty — LibreTexts', title: 'Clinical Hematology Atlas — Cells Series / Normal Blood Cells', url: 'https://med.libretexts.org/Courses/Oregon_Institute_of_Technology/Clinical_Hematology_Atlas%3A_A_Pictorial_Guide_for_the_Hematology_Laboratory_(Taylor_and_Doty)/Normal_Blood_Cells', kind: 'libro abierto',
    note: 'Tamaños y morfología de monoblasto (12–20 µm), promonocito (10–16 µm) y monocito (12–20 µm; citoplasma gris-azulado, vacuolas) (hematología humana)' },
  { id: 'bionumbers-am', cite: 'BioNumbers (Krombach et al., 1997)', title: 'Cell size of alveolar macrophages: an interspecies comparison (BioNumber 103565)', url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=103565', kind: 'base de datos',
    note: 'Macrófago alveolar humano ≈ 21 µm; mono cynomolgus ≈ 15 µm; rata y hámster, más pequeños' },
  { id: 'usask-lma', cite: 'Univ. of Saskatchewan (s. f.)', title: 'Veterinary Clinical Pathology: An Introduction — Acute Myeloid Neoplasms', url: 'https://openpress.usask.ca/vet-clinical-pathology-intro/?p=4515', kind: 'libro abierto',
    note: 'Citoquímica para separar blastos granulocíticos (peroxidasa, Sudán negro B, cloroacetato esterasa) y monocíticos (esterasa inespecífica). Consultado a través de los fragmentos de búsqueda' },
  { id: 'hoeffel2015', cite: 'Hoeffel y Ginhoux (2015)', title: 'Ontogeny of Tissue-Resident Macrophages. Front Immunol 6:486. doi:10.3389/fimmu.2015.00486', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4585135/', kind: 'artículo de revisión',
    note: 'Dos oleadas embrionarias: macrófagos del saco vitelino → microglía; monocitos fetales (hígado fetal) → la mayoría de los demás macrófagos residentes; autorrenovación local (datos sobre todo murinos)' },
  { id: 'bain2014', cite: 'Bain et al. (2014)', title: 'Constant replenishment from circulating monocytes maintains the macrophage pool in the intestine of adult mice. Nat Immunol 15:929–937. doi:10.1038/ni.2967', url: 'https://www.nature.com/articles/ni.2967', kind: 'artículo original',
    note: 'En el intestino del ratón adulto, los macrófagos se renuevan continuamente a partir de monocitos Ly6Chi de la sangre' },
  { id: 'jacome2019', cite: 'Jacome-Galarza et al. (2019)', title: 'Developmental origin, functional maintenance and genetic rescue of osteoclasts. Nature 568:541–545. doi:10.1038/s41586-019-1105-7', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6910203', kind: 'artículo original',
    note: 'Ratón: los primeros osteoclastos derivan de progenitores eritromieloides embrionarios; en el adulto se mantienen por fusión con células monocíticas derivadas de las CMH' },
  { id: 'guilliams2018', cite: 'Guilliams, Mildner y Yona (2018)', title: 'Developmental and Functional Heterogeneity of Monocytes. Immunity 49(4):595–613. doi:10.1016/j.immuni.2018.10.005', url: 'https://discovery.ucl.ac.uk/id/eprint/10060466/', kind: 'artículo de revisión',
    note: 'Subpoblaciones de monocitos (clásicos/no clásicos; Ly6Chi/Ly6Clo en ratón), monopoyesis de emergencia' },
  { id: 'patel2017', cite: 'Patel et al. (2017)', title: 'The fate and lifespan of human monocyte subsets in steady state and systemic inflammation. J Exp Med 214(7):1913–1923. doi:10.1084/jem.20170355', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5502436/', kind: 'artículo original',
    note: 'Humanos: los monocitos clásicos salen primero de la MO (intervalo posmitótico 1,6 días) y circulan ≈ 1 día; intermedios ≈ 4 días y no clásicos ≈ 7 días; secuencia clásico → intermedio → no clásico' },
  { id: 'hussen2017', cite: 'Hussen y Schuberth (2017)', title: 'Heterogeneity of Bovine Peripheral Blood Monocytes. Front Immunol 8:1875', url: 'https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2017.01875/full', kind: 'artículo de revisión',
    note: 'Bovino: clásicos ≈ 89 % de los monocitos; intermedios y no clásicos ≈ 5–10 % cada uno; diferencias funcionales con los humanos' },
]
