import { Link } from 'react-router-dom'
import { Figure } from '../components/ui/Figure'
import { displayNum, moduleByNum } from '../content/modules'

// Las 13 figuras y la tabla del capítulo, con sus epígrafes originales.
const FIGS: { src: string; label: string; caption: string; credit: string; module: number; light?: boolean; page: number }[] = [
  { src: 'fig01.jpg', label: 'Figura 1', page: 189, module: 2, light: true, credit: 'Archivo de la Cátedra de Histología. FCV-UNLP', caption: 'Microfotografía. Médula ósea roja y hueso. CH: compartimento hematopoyético; CV: compartimento vascular; TO: trabécula ósea; asteriscos: sinusoides. 40X. HE.' },
  { src: 'fig02.jpg', label: 'Figura 2', page: 190, module: 2, light: true, credit: 'Autora: Méd. Vet. Vanesa Ucedo (VU)', caption: 'Esquema. Estructura de la médula ósea roja. TO: tejido óseo. CH: compartimento hematopoyético. VC+S: compartimento vascular. VC: vena central. S: sinusoides.' },
  { src: 'fig03.jpg', label: 'Figura 3', page: 191, module: 2, light: true, credit: 'Autor: Sergio Rafael Herrera Sampóns (SRHS), adaptado de Ortiz-Hidalgo y col.', caption: 'Esquema. Distribución de las líneas eritroide, granulopoyética y megacariocítica. Migración celular del compartimento hematopoyético al compartimento vascular. 1: compartimento vascular; 2: compartimento hematopoyético; 3: islote eritroide; 4: granulopoyesis; 5: megacariocito; 6: tejido óseo; flecha: plaquetas.' },
  { src: 'fig04.jpg', label: 'Figura 4', page: 194, module: 4, credit: 'Autora: VU', caption: 'Esquema. Origen y diferenciación de cada linaje a partir de la CMHem (linaje mieloide a la izquierda, linaje linfoide a la derecha). CMHem: célula madre hematopoyética; CMP: célula madre pluripotencial; UFC-ML: unidad formadora de colonias mielolinfoides; PM: progenitora mieloide; PL: progenitora linfoide; UFC-MegE: unidad formadora de colonias megacariocítica-eritroide; CMHem-E: célula madre hematopoyética eritroide; UFC-E: unidad formadora de colonia eritroide.' },
  { src: 'tabla-citocinas.jpg', label: 'Tabla', page: 195, module: 5, light: true, credit: 'Capítulo 9', caption: 'Regulación molecular de la hematopoyesis (en azul, primeras seis filas, estimulantes; en rojo, últimas dos filas, inhibidores).' },
  { src: 'fig05.jpg', label: 'Figura 5', page: 196, module: 6, credit: 'Autora: VU', caption: 'Esquema. Eritropoyesis. UFC-GEMM: unidad formadora de colonias granulocítica-eritroide-monocítica-megacariocítica; CMHem-E: célula madre hematopoyética eritroide; EPO: eritropoyetina.' },
  { src: 'fig06.jpg', label: 'Figura 6', page: 197, module: 6, credit: 'Autora: VU', caption: 'Microfotografías. Médula ósea (frotis). Células de la línea eritroide. A: proeritroblasto; B: eritroblasto basófilo; flecha delgada: zona del complejo de Golgi; C: eritroblasto policromatófilo; D: eritroblasto ortocromático; flecha gruesa: núcleo picnótico. Metanol–Giemsa. 100x.' },
  { src: 'fig07.jpg', label: 'Figura 7', page: 197, module: 6, credit: 'Autor: SRHS', caption: 'Microfotografía. Frotis sanguíneo. Flechas gruesas: eritrocitos maduros; flecha delgada: reticulocito; estrellas: crenocitos. May Grünwald-Giemsa (MG-G), objetivo de 100X y ocular 16X.' },
  { src: 'fig08.jpg', label: 'Figura 8', page: 198, module: 7, light: true, credit: 'Autor: SRHS', caption: 'Esquema. Granulopoyesis. 1: mieloblasto; 2: promielocito; 3: mielocito; 4a: metamielocito eosinófilo; 4b: metamielocito basófilo; 4c: metamielocito neutrófilo; 5a: eosinófilo maduro; 5b: basófilo maduro; 5c: neutrófilo en banda; 6: neutrófilo segmentado.' },
  { src: 'fig09.jpg', label: 'Figura 9', page: 199, module: 7, credit: 'A–D: VU; E: SRHS', caption: 'Microfotografías. Médula ósea (A, B, C y D) y sangre (E). Frotis. A: mieloblastos. B: izquierda: mielocito neutrófilo; derecha: mieloblasto. C: mielocitos neutrófilos; flecha gruesa: célula en mitosis. D: arriba: metamielocito neutrófilo; flechas delgadas: neutrófilos en banda. E: neutrófilos segmentados. A, B, C y D: metanol-Giemsa y E: MG-G. 100X.' },
  { src: 'fig10.jpg', label: 'Figura 10', page: 200, module: 8, credit: 'Autora: VU', caption: 'Esquema. Monocitopoyesis. PM o UFC-GEMM: progenitora mieloide o unidad formadora de colonias granulocítica-eritroide-monocítica-megacariocítica; UFC-GM: unidad formadora de colonias granulocíticas-monocíticas; UFC-M: unidad formadora de colonias monocítica; M-CSF: factor estimulante de colonias de macrófagos.' },
  { src: 'fig11.jpg', label: 'Figura 11', page: 202, module: 9, credit: 'Autora: VU', caption: 'Esquema. Linfopoyesis. PL o UFC-L: progenitor linfoide o unidad formadora de colonias linfoide; CMLT: célula madre linfoide T; CMLB: células madre linfoide B. G-CSF: factor estimulante de colonias. (El G-CSF que menciona el epígrafe no aparece en la figura.)' },
  { src: 'fig12.jpg', label: 'Figura 12', page: 203, module: 10, credit: 'Autora: VU', caption: 'Esquema. Trombopoyesis. UFC-MegE: unidad formadora de colonias megacariocítica-eritroide; EPO: eritropoyetina; TPO: trombopoyetina.' },
  { src: 'fig13a.jpg', label: 'Figura 13', page: 204, module: 10, credit: 'Autora: VU', caption: 'Microfotografías. Médula ósea. Frotis. 1: megacarioblasto; flechas: núcleo bilobulado. 2: promegacariocito. 3: megacariocito. Metanol-Giemsa. 100X.' },
]

export default function Figures() {
  return (
    <div style={{ maxWidth: 1080, margin: '0 auto' }}>
      <div className="lesson-kicker">HERRAMIENTA</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '6px 0' }}>Galería de figuras del PDF</h1>
      <p className="lead">Las 13 figuras y la tabla del capítulo, con sus epígrafes originales. Haz clic en cualquiera para ampliarla (rueda = zoom, arrastrar = mover). Cada una enlaza al módulo donde se explica en detalle, con anotaciones interactivas.</p>
      <div className="grid-2">
        {FIGS.map((f) => {
          const m = moduleByNum(f.module)!
          return (
            <div key={f.src} className="card" style={{ padding: '4px 16px 14px' }}>
              <Figure src={f.src} label={f.label} caption={f.caption} credit={f.credit} light={f.light} maxH={300} />
              <div className="small" style={{ marginTop: -14 }}>
                <span className="muted">Pág. {f.page} · </span>
                <Link to={`/m/${m.slug}`}>Ver en el módulo {displayNum(m)}: {m.short} →</Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
