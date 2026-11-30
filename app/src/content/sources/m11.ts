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
]
