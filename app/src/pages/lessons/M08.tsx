import { displayNumOf } from '../../content/modules'
import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { CellIcon } from '../../components/diagrams/CellGlyph'
import { MacrophageOrigins, MonoChain, MonoToMacrophage, MonoVsGranulo } from '../../components/diagrams/Mono'
import { MacrophageSpectrum, MonoSubsets } from '../../components/diagrams/MonoHuman'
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
        'Distinguir los monocitos humanos clásicos (CD14⁺⁺CD16⁻), intermedios y no clásicos (CD14⁺CD16⁺⁺) por su fenotipo, su proporción, su tiempo en circulación y su función.',
        'Explicar la diferenciación del monocito a macrófago y a célula dendrítica derivada de monocitos, y la activación del macrófago como un espectro (M1/M2).',
        'Nombrar los macrófagos del sistema fagocítico mononuclear humano (Kupffer, alveolares, microglía, osteoclastos, células de Langerhans) y conciliar la vía monocito → macrófago del capítulo con el origen embrionario de muchos macrófagos residentes.',
      ]}
      summary={[
        <>Los monocitos son <b>agranulocitos</b>, pero tienen un <b>origen común con los granulocitos</b>: la <b>UFC-GM</b>. Parte de su descendencia se diferencia a <b>UFC-M</b>, estimulada por el <b>M-CSF</b>.</>,
        <><b>Monoblasto</b>: muy similar al mieloblasto; citoplasma basófilo; núcleo grande con <b>1–2 nucléolos</b>.</>,
        <><b>Promonocito</b>: <b>gran potencial proliferativo</b>; algo más pequeño; núcleo con una <b>pequeña indentación</b> y cromatina laxa; citoplasma basófilo (polirribosomas) con <b>gránulos inespecíficos</b>.</>,
        <><b>Monocito maduro</b>: con capacidad fagocítica; migra de la sangre al tejido conectivo y se diferencia a <b>macrófago</b>.</>,
        <>A diferencia de los granulocitos, <b>los macrófagos pueden proliferar en el tejido conectivo</b>.</>,
        <><b>Humano:</b> monocitos <b>clásicos</b> CD14⁺⁺CD16⁻ (≈ 85–87 %, ≈ 1 día en sangre), <b>intermedios</b> CD14⁺⁺CD16⁺ (≈ 5 %, ≈ 4 días) y <b>no clásicos</b> CD14⁺CD16⁺⁺ (≈ 8 %, ≈ 7 días, patrullan el endotelio); secuencia clásico → intermedio → no clásico.</>,
        <>En el tejido, el monocito da <b>macrófagos</b> o <b>células dendríticas derivadas de monocitos</b>; la activación del macrófago es un <b>espectro</b> entre M(IFN-γ) «M1» y M(IL-4) «M2». Sistema fagocítico mononuclear: Kupffer, alveolares, microglía, osteoclastos, Langerhans; muchos residentes son de origen embrionario y se autorrenuevan.</>,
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
        La <T id="ufc-gm" /> es <b>bipotente</b>: su descendencia se reparte entre la línea granulocítica (módulo {displayNumOf(7)}) y la línea monocítica.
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
      <Diagram title="Morfómetro monocítico" sub="Estadios de la Fig. 10. El capítulo no da tamaños en µm para este linaje: son valores humanos de un atlas de hematología.">
        <StageExplorer stages={MONO} color="var(--l-mono)" />
      </Diagram>
      <Callout kind="extra" title="Dato extra: cómo reconocer un monocito en sangre">
        Suele ser el leucocito más grande de la sangre normal (en el atlas humano, 12–20 µm frente a 10–16 µm de los granulocitos)
        <Cite id="atlas-libretexts" />. El núcleo es variable (oval, arriñonado, en herradura o con pliegues) y de cromatina fina, menos
        densa que la de un neutrófilo. El citoplasma es amplio, de color <b>gris-azulado</b> pálido, a menudo con <b>vacuolas</b> y una
        granulación muy fina, como de polvo <Cite id="atlas-libretexts" />. Un neutrófilo en banda puede confundirse con un monocito: la
        banda tiene la cromatina más gruesa y densa y el citoplasma rosado.
      </Callout>
      <Callout kind="extra" title="Dato extra: poca reserva y poco tiempo en sangre">
        En el humano, los monocitos clásicos salen a la sangre tras <b>≈ 1,6 días</b> de maduración posmitótica en la MO y circulan <b>≈ 1 día</b>
        <Cite id="patel2017" />. A diferencia de los neutrófilos, la MO no acumula una gran reserva de monocitos maduros; aun así, en la
        endotoxemia experimental los clásicos reaparecen en la sangre en solo 4 h, lo que sugiere una pequeña reserva de monocitos recién
        formados que se libera con rapidez <Cite id="patel2017" />.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: monocitos en sangre">
        En las fuentes veterinarias se lee que <b>no hay reserva medular de monocitos</b>: salen a la sangre en cuanto se forman
        <Cite id="eclinpath-wbc" />. En las especies domésticas permanecen en la sangre unas <b>24–36 h</b> <Cite id="msd-fisio" /> (o
        «hasta unos pocos días» <Cite id="msd-wbc" />) antes de pasar a los tejidos.
      </Callout>

      <Sec id="subpoblaciones" />
      <p>
        El capítulo trata al monocito como una sola célula. Con citometría de flujo (que mide proteínas de superficie célula a célula) se
        distinguen <b>subpoblaciones</b>. En el humano se separan por dos marcadores: <b>CD14</b> (el correceptor del LPS bacteriano) y
        <b> CD16</b> (FcγRIII, un receptor para la IgG). La nomenclatura oficial reconoce tres tipos: clásicos, intermedios y no clásicos
        <Cite id="ziegler2010" also={['patel2017', 'guilliams2018']} />.
      </p>
      <Diagram title="Monocitos humanos en un diagrama de citometría" sub="Puntos simulados con las proporciones de Patel et al. (2017). Haz clic en una «ventana» (gate) para ver la subpoblación." tag="Citometría simulada">
        <MonoSubsets />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th><T id="monocito-clasico">Clásicos</T></th><th>Intermedios</th><th><T id="monocito-no-clasico">No clásicos</T></th></tr></thead>
          <tbody>
            <tr><td>Fenotipo (humano)</td><td>CD14⁺⁺ CD16⁻</td><td>CD14⁺⁺ CD16⁺</td><td>CD14⁺ CD16⁺⁺</td></tr>
            <tr><td>% de los monocitos</td><td>≈ 85–87 %</td><td>≈ 5 %</td><td>≈ 8 %</td></tr>
            <tr><td>Tiempo en circulación</td><td>≈ 1,0 día</td><td>≈ 4,3 días</td><td>≈ 7,4 días</td></tr>
            <tr><td>Función típica</td><td>Reclutamiento rápido a la infección o la lesión; fagocitosis; precursores de macrófagos y células dendríticas en el tejido (la vía del capítulo)</td><td>Estado de transición entre clásicos y no clásicos</td><td>Patrullan el endotelio vascular; la forma más diferenciada de la sangre</td></tr>
            <tr><td>Equivalente en ratón</td><td>Ly6C<sup>alto</sup></td><td>—</td><td>Ly6C<sup>bajo</sup></td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">Datos humanos de Patel et al. (2017), con marcaje in vivo: solo los clásicos están en la MO, y los datos apoyan la secuencia clásico → intermedio → no clásico <Cite id="patel2017" />.</p>
      <Callout kind="analogy" title="Analogía: una cadena de Markov con salidas">
        Piensa en cada monocito clásico como un proceso con tres estados (clásico → intermedio → no clásico) y una salida en cada uno (pasar a
        un tejido o morir). La mayoría abandona la sangre en el primer estado; los pocos que «avanzan» tienen tiempos de permanencia cada vez más
        largos. Por eso los no clásicos son pocos y, a la vez, longevos: la proporción en sangre es el resultado de flujos de entrada, salida y
        conversión, igual que con los compartimentos de los neutrófilos (módulo {displayNumOf(7)}).
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: ¿y en los animales domésticos?">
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
      <p>
        El paso de la sangre al tejido atravesando el endotelio se llama <T id="diapedesis" /> (término no usado en el capítulo). El monocito
        usa la misma cascada de reclutamiento que el neutrófilo (selectinas, quimiocinas, integrinas e ICAM-1), que se explica paso a paso en el
        módulo <Link to="/m/granulopoyesis">Granulopoyesis</Link>.
      </p>
      <Diagram title="Del monocito al macrófago" sub="Esquema propio, paso a paso: salida del vaso, diferenciación y proliferación en el tejido conectivo.">
        <MonoToMacrophage />
      </Diagram>

      <Sec id="diferenciacion" />
      <p>
        Al llegar al tejido, un monocito clásico no tiene un único destino. Según las señales locales puede convertirse en:
      </p>
      <div className="grid-2">
        <div className="card">
          <h4>Macrófago derivado de monocitos</h4>
          <p>
            Crece, multiplica sus lisosomas y su capacidad fagocítica, y se especializa en limpiar microorganismos, células muertas y restos.
            En el laboratorio se obtiene cultivando monocitos humanos con <b>M-CSF</b> (CSF-1), el sistema de referencia para estudiar la
            activación de macrófagos humanos <Cite id="murray2014" />.
          </p>
        </div>
        <div className="card">
          <h4>Célula dendrítica derivada de monocitos</h4>
          <p>
            Especializada en <b>capturar y presentar antígenos</b> a los linfocitos T. Cultivando células mononucleares de sangre humana con
            <b> GM-CSF + IL-4</b>, los monocitos pierden CD14, expresan mucho MHC de clase I y II y moléculas coestimuladoras, y presentan
            antígenos tan bien como un linfocito B específico <Cite id="sallusto1994" />. En el tejido inflamado ocurre algo parecido.
          </p>
        </div>
      </div>
      <Callout kind="concept" title="Células dendríticas: no todas vienen del monocito">
        La sangre humana tiene además sus propias células dendríticas, que derivan de progenitores de la MO sin pasar por el monocito: las
        <b> plasmacitoides</b> y dos tipos de <b>mieloides</b> (o convencionales) <Cite id="ziegler2010" />. Las derivadas de monocitos son un
        refuerzo que aparece sobre todo en la inflamación. La presentación de antígenos y su papel en la inmunidad adaptativa se tratan en el
        módulo <Link to="/m/sistema-inmunitario">Sistema inmunitario: generalidades</Link>.
      </Callout>
      <h3 id="m1-m2">Activación del macrófago: el espectro M1/M2</h3>
      <p>
        Un macrófago cambia de «personalidad» (<T id="activacion-macrofago">activación</T>) según las señales que recibe. Durante años se habló de dos tipos: <b>M1</b> (activación clásica,
        inducida por IFN-γ y productos microbianos como el LPS) y <b>M2</b> (activación alternativa, inducida por IL-4 o IL-13). El consenso actual
        es que M1 y M2 son los <b>extremos de un espectro</b> y que conviene nombrar al macrófago por el estímulo que recibió: M(IFN-γ), M(IL-4),
        M(LPS), M(IL-10)… La IFN-γ actúa sobre todo a través del factor de transcripción <b>STAT1</b> y la IL-4 a través de <b>STAT6</b>, con efectos
        a menudo opuestos <Cite id="murray2014" />.
      </p>
      <Diagram title="La activación del macrófago como espectro" sub="Esquema propio. Mueve el deslizador: el macrófago no salta entre dos estados, se desplaza por un continuo." tag="Espectro">
        <MacrophageSpectrum />
      </Diagram>
      <Callout kind="warning" title="Ojo: «M1/M2» no son linajes">
        A diferencia de CD4 en los linfocitos T colaboradores o FOXP3 en los T reguladores, ningún marcador <b>define</b> un estado de activación
        del macrófago: hay cientos de genes que cambian según el estímulo, y un marcador «M2» clásico del ratón (arginasa 1) aparece también en
        macrófagos de tipo M1. Por eso se recomienda usar combinaciones de marcadores, y los de ratón no se pueden trasladar sin más al humano
        <Cite id="murray2014" />.
      </Callout>

      <Sec id="sfm" />
      <p>
        El conjunto de monocitos y macrófagos de todo el cuerpo forma el <b>sistema fagocítico mononuclear</b> (SFM). Según el órgano en que
        residen, los macrófagos reciben nombres propios:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Tejido (humano)</th><th>Nombre</th><th>Qué hace</th><th>Origen predominante (sobre todo datos de ratón)</th></tr></thead>
          <tbody>
            <tr><td>Hígado</td><td><b><T id="celula-kupffer">Células de Kupffer</T></b></td><td>Revisten los sinusoides hepáticos; filtran la sangre portal (bacterias, eritrocitos viejos)</td><td>Monocitos fetales; se autorrenuevan <Cite id="hoeffel2015" /></td></tr>
            <tr><td>Pulmón</td><td><b>Macrófagos alveolares</b> (≈ 21 µm en el humano <Cite id="bionumbers-am" />)</td><td>Limpian el alvéolo de partículas, microorganismos y surfactante</td><td>Monocitos fetales; se autorrenuevan <Cite id="hoeffel2015" /></td></tr>
            <tr><td>Sistema nervioso central</td><td><b><T id="microglia" /></b></td><td>Vigilancia y poda de sinapsis; fagocitosis de restos</td><td>Macrófagos primitivos del saco vitelino <Cite id="hoeffel2015" /></td></tr>
            <tr><td>Hueso</td><td><b><T id="osteoclasto">Osteoclastos</T></b></td><td>Células multinucleadas que reabsorben hueso, formadas por fusión de precursores del linaje monocito-macrófago <Cite id="jacome2019" /></td><td>Mixto: embrionario al principio, fusión con monocitos de la MO en el adulto <Cite id="jacome2019" /></td></tr>
            <tr><td>Epidermis</td><td><b><T id="celula-langerhans">Células de Langerhans</T></b></td><td>Captan antígenos en la piel y los llevan a los ganglios</td><td>Embrionario y autorrenovable; en humanos persisten años en injertos y son normales aunque falten monocitos <Cite id="sreejit2020" /></td></tr>
            <tr><td>Intestino, dermis, focos inflamatorios</td><td>Macrófagos derivados de monocitos</td><td>Defensa y tolerancia frente a la microbiota; inflamación</td><td>Reemplazo continuo desde los monocitos de la sangre (ratón) <Cite id="bain2014" /></td></tr>
            <tr><td>MO</td><td>Macrófago central del islote eritroide; macrófagos del estroma</td><td>Nodriza de los eritroblastos (módulo {displayNumOf(6)}); estroma medular (módulo 2)</td><td>—</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">Pero no todos vienen del monocito de la sangre: lo vemos en la sección siguiente.</p>
      <Callout kind="veterinaria" title="En veterinaria: «histiocito»">
        En patología veterinaria, <b>histiocito</b> es un término general que engloba macrófagos derivados de monocitos y células dendríticas
        <Cite id="eclinpath-wbc" />.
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
        <li><b>¿Y en el humano?</b> No se pueden hacer experimentos de trazado de linaje, pero los trasplantes funcionan como «experimentos naturales»: las células de Langerhans del donante persisten años en los injertos de extremidad, las del receptor permanecen tras un trasplante de MO y los macrófagos del donante se mantienen años en corazones, hígados y pulmones trasplantados. Todo apunta a que, también en el humano, muchos macrófagos residentes se mantienen sin aporte continuo de monocitos <Cite id="sreejit2020" />.</li>
      </ul>
      <Diagram title="¿De dónde vienen los macrófagos del adulto?" sub="Esquema propio del modelo actual (sobre todo en ratón). La vía inferior (médula ósea → monocito) es la del capítulo." tag="Esquema">
        <MacrophageOrigins />
      </Diagram>
      <Callout kind="concept" title="Cómo conciliar ambos modelos">
        No se contradicen: el capítulo describe <b>cómo se forma un macrófago a partir de un monocito</b>, algo que ocurre de verdad y a
        gran escala en la inflamación y en tejidos como el intestino. Lo que el modelo actual corrige es la generalización «todo macrófago
        viene de un monocito de la sangre». Además, casi todos estos datos provienen del ratón: en el humano la evidencia es indirecta (ver la
        sección anterior) y en las especies domésticas el origen de cada población residente está mucho menos estudiado.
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
            <tr><td>Tiempo en sangre (humano)</td><td>t½ ≈ 7 h* <Cite id="summers2010" /> (PDF: 12–24 h)</td><td>≈ 1 día los clásicos; 4–7 días intermedios y no clásicos* <Cite id="patel2017" /></td></tr>
            <tr><td>Reserva en la MO</td><td>Sí, grande: 8–9 veces la sangre (humano)*</td><td>Pequeña*: se libera en horas en la inflamación <Cite id="patel2017" /></td></tr>
            <tr><td>En veterinaria</td><td>Perro: t½ ≈ 5–7 h; reserva grande en perro y gato, pequeña en rumiantes</td><td>≈ 24–36 h en sangre <Cite id="msd-fisio" />; sin reserva medular <Cite id="eclinpath-wbc" /></td></tr>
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
