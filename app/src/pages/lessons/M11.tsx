import { Link } from 'react-router-dom'
import { displayNumOf, moduleByNum } from '../../content/modules'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { AllCellsToScale } from '../../components/diagrams/Scale'
import { LifeLanes, TrendsDiagram } from '../../components/diagrams/Synthesis'

// Cifras del capítulo veterinario original; `hum` = cifra humana o de los apuntes del curso cuando difiere.
const NUMBERS: { v: string; what: string; page: number; mod: number; hum?: string }[] = [
  { v: '> 70 %', what: 'del volumen del hígado fetal formado por tejido hematopoyético en el pico de actividad', page: 192, mod: 3 },
  { v: '2/3', what: 'de la longitud de los sinusoides cubierta por células reticulares adventicias en el ratón', page: 190, mod: 2 },
  { v: '1/4', what: 'de la superficie sinusoidal cubierta por células adventicias en el perro (más superficie de liberación)', page: 190, mod: 2 },
  { v: '20–25 µm', what: 'proeritroblasto', page: 196, mod: 6, hum: '14–19 µm' },
  { v: '16–18 µm', what: 'eritroblasto basófilo', page: 196, mod: 6, hum: '12–15 µm' },
  { v: '12–15 µm', what: 'eritroblasto policromatófilo', page: 196, mod: 6, hum: '10–15 µm' },
  { v: '≈ ½', what: 'del volumen celular ocupado por el núcleo en el eritroblasto policromatófilo', page: 196, mod: 6 },
  { v: '10–15 µm', what: 'eritroblasto ortocromático (normoblasto)', page: 196, mod: 6, hum: '8–12 µm' },
  { v: '1–2', what: 'nucléolos del proeritroblasto', page: 196, mod: 6 },
  { v: '24–48 h', what: 'maduración del reticulocito en la circulación', page: 197, mod: 6 },
  { v: '3–5', what: 'nucléolos del mieloblasto', page: 199, mod: 7 },
  { v: '3–5', what: 'lóbulos del neutrófilo maduro (segmentado)', page: 199, mod: 7 },
  { v: '2', what: 'lóbulos del eosinófilo maduro (bilobulado); el basófilo puede serlo', page: 199, mod: 7 },
  { v: '12–24 h', what: 'permanencia de los granulocitos en el torrente sanguíneo', page: 199, mod: 7, hum: 'curso: < 12 h' },
  { v: 'horas – 2 semanas', what: 'funciones de los granulocitos en el tejido conectivo', page: 199, mod: 7, hum: 'curso: 1–2 días' },
  { v: '1–2', what: 'nucléolos del monoblasto', page: 200, mod: 8 },
  { v: '> 95 %', what: 'de los timocitos eliminados por la selección positiva y la negativa', page: 201, mod: 9 },
  { v: '15–25 µm', what: 'megacarioblasto', page: 203, mod: 10, hum: 'atlas: 15–50 µm' },
  { v: '45 µm', what: 'promegacariocito', page: 203, mod: 10, hum: 'atlas: 20–80 µm' },
  { v: '2–4', what: 'lóbulos del núcleo del promegacariocito', page: 203, mod: 10 },
  { v: '100–200 µm', what: 'megacariocito', page: 203, mod: 10, hum: '50–100 µm' },
  { v: '8', what: 'citocinas/factores en la tabla de regulación (6 estimulantes, 2 inhibidores)', page: 195, mod: 5 },
  { v: '3', what: 'fases de la hematopoyesis prenatal (vitelina, hepática, medular)', page: 191, mod: 3 },
]

// En el orden de lectura (content/modules.ts).
const MEDICINA: { num: number; q: string; idea: string; base: number[] }[] = [
  { num: 12, q: '¿Qué genes y señales deciden el linaje de cada célula?', base: [1, 4, 5],
    idea: 'El linaje lo deciden redes de factores de transcripción; las citocinas permiten sobrevivir (permisivas) o inclinan la decisión (instructivas). PU.1 y GATA1 se inhiben entre sí (interruptor biestable: mieloide frente a eritro-megacariocítico); los receptores de tipo I señalizan por JAK → STAT.' },
  { num: 13, q: '¿Cómo es, cómo se fabrica y cómo une el O₂ la hemoglobina?', base: [3, 6],
    idea: 'Tetrámero α₂β₂ con cuatro hemos; el hemo se sintetiza entre la mitocondria y el citosol (la ALA sintasa es el paso limitante). La unión cooperativa da la curva sigmoidea; el efecto Bohr y el 2,3-BPG la desplazan a la derecha. Globinas ε/ζ → γ (HbF) → β (HbA).' },
  { num: 14, q: '¿De dónde salen el hierro, la B12 y el folato, y por qué los necesita la médula?', base: [6, 13],
    idea: 'El hierro se absorbe como Fe²⁺ (DMT1), sale por la ferroportina y viaja en la transferrina; la hepcidina degrada la ferroportina. La B12 y el folato hacen falta para sintetizar timidina: sin ellos, el ADN se retrasa y aparecen megaloblastos.' },
  { num: 15, q: '¿Cómo sobrevive el eritrocito 120 días y qué pasa al final?', base: [6, 13],
    idea: 'Sin mitocondrias: ATP por glucólisis y NADPH por la vía de las pentosas (glutatión). El citoesqueleto de espectrina le da deformabilidad; envejecido, lo retiran los macrófagos del bazo y el hemo acaba como bilirrubina.' },
  { num: 16, q: '¿Qué valores normales tiene la sangre humana y cómo se miden?', base: [6, 13, 14, 15],
    idea: 'La biometría hemática mide el producto: Hb, Hto y recuento → índices (VCM, HCM, CMHC), RDW, reticulocitos (producción medular), fórmula leucocitaria y plaquetas.' },
  { num: 19, q: '¿Qué hacen los leucocitos en la defensa del organismo?', base: [7, 8, 9],
    idea: 'Innata (barreras, fagocitos, complemento, receptores de patrones) y adaptativa (linfocitos con receptores únicos, selección clonal y memoria). Los anticuerpos (B) y la presentación por MHC I y II (T) son sus dos brazos.' },
  { num: 17, q: '¿Cómo detienen el sangrado las plaquetas y la coagulación?', base: [10],
    idea: 'Tres fases: tapón plaquetario (adhesión por el vWF, activación y agregación por el fibrinógeno), coagulación (factor tisular → trombina → fibrina) y fibrinólisis (plasmina). El TP y el TTPa miden la cascada.' },
  { num: 18, q: '¿Qué antígenos llevan los eritrocitos y cómo se hace una transfusión segura?', base: [15, 19],
    idea: 'Los antígenos A y B son azúcares que añaden glucosiltransferasas; los anticuerpos anti-A y anti-B son naturales (IgM). El Rh (D) es una proteína y sus anticuerpos aparecen solo tras sensibilizarse (IgG).' },
]

export default function M11() {
  return (
    <Lesson
      num={11}
      objectives={[
        'Reconocer los patrones comunes de maduración y sus excepciones.',
        'Comparar los cinco linajes en una sola tabla: origen, estadios, último estadio que se divide, factor regulador y destino.',
        'Recordar las cifras clave humanas (apuntes del curso), los valores de referencia y tiempos de vida humanos, las cifras del capítulo original con su equivalente humano y las diferencias entre especies.',
        'Ubicar los módulos de Medicina humana (regulación genética, hemoglobina, hierro, fisiología del eritrocito, hemograma, hemostasia, grupos sanguíneos e inmunidad) dentro del mapa general.',
        'Evitar las confusiones que provocan las inconsistencias del texto original.',
      ]}
      summary={[
        <>Todos los linajes siguen un mismo «programa»: <b>tamaño ↓, cromatina más densa, pérdida de nucléolos, pérdida de basofilia y de la capacidad de dividirse</b>, con dos grandes excepciones: el megacariocito (crece por endomitosis) y el macrófago (crece y vuelve a proliferar).</>,
        <>Cada linaje pierde la capacidad mitótica en un punto concreto: <b>ortocromático</b> (eritroide), <b>metamielocito</b> (granulocítico) y <b>monocito</b> (monocítico, aunque el macrófago prolifera).</>,
        <>Los linfocitos T salen a madurar al timo; en el humano, los B maduran en la propia MO (en rumiantes y cerdos, en las placas de Peyer; en las aves, en la bolsa de Fabricio). El resto de los linajes madura en la MO y sale por los sinusoides.</>,
        <>Cifras clave (humano o curso primero; capítulo veterinario entre paréntesis): del proeritroblasto al ortocromático, 14–19 / 12–15 / 10–15 / 8–12 µm (capítulo: 20–25 / 16–18 / 12–15 / 10–15); 24–48 h (reticulocito); granulocitos: curso &lt; 12 h en sangre y 1–2 d en tejido (capítulo: 12–24 h y de horas a 2 semanas); &gt; 95 % (timo); megacariocito 50–100 µm (capítulo: 100–200; el capítulo da además 15–25 µm para el megacarioblasto y 45 µm para el promegacariocito).</>,
        <>Humano: eritrocito ~120 días, plaqueta 7–10 días (1/3 en el bazo), monocito ~1 día, neutrófilo horas en sangre. Adulto: Hb H 13–18 / M 12–15 g/dL, leucocitos 4,5–11,0 × 10³/µL, plaquetas ~150–400 × 10⁹/L.</>,
        <>Los módulos de Medicina profundizan cada nivel: genes y señales (regulación genética), producto (hemoglobina), insumos (hierro, B12, folato), célula madura (fisiología del eritrocito), medida (hemograma), función (hemostasia, grupos sanguíneos, inmunidad).</>,
        <>Cuidado con la nomenclatura: «CMP» y «pluripotente» se usan de forma laxa en el texto.</>,
      ]}
    >
      <p>
        Este módulo no añade temas nuevos: reúne en patrones, tablas y cifras la <b>morfología de los cinco linajes</b> y, en la sección{' '}
        <Link to="/m/sintesis#medicina">«Los módulos de Medicina humana»</Link>, resume en una tabla la <b>idea clave de cada módulo de Medicina</b> (regulación genética,
        hemoglobina, hierro, fisiología del eritrocito, biometría, inmunidad, hemostasia y grupos sanguíneos). Si algo no te suena, cada fila enlaza al
        módulo donde se explica. Como la guía se adaptó a un curso de Medicina, los datos <b>humanos</b> van primero y los veterinarios del capítulo
        original quedan como comparación.
      </p>

      <Sec id="patrones" />
      <p>
        Después de recorrer los linajes, aparece un patrón: la maduración de casi cualquier célula sanguínea sigue las mismas cuatro tendencias.
        Saberlas te permite <b>ordenar células que nunca viste</b>: la más grande, con la cromatina más laxa, nucléolos y el citoplasma más azul es la más inmadura.
      </p>
      <Diagram title="Las cuatro tendencias de la maduración" sub="Cada fila usa un linaje distinto como ejemplo; las células están dibujadas con su tamaño relativo aproximado." tag="Esquema">
        <TrendsDiagram />
      </Diagram>
      <Callout kind="analogy" title="Analogía: una función monótona con excepciones documentadas">
        Si defines un «índice de madurez» <i>m</i> ∈ [0, 1], el tamaño, la basofilia, el número de nucléolos y la capacidad mitótica son
        funciones <b>monótonamente decrecientes</b> de <i>m</i>, y la densidad de la cromatina es monótonamente creciente. Las excepciones (megacariocito,
        macrófago, célula plasmática) son casos especiales con un buen motivo biológico: fabricar plaquetas exige mucho citoplasma, fagocitar en los tejidos
        exige crecer y multiplicarse, y secretar anticuerpos exige muchos ribosomas.
      </Callout>

      <Sec id="comparativa" />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr><th>Linaje</th><th>Progenitores</th><th>Precursores (en orden)</th><th>Último que se divide</th><th>Factor principal</th><th>Célula madura / destino</th><th>Módulo</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><b style={{ color: 'var(--l-ery)' }}>Eritroide</b></td>
              <td>UFC-GEMM → UFC-MegE → CMHem-E → UFC-E</td>
              <td>Proeritroblasto → E. basófilo → E. policromatófilo → E. ortocromático → reticulocito</td>
              <td>Policromatófilo (el ortocromático ya no)</td>
              <td><T id="epo" /> (+ TPO sinérgica)</td>
              <td>Eritrocito anucleado, acidófilo; sangre</td>
              <td><Link to="/m/eritropoyesis">{displayNumOf(6)}</Link></td>
            </tr>
            <tr>
              <td><b style={{ color: 'var(--l-gran)' }}>Granulocítico</b></td>
              <td>UFC-GEMM → UFC-GM → UFC de granulocitos (3 colonias)</td>
              <td>Mieloblasto → promielocito → mielocito → metamielocito → banda → segmentado</td>
              <td>Mielocito (el metamielocito no prolifera)</td>
              <td><T id="g-csf" />, <T id="gm-csf" />, <T id="il3" /></td>
              <td>Neutrófilo, eosinófilo, basófilo; sangre &lt; 12 h → tejido 1–2 d (curso; capítulo: 12–24 h y de horas a 2 semanas)</td>
              <td><Link to="/m/granulopoyesis">{displayNumOf(7)}</Link></td>
            </tr>
            <tr>
              <td><b style={{ color: 'var(--l-mono)' }}>Monocítico</b></td>
              <td>UFC-GEMM → UFC-GM → UFC-M</td>
              <td>Monoblasto → promonocito → monocito</td>
              <td>Promonocito (gran potencial proliferativo)</td>
              <td><T id="m-csf" />, GM-CSF</td>
              <td>Monocito → tejido conectivo → macrófago (prolifera)</td>
              <td><Link to="/m/monocitopoyesis">{displayNumOf(8)}</Link></td>
            </tr>
            <tr>
              <td><b style={{ color: 'var(--l-lymph)' }}>Linfoide</b></td>
              <td>CML/PL (UFC-L) → CMLT y CMLB</td>
              <td>Pro-T → pre-T → T (timo) · pro-B → pre-B → B (MO)</td>
              <td>Siguen proliferando en los órganos linfoides secundarios</td>
              <td>IL-7 (+ SCF y FLT3L); el capítulo no los detalla: ver la <Link to="/m/regulacion-genetica#receptores">regulación genética</Link></td>
              <td>Linfocitos T, B (→ célula plasmática) y NK</td>
              <td><Link to="/m/linfopoyesis">{displayNumOf(9)}</Link></td>
            </tr>
            <tr>
              <td><b style={{ color: 'var(--l-meg)' }}>Megacariocítico</b></td>
              <td>UFC-GEMM → UFC-MegE → UFC-Meg</td>
              <td>Megacarioblasto → promegacariocito → megacariocito → proplaquetas → preplaquetas</td>
              <td>No hay mitosis: hay <T id="endomitosis" /></td>
              <td><T id="tpo" /> (+ EPO en la Fig. 12)</td>
              <td>Plaquetas (fragmentos citoplasmáticos); sangre</td>
              <td><Link to="/m/trombopoyesis">{displayNumOf(10)}</Link></td>
            </tr>
          </tbody>
        </table>
      </div>
      <Callout kind="exam" title="Pregunta trampa típica">
        «¿Cuál es el primer estadio granulocítico en el que se puede distinguir si será neutrófilo, eosinófilo o basófilo?» → el <b>metamielocito</b>,
        por la abundancia de gránulos específicos. Y «¿cuál es el primer estadio que no se divide?» → también el <b>metamielocito</b>.
      </Callout>

      <Sec id="ciclo-vida" />
      <p>
        Dónde nace cada célula, por dónde pasa y cuánto tiempo se queda. Es una vista que el capítulo reparte en varias secciones y que aquí se reúne en un solo esquema:
      </p>
      <Diagram title="Carriles de vida de cada linaje" sub="Médula ósea → (órgano intermedio) → sangre → tejidos. Tiempos humanos; los marcados en rojo son del PDF y, entre paréntesis, los veterinarios.">
        <LifeLanes />
      </Diagram>
      <Callout kind="extra" title="De dónde salen los tiempos (humanos primero)">
        <ul style={{ margin: 0 }}>
          <li><b>Eritrocito</b>: ~120 días en humanos; ~1 % se retira cada día <Cite id="dzierzak-2013" />.</li>
          <li><b>Granulocitos</b>: el capítulo da 12–24 h en sangre. En humanos, la semivida del neutrófilo es de ~6–8 h en las estimaciones clásicas y de
            ~19 h con marcaje isotópico <Cite id="summers-2010" also={['lahoz-2016']} />; los apuntes del curso dicen «menos de 12 h en sangre y 1–2 días en tejidos». Son
            horas, no días: el mismo orden de magnitud.</li>
          <li><b>Monocito</b>: en humanos, los monocitos «clásicos» (la mayoría) circulan ~1 día, y los subtipos intermedio y no clásico, ~4 y ~7 días <Cite id="patel-2017" />;
            los apuntes dan ~3 días en sangre antes de migrar.</li>
          <li><b>Plaquetas</b>: 7–10 días en humanos, con ~1/3 retenida en el bazo <Cite id="kuter-msd" />.</li>
        </ul>
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: los tiempos de la versión original">
        <ul style={{ margin: 0 }}>
          <li><b>Eritrocito</b>: vive 110–120 días en el perro; 65–76 en el gato, 140–150 en el caballo y ~160 en el bovino. <Cite id="eclinpath-eritrocitos" /></li>
          <li><b>Monocito</b>: permanece ~24–36 h en la sangre antes de pasar a los tejidos <Cite id="msd-leucocitos" />.</li>
          <li><b>Granulocitos</b>: el MSD Veterinary Manual da una media de ~8 h para los neutrófilos <Cite id="msd-leucocitos" />.</li>
          <li><b>Plaquetas</b>: ~5–7 días en el perro <Cite id="eclinpath-plaquetas" />. Una versión anterior de la guía decía «~5–10 días», mezclando especies.</li>
        </ul>
      </Callout>

      <Sec id="escala" />
      <p>
        El tamaño es una de las mejores pistas para identificar células, pero es difícil de imaginar en abstracto. Aquí están todas, en la misma escala:
      </p>
      <Diagram title="Todas las células a escala" sub="Tamaños medios humanos (atlas de hematología y OpenStax; donde no hay dato humano, el del PDF). Activa el megacariocito para ver lo gigante que es (50–100 µm en humanos frente a ~7,8 µm de un eritrocito; el PDF da 100–200 µm).">
        <AllCellsToScale />
      </Diagram>

      <Sec id="cifras" />
      <p>
        Las cifras que aparecen en el capítulo veterinario original, en una sola tabla (útil para tarjetas de memoria). Cuando la cifra humana o la de
        los apuntes del curso es distinta, va en la segunda columna («=» si coinciden o el dato no depende de la especie): <b>para el examen manda el curso</b>.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Valor del capítulo</th><th style={{ background: 'var(--info-soft)' }}>Humano / curso</th><th>Qué es</th><th>Pág.</th><th>Módulo</th></tr></thead>
          <tbody>
            {NUMBERS.map((n, i) => (
              <tr key={i}><td className="num"><b>{n.v}</b></td><td className="num" style={{ background: 'var(--info-soft)' }}>{n.hum ?? '='}</td><td>{n.what}</td><td className="num">{n.page}</td><td><Link to={`/m/${['kit-de-supervivencia', 'celulas-madre', 'medula-osea', 'hematopoyesis-prenatal', 'hematopoyesis-posnatal', 'regulacion', 'eritropoyesis', 'granulopoyesis', 'monocitopoyesis', 'linfopoyesis', 'trombopoyesis', 'sintesis'][n.mod]}`}>{displayNumOf(n.mod)}</Link></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <Sec id="medicina" />
      <p>
        El capítulo veterinario original describe la <b>morfología</b> de la hematopoyesis. Para un curso de Medicina se añadieron módulos que bajan a la
        molécula y suben a la función. Cada uno responde a una pregunta distinta sobre la misma fábrica:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Módulo</th><th>Pregunta que responde</th><th>Idea clave</th><th>Se apoya en…</th></tr></thead>
          <tbody>
            {MEDICINA.map((r) => {
              const m = moduleByNum(r.num)
              if (!m) return null
              return (
                <tr key={r.num}>
                  <td><Link to={`/m/${m.slug}`}><b>{displayNumOf(r.num)} · {m.short}</b></Link></td>
                  <td>{r.q}</td>
                  <td className="small">{r.idea}</td>
                  <td className="small">{r.base.map((b, i) => { const mb = moduleByNum(b); return mb ? <span key={b}>{i > 0 && ', '}<Link to={`/m/${mb.slug}`}>{mb.short}</Link></span> : null })}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: las capas de un sistema">
        Si la hematopoyesis fuera un sistema informático, la <b>regulación genética</b> sería el código y la configuración de cada proceso; la <b>regulación
        por citocinas</b>, los mensajes entre servicios; la <b>hemoglobina</b> y el <b>hierro, B12 y folato</b>, el producto y sus materias primas; la
        <b> fisiología del eritrocito</b>, el comportamiento del producto en producción; el <b>hemograma</b>, la monitorización; y la <b>hemostasia</b>, los
        <b> grupos sanguíneos</b> y la <b>inmunidad</b>, los servicios que el producto presta. El mapa completo, con las dependencias, está en el{' '}
        <Link to="/m/kit-de-supervivencia#mapa">kit de supervivencia (módulo {displayNumOf(0)})</Link>.
      </Callout>

      <Sec id="especies" />
      <p>El capítulo original es de histología <b>veterinaria</b>, así que menciona diferencias entre especies. Primero, la referencia humana:</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Especie / grupo</th><th>Particularidad</th><th>Fuente</th></tr></thead>
          <tbody>
            <tr style={{ background: 'var(--info-soft)' }}><td><b>Humano</b></td><td>La MO fetal se coloniza hacia la semana 11–12 posconcepción y domina después de la semana 20 (apuntes del curso: desde el 5.º mes); hasta los ~5 años hay médula roja en todos los huesos y, en el adulto (después de los ~20), solo en los huesos planos y axiales. Los linfocitos B maduran en la MO y los T en el timo. Eritrocito de ~7,5–8 µm que vive ~120 días; plaquetas de 2–3 µm que viven 7–10 días.</td><td>Apuntes del curso; <Cite id="dzierzak-2013" also={['kuter-msd']} /></td></tr>
            <tr><td>Ratón</td><td>Las células reticulares adventicias cubren ~2/3 de la longitud de los sinusoides. Nace con un desarrollo menos avanzado: el hígado mantiene una intensa hematopoyesis al inicio del periodo posnatal.</td><td>PDF págs. 190, 192</td></tr>
            <tr><td>Roedores (algunas especies)</td><td>El bazo mantiene la capacidad hematopoyética durante toda la vida.</td><td>PDF pág. 192</td></tr>
            <tr><td>Perro</td><td>Las células adventicias rodean solo ~1/4 de la superficie sinusoidal, lo que deja más superficie para liberar células a la circulación.</td><td>PDF pág. 190</td></tr>
            <tr><td>Rumiantes</td><td>Las crías nacen con un desarrollo más avanzado: el hígado pierde la capacidad hematopoyética en la última parte de la etapa fetal. Los linfocitos B (CMLB) maduran en las <T id="placas-peyer" />.</td><td>PDF págs. 192, 193, 201</td></tr>
            <tr><td>Cerdos</td><td>La linfopoyesis B continúa en las placas de Peyer.</td><td>PDF pág. 201</td></tr>
            <tr><td>Aves</td><td>Los linfocitos B maduran en la <T id="bolsa-fabricio" />. <i>Extra</i>: sus eritrocitos y trombocitos tienen núcleo. <Cite id="msd-clinhem" /></td><td>PDF pág. 193 (+ extra)</td></tr>
            <tr><td>Euterios (mamíferos placentarios)</td><td>La MO es el órgano hematopoyético principal en los últimos meses de la etapa fetal y en la vida posnatal.</td><td>PDF pág. 193</td></tr>
            <tr><td>Caballo <span className="pill" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>extra</span></td><td>En la sangre de un caballo sano no se ven policromatófilos (reticulocitos) y en los anémicos se ven rara vez: la regeneración no se puede evaluar contando reticulocitos. Sus eritrocitos viven 140–150 días. <Cite id="eclinpath-eritrocitos" /></td><td>Contexto añadido</td></tr>
            <tr><td>Gato <span className="pill" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>extra</span></td><td>Eritrocitos de vida corta (65–76 días, frente a 110–120 en el perro). <Cite id="eclinpath-eritrocitos" /></td><td>Contexto añadido</td></tr>
          </tbody>
        </table>
      </div>

      <Sec id="valores-referencia" />
      <p>
        El capítulo no da recuentos en sangre, pero son el «producto final» de toda la hematopoyesis y ayudan a dimensionarla. La primera columna es la
        del adulto <b>humano</b> (apuntes del curso; plaquetas, StatPearls); el resto, intervalos de dos fuentes veterinarias abiertas. Explicación completa
        de cada parámetro en el <Link to="/m/hemograma">módulo de hemograma</Link>.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr><th>Parámetro</th><th style={{ background: 'var(--info-soft)' }}>Humano adulto<br />(H · M)</th><th>Fuente (vet.)</th><th>Perro</th><th>Gato</th><th>Caballo</th><th>Vaca</th></tr>
          </thead>
          <tbody>
            <tr><td rowSpan={2}><b>Eritrocitos</b> (× 10⁶/µL)</td><td rowSpan={2} className="num" style={{ background: 'var(--info-soft)' }}>4,5–6,0 · 4,0–5,4</td><td>MSD</td><td className="num">4,95–7,87</td><td className="num">5,0–10,0</td><td className="num">6,0–10,4</td><td className="num">5,0–10,0</td></tr>
            <tr><td>eClinPath</td><td className="num">5,7–8,5</td><td className="num">6,9–10,1</td><td className="num">6,6–9,7</td><td className="num">5,0–7,2</td></tr>
            <tr><td rowSpan={2}><b>Hematocrito</b> (%)</td><td rowSpan={2} className="num" style={{ background: 'var(--info-soft)' }}>42–52 · 37–47</td><td>MSD</td><td className="num">35–57</td><td className="num">30–45</td><td className="num">27–43</td><td className="num">24–46</td></tr>
            <tr><td>eClinPath</td><td className="num">41–58</td><td className="num">31–48</td><td className="num">34–46</td><td className="num">25–33</td></tr>
            <tr><td rowSpan={2}><b>Leucocitos</b> (× 10³/µL)</td><td rowSpan={2} className="num" style={{ background: 'var(--info-soft)' }}>4,5–11,0</td><td>MSD</td><td className="num">5,0–14,1</td><td className="num">5,5–19,5</td><td className="num">5,6–12,1</td><td className="num">4,0–12,0</td></tr>
            <tr><td>eClinPath</td><td className="num">5,7–14,2</td><td className="num">5,1–16,2</td><td className="num">5,2–10,1</td><td className="num">5,9–14,0</td></tr>
            <tr><td rowSpan={2}><b>Plaquetas</b> (× 10³/µL)</td><td rowSpan={2} className="num" style={{ background: 'var(--info-soft)' }}>150–400 <Cite id="elbrihi-2024" /></td><td>MSD</td><td className="num">211–621</td><td className="num">300–800</td><td className="num">117–256</td><td className="num">100–800</td></tr>
            <tr><td>eClinPath</td><td className="num">186–545</td><td className="num">195–624</td><td className="num">94–232</td><td className="num">252–724</td></tr>
            <tr><td><b>Linfocitos</b> (× 10³/µL)</td><td className="num" style={{ background: 'var(--info-soft)' }}>1,0–4,8</td><td>MSD</td><td className="num">0,4–2,9</td><td className="num">1,5–7,0</td><td className="num">1,2–5,1</td><td className="num">2,5–7,5</td></tr>
            <tr><td><b>Neutrófilos segmentados</b> (× 10³/µL)</td><td className="num" style={{ background: 'var(--info-soft)' }}>1,8–7,7</td><td>MSD</td><td className="num">2,9–12,0</td><td className="num">2,5–12,5</td><td className="num">2,9–8,5</td><td className="num">0,6–4,0</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Fuentes: tabla de rangos de referencia del <i>MSD Veterinary Manual</i> <Cite id="msd-cbc" /> y guía rápida de eClinPath (Cornell){' '}
        <Cite id="eclinpath-guia" />.
      </p>
      <Callout kind="warning" title="Los rangos dependen del laboratorio">
        Compara las dos filas de cada parámetro: no coinciden. Cada laboratorio establece sus intervalos con su propio analizador, sus reactivos y
        su población de animales sanos; la tabla del MSD lo advierte expresamente: hay que usar siempre los valores del laboratorio que hizo el
        análisis <Cite id="msd-cbc" />. Además, los animales jóvenes pueden quedar fuera de los rangos de adultos (por ejemplo, terneros y
        potros con más plaquetas <Cite id="eclinpath-plaquetas" />). Úsalos para hacerte una idea de los órdenes de magnitud, no para interpretar un análisis real.
      </Callout>
      <Callout kind="analogy" title="Lo que dicen los números">
        <ul style={{ margin: 0 }}>
          <li>Hay ~<b>700–1000 eritrocitos por cada leucocito</b> (en un adulto humano, ~5 × 10⁶ frente a ~7 × 10³ por µL): la eritropoyesis es, con diferencia, la «línea de producción» más grande.</li>
          <li>En el <b>humano adulto</b> predominan los neutrófilos (~59 %) sobre los linfocitos (~34 %); en los niños pequeños, al revés.</li>
          <li>El <b>caballo</b> tiene menos plaquetas que las otras especies, algo normal en él (módulo {displayNumOf(10)}).</li>
          <li>En la <b>vaca</b> predominan los linfocitos sobre los neutrófilos; en el perro y el gato, al revés. Una diferencia de especie que hay que conocer para leer un hemograma.</li>
        </ul>
      </Callout>

      <Sec id="erratas" />
      <p>El texto original tiene algunas ambigüedades que conviene conocer para no confundirse (ni confundir al corrector):</p>
      <Callout kind="warning" title="1 · «CMP» tiene dos significados">
        En la página 188, «CMP» es <i>célula madre pluripotente</i> (= CMHem), y el texto habla de «CMP linfoide» y «CMP mieloide». En la Fig. 4, en cambio, «CMP o UFC-ML» es
        el primer descendiente de la CMHem, del que salen PM y PL. Conceptualmente: CMHem (se autorrenueva) → progenitor multipotente → rama mieloide / rama linfoide.
      </Callout>
      <Callout kind="warning" title="2 · «Pluripotente» aplicado a progenitores comprometidos">
        La pág. 193 dice que la CML y la UFC-GEMM «son pluripotentes, pero no tienen capacidad para autorrenovarse», y la pág. 195 llama «pluripotencial» a la UFC-GEMM. Con más
        precisión son <b>multipotentes</b>: cada una origina varias células, pero solo de su rama.
      </Callout>
      <Callout kind="warning" title="3 · El epígrafe de la Fig. 11 menciona el G-CSF">
        El G-CSF no aparece en el esquema de la linfopoyesis, y según la tabla de la pág. 195 actúa sobre los granulocitos, no sobre los linfocitos. Probablemente sea un resto de otro epígrafe.
      </Callout>
      <Callout kind="warning" title="4 · ¿Dónde está la UFC-MegE en la eritropoyesis?">
        La pág. 195 dice que la UFC-GEMM «se diferencia a CMHem-E», pero la Fig. 4 muestra el paso intermedio UFC-GEMM → <b>UFC-MegE</b> → CMHem-E. Ambas lecturas son compatibles: el texto simplemente omite el paso intermedio.
      </Callout>
      <Callout kind="warning" title="5 · Pequeñas erratas de redacción">
        «rección inflamatoria» (pág. 201) por «reacción»; «posnatal» y «postnatal» se usan indistintamente; «progenitora mielode» por «mieloide» (epígrafe de la Fig. 4). No cambian el contenido.
      </Callout>

      <Sec id="referencias" />
      <p>Bibliografía del capítulo original (pág. 204–205):</p>
      <ul className="small">
        <li>Banks, W. J. (1993). <i>Applied Veterinary Histology</i>. 3.ª ed. Missouri: Mosby.</li>
        <li>Beutler, E. (2005). <i>Williams Hematology</i>. 6.ª ed. Madrid: Marban.</li>
        <li>Eurell, J. A., Frappier, B. L. (eds.) (2006). <i>Dellmann's Textbook of Veterinary Histology</i>. 6.ª ed. Iowa: Blackwell Publishing.</li>
        <li>Deldar, A., Lewis, H. y Bloom, J. (1989). Electron microscopic study of the unique features and structural-morphologic relationship of canine bone marrow. <i>American Journal of Veterinary Research</i>, 50(1), 136–144.</li>
        <li>Brüel, A., Christensen, I., Tranum-Jensen, J., Qvortrup, K., Geneser, F. (2014). <i>Geneser Histología</i>. 4.ª ed. México D.F.: Editorial Médica Panamericana.</li>
        <li>Junqueira, L. C. y Carneiro, J. (2015). <i>Histología Básica: Texto y Atlas</i>. 12.ª ed. México: Editorial Médica Panamericana.</li>
        <li>Kierszenbaum, A. L. y Tres, L. L. (2016). <i>Histology and Cell Biology: An Introduction to Pathology</i>. 4.ª ed. Filadelfia: Elsevier.</li>
        <li>Meyer, D. J. y Harvey, J. W. (2004). <i>El Laboratorio en Medicina Veterinaria</i>. 2.ª ed. Buenos Aires: Inter-médica.</li>
        <li>Migueles, R. P., Shaw, L., Rodrigues, N. P., May, G., Henseleit, K., Anderson, K. G., Goker, H., Jones, C. M., de Bruijn, M. F., Brickman, J. M. y Enver, T. (2017). Transcriptional regulation of Hhex in hematopoiesis and hematopoietic stem cell ontogeny. <i>Developmental Biology</i>, 424(2), 236–245. DOI: 10.1016/j.ydbio.2016.12.021.</li>
        <li>Ortiz-Hidalgo, C., Delgado-Soler, L., Lara-Torres, C. (2017). Interpretación de la biopsia de médula ósea: el informe histopatológico básico, actualizado. <i>Revista Latinoamericana de Patología</i>, 55(1), 52–73.</li>
        <li>Paulina, W. (2020). <i>Ross. Histología: texto y atlas</i>. 8.ª ed. Filadelfia: Wolters Kluwer.</li>
        <li>Richter, R., Forssmann, W. y Henschler, R. (2017). Current developments in mobilization of Hematopoietic Stem and Progenitor Cells and their interaction with niches in Bone Marrow. <i>Transfusion Medicine and Hemotherapy</i>, 44(3), 151–164. DOI: 10.1159/000477262.</li>
        <li>Sasaki, K. y Sonoda, Y. (2000). Histometrical and Three-Dimensional Analyses of Liver Hematopoiesis in the mouse Embryo. <i>Archives of Histology and Cytology</i>, 63, 137–146. DOI: 10.1679/aohc.63.137.</li>
        <li>Seco, P., Martins, G. G., Jacinto, A. y Tavares, A. T. (2020). A Bird's Eye View on the Origin of Aortic Hemogenic Endothelial Cells. <i>Frontiers in Cell and Developmental Biology</i>, 8, 605274. DOI: 10.3389/fcell.2020.605274.</li>
        <li>Weiss, D. J. y Wardrop, K. J. (eds.) (2010). <i>Schalm's Veterinary Hematology</i>. 6.ª ed. Iowa: Wiley-Blackwell.</li>
        <li>Zhao, B., Mei, Y., Schipma, M. J., Roth, E. W., Bleher, R., Rappoport, J. Z., Wickrema, A., Yang, J. y Ji, P. (2016). Nuclear Condensation during mouse erythropoiesis requires Caspase-3-mediated nuclear opening. <i>Developmental Cell</i>, 36(5), 498–510. DOI: 10.1016/j.devcel.2016.02.001.</li>
      </ul>
      <p className="small"><b>Referencias de figuras:</b> Fig. 1: Archivo de la Cátedra de Histología y Embriología, FCV-UNLP. Figs. 2, 4, 5 y 10–12: Méd. Vet. Vanesa Ucedo (VU), FCV-UNLP. Fig. 3: Méd. Vet. S. R. Herrera Sampóns (SRHS), adaptada de Ortiz-Hidalgo y col. Figs. 6 y 13: VU. Fig. 7: SRHS. Fig. 8: SRHS. Fig. 9: A–D: VU; E: SRHS.</p>
      <Callout kind="extra" title="Material añadido en esta guía">
        Los recuadros verdes «Dato extra», el kit de supervivencia, los tiempos orientativos marcados como tales y los módulos de Medicina humana provienen de conocimiento general de histología y
        hematología humana y veterinaria, y se han verificado con fuentes externas abiertas (eClinPath, MSD Veterinary Manual, NCBI Bookshelf, revisiones
        científicas) que se citan con números entre corchetes en cada módulo; las «Ampliaciones» se redactaron a partir de esas fuentes. Cuando el PDF y
        una fuente moderna difieren, la guía explica las dos versiones.
      </Callout>
    </Lesson>
  )
}
