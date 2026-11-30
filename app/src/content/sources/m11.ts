import type { Source } from '../types'

// Fuentes externas del módulo 11 (síntesis): tiempos de vida y valores de referencia por especie.
export const sources: Source[] = [
  { id: 'eclinpath-eritrocitos', cite: 'eClinPath, Cornell University', title: 'Normal erythrocytes', url: 'https://eclinpath.com/hematology/morphologic-features/red-blood-cells/normal-erythrocytes/', kind: 'libro abierto',
    note: 'Vida del eritrocito: perro 110–120 d, gato 65–76 d, caballo 140–150 d, bovino ~160 d; en el caballo no se puede evaluar la regeneración contando reticulocitos.' },
  { id: 'msd-leucocitos', cite: 'Wood, R. D. — MSD Veterinary Manual', title: 'Physiology of Leukocytes in Animals', url: 'https://www.msdvetmanual.com/circulatory-system/leukocyte-disorders/physiology-of-leukocytes-in-animals', kind: 'manual',
    note: 'Los monocitos permanecen ~24–36 h en la sangre; los neutrófilos, una media de ~8 h.' },
  { id: 'patel-2017', cite: 'Patel et al. (2017)', title: 'The fate and lifespan of human monocyte subsets in steady state and systemic inflammation (J Exp Med 214:1913–1923)', url: 'https://rupress.org/jem/article-abstract/214/7/1913/52198', kind: 'artículo original',
    note: 'En humanos, los monocitos clásicos circulan ~1 día; los intermedios ~4 d y los no clásicos ~7 d.' },
  { id: 'eclinpath-plaquetas', cite: 'eClinPath, Cornell University', title: 'Platelet number', url: 'https://eclinpath.com/hemostasis/disorders/platelet-numbers/', kind: 'libro abierto',
    note: 'Vida de las plaquetas en el perro ~5–7 días.' },
  { id: 'msd-cbc', cite: 'MSD Veterinary Manual', title: 'Hematology (Complete Blood Count) Reference Ranges', url: 'https://www.msdvetmanual.com/multimedia/table/hematology-complete-blood-count-reference-ranges', kind: 'manual',
    note: 'Rangos de referencia por especie; la tabla advierte que varían entre laboratorios y que deben usarse los del laboratorio de referencia.' },
  { id: 'eclinpath-guia', cite: 'eClinPath, Cornell University', title: 'Quick test interpretation (hematology guide)', url: 'https://eclinpath.com/hematology/tests/hematology-guide/', kind: 'libro abierto',
    note: 'Intervalos de referencia de hematocrito, eritrocitos, leucocitos y plaquetas en perro, gato, caballo y bovino.' },
  { id: 'msd-clinhem', cite: 'MSD Veterinary Manual', title: 'Clinical Hematology', url: 'https://www.msdvetmanual.com/clinical-pathology-and-procedures/diagnostic-procedures-for-the-private-practice-laboratory/clinical-hematology', kind: 'manual',
    note: 'Eritrocitos y trombocitos nucleados en aves y reptiles.' },
  { id: 'dzierzak-2013', cite: 'Dzierzak y Philipsen (2013)', title: 'Erythropoiesis: development and differentiation (Cold Spring Harb Perspect Med 3:a011601)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3684002', kind: 'artículo de revisión',
    note: 'Humanos: ~2 × 10¹¹ eritrocitos nuevos al día; vida media de 120 días; ~1 % se retira cada día.' },
  { id: 'summers-2010', cite: 'Summers et al. (2010)', title: 'Neutrophil kinetics in health and disease (Trends Immunol 31:318–324)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2930213/', kind: 'artículo de revisión',
    note: 'Humanos: semivida del neutrófilo circulante de 6–8 h.' },
  { id: 'lahoz-2016', cite: 'Lahoz-Beneytez et al. (2016)', title: 'Human neutrophil kinetics: modeling of stable isotope labeling data supports short blood neutrophil half-lives (Blood 127:3431–3438)', url: 'https://openaccess.sgul.ac.uk/id/eprint/107958/7/Human%20neutrophil%20kinetics_3431.full.pdf', kind: 'artículo original',
    note: 'Humanos: semivida en sangre de ~19 h (0,79 días), menor de 1 día.' },
  { id: 'kuter-msd', cite: 'Kuter — Manual MSD (versión para profesionales)', title: 'Overview of Platelet Disorders', url: 'https://www.msdmanuals.com/professional/hematology-and-oncology/thrombocytopenia-and-platelet-dysfunction/overview-of-platelet-disorders', kind: 'manual',
    note: 'Humanos: las plaquetas circulan 7–10 días y ~1/3 está siempre en el bazo.' },
  { id: 'elbrihi-2024', cite: 'El Brihi y Pathak — StatPearls (2024)', title: 'Normal and Abnormal Complete Blood Count With Differential', url: 'https://www.ncbi.nlm.nih.gov/books/NBK604207/', kind: 'libro abierto',
    note: 'Valores de referencia del adulto humano; plaquetas 150 000–400 000/µL.' },
]
