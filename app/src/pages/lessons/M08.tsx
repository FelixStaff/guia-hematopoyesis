import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { CellIcon } from '../../components/diagrams/CellGlyph'
import { MacrophageOrigins, MonoChain, MonoToMacrophage, MonoVsGranulo } from '../../components/diagrams/Mono'
import { MONO } from '../../content/stages'
import { CELLS } from '../../content/cells'

export default function M08() {
  return (
    <Lesson
      num={8}
      objectives={[
        'Explicar por qué los monocitos, siendo agranulocitos, comparten origen con los granulocitos (UFC-GM).',
        'Ordenar la secuencia UFC-GM → UFC-M → monoblasto → promonocito → monocito → macrófago e indicar dónde actúa el M-CSF.',
        'Describir los rasgos de monoblasto y promonocito, y distinguir el monoblasto del mieloblasto.',
        'Explicar la diferencia clave entre macrófagos y granulocitos en el tejido: los macrófagos pueden proliferar.',
        'Ampliación: distinguir monocitos clásicos y no clásicos, y conciliar la vía monocito → macrófago del capítulo con el origen embrionario de muchos macrófagos residentes.',
      ]}
      summary={[
        <>Los monocitos son <b>agranulocitos</b>, pero tienen un <b>origen común con los granulocitos</b>: la <b>UFC-GM</b>. Parte de su descendencia se diferencia a <b>UFC-M</b>, estimulada por el <b>M-CSF</b>.</>,
        <><b>Monoblasto</b>: muy similar al mieloblasto; citoplasma basófilo; núcleo grande con <b>1–2 nucléolos</b>.</>,
        <><b>Promonocito</b>: <b>gran potencial proliferativo</b>; algo más pequeño; núcleo con una <b>pequeña indentación</b> y cromatina laxa; citoplasma basófilo (polirribosomas) con <b>gránulos inespecíficos</b>.</>,
        <><b>Monocito maduro</b>: con capacidad fagocítica; migra de la sangre al tejido conectivo y se diferencia a <b>macrófago</b>.</>,
        <>A diferencia de los granulocitos, <b>los macrófagos pueden proliferar en el tejido conectivo</b>.</>,
      ]}
    >
      <p>
        La <T id="monocitopoyesis" /> es la rama más corta de la leucopoyesis, pero tiene un giro interesante: la célula que sale de la
        médula ósea (el <T id="monocito" />) <b>no es la forma final</b>. Su destino definitivo se alcanza en los tejidos, donde se
        transforma en <T id="macrofago" />.
      </p>

      <Sec id="origen" />
      <PdfQuote page={200}>
        Los monocitos, a pesar de ser agranulocitos, tienen un origen en común con los granulocitos a partir de la UFC-GM (Fig. 10). Una parte
        de la descendencia de esta célula se diferencia a UFC-M, de la que derivan los monoblastos.
      </PdfQuote>
      <p>
        La <T id="ufc-gm" /> es <b>bipotente</b>: su descendencia se reparte entre la línea granulocítica (módulo 7) y la línea monocítica.
        La rama monocítica pasa por la <T id="ufc-m" />, que es <b>unipotente</b> y es el blanco del <T id="m-csf" /> (factor estimulante de
        colonias de macrófagos, módulo 5). El recorrido completo atraviesa <b>tres ambientes</b>: médula ósea, sangre y tejido conectivo.
      </p>
      <Diagram title="Linaje monocítico: de la UFC-GEMM al macrófago" sub="Esquema propio basado en la Fig. 10. El M-CSF actúa sobre la UFC-M. Las bandas de color indican dónde está cada célula.">
        <MonoChain />
      </Diagram>
      <Callout kind="analogy" title="Analogía: una rama de Git">
        La UFC-GM es un <i>commit</i> del que salen dos ramas: <code>granulocitos</code> y <code>monocitos</code>. Ambas comparten todo el
        historial previo (CMHem → UFC-GEMM → UFC-GM). Por eso, aunque el «fenotipo» del monocito (sin gránulos específicos) lo agrupa con los
        linfocitos, su «árbol genealógico» lo ubica junto a los granulocitos. La clasificación granulocito/agranulocito es una etiqueta de
        <b> apariencia</b>; el linaje es la <b>historia</b>.
      </Callout>
      <Figure
        src="fig10.jpg"
        label="Figura 10"
        maxH={480}
        caption={<>Esquema. Monocitopoyesis. PM o UFC-GEMM: progenitora mieloide o unidad formadora de colonias granulocítica-eritroide-monocítica-megacariocítica; UFC-GM: unidad formadora de colonias granulocíticas-monocíticas; UFC-M: unidad formadora de colonias monocítica; M-CSF: factor estimulante de colonias de macrófagos.</>}
        credit="Autora: VU"
      />

      <Sec id="estadios" />
      <h3 id="monoblasto">Monoblasto</h3>
      <p>
        Los <T id="monoblasto">monoblastos</T> son <b>muy similares a los mieloblastos</b>: poseen <b>citoplasma basófilo</b> y un
        <b> núcleo grande con uno o dos nucléolos</b>.
      </p>
      <div className="grid-2">
        <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <CellIcon spec={CELLS.mieloblasto.spec} size={72} title="Mieloblasto" />
          <div><h4>Mieloblasto</h4><p>Citoplasma intensamente basófilo, sin gránulos; núcleo laxo con <b>3–5</b> nucléolos.</p></div>
        </div>
        <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <CellIcon spec={CELLS.monoblasto.spec} size={72} title="Monoblasto" />
          <div><h4>Monoblasto</h4><p>Citoplasma basófilo; núcleo grande con <b>1–2</b> nucléolos.</p></div>
        </div>
      </div>
      <Callout kind="warning" title="Ojo: blastos casi indistinguibles">
        Con la morfología de un frotis de rutina, el mieloblasto y el monoblasto son muy difíciles de distinguir: ambos son células grandes,
        basófilas y con nucléolos. El número de nucléolos que da el capítulo (3–5 frente a 1–2) es una orientación, no una regla
        infalible. En la práctica (dato extra) se recurre a <b>tinciones citoquímicas</b> (los blastos granulocíticos suelen ser positivos
        para peroxidasa, Sudán negro B o cloroacetato esterasa; los monocíticos, para esterasa inespecífica) o a <b>marcadores de
        superficie</b> por citometría de flujo; es lo que se hace en veterinaria para clasificar las leucemias mieloides agudas <Cite id="usask-lma" />.
      </Callout>
      <h3 id="promonocito">Promonocito</h3>
      <p>
        Luego de sucesivas mitosis, los monoblastos se diferencian a <T id="promonocito">promonocitos</T>, que tienen <b>gran potencial
        proliferativo</b>. Son <b>un poco más pequeños</b> y tienen un núcleo con una <b>pequeña indentación</b> y <b>cromatina laxa</b>. Su
        citoplasma es <b>basófilo</b> por la presencia de <T id="polirribosoma">polirribosomas</T> y contiene <b>gránulos inespecíficos</b>.
      </p>
      <h3 id="monocito">Monocito</h3>
      <p>
        La serie culmina con los <b>monocitos maduros</b>, que poseen <b>capacidad fagocítica</b>.
      </p>
      <Diagram title="Morfómetro monocítico" sub="Estadios de la Fig. 10. El capítulo no da tamaños en µm para este linaje: son valores orientativos.">
        <StageExplorer stages={MONO} color="var(--l-mono)" />
      </Diagram>
      <Callout kind="extra" title="Dato extra: cómo reconocer un monocito en sangre">
        Suele ser el leucocito más grande de la sangre normal (en el atlas humano, 12–20 µm frente a 10–16 µm de los granulocitos)
        <Cite id="atlas-libretexts" />. El núcleo es variable (oval, arriñonado, en herradura o con pliegues) y de cromatina fina, menos
        densa que la de un neutrófilo. El citoplasma es amplio, de color <b>gris-azulado</b> pálido, a menudo con <b>vacuolas</b> y una
        granulación muy fina, como de polvo <Cite id="atlas-libretexts" />. Un neutrófilo en banda puede confundirse con un monocito: la
        banda tiene la cromatina más gruesa y densa y el citoplasma rosado.
      </Callout>
      <Callout kind="extra" title="Dato extra: sin reserva y con poco tiempo en sangre">
        A diferencia de los neutrófilos, <b>no hay reserva medular de monocitos</b>: salen a la sangre en cuanto se forman
        <Cite id="eclinpath-wbc" />. En las especies domésticas permanecen en la sangre unas <b>24–36 h</b> <Cite id="msd-fisio" /> (o
        «hasta unos pocos días» <Cite id="msd-wbc" />) antes de pasar a los tejidos.
      </Callout>

      <Sec id="subpoblaciones" />
      <p>
        El capítulo trata al monocito como una sola célula. Con citometría de flujo (que mide proteínas de superficie célula a célula) se
        distinguen <b>subpoblaciones</b> <Cite id="guilliams2018" />:
      </p>
      <div className="grid-2">
        <div className="card">
          <h4><T id="monocito-clasico">Monocitos clásicos</T></h4>
          <p>
            La gran mayoría. En humanos, CD14<sup>++</sup>CD16<sup>−</sup>; en ratón, Ly6C<sup>alto</sup>. Son los que salen primero de la MO,
            circulan <b>≈ 1 día</b> (humanos) y se reclutan a los tejidos inflamados, donde se diferencian a macrófagos: la vía que
            describe el capítulo <Cite id="patel2017" also={['guilliams2018']} />.
          </p>
        </div>
        <div className="card">
          <h4>Monocitos no clásicos (e intermedios)</h4>
          <p>
            Minoritarios. En humanos, CD16<sup>++</sup>; en ratón, Ly6C<sup>bajo</sup>. En humanos, los intermedios circulan ≈ 4 días y
            los no clásicos ≈ 7, y los datos apoyan que derivan de los clásicos (clásico → intermedio → no clásico) <Cite id="patel2017" />.
          </p>
        </div>
      </div>
      <Callout kind="ampliacion" title="¿Y en los animales domésticos?">
        En el <b>bovino</b> se reconocen las mismas tres subpoblaciones: los clásicos son ≈ 89 % de los monocitos de la sangre y los
        intermedios y no clásicos, ≈ 5–10 % cada uno. Pero sus funciones no calcan las humanas: en la vaca, los clásicos e intermedios
        concentran la actividad inflamatoria y antimicrobiana, y los no clásicos fagocitan menos <Cite id="hussen2017" />. En perros y
        caballos las subpoblaciones están mucho menos caracterizadas. Moraleja: los marcadores y funciones de una especie no se pueden
        trasladar sin más a otra.
      </Callout>

      <Sec id="macrofago" />
      <PdfQuote page={200}>
        La serie culmina con los monocitos maduros, que poseen capacidad fagocítica. Estos migran desde el torrente sanguíneo al tejido
        conectivo y se diferencian a macrófagos que, a diferencia de los granulocitos, pueden proliferar en el tejido conectivo.
      </PdfQuote>
      <p>El paso de la sangre al tejido atravesando el endotelio se llama <T id="diapedesis" /> (término no usado en el capítulo).</p>
      <Diagram title="Del monocito al macrófago" sub="Esquema propio, paso a paso: salida del vaso, diferenciación y proliferación en el tejido conectivo.">
        <MonoToMacrophage />
      </Diagram>
      <Callout kind="extra" title="Dato extra: los macrófagos tienen «apellidos»">
        <p>Según el órgano en que residen, los macrófagos reciben nombres propios. Algunos ejemplos:</p>
        <ul style={{ margin: 0 }}>
          <li><b><T id="celula-kupffer">Células de Kupffer</T></b> (hígado), <b>macrófagos alveolares</b> (pulmón), <b><T id="microglia" /></b> (sistema nervioso central) e <b>histiocitos</b> (término general que, en patología veterinaria, engloba macrófagos y células dendríticas) <Cite id="eclinpath-wbc" />.</li>
          <li><b><T id="osteoclasto">Osteoclastos</T></b> (hueso): células multinucleadas que reabsorben hueso, formadas por fusión de precursores del linaje monocito-macrófago <Cite id="jacome2019" />.</li>
          <li>El <b>macrófago central del islote eritroide</b> (módulo 6) y los macrófagos del estroma medular (módulo 2).</li>
        </ul>
        <p style={{ marginBottom: 0 }}>Pero no todos vienen del monocito de la sangre: lo vemos en la sección siguiente.</p>
      </Callout>

      <Sec id="origen-macrofagos" />
      <p>
        El capítulo presenta el <b>modelo clásico</b>: el monocito sale de la MO, pasa al tejido y allí se transforma en macrófago. Durante
        décadas se pensó que <i>todos</i> los macrófagos se formaban así. Los experimentos de <b>trazado de linaje</b> (marcar
        genéticamente una célula y seguir a toda su descendencia, como un <code>git log</code> celular), hechos sobre todo en ratón,
        mostraron un panorama más rico <Cite id="hoeffel2015" />:
      </p>
      <ul>
        <li>Muchos macrófagos residentes se instalan en los órganos <b>antes del nacimiento</b>, en dos oleadas: los macrófagos primitivos del <b>saco vitelino</b> originan la <b>microglía</b>, y los <b>monocitos fetales</b> del hígado fetal originan la mayoría de los demás macrófagos residentes <Cite id="hoeffel2015" />.</li>
        <li>Esas poblaciones duran toda la vida porque se <b>autorrenuevan</b> en el propio tejido, sin necesitar monocitos de la sangre en condiciones normales <Cite id="hoeffel2015" />. Esto encaja con la frase del capítulo: los macrófagos, a diferencia de los granulocitos, pueden proliferar.</li>
        <li>Otros tejidos sí dependen de un <b>reemplazo continuo desde los monocitos</b>: en el intestino del ratón adulto, los macrófagos embrionarios desaparecen y son sustituidos por monocitos que llegan de la sangre, en gran parte por estímulo de la microbiota <Cite id="bain2014" />.</li>
        <li>Los <b>osteoclastos</b> combinan ambos orígenes: en el ratón, los primeros proceden de progenitores embrionarios, y en el adulto se mantienen al fusionarse con células monocíticas de la MO <Cite id="jacome2019" />.</li>
        <li>En la <b>inflamación</b> llegan muchos monocitos desde la sangre y se convierten en macrófagos: es la vía monocito → macrófago del capítulo, que sigue siendo correcta en esa situación.</li>
      </ul>
      <Diagram title="¿De dónde vienen los macrófagos del adulto?" sub="Esquema propio del modelo actual (sobre todo en ratón). La vía inferior (médula ósea → monocito) es la del capítulo." tag="Esquema">
        <MacrophageOrigins />
      </Diagram>
      <Callout kind="concept" title="Cómo conciliar ambos modelos">
        No se contradicen: el capítulo describe <b>cómo se forma un macrófago a partir de un monocito</b>, algo que ocurre de verdad y a
        gran escala en la inflamación y en tejidos como el intestino. Lo que el modelo actual corrige es la generalización «todo macrófago
        viene de un monocito de la sangre». Además, casi todos estos datos provienen del ratón: en las especies domésticas el origen de
        cada población residente está mucho menos estudiado.
      </Callout>

      <Sec id="comparacion" />
      <p>
        Monocitos y granulocitos comparten origen (UFC-GM), pero tienen «estrategias de vida» opuestas. El granulocito sale de la MO
        <b> completamente maduro</b>, actúa poco tiempo y muere sin dividirse; el monocito sale como una célula <b>intermedia</b> que termina de
        especializarse en el tejido y, convertido en macrófago, puede <b>proliferar</b>.
      </p>
      <Diagram title="Ciclo de vida: granulocito vs. monocito" sub="Esquema propio. Datos del PDF señalados; los marcados con * son orientativos." tag="Esquema">
        <MonoVsGranulo />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Granulocitos</th><th>Monocitos / macrófagos</th></tr></thead>
          <tbody>
            <tr><td>Progenitor común</td><td colSpan={2} style={{ textAlign: 'center' }}><b>UFC-GM</b></td></tr>
            <tr><td>UFC propia</td><td>UFC de granulocitos (3 colonias)</td><td>UFC-M (unipotente)</td></tr>
            <tr><td>Citocina característica</td><td>G-CSF (y GM-CSF)</td><td>M-CSF (y GM-CSF)</td></tr>
            <tr><td>Primer precursor</td><td>Mieloblasto (3–5 nucléolos)</td><td>Monoblasto (1–2 nucléolos)</td></tr>
            <tr><td>Gránulos específicos</td><td>Sí</td><td>No (gránulos inespecíficos)</td></tr>
            <tr><td>Estado al salir de la MO</td><td>Maduro</td><td>Monocito (aún se transformará)</td></tr>
            <tr><td>Tiempo en sangre</td><td>12–24 h (PDF; en el perro, vida media ≈ 5–7 h*)</td><td>≈ 24–36 h* <Cite id="msd-fisio" /></td></tr>
            <tr><td>Reserva en la MO</td><td>Sí (grande en perro y gato)*</td><td>No* <Cite id="eclinpath-wbc" /></td></tr>
            <tr><td>¿Prolifera en el tejido?</td><td><b>No</b></td><td><b>Sí</b> (macrófago)</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="exam">
        La frase que suele preguntarse es: «Los monocitos, a pesar de ser agranulocitos, tienen un origen común con los granulocitos (UFC-GM)»,
        junto con: «los macrófagos, a diferencia de los granulocitos, pueden proliferar en el tejido conectivo».
      </Callout>
    </Lesson>
  )
}
