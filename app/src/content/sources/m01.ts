import type { Source } from '../types'

// Fuentes externas del módulo 1 (Células madre y UFC).
export const sources: Source[] = [
  { id: 'nih-hsc', cite: 'NIH (2001)', title: 'Stem Cells: Scientific Progress and Future Research Directions. Cap. 5: Hematopoietic Stem Cells', url: 'https://webharvest.gov/peth04/20041015070328/http://stemcells.nih.gov/info/scireport/PDFs/chapter5.pdf', kind: 'otro',
    note: 'Frecuencia (≈ 1 de cada 10 000–15 000 células de la médula; ≈ 1 de cada 100 000 si se cuentan solo las de largo plazo); aspecto de leucocito común; trasplante en ratones irradiados como «patrón oro».' },
  { id: 'stemcell-ensayos', cite: 'STEMCELL Technologies', title: 'HSPC Assays, Repopulation Studies, and Markers: A Summary', url: 'https://www.stemcell.com/technical-resources/educational-materials/mini-reviews-and-technical-bulletins/hematopoietic-stem-and-progenitor-cells-lp.html', kind: 'otro',
    note: 'Boletín técnico de un fabricante: ensayo de colonias en metilcelulosa (1–2 semanas), trasplante con dilución límite (estadística de Poisson) y marcadores de ratón y humanos.' },
  { id: 'osawa', cite: 'Osawa et al. (1996)', title: 'Long-term lymphohematopoietic reconstitution by a single CD34-low/negative hematopoietic stem cell (Science 273:242–245)', url: 'https://pesquisa.bvsalud.org/infofrontera/resource/es/mdl-8662508', kind: 'artículo original',
    note: 'Ratón: las HSC adultas más primitivas son CD34 bajas o negativas (al revés que en humanos); una sola célula repuebla a largo plazo ≈ 1 de cada 5 receptores.' },
  { id: 'notta-2011', cite: 'Notta et al. (2011)', title: 'Isolation of single human hematopoietic stem cells capable of long-term multilineage engraftment (Science 333:218–221)', url: 'https://doi.org/10.1126/science.1201219', kind: 'artículo original',
    note: 'Humanos: HSC = Lin⁻ CD34⁺ CD38⁻ CD45RA⁻ CD90⁺ CD49f⁺.' },
  { id: 'forsberg-cfus', cite: 'Rodriguez y Baena, Manso y Forsberg (2021)', title: 'CFU-S assay: a historical single-cell assay that offers modern insight into clonal hematopoiesis (Exp Hematol 104:1–8)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9045698', kind: 'artículo de revisión',
    note: 'Experimento de Till y McCulloch (1961), clonalidad (Becker 1963), autorrenovación (Siminovitch 1963) y qué mide realmente el CFU-S (día 8 frente a día 12).' },
  { id: 'becker-1963', cite: 'Becker, McCulloch y Till (1963)', title: 'Cytological demonstration of the clonal nature of spleen colonies derived from transplanted mouse marrow cells (Nature 197:452–454)', url: 'https://pubmed.ncbi.nlm.nih.gov/13970094/', kind: 'artículo original',
    note: 'Marcas cromosómicas únicas demostraron que cada colonia esplénica es un clon.' },
  { id: 'wilkinson', cite: 'Wilkinson, Igarashi y Nakauchi (2020)', title: 'Haematopoietic stem cell self-renewal in vivo and ex vivo (Nat Rev Genet 21:541–554)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7894993', kind: 'artículo de revisión',
    note: 'Divisiones simétricas y asimétricas; ensayos de autorrenovación; dificultad de expandir HSC fuera del cuerpo.' },
  { id: 'laurenti', cite: 'Laurenti y Göttgens (2018)', title: 'From haematopoietic stem cells to complex differentiation landscapes (Nature 553:418–426)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6555401/', kind: 'artículo de revisión',
    note: 'Definición operativa de LT-HSC (> 16 semanas + trasplante secundario) y tabla de marcadores LT-HSC/ST-HSC/MPP en ratón y humanos.' },
  { id: 'akashi-2000', cite: 'Akashi et al. (2000)', title: 'A clonogenic common myeloid progenitor that gives rise to all myeloid lineages (Nature 404:193–197)', url: 'https://www.doi.org/10.1038/35004599', kind: 'artículo original',
    note: 'Ratón: CMP → MEP o GMP, definidos por CD34 y FcγRII/III (CD16/32) dentro de Lin⁻ Sca-1⁻ c-Kit⁺.' },
  { id: 'kondo-1997', cite: 'Kondo, Weissman y Akashi (1997)', title: 'Identification of clonogenic common lymphoid progenitors in mouse bone marrow (Cell 91:661–672)', url: 'https://doi.org/10.1016/S0092-8674(00)80453-5', kind: 'artículo original',
    note: 'Ratón: CLP = Lin⁻ IL-7Rα⁺ Sca-1 bajo, c-Kit bajo; produce T, B y NK, pero no células mieloides.' },
  { id: 'manz-2002', cite: 'Manz et al. (2002)', title: 'Prospective isolation of human clonogenic common myeloid progenitors (PNAS 99:11872–11877)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC129361', kind: 'artículo original',
    note: 'Humanos: CMP, GMP y MEP dentro de Lin⁻ CD34⁺ CD38⁺, separados por IL-3Rα (CD123) y CD45RA.' },
  { id: 'gareau-2021', cite: 'Gareau, Ripoll y Suter (2021)', title: 'Autologous peripheral blood hematopoietic stem cell transplant combined with adoptive T-cell therapy for the treatment of high-grade B-cell lymphoma in ten dogs (Front Vet Sci 8:787373)', url: 'https://www.frontiersin.org/articles/10.3389/fvets.2021.787373/full', kind: 'artículo original',
    note: 'Correlación clínica veterinaria: movilización con G-CSF, aféresis y reinfusión de ≥ 2 × 10⁶ células CD34⁺/kg en perros.' },
]
