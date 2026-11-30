import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { CellIcon } from '../../components/diagrams/CellGlyph'
import { GranuleDynamics, GranuloBranches, GranuloKinetics, NucleusEvolution, PoolSimulator, VesselPools } from '../../components/diagrams/Granulo'
import { LeukogramPatterns, ToxicChange } from '../../components/diagrams/Leukogram'
import { GRANULO } from '../../content/stages'
import { CELLS } from '../../content/cells'

export default function M07() {
  return (
    <Lesson
      num={7}
      objectives={[
        'Distinguir leucopoyesis, granulopoyesis y agranulopoyesis.',
        'Ordenar los seis estadios de la granulopoyesis e indicar cuáles se dividen (alta o baja actividad mitótica) y cuáles no.',
        'Describir núcleo, nucléolos, citoplasma y gránulos de cada estadio, y explicar por qué el metamielocito es la primera célula que puede clasificarse.',
        'Diferenciar las tres ramas (neutrófilo, eosinófilo, basófilo) y explicar por qué el estadio en banda es difícil de ver en eosinófilos y basófilos.',
        'Explicar las reservas marginal y circulante, y los tiempos en sangre (12–24 h) y en tejido (horas a 2 semanas).',
        'Ampliación: describir la granulopoyesis como un sistema de compartimentos (pool mitótico, pool posmitótico o de reserva, sangre, tejidos) y por qué la reserva medular amortigua la demanda.',
        'Ampliación: interpretar los patrones básicos del leucograma veterinario (adrenalina, corticoides, desviación a la izquierda regenerativa y degenerativa, cambios tóxicos).',
      ]}
      summary={[
        <><b>Leucopoyesis</b> = granulopoyesis (neutrófilos, eosinófilos, basófilos) + agranulopoyesis (monocitos, linfocitos). Toda la línea granulocítica deriva de la <b>UFC-GM</b>.</>,
        <>Secuencia: <b>mieloblasto → promielocito → mielocito → metamielocito → banda → segmentado</b>. Mieloblasto y promielocito: alta actividad mitótica; mielocito: baja; del metamielocito en adelante: <b>no proliferan</b>.</>,
        <>Gránulos: el mieloblasto no tiene; el promielocito tiene <b>primarios</b>; los <b>específicos</b> definen el tipo y hacen del <b>metamielocito</b> la primera célula clasificable (neutrófilo: se tiñen débilmente; eosinófilo: colorantes ácidos; basófilo: colorantes básicos).</>,
        <>Núcleo: esférico → invaginado → <b>arriñonado</b> (metamielocito) → <b>herradura</b> (banda) → <b>lobulado</b>: neutrófilo 3–5 lóbulos; eosinófilo bilobulado; basófilo puede serlo (por eso su banda es difícil de reconocer).</>,
        <>En la sangre hay dos reservas casi iguales que intercambian células: <b>marginal</b> (pegada a la pared de capilares y vénulas) y <b>circulante</b> (centro del vaso). Permanecen <b>12–24 h</b> en sangre y luego actúan en el tejido conectivo de <b>horas a 2 semanas</b>.</>,
      ]}
    >
      <p>
        Los <T id="granulocito">granulocitos</T> son los <T id="leucocito">leucocitos</T> con gránulos específicos en el citoplasma. Su formación sigue una
        lógica muy parecida a la de la eritropoyesis (módulo 6): una célula grande, inmadura y basófila se va achicando, su núcleo se
        condensa y su citoplasma se llena de producto. Aquí el producto son los <b>gránulos</b> (bolsas de enzimas y mediadores), y el
        rasgo más llamativo es que el <b>núcleo no se expulsa, sino que se segmenta</b>.
      </p>

      <Sec id="leucopoyesis" />
      <PdfQuote page={198}>
        La leucopoyesis es el proceso general de formación de los leucocitos. Incluye a la granulopoyesis y la agranulopoyesis. El primer
        término se refiere a la producción de granulocitos, mientras que el segundo, a la generación de los agranulocitos.
      </PdfQuote>
      <div className="grid-2">
        <div className="card">
          <h4><T id="granulopoyesis" /> (este módulo)</h4>
          <p>Produce <b>granulocitos</b>: <T id="neutrofilo">neutrófilos</T>, <T id="eosinofilo">eosinófilos</T> y <T id="basofilo">basófilos</T>. Origen: <T id="ufc-gm" />.</p>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            <CellIcon spec={CELLS.neutrofilo.spec} size={46} title="Neutrófilo" />
            <CellIcon spec={CELLS.eosinofilo.spec} size={46} title="Eosinófilo" />
            <CellIcon spec={CELLS.basofilo.spec} size={46} title="Basófilo" />
          </div>
        </div>
        <div className="card">
          <h4><T id="agranulopoyesis" /> (módulos 8 y 9)</h4>
          <p>Produce <b>agranulocitos</b>: <T id="monocito">monocitos</T> (<T id="monocitopoyesis" />) y <T id="linfocito">linfocitos</T> (<T id="linfopoyesis" />).</p>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            <CellIcon spec={CELLS.monocito.spec} size={46} title="Monocito" />
            <CellIcon spec={CELLS.linfocito.spec} size={46} title="Linfocito" />
          </div>
        </div>
      </div>
      <Callout kind="warning" title="Ojo: «agranulocito» no significa «sin origen mieloide»">
        La clasificación granulocito/agranulocito es <b>morfológica</b> (tiene o no gránulos específicos), no de origen. Los monocitos
        son agranulocitos pero vienen de la misma UFC-GM que los granulocitos; los linfocitos, en cambio, vienen de la rama linfoide.
      </Callout>
      <Callout kind="concept" title="Los nombres vienen de la tinción">
        <b>Neutrófilo</b>: los gránulos no tienen afinidad marcada ni por colorantes ácidos ni por básicos (se tiñen débilmente).
        <b> Eosinófilo</b>: los gránulos captan la <b>eosina</b>, un colorante ácido → rosa-anaranjado (<T id="acidofilia" />).
        <b> Basófilo</b>: los gránulos captan los colorantes <b>básicos</b> → azul-violeta oscuro (<T id="basofilia" />). Es la misma
        lógica de color que viste en el módulo 0 y en la eritropoyesis, aplicada a los gránulos en lugar de a los ribosomas.
      </Callout>

      <Sec id="secuencia" />
      <PdfQuote page={198}>
        Las UFC-GM dan origen a todas las células de la línea granulocítica (neutrófilos, eosinófilos y basófilos). Según el orden de
        diferenciación creciente, las tres primeras células de este proceso son el mieloblasto, el promielocito (ambas con alta actividad
        mitótica) y el mielocito (con actividad mitótica baja). Las etapas por las que pasan estas células hasta cada uno de los
        granulocitos maduros son similares (Fig. 8).
      </PdfQuote>
      <p>
        Después del mielocito, cada uno <b>madura y se diferencia a metamielocito</b>, una célula que <b>no posee capacidad proliferativa</b>.
        El metamielocito se diferencia a <T id="celula-en-banda">célula en banda</T> y, por último, a <b>granulocito maduro</b>. En
        conjunto:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>#</th><th>Estadio</th><th>¿Se divide?</th><th>Gránulos</th><th>Núcleo</th></tr></thead>
          <tbody>
            <tr><td className="num">1</td><td><T id="mieloblasto" /></td><td><b>Sí, alta</b></td><td>No tiene</td><td>Grande, laxo, 3–5 nucléolos</td></tr>
            <tr><td className="num">2</td><td><T id="promielocito" /></td><td><b>Sí, alta</b></td><td><T id="granulos-primarios">Primarios</T></td><td>Grande, esférico, excéntrico</td></tr>
            <tr><td className="num">3</td><td><T id="mielocito" /></td><td>Sí, <b>baja</b></td><td>Empiezan los específicos</td><td>± esférico, se invagina con cada división</td></tr>
            <tr><td className="num">4</td><td><T id="metamielocito" /></td><td><b>No</b></td><td><T id="granulos-especificos">Específicos</T> abundantes</td><td>Arriñonado</td></tr>
            <tr><td className="num">5</td><td>Célula en banda</td><td>No</td><td>Específicos</td><td>Herradura de caballo</td></tr>
            <tr><td className="num">6</td><td>Granulocito maduro</td><td>No</td><td>Específicos</td><td>Lobulado (neutrófilo 3–5 lóbulos)</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="Cómo cambia el núcleo a lo largo de la granulopoyesis" sub="Esquema propio: solo el núcleo de cada estadio. La barra inferior indica la densidad creciente de la cromatina." tag="Esquema">
        <NucleusEvolution />
      </Diagram>
      <PdfQuote page={198}>
        A lo largo de su diferenciación, las células son cada vez más pequeñas y su núcleo más denso y proporcionalmente más grande.
      </PdfQuote>
      <Callout kind="warning" title="Ojo: «proporcionalmente más grande»">
        <p>
          El texto dice que el núcleo se hace «proporcionalmente más grande». En la mayoría de las referencias de histología y hematología
          se describe lo contrario para la granulopoyesis: la <b>relación núcleo/citoplasma disminuye</b> desde el mieloblasto (núcleo que
          casi llena la célula) hasta el neutrófilo segmentado (lóbulos finos en un citoplasma amplio). Lo que sí aumenta sin discusión es
          la <b>densidad</b> de la cromatina. El morfómetro de abajo sigue la descripción habitual.
        </p>
        <p>Para el examen, conviene conocer la frase del texto y, si te lo permiten, matizarla.</p>
      </Callout>
      <Callout kind="analogy" title="Analogía: dos fases, como un build y un deploy">
        Los estadios 1–3 forman un <b>compartimento proliferativo</b>: amplifican el número de células (como el <i>fan-out</i> de la
        eritropoyesis). Los estadios 4–6 forman un <b>compartimento de maduración</b>: ya no se multiplican, solo «compilan» su
        especialización (gránulos, segmentación del núcleo). El mielocito es la última etapa que todavía hace <code>fork()</code>.
      </Callout>

      <Sec id="morfometro" />
      <p>
        Recorre los estadios (rama neutrófila, la más abundante). Observa cómo la basofilia del citoplasma cae a medida que los
        ribosomas dejan paso a los gránulos, y cómo el núcleo pasa de redondo a arriñonado, a herradura y a lóbulos.
      </p>
      <Diagram title="Morfómetro granulocítico (rama neutrófila)" sub="Estadios de la Fig. 8. El capítulo no da tamaños en µm para este linaje: son valores orientativos.">
        <StageExplorer stages={GRANULO} color="var(--l-gran)" />
      </Diagram>

      <Sec id="estadios" />
      <h3 id="mieloblasto">Mieloblasto</h3>
      <p>
        Los mieloblastos poseen un <b>núcleo grande, laxo, con tres a cinco <T id="nucleolo">nucléolos</T></b>. Su citoplasma es
        <b> intensamente basófilo</b> y <b>carecen de gránulos citoplasmáticos</b> (Fig. 9A). Alta actividad mitótica.
      </p>
      <h3 id="promielocito">Promielocito</h3>
      <p>
        Los promielocitos son <b>un poco más grandes</b> que los mieloblastos; su núcleo es <b>grande, esférico y excéntrico</b>. Su
        citoplasma es basófilo con <b>regiones eosinofílicas, donde se encuentran los gránulos primarios</b>. Alta actividad mitótica.
      </p>
      <Callout kind="ampliacion" title="Tres tipos de gránulos según el momento en que se fabrican («targeting by timing»)">
        <p>
          El capítulo distingue gránulos <b>primarios</b> y <b>específicos</b>. Los estudios de neutrófilos humanos describen además un
          tercer tipo y explican el orden con una idea sencilla: cada proteína termina en el tipo de gránulo que se está fabricando
          <b> cuando la célula la sintetiza</b> (en inglés, <i>targeting by timing</i>) <Cite id="cowland2016" />:
        </p>
        <ul style={{ margin: 0 }}>
          <li><b>Primarios o azurófilos</b> (promielocito): contienen <b>mieloperoxidasa</b> (MPO) y elastasa; son los gránulos oscuros del promielocito.</li>
          <li><b>Secundarios o específicos</b> (mielocito y metamielocito): marcador típico, la <b>lactoferrina</b>. Son los que dan «nombre» a cada granulocito en el frotis.</li>
          <li><b>Terciarios o de gelatinasa</b> (célula en banda): marcador, la <b>gelatinasa</b> (MMP-9, una metaloproteinasa de la matriz extracelular).</li>
          <li>Además existen <b>vesículas secretoras</b>, que la revisión trata como un cuarto compartimento.</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          Analogía: es como una cola de mensajes con <i>tópicos</i> que se abren uno tras otro; lo que se publica mientras está abierto un
          tópico acaba en ese tópico. Por eso los primarios, fabricados antes de las últimas divisiones, se «diluyen» entre las hijas. El
          límite entre específicos y de gelatinasa no es nítido: forman un continuo <Cite id="cowland2016" />.
        </p>
      </Callout>
      <Diagram title="Gránulos y basofilia estadio por estadio" sub="Esquema propio: cuántos gránulos de cada tipo tiene una célula típica de cada estadio y cuánta basofilia (ribosomas) conserva su citoplasma." tag="Esquema">
        <GranuleDynamics />
      </Diagram>
      <h3 id="mielocito">Mielocito</h3>
      <p>
        Los mielocitos son <b>más pequeños que los mieloblastos</b> (Fig. 9). Presentan un núcleo <b>más o menos esférico, sin nucléolo
        evidente</b>. El núcleo adquiere una <b>invaginación más profunda con cada división celular</b>. El citoplasma presenta una
        <b> basofilia leve</b>. Su actividad mitótica es baja y son el último estadio que se divide.
      </p>
      <h3 id="metamielocito">Metamielocito</h3>
      <p>
        Los metamielocitos son <b>las primeras células que pueden distinguirse en frotis o en cortes coloreados</b>, por la gran abundancia
        de <T id="granulos-especificos">gránulos específicos</T> (Fig. 8). El citoplasma, <b>levemente acidófilo</b>, se carga de gránulos que
        <b> se tiñen débilmente (neutrófilos)</b> o que tienen afinidad por <b>colorantes ácidos (eosinófilos)</b> o <b>básicos (basófilos)</b>
        (Fig. 9). El núcleo se hace <b>arriñonado</b>. No tiene capacidad proliferativa.
      </p>
      <h3 id="banda">Célula en banda</h3>
      <p>
        Las células en banda, al principio de su diferenciación, poseen un <b>núcleo elongado con aspecto de herradura de caballo</b> (Fig. 9D).
        Luego el núcleo adquiere lóbulos.
      </p>
      <h3 id="maduro">Granulocito maduro</h3>
      <p>
        Se consideran <b>neutrófilos maduros</b> cuando se forman <b>tres a cinco lóbulos</b> (neutrófilo segmentado). Los <b>eosinófilos
        maduros son bilobulados</b> y los <b>basófilos maduros también pueden serlo</b>, razón por la cual <b>el estadio en banda es difícil
        de reconocer en estos dos tipos</b> de leucocitos: si el núcleo maduro solo tiene dos lóbulos, la transición «herradura → bilobulado»
        es muy corta y poco evidente.
      </p>
      <Callout kind="extra" title="Dato extra: la «desviación a la izquierda»">
        En condiciones normales casi todos los neutrófilos de la sangre están segmentados y las bandas son escasas. Cuando la demanda
        de los tejidos es intensa (típicamente una inflamación bacteriana aguda), la MO libera también células inmaduras: sobre todo
        <b> bandas</b> y, a veces, metamielocitos e incluso mielocitos. Los clínicos lo llaman <T id="desviacion-izquierda" /> <Cite id="eclinpath-izq" also={['msd-leucograma']} />.
        Indica que la reserva medular de neutrófilos maduros es baja o se está agotando. El nombre suele atribuirse a las tablas de
        recuento de principios del siglo XX (Arneth, Schilling), que ordenaban los estadios de inmaduro (izquierda) a maduro (derecha);
        su origen exacto se discute. Lo desarrollamos más abajo, en la sección «El leucograma veterinario».
      </Callout>
      <Callout kind="extra" title="Dato extra: heterófilos">
        En las <b>aves</b> y los <b>reptiles</b>, y en algunos mamíferos como el <b>conejo</b> y el <b>cobayo</b>, el equivalente del
        neutrófilo se llama <b><T id="heterofilo">heterófilo</T></b>: sus gránulos son eosinofílicos (rojizos) <Cite id="msd-wbc" />, por lo
        que es fácil confundirlo con un eosinófilo.
      </Callout>

      <Sec id="tres-ramas" />
      <p>
        Las etapas son similares en los tres tipos; la ramificación se hace visible a partir del metamielocito, cuando los gránulos
        específicos se acumulan. Explora la reconstrucción de la Fig. 8:
      </p>
      <Diagram title="Granulopoyesis: las tres ramas (Fig. 8)" sub="Fondo azul: estadios que se dividen. Fondo rosa: estadios que solo maduran.">
        <GranuloBranches />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Neutrófilo</th><th>Eosinófilo</th><th>Basófilo</th></tr></thead>
          <tbody>
            <tr>
              <td>Aspecto</td>
              <td><CellIcon spec={CELLS.neutrofilo.spec} size={54} title="Neutrófilo" /></td>
              <td><CellIcon spec={CELLS.eosinofilo.spec} size={54} title="Eosinófilo" /></td>
              <td><CellIcon spec={CELLS.basofilo.spec} size={54} title="Basófilo" /></td>
            </tr>
            <tr><td>Núcleo maduro</td><td><b>3–5 lóbulos</b> (segmentado)</td><td><b>Bilobulado</b></td><td>Puede ser bilobulado</td></tr>
            <tr><td>Gránulos específicos</td><td>Se tiñen <b>débilmente</b></td><td>Afinidad por colorantes <b>ácidos</b> (eosina): rosa-anaranjado</td><td>Afinidad por colorantes <b>básicos</b>: azul-violeta oscuro</td></tr>
            <tr><td>¿Banda reconocible?</td><td>Sí (herradura típica)</td><td>Difícil</td><td>Difícil</td></tr>
            <tr><td>Metamielocito (Fig. 8)</td><td>4c</td><td>4a</td><td>4b</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="extra" title="Dato extra: ¿para qué sirve cada uno?">
        <ul style={{ margin: 0 }}>
          <li><b>Neutrófilo</b>: en la mayoría de los mamíferos domésticos, el granulocito más abundante. Es un fagocito «profesional»: ingiere y destruye microorganismos, sobre todo <b>bacterias</b> <Cite id="msd-wbc" />, y es la primera línea de la inflamación aguda (en los focos de infección bacteriana se acumula en grandes cantidades y es el componente celular principal del pus).</li>
          <li><b>Eosinófilo</b>: defensa contra <b>parásitos</b> multicelulares (helmintos) y modulación de la inflamación, en parte degradando mediadores de los mastocitos <Cite id="msd-fisio" also={['msd-wbc']} />. Sus gránulos contienen proteínas muy básicas (catiónicas), como la proteína básica mayor, y por eso captan la eosina, que es ácida <Cite id="msd-eos" />. Matiz: en humanos, su toxicidad para los helmintos está demostrada in vitro, pero falta prueba directa in vivo <Cite id="msd-eos" />.</li>
          <li><b>Basófilo</b>: no es un fagocito verdadero; sus gránulos contienen <b>histamina</b>, <b>heparina</b> y otros mucopolisacáridos sulfatados (muy ácidos: de ahí la afinidad por los colorantes básicos) <Cite id="msd-fisio" also={['msd-wbc']} />. Participa en la hipersensibilidad y la inflamación, aunque su función se conoce poco; es el menos abundante. Se parece funcionalmente al <T id="mastocito" />, pero es otro tipo celular.</li>
        </ul>
      </Callout>

      <Sec id="reservas" />
      <PdfQuote page={199}>
        Una vez que los granulocitos terminan su maduración en la médula ósea, pasan del compartimento hematopoyético hacia el vascular y de
        ahí al torrente sanguíneo. Éstos, en su mayoría neutrófilos segmentados, se distribuyen en dos sitios que conforman reservas (Fig. 9).
      </PdfQuote>
      <p>
        El recorrido es: <T id="compartimento-hematopoyetico" /> → <T id="compartimento-vascular" /> (atraviesan el endotelio del
        <T id="sinusoide"> sinusoide</T>, módulo 2) → torrente sanguíneo. En la sangre se reparten en dos reservas:
      </p>
      <ul>
        <li><T id="reserva-marginal" />: <b>reviste las paredes de capilares y vénulas</b> (las células están adheridas o «rodando» lentamente sobre el endotelio).</li>
        <li><T id="reserva-circulante" />: está <b>localizada centralmente y circula libremente</b> en los vasos sanguíneos.</li>
        <li>Ambas contienen <b>aproximadamente la misma cantidad de células</b>; sin embargo, como hay <b>intercambio</b> entre ellas, pueden ser desiguales.</li>
        <li>Los granulocitos permanecen en el torrente sanguíneo por un <b>breve período (12–24 h)</b>, desde donde migran hacia el <b>tejido conectivo</b>, donde desarrollan sus funciones específicas durante un período que va <b>desde unas pocas horas hasta dos semanas</b>.</li>
      </ul>
      <Diagram title="Las dos reservas dentro de un vaso" sub="Neutrófilos marginales (lentos, pegados a la pared) y circulantes (rápidos, en el centro). Los discos rosados son eritrocitos.">
        <VesselPools />
      </Diagram>
      <Callout kind="extra" title="Dato extra: las proporciones y los tiempos varían con la especie">
        <ul style={{ margin: 0 }}>
          <li><b>Marginal : circulante.</b> En la mayoría de las especies es ≈ <b>1:1</b>, como dice el capítulo (en el perro, entre 0,7 y 1,3). En el <b>gato</b> la reserva marginal es mayor: hasta <b>2–3:1</b> <Cite id="eclinpath-neutro" also={['eclinpath-wbc', 'msd-fisio']} />.</li>
          <li><b>Tiempo en sangre.</b> El capítulo da 12–24 h. Las fuentes veterinarias dan valores algo menores: vida media de <b>≈ 5–7 h en el perro</b> y unas <b>10–11 h en el caballo</b>; en humanos, menos de 24 h <Cite id="eclinpath-neutro" also={['deubelbeiss1975']} />. Otros textos resumen «unas 8 h» <Cite id="msd-fisio" /> o «menos de un día (5–15 h)» <Cite id="eclinpath-wbc" />. Las cifras dependen del método de marcaje y de si se informa la vida media o el tiempo medio (ver el simulador).</li>
          <li><b>En los tejidos</b> actúan y mueren (el capítulo: de horas a dos semanas); la inflamación puede prolongar su vida tanto en la sangre como en los tejidos <Cite id="eclinpath-neutro" />.</li>
        </ul>
      </Callout>
      <Callout kind="extra" title="Dato extra: demarginación">
        La adrenalina (miedo, excitación, ejercicio, manipulación del animal) produce <T id="demarginacion">demarginación</T>: los
        neutrófilos marginales se despegan y pasan a la reserva circulante. El recuento total de leucocitos puede <b>duplicarse en
        minutos</b> <Cite id="msd-leucograma" /> <b>sin que se haya producido ni una célula nueva</b>. Es muy frecuente en <b>gatos</b> (en
        los que, además, suben mucho los linfocitos) y en <b>caballos jóvenes</b> <Cite id="eclinpath-patrones" />. Los corticoides también
        aumentan el recuento de neutrófilos, por otro mecanismo: más liberación desde la reserva medular, menos marginación y menos salida
        a los tejidos <Cite id="usask-cinetica" also={['msd-fisio']} />.
      </Callout>
      <Callout kind="analogy" title="Analogía: un muestreo sesgado de un sistema con estado oculto">
        Un análisis de sangre extrae una muestra del <b>centro</b> del flujo, así que solo «ve» la reserva circulante <Tex>C</Tex>. La reserva
        marginal <Tex>M</Tex>, la reserva medular y las células en los tejidos son <b>variables latentes</b>. Un cambio en el recuento puede
        deberse a un cambio de producción (algo real) o a un simple cambio de <b>partición</b> entre <Tex>C</Tex> y <Tex>M</Tex> (un artefacto
        de observación). Es el clásico problema de inferir el estado de un sistema a partir de un sensor que mide una sola componente.
      </Callout>

      <Sec id="cinetica" />
      <p>
        El capítulo describe la secuencia de estadios y las dos reservas de la sangre. La patología clínica veterinaria une ambas cosas en
        un modelo de <b>compartimentos</b>, que es la clave para interpretar un análisis de sangre <Cite id="usask-cinetica" also={['eclinpath-neutro']} />:
      </p>
      <ol>
        <li><b>Pool mitótico</b> o de proliferación (mieloblasto → promielocito → mielocito): las células se dividen y amplifican su número. Dura unos <b>3 días</b>.</li>
        <li><b>Pool posmitótico</b>, de maduración y almacenamiento (metamielocito → banda → segmentado): ya no hay divisiones; las células maduran y quedan <b>almacenadas</b> en la MO como reserva. Dura otros <b>≈ 3 días</b> en la mayoría de los animales; en el perro, el tránsito medio por este pool se midió en <b>82 h</b> (≈ 3,4 días) <Cite id="deubelbeiss1975" />.</li>
        <li><b>Sangre</b> (reservas circulante y marginal del capítulo) y, por último, <b>tejidos</b>.</li>
      </ol>
      <p>
        En total, un neutrófilo tarda <b>unos 6 días</b> en producirse desde el precursor más temprano en perros, gatos y terneros
        <Cite id="eclinpath-neutro" />. Cuando la demanda aumenta, el tránsito por ambos pools puede acortarse <Cite id="usask-toxico" />.
      </p>
      <Diagram title="La granulopoyesis como cinta transportadora" sub="Esquema propio. Arriba: los compartimentos y sus tiempos. Abajo: tamaño de la reserva medular frente a la sangre en el perro." tag="Esquema">
        <GranuloKinetics />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un búfer con la ley de Little">
        <p>
          La reserva posmitótica funciona como un <b>búfer</b> entre un productor lento (la proliferación tarda días en acelerarse) y un
          consumidor que puede cambiar en horas (la inflamación). Para un sistema estable vale la <b>ley de Little</b> de la teoría de
          colas: <Tex>{String.raw`L = \lambda\,W`}</Tex> (elementos en el sistema = flujo × tiempo de permanencia).
        </p>
        <p style={{ marginBottom: 0 }}>
          Con los datos del perro <Cite id="deubelbeiss1975" />: producción <Tex>{String.raw`\lambda \approx 1{,}65\times10^{9}`}</Tex> células/kg/día
          y pool posmitótico <Tex>{String.raw`L \approx 5{,}61\times10^{9}`}</Tex>/kg, de modo que <Tex>{String.raw`W = L/\lambda \approx 3{,}4`}</Tex> días:
          justo las 82 h medidas. Es decir, la MO del perro guarda <b>unos 3–4 días de producción</b>. En la sangre, con un tiempo medio
          de ≈ 9,7 h, hay <Tex>{String.raw`1{,}65\times10^{9}\times 9{,}7/24 \approx 0{,}67\times10^{9}`}</Tex>/kg: la reserva medular es
          <b> unas 8 veces</b> mayor que todo lo que hay en la sangre (cálculo propio a partir del artículo).
        </p>
      </Callout>
      <Callout kind="ampliacion" title="La reserva medular depende de la especie">
        Perros y gatos tienen una reserva medular de neutrófilos grande, así que en una inflamación aguda suelen mostrar <b>neutrofilia</b>.
        Los <b>rumiantes</b> (bovinos) tienen una reserva mucho menor: en la inflamación aguda (mastitis, metritis) es habitual una
        <b> neutropenia</b> marcada con desviación a la izquierda, que no se corresponde tan directamente con la gravedad del proceso como
        en otras especies <Cite id="eclinpath-patrones" also={['eclinpath-wbc', 'msd-leucograma']} />. La respuesta sostenida depende de
        aumentar la producción (hiperplasia mieloide), que tarda <b>unos 3–4 días</b> <Cite id="eclinpath-izq" />.
      </Callout>

      <Sec id="simulador" />
      <p>
        Modelemos el sistema con cuatro compartimentos: reserva medular posmitótica <Tex>B</Tex>, circulante <Tex>C</Tex>, marginal
        <Tex>M</Tex> y tejidos <Tex>T</Tex>:
      </p>
      <Tex block>{String.raw`\begin{aligned}
\frac{dB}{dt} &= P - r\,B \\
\frac{dC}{dt} &= r\,B - k_{cm}\,C + k_{mc}\,M - k_{out}\,C \\
\frac{dM}{dt} &= k_{cm}\,C - k_{mc}\,M - k_{out}\,M \\
\frac{dT}{dt} &= k_{out}\,(C+M) - k_{d}\,T
\end{aligned}`}</Tex>
      <p>
        <Tex>P</Tex> es la producción medular; <Tex>r</Tex>, la tasa de liberación desde la MO; <Tex>{'k_{cm}, k_{mc}'}</Tex>, el intercambio
        entre reservas; <Tex>{'k_{out}'}</Tex>, la migración a los tejidos; y <Tex>{'k_d'}</Tex>, la eliminación en el tejido. En equilibrio
        (<Tex>{String.raw`\dot M = 0`}</Tex>):
      </p>
      <Tex block>{String.raw`\frac{M^*}{C^*} = \frac{k_{cm}}{k_{mc} + k_{out}} = \rho \qquad (\rho = 1 \text{ en el perro};\ \rho = 3 \text{ en el gato})`}</Tex>
      <p>
        Cuidado con dos medidas de tiempo que se confunden a menudo. Si la salida es exponencial con tasa <Tex>{'k_{out}'}</Tex>, la
        <b> vida media</b> (tiempo hasta que queda la mitad de una cohorte marcada) y el <b>tiempo medio de permanencia</b> son distintos:
      </p>
      <Tex block>{String.raw`t_{1/2} = \frac{\ln 2}{k_{out}} = 6{,}7\ \text{h (perro)} \quad\Longrightarrow\quad \bar t = \frac{1}{k_{out}} = \frac{t_{1/2}}{\ln 2} \approx 9{,}7\ \text{h}`}</Tex>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Parámetro</th><th>Valor en el simulador</th><th>De dónde sale</th></tr></thead>
          <tbody>
            <tr><td><Tex>{'k_{out}'}</Tex></td><td>ln 2 / 6,7 h</td><td>Vida media en sangre del perro <Cite id="deubelbeiss1975" /></td></tr>
            <tr><td><Tex>r</Tex></td><td>1 / 82 h (perro y gato)</td><td>Tránsito posmitótico del perro <Cite id="deubelbeiss1975" />; para el gato se supone igual</td></tr>
            <tr><td><Tex>{String.raw`\rho = M^*/C^*`}</Tex></td><td>1 (perro, bovino) · 3 (gato)</td><td>eClinPath: ≈ 1:1 (perro 0,7–1,3) y 2–3:1 en el gato <Cite id="eclinpath-neutro" /></td></tr>
            <tr><td><Tex>{String.raw`B^*/(C^*+M^*)`}</Tex></td><td>≈ 8,5 (perro, gato) · ≈ 1,7 (bovino)</td><td>Perro: se deduce de los anteriores (y cuadra con el cálculo de arriba). Bovino: «reserva pequeña» <Cite id="eclinpath-patrones" />; el factor 0,2 es <b>ilustrativo</b></td></tr>
            <tr><td><Tex>{'k_d'}</Tex></td><td>1 / 24 h</td><td>Ilustrativo (el capítulo: de horas a 2 semanas en el tejido)</td></tr>
            <tr><td>Intensidad de los estímulos</td><td>×2, ×3, ×6…</td><td>Ilustrativa: busca reproducir el sentido y la escala temporal de los cambios descritos en las fuentes, no sus valores exactos</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Integración numérica de Euler: <Tex>{String.raw`x_{n+1} = x_n + f(x_n)\,\Delta t`}</Tex> con <Tex>{String.raw`\Delta t = 0{,}02`}</Tex> h.
        Simplificación importante: el modelo trata la reserva medular como un depósito bien mezclado (salida exponencial), cuando en
        realidad se parece más a una cinta transportadora (las células salen aproximadamente en orden de llegada). Nota: el capítulo da
        12–24 h en sangre; el simulador usa los datos del perro.
      </p>
      <Diagram title="Simulador de compartimentos de granulocitos" sub="Elige la especie, activa los escenarios y compara la curva roja (lo que mediría un análisis de sangre) con lo que ocurre en el resto del sistema." tag="Modelo ODE">
        <PoolSimulator />
      </Diagram>
      <Callout kind="key" title="Qué deberías observar">
        <ul style={{ margin: 0 }}>
          <li><b>Adrenalina</b>: <Tex>C</Tex> sube con rapidez y <Tex>M</Tex> baja en la misma medida; la reserva medular ni se entera. El recuento sube, pero el total de la sangre <Tex>C+M</Tex> no cambia. Compara <b>perro y gato</b>: con <Tex>{String.raw`\rho = 3`}</Tex> hay más células «escondidas» en la pared y el salto relativo es mayor.</li>
          <li><b>Corticoides</b>: el recuento sube durante horas (más salida de la MO, menos marginación, menos salida a los tejidos) y la reserva medular baja un poco; al retirarse el estímulo, el modelo muestra un pequeño rebote por debajo del basal mientras la reserva se repone.</li>
          <li><b>Infección en el perro</b>: la MO vacía parte de su reserva y el recuento <b>sube</b> (neutrofilia); luego, al aumentar la producción, se mantiene alto. <b>Infección en el bovino</b>: con una reserva pequeña, el consumo supera a la liberación y el recuento <b>baja</b> (neutropenia) durante el primer día y medio, hasta que la producción se pone al día. El recuento sanguíneo es el <b>resultado neto</b> de flujos que entran y salen.</li>
        </ul>
      </Callout>

      <Sec id="leucograma" />
      <p>
        El <T id="leucograma" /> es la parte del hemograma dedicada a los leucocitos: el recuento total y el recuento <b>absoluto</b> de cada
        tipo (neutrófilos segmentados y en banda, linfocitos, monocitos, eosinófilos, basófilos), más la revisión del frotis. Se habla
        de <T id="neutrofilia" /> o <T id="neutropenia" /> cuando el recuento absoluto de neutrófilos queda por encima o por debajo del
        intervalo de referencia de la especie. Lo aprendido sobre las reservas permite leer sus patrones básicos
        <Cite id="eclinpath-patrones" also={['msd-leucograma']} />:
      </p>
      <Diagram title="Cuatro patrones del leucograma" sub="Esquema propio: dirección del cambio de cada tipo celular en cada patrón. Haz clic en los botones." tag="Esquema">
        <LeukogramPatterns />
      </Diagram>
      <div className="grid-2">
        <div className="card">
          <h4>Leucograma fisiológico (adrenalina)</h4>
          <p>
            Neutrofilia leve de células maduras, sin desviación, y <b>linfocitosis</b>. Típico de <b>gatos</b> y <b>caballos ≤ 1 año</b>;
            dura minutos y desaparece unos 30 min después de que el animal se calma <Cite id="eclinpath-patrones" />. En gatos, los
            linfocitos pueden llegar al doble del límite superior <Cite id="msd-leucograma" />.
          </p>
        </div>
        <div className="card">
          <h4><T id="leucograma-estres">Leucograma de estrés</T> (corticoides)</h4>
          <p>
            Lo más constante es la <b>linfopenia</b>, seguida de una neutrofilia madura; en el <b>perro</b> son esperables además
            <b> monocitosis</b> y <b>eosinopenia</b>, más variables en otras especies <Cite id="msd-leucograma" also={['eclinpath-patrones']} />.
            Sin desviación a la izquierda ni cambios tóxicos.
          </p>
        </div>
      </div>
      <h3>Desviación a la izquierda: regenerativa o degenerativa</h3>
      <p>
        Una <T id="desviacion-izquierda" /> es el aumento de neutrófilos inmaduros, sobre todo bandas, en la sangre. Se califica según la
        relación entre inmaduros y maduros <Cite id="msd-leucograma" also={['eclinpath-patrones', 'metcalf2025']} />:
      </p>
      <ul>
        <li><b>Regenerativa</b>: hay neutrofilia y los segmentados siguen siendo mayoría. La MO está cubriendo (o superando) la demanda.</li>
        <li><b>Degenerativa</b>: el recuento de neutrófilos es normal o bajo y los inmaduros <b>superan</b> a los segmentados. La demanda supera a la producción: lesión aguda y grave. Común en bovinos por su reserva pequeña.</li>
      </ul>
      <Callout kind="analogy" title="Analogía: un almacén con pedidos urgentes">
        Si llegan muchos pedidos (inflamación), el almacén (pool posmitótico) despacha primero el stock terminado (segmentados). Si el
        stock se agota, empieza a enviar productos a medio terminar (bandas, metamielocitos). Mientras haya más terminados que a medio
        terminar, el almacén «da abasto» (regenerativa); si predominan los a medio terminar, va perdiendo (degenerativa).
      </Callout>
      <h3><T id="cambio-toxico">Cambios tóxicos</T></h3>
      <p>
        Son cambios morfológicos de los neutrófilos en el frotis debidos a una <b>producción medular acelerada</b>: la célula sale antes de
        completar su maduración citoplasmática. Por orden de frecuencia: <b>basofilia difusa</b> del citoplasma (ribosomas retenidos),
        <b> <T id="cuerpos-dohle">cuerpos de Döhle</T></b> (agregados de retículo endoplásmico rugoso) y <b>vacuolización</b> fina
        («citoplasma espumoso»); más rara vez, gránulos azurófilos más visibles <Cite id="msd-leucograma" also={['usask-toxico', 'metcalf2025']} />.
        Pese al nombre, las células <b>no están dañadas</b> y funcionan con normalidad <Cite id="msd-leucograma" />. Suelen acompañar a
        una desviación a la izquierda.
      </p>
      <Diagram title="Neutrófilo normal y cambios tóxicos" sub="Esquema propio: los cambios se suman de izquierda a derecha, del más leve al más intenso." tag="Esquema">
        <ToxicChange />
      </Diagram>
      <Callout kind="warning" title="Ojo: los cuerpos de Döhle en el gato">
        En el gato pueden verse cuerpos de Döhle aislados en animales <b>clínicamente sanos</b>; solo se interpretan como cambio tóxico si son
        muy frecuentes y se acompañan de otros cambios <Cite id="msd-leucograma" also={['metcalf2025']} />.
      </Callout>
      <Callout kind="exam" title="Resumen para no confundirse">
        <ul style={{ margin: 0 }}>
          <li><b>Neutrofilia sin desviación ni cambios tóxicos + linfocitosis</b> en un gato nervioso → adrenalina (redistribución, no producción).</li>
          <li><b>Neutrofilia madura + linfopenia (+ monocitosis y eosinopenia en el perro)</b> → corticoides (estrés).</li>
          <li><b>Neutrofilia con bandas, segmentados mayoría</b> → inflamación con desviación regenerativa.</li>
          <li><b>Neutrófilos normales o bajos con más bandas que segmentados, cambios tóxicos</b> → desviación degenerativa (grave; frecuente en bovinos).</li>
        </ul>
      </Callout>

      <Sec id="micrografias" />
      <p>Aplica lo aprendido a imágenes reales. Pista: mira primero el <b>núcleo</b> (forma y nucléolos) y después los <b>gránulos</b>.</p>
      <Figure
        src="fig09.jpg"
        label="Figura 9"
        wide
        caption={<>Microfotografías. Médula ósea (A, B, C y D) y sangre (E). Frotis. A: mieloblastos. B: izquierda, mielocito neutrófilo; derecha, mieloblasto. C: mielocitos neutrófilos; flecha gruesa: célula en mitosis. D: arriba, metamielocito neutrófilo; flechas delgadas: neutrófilos en banda. E: neutrófilos segmentados. A, B, C y D: metanol-Giemsa; E: MG-G. 100X.</>}
        credit="A–D: VU; E: SRHS"
        hotspots={[
          { key: 'A', x: 12, y: 40, text: <><b>Mieloblastos</b>: núcleo enorme, redondo, de cromatina fina; anillo estrecho de citoplasma azul, sin gránulos.</> },
          { key: 'B1', x: 23, y: 55, text: <><b>Mielocito neutrófilo</b> (izquierda en B): citoplasma más claro, con basofilia leve; núcleo sin nucléolo evidente.</> },
          { key: 'B2', x: 34, y: 62, text: <><b>Mieloblasto</b> (derecha en B), para comparar: citoplasma más azul y núcleo más laxo.</> },
          { key: 'C', x: 46, y: 55, text: <><b>Mielocito neutrófilo</b>: núcleo ± esférico, citoplasma levemente basófilo.</> },
          { key: 'M', x: 54, y: 30, text: <><b>Célula en mitosis</b> (flecha gruesa): los cromosomas condensados se separan. Recuerda que los mielocitos todavía se dividen (baja actividad mitótica).</> },
          { key: 'D1', x: 69, y: 38, text: <><b>Metamielocito neutrófilo</b>: núcleo arriñonado (en forma de judía), citoplasma claro.</> },
          { key: 'D2', x: 63, y: 60, text: <><b>Neutrófilos en banda</b> (flechas delgadas): núcleo en <b>herradura</b>, de grosor uniforme, sin estrangulaciones.</> },
          { key: 'E', x: 82, y: 36, text: <><b>Neutrófilos segmentados</b> en sangre: varios lóbulos unidos por filamentos finos, rodeados de eritrocitos.</> },
        ]}
      />
      <Figure
        src="fig08.jpg"
        label="Figura 8"
        light
        maxH={620}
        caption={<>Esquema. Granulopoyesis. 1: mieloblasto; 2: promielocito; 3: mielocito; 4a: metamielocito eosinófilo; 4b: metamielocito basófilo; 4c: metamielocito neutrófilo; 5a: eosinófilo maduro; 5b: basófilo maduro; 5c: neutrófilo en banda; 6: neutrófilo segmentado.</>}
        credit="Autor: SRHS"
        hotspots={[
          { key: '1', x: 50, y: 10, text: <>Mieloblasto: sin gránulos, nucléolos visibles.</> },
          { key: '2', x: 62, y: 23, text: <>Promielocito: aparecen los <b>gránulos primarios</b> (puntos oscuros).</> },
          { key: '3', x: 53, y: 42, text: <>Mielocito: más pequeño, mezcla de gránulos.</> },
          { key: '4', x: 24, y: 57, text: <>Metamielocito dibujado con tres sectores (a: eosinófilo, gránulos rojos; b: basófilo, gránulos oscuros; c: neutrófilo, claro): representa los tres destinos posibles.</> },
          { key: '5a', x: 54, y: 70, text: <>Eosinófilo maduro: bilobulado, gránulos rojos grandes.</> },
          { key: '5b', x: 86, y: 62, text: <>Basófilo maduro: gránulos azul-violeta oscuros sobre el núcleo.</> },
          { key: '5c', x: 10, y: 79, text: <>Neutrófilo en banda: núcleo en herradura.</> },
          { key: '6', x: 42, y: 88, text: <>Neutrófilo segmentado: núcleo con lóbulos.</> },
        ]}
      />
      <Callout kind="exam" title="Clave rápida para identificar un granulocito">
        <ol style={{ margin: 0 }}>
          <li>¿Nucléolos (3–5) y citoplasma azul sin gránulos? → mieloblasto.</li>
          <li>¿Núcleo excéntrico grande y gránulos primarios oscuros? → promielocito.</li>
          <li>¿Núcleo redondo u oval sin nucléolo y basofilia leve? → mielocito.</li>
          <li>¿Núcleo arriñonado? → metamielocito (clasifícalo por los gránulos).</li>
          <li>¿Herradura de grosor uniforme? → banda. ¿Lóbulos unidos por filamentos? → segmentado.</li>
        </ol>
      </Callout>
    </Lesson>
  )
}
