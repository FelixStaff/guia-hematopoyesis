import { displayNumOf } from '../../content/modules'
import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { CellIcon } from '../../components/diagrams/CellGlyph'
import { GranuleDynamics, GranuloBranches, GranuloKinetics, NucleusEvolution, PoolSimulator, VesselPools } from '../../components/diagrams/Granulo'
import { LeukogramPatterns, ToxicChange } from '../../components/diagrams/Leukogram'
import { NeutrophilKilling, RecruitmentCascade } from '../../components/diagrams/NeutroFunction'
import { DifferentialCount, MarrowGranuloShare } from '../../components/diagrams/GranuloHuman'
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
        'Describir la granulopoyesis humana como un sistema de compartimentos (pool mitótico, pool posmitótico o de reserva, sangre, tejidos), con sus cifras: ≈ 10¹¹ neutrófilos al día, 10–14 días en la MO, t½ en sangre de horas y una reserva medular unas 8–9 veces mayor que la sangre.',
        'Explicar cómo el G-CSF y el par CXCR4/CXCR2 controlan la salida de los neutrófilos de la MO, y distinguir factores de crecimiento tempranos y tardíos.',
        'Recorrer la cascada de reclutamiento del neutrófilo (selectinas, integrinas β2/ICAM-1, diapédesis, quimiotaxis) y sus mecanismos de muerte microbiana (fagocitosis con opsoninas, estallido respiratorio, degranulación y NETs).',
        'Describir las funciones básicas, los factores de crecimiento, los receptores y el contenido de los gránulos de eosinófilos y basófilos humanos.',
        'Leer la cuenta diferencial del adulto y explicar por qué el valor absoluto es más fiable que el porcentaje.',
        'En veterinaria (ampliación): interpretar los patrones básicos del leucograma veterinario (adrenalina, corticoides, desviación a la izquierda regenerativa y degenerativa, cambios tóxicos).',
      ]}
      summary={[
        <><b>Leucopoyesis</b> = granulopoyesis (neutrófilos, eosinófilos, basófilos) + agranulopoyesis (monocitos, linfocitos). Toda la línea granulocítica deriva de la <b>UFC-GM</b>.</>,
        <>Secuencia: <b>mieloblasto → promielocito → mielocito → metamielocito → banda → segmentado</b>. Mieloblasto y promielocito: alta actividad mitótica; mielocito: baja; del metamielocito en adelante: <b>no proliferan</b>.</>,
        <>Gránulos: el mieloblasto no tiene; el promielocito tiene <b>primarios</b>; los <b>específicos</b> definen el tipo y hacen del <b>metamielocito</b> la primera célula clasificable (neutrófilo: se tiñen débilmente; eosinófilo: colorantes ácidos; basófilo: colorantes básicos).</>,
        <>Núcleo: esférico → invaginado → <b>arriñonado</b> (metamielocito) → <b>herradura</b> (banda) → <b>lobulado</b>: neutrófilo 3–5 lóbulos; eosinófilo bilobulado; basófilo puede serlo (por eso su banda es difícil de reconocer).</>,
        <>En la sangre hay dos reservas casi iguales que intercambian células: <b>marginal</b> (pegada a la pared de capilares y vénulas) y <b>circulante</b> (centro del vaso). Permanecen <b>12–24 h</b> en sangre y luego actúan en el tejido conectivo de <b>horas a 2 semanas</b>.</>,
        <><b>Humano:</b> se producen ≈ <b>10¹¹ neutrófilos al día</b>; la mielopoyesis dura <b>≈ 12–14 días</b> (fase mitótica + fase posmitótica de 5–7 días); la MO guarda <b>8–9 veces</b> más neutrófilos que la sangre; t½ en sangre ≈ <b>7 h</b> (con otros métodos, hasta ≈ 19 h); marginal ≈ circulante. <b>G-CSF</b> y <b>CXCR2</b> los sacan de la MO; <b>CXCR4</b> los retiene.</>,
        <><b>Funciones del neutrófilo:</b> rodamiento (<b>selectinas</b>) → activación (IL-8) → adhesión firme (<b>integrinas β2–ICAM-1</b>) → <b>diapédesis</b> → <b>quimiotaxis</b> (IL-8, C5a, fMLP) → <b>fagocitosis</b> (opsoninas + receptores Fcγ y de complemento) → <b>estallido respiratorio</b> (NADPH oxidasa → O₂•⁻ → H₂O₂ → HOCl por la MPO), <b>degranulación</b> y <b>NETs</b>.</>,
        <><b>Eosinófilo</b>: IL-5; MBP, ECP, EPO y EDN; helmintos y alergia. <b>Basófilo</b>: IL-3; FcεRI; histamina. <b>Cuenta diferencial</b> del adulto: neutrófilos ≈ 59 %, linfocitos ≈ 34 %, monocitos ≈ 4 %, eosinófilos ≈ 3 %, basófilos ≤ 1 %; manda el valor <b>absoluto</b>.</>,
      ]}
    >
      <p>
        Los <T id="granulocito">granulocitos</T> son los <T id="leucocito">leucocitos</T> con gránulos específicos en el citoplasma. Su formación sigue una
        lógica muy parecida a la de la eritropoyesis (módulo {displayNumOf(6)}): una célula grande, inmadura y basófila se va achicando, su núcleo se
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
          <h4><T id="agranulopoyesis" /> (módulos {displayNumOf(8)} y {displayNumOf(9)})</h4>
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
      <Callout kind="key" title="En medicina: fase mitótica y fase posmitótica">
        Los cursos de hematología humana llaman a estos dos bloques <b>fase mitótica o proliferativa</b> (mieloblasto → promielocito → mielocito) y
        <b> fase posmitótica o de diferenciación</b> (metamielocito → banda → segmentado). Toda la mielopoyesis, del mieloblasto al neutrófilo que
        sale a la sangre, dura <b>≈ 12–14 días</b> según los apuntes del curso; la fase posmitótica sola tarda <b>5–7 días</b> en el humano
        <Cite id="dancey1976" also={['summers2010', 'overbeeke2022']} />. Las cifras de cada fase y el porcentaje de cada estadio en la MO están en la
        sección <a href="#cinetica">«La granulopoyesis humana en cifras»</a>.
      </Callout>

      <Sec id="morfometro" />
      <p>
        Recorre los estadios (rama neutrófila, la más abundante). Observa cómo la basofilia del citoplasma cae a medida que los
        ribosomas dejan paso a los gránulos, y cómo el núcleo pasa de redondo a arriñonado, a herradura y a lóbulos.
      </p>
      <Diagram title="Morfómetro granulocítico (rama neutrófila)" sub="Estadios de la Fig. 8. El capítulo no da tamaños en µm para este linaje: son valores humanos de un atlas de hematología.">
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
        su origen exacto se discute. El concepto es el mismo en humanos; los patrones del leucograma animal están más abajo, en el recuadro
        «En veterinaria».
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: heterófilos">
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
        <p style={{ marginTop: 0 }}>Resumen rápido; las funciones humanas se desarrollan en las dos secciones siguientes.</p>
        <ul style={{ margin: 0 }}>
          <li><b>Neutrófilo</b>: en el adulto humano es el leucocito más abundante de la sangre (≈ 50–70 %, apuntes del curso), como en la mayoría de los mamíferos domésticos. Es un fagocito «profesional»: ingiere y destruye microorganismos, sobre todo <b>bacterias</b> <Cite id="rosales2018" also={['msd-wbc']} />, y es la primera línea de la inflamación aguda (en los focos de infección bacteriana se acumula en grandes cantidades y es el componente celular principal del pus; el color verdoso-amarillento del pus se atribuye a la mieloperoxidasa).</li>
          <li><b>Eosinófilo</b>: defensa contra <b>parásitos</b> multicelulares (helmintos) y modulación de la inflamación, en parte degradando mediadores de los mastocitos <Cite id="msd-fisio" also={['msd-wbc']} />. Sus gránulos contienen proteínas muy básicas (catiónicas), como la proteína básica mayor, y por eso captan la eosina, que es ácida <Cite id="msd-eos" />. Matiz: en humanos, su toxicidad para los helmintos está demostrada in vitro, pero falta prueba directa in vivo <Cite id="msd-eos" />.</li>
          <li><b>Basófilo</b>: no es un fagocito verdadero; sus gránulos contienen <b>histamina</b>, <b>heparina</b> y otros mucopolisacáridos sulfatados (muy ácidos: de ahí la afinidad por los colorantes básicos) <Cite id="msd-fisio" also={['msd-wbc']} />. Participa en la hipersensibilidad y la inflamación, aunque su función se conoce poco; es el menos abundante. Se parece funcionalmente al <T id="mastocito" />, pero es otro tipo celular.</li>
        </ul>
      </Callout>

      <Sec id="funciones-neutrofilo" />
      <p>
        El neutrófilo maduro sale de la MO, circula unas horas y, si el tejido «pide ayuda», abandona el vaso. Ese paso no es una fuga pasiva:
        es una secuencia ordenada de interacciones entre moléculas del endotelio y del leucocito, la <b>cascada de reclutamiento</b>
        <Cite id="rosales2018" also={['janeway-extravasacion']} />. Es el mismo proceso que el curso llama <b>extravasación leucocitaria</b>
        (rodamiento, adhesión, diapédesis y quimiotaxis); aquí lo vemos desde el neutrófilo, y el contexto inmunitario general está en el módulo
        {' '}<Link to="/m/sistema-inmunitario">Sistema inmunitario: generalidades</Link>.
      </p>
      <Diagram title="La cascada de reclutamiento, paso a paso" sub="Esquema propio de una vénula poscapilar inflamada. Avanza por los pasos y prueba a quitar una pieza: cada transición necesita su par receptor–ligando." tag="Máquina de estados">
        <RecruitmentCascade />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Paso</th><th>En el endotelio</th><th>En el neutrófilo</th><th>Resultado</th></tr></thead>
          <tbody>
            <tr><td>0 · Alarma</td><td>Se activa por IL-1 y TNF-α de los macrófagos del tejido</td><td>—</td><td>El vaso «se marca» como zona de inflamación</td></tr>
            <tr><td>1 · Rodamiento</td><td><b><T id="selectina">Selectinas E y P</T></b></td><td>Ligandos glucídicos (sialil-Lewis X)</td><td>Uniones débiles y transitorias: la célula rueda</td></tr>
            <tr><td>2 · Activación</td><td>Quimiocinas en la superficie (<b>IL-8/CXCL8</b>)</td><td>Receptores de quimiocinas (CXCR2, entre otros)</td><td>Las integrinas pasan a alta afinidad</td></tr>
            <tr><td>3 · Adhesión firme</td><td><b><T id="icam-1">ICAM-1</T></b></td><td><b><T id="integrina">Integrinas β2</T></b>: LFA-1 (CD11a/CD18) y Mac-1 (CD11b/CD18)</td><td>Se detiene y repta</td></tr>
            <tr><td>4 · <T id="diapedesis">Diapédesis</T></td><td>Uniones entre células endoteliales</td><td>Integrinas y otras moléculas de adhesión</td><td>Cruza la pared (sobre todo entre células)</td></tr>
            <tr><td>5 · <T id="quimiotaxis">Quimiotaxis</T></td><td>—</td><td>Receptores para IL-8, <b>C5a</b> y <b>fMLP</b></td><td>Avanza por el gradiente hasta el foco</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: un protocolo con apretones de manos">
        Cada paso es un <i>handshake</i> distinto: primero un contacto barato y reversible (selectinas: como un <code>ping</code>), después una
        autenticación (las quimiocinas «firman» la petición y activan las integrinas) y solo entonces una conexión estable (integrina–ICAM-1). Este
        diseño evita falsos positivos: un neutrófilo no sale de cualquier vaso, sino solo de los que exhiben a la vez selectinas, quimiocinas e
        ICAM-1. (La falta congénita de integrinas β2 en humanos ilustra la guarda: los neutrófilos ruedan pero no pueden detenerse.)
      </Callout>

      <h3 id="fagocitosis">Fagocitosis y muerte microbiana</h3>
      <p>
        En el foco, el neutrófilo reconoce mejor a los microorganismos que están <b><T id="opsonizacion">opsonizados</T></b>, es decir, cubiertos por moléculas del
        huésped que funcionan como «etiquetas»: los anticuerpos <b>IgG</b> y los fragmentos del complemento <b>C3b/iC3b</b>. Los receptores
        correspondientes son los <b>receptores Fcγ</b> (el FcγRIIIb es exclusivo del neutrófilo) y los <b>receptores de complemento</b> CR1 y CR3
        (CR3 = Mac-1, la misma integrina de la adhesión y el receptor fagocítico de complemento más eficiente) <Cite id="uribe2020" />. La
        membrana rodea la partícula y forma un <b>fagosoma</b>, que se fusiona con los gránulos y madura a fagolisosoma <Cite id="uribe2020" />.
        Dentro, el microorganismo enfrenta dos armas a la vez:
      </p>
      <ul>
        <li><b><T id="estallido-respiratorio">Estallido respiratorio</T></b> (oxidativo): la <b>NADPH oxidasa</b> de la membrana del fagosoma toma electrones del NADPH y los pasa al
          O₂, que se convierte en <b>superóxido</b> (O₂•⁻); este se transforma rápidamente en <b>peróxido de hidrógeno</b> (H₂O₂), y la
          <b> <T id="mieloperoxidasa">mieloperoxidasa</T></b> (MPO) de los gránulos azurófilos oxida el cloruro con ese H₂O₂ y forma <b>ácido hipocloroso</b> (HOCl), el
          oxidante más potente del fagosoma <Cite id="parker2013" />. Se llama «estallido respiratorio» porque el consumo de O₂ se dispara, aunque
          no tiene nada que ver con la respiración mitocondrial.</li>
        <li><b>Degranulación</b>: los gránulos vierten su contenido (elastasa, defensinas, lactoferrina, MMP-9…) en el fagosoma o al exterior,
          con una jerarquía fija <Cite id="lacy2006" also={['cowland2016']} />.</li>
        <li><b><T id="net">NETs</T></b>: si el microorganismo es demasiado grande para fagocitarlo, el neutrófilo puede expulsar una red de cromatina decorada con
          proteínas de los gránulos <Cite id="rosales2018" also={['parker2013']} />.</li>
      </ul>
      <Diagram title="Cómo mata un neutrófilo" sub="Esquema propio. Tres pestañas: el pipeline oxidativo del fagosoma (apaga enzimas para ver qué falla), la liberación de los gránulos por umbrales y las trampas extracelulares." tag="Interactivo">
        <NeutrophilKilling />
      </Diagram>
      <Callout kind="concept" title="Bioquímica del estallido respiratorio en tres ecuaciones">
        <Tex block>{String.raw`\begin{aligned}
\text{NADPH} + 2\,\text{O}_2 &\xrightarrow{\text{NADPH oxidasa}} \text{NADP}^+ + \text{H}^+ + 2\,\text{O}_2^{\bullet-} \\
2\,\text{O}_2^{\bullet-} + 2\,\text{H}^+ &\xrightarrow{\text{dismutación}} \text{H}_2\text{O}_2 + \text{O}_2 \\
\text{H}_2\text{O}_2 + \text{Cl}^- &\xrightarrow{\text{MPO}} \text{HOCl} + \text{OH}^-
\end{aligned}`}</Tex>
        <p style={{ marginBottom: 0 }}>
          El NADPH que alimenta la oxidasa sale de la vía de las pentosas fosfato, la misma que en el eritrocito mantiene el glutatión reducido
          (módulo de fisiología del eritrocito). El superóxido no atraviesa membranas, pero el H₂O₂ sí <Cite id="parker2013" />. La falta
          hereditaria de la NADPH oxidasa (enfermedad granulomatosa crónica) muestra lo esencial de esta vía: infecciones bacterianas y
          fúngicas recurrentes.
        </p>
      </Callout>

      <Sec id="eos-baso" />
      <p>
        Eosinófilos y basófilos siguen la misma secuencia de estadios, pero responden a <b>factores tardíos distintos</b> y fabrican gránulos con
        otro contenido. En el humano son mucho menos abundantes que los neutrófilos.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Eosinófilo (humano)</th><th>Basófilo (humano)</th></tr></thead>
          <tbody>
            <tr><td>% de los leucocitos</td><td>≈ 1–4 % (≤ 5 %) <Cite id="mcbrien2017" /></td><td>&lt; 1 % <Cite id="shah2021" /></td></tr>
            <tr><td>Factor de crecimiento principal</td><td><b><T id="il5">IL-5</T></b> (el más específico; también IL-3 y GM-CSF). Su receptor (IL-5Rα) es exclusivo de la IL-5 <Cite id="mcbrien2017" /></td><td><b>IL-3</b> <Cite id="shah2021" /></td></tr>
            <tr><td>Receptores característicos</td><td>Receptor de IL-5; <b>CCR3</b>, que responde a las eotaxinas y lo guía a tejidos como el pulmón y el intestino <Cite id="mcbrien2017" /></td><td><b><T id="fcepsilonri">FcεRI</T></b>, el receptor de alta afinidad para la IgE <Cite id="shah2021" /></td></tr>
            <tr><td>Contenido de los gránulos</td><td>Núcleo cristaloide de <b>proteína básica mayor</b> (MBP); en la matriz, <b>proteína catiónica del eosinófilo</b> (ECP), <b>peroxidasa del eosinófilo</b> (EPO) y <b>neurotoxina derivada del eosinófilo</b> (EDN) <Cite id="mcbrien2017" /></td><td><b>Histamina</b> (≈ 1–2 pg por célula) y proteoglucanos (sobre todo condroitín sulfato) <Cite id="shah2021" /></td></tr>
            <tr><td>Al activarse liberan</td><td>Proteínas catiónicas tóxicas para membranas (la MBP es muy básica y rompe membranas) <Cite id="mcbrien2017" /></td><td>Histamina; además fabrican IL-4, IL-13 y leucotrieno C₄ cuando la IgE unida al FcεRI se entrecruza con el antígeno <Cite id="shah2021" /></td></tr>
            <tr><td>Funciones básicas</td><td>Defensa contra helmintos, reacciones alérgicas y modulación de la inflamación <Cite id="mcbrien2017" also={['msd-eos']} /></td><td>Reacciones alérgicas (hipersensibilidad inmediata) y respuestas contra parásitos <Cite id="shah2021" /></td></tr>
            <tr><td>Tiempo en sangre</td><td>t½ ≈ 18 h; residen sobre todo en los tejidos <Cite id="mcbrien2017" /></td><td>Vida de días <Cite id="shah2021" /></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: un detector armado con anticuerpos ajenos">
        El basófilo no fabrica IgE: la «toma prestada». Su FcεRI captura IgE circulantes producidas por las células plasmáticas, de modo que cada
        basófilo queda armado con muchos sensores de distinta especificidad. Cuando un antígeno une (entrecruza) dos IgE vecinas, se cierra el
        circuito y la célula degranula en segundos. Es una arquitectura de <i>plugins</i>: el hardware (receptor y gránulos) es fijo; la
        especificidad la carga el sistema adaptativo.
      </Callout>
      <Callout kind="warning" title="Ojo: «heparina» en los basófilos">
        El capítulo y muchos apuntes dicen que los gránulos del basófilo contienen histamina y <b>heparina</b>. En los basófilos humanos, el
        proteoglucano predominante descrito es el <b>condroitín sulfato</b>; la heparina es característica sobre todo del <T id="mastocito" />
        <Cite id="shah2021" />. Para el examen, «histamina y heparina» es la respuesta esperada; conviene saber el matiz. Otra diferencia útil:
        el basófilo madura en la MO y circula; el mastocito termina de madurar en los tejidos y vive semanas a meses <Cite id="shah2021" />.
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
      <Callout kind="extra" title="Dato extra: las reservas en el humano">
        <ul style={{ margin: 0 }}>
          <li><b>Marginal : circulante.</b> En adultos sanos, el pool granulocítico de la sangre es de ≈ <b>0,65 × 10⁹ células/kg</b>, con un
            <b> 49 % circulante</b> y un <b>51 % marginado</b>: prácticamente el 1:1 del capítulo <Cite id="summers2010" />. Los marginados no
            están solo en la pared de cualquier vénula: se concentran en lechos con tránsito lento, como los del pulmón, el hígado, el bazo y la
            propia MO <Cite id="summers2010" />.</li>
          <li><b>Tiempo en sangre.</b> El capítulo da 12–24 h. En el humano, la cifra clásica (neutrófilos marcados con DFP radiactivo) es una
            vida media de <b>≈ 7 h</b> (6–8 h) <Cite id="summers2010" />; con glucosa deuterada se obtienen ≈ <b>19 h</b> <Cite id="lahoz2016" />.
            Las cifras dependen del método de marcaje y de si se informa la vida media o el tiempo medio (ver el simulador y el recuadro
            «Ojo» de la sección siguiente).</li>
          <li><b>En los tejidos</b> actúan y mueren por apoptosis (el capítulo: de horas a dos semanas); la inflamación puede prolongar su vida.</li>
        </ul>
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: proporciones y tiempos por especie">
        <ul style={{ margin: 0 }}>
          <li><b>Marginal : circulante.</b> En la mayoría de las especies es ≈ <b>1:1</b> (en el perro, entre 0,7 y 1,3). En el <b>gato</b> la reserva marginal es mayor: hasta <b>2–3:1</b> <Cite id="eclinpath-neutro" also={['eclinpath-wbc', 'msd-fisio']} />.</li>
          <li><b>Tiempo en sangre.</b> Vida media de <b>≈ 5–7 h en el perro</b> y unas <b>10–11 h en el caballo</b> <Cite id="eclinpath-neutro" also={['deubelbeiss1975']} />. Otros textos resumen «unas 8 h» <Cite id="msd-fisio" /> o «menos de un día (5–15 h)» <Cite id="eclinpath-wbc" />.</li>
          <li>La inflamación puede prolongar su vida tanto en la sangre como en los tejidos <Cite id="eclinpath-neutro" />.</li>
        </ul>
      </Callout>
      <Callout kind="extra" title="Dato extra: demarginación">
        La adrenalina (estrés agudo, ejercicio intenso) produce <T id="demarginacion">demarginación</T>: los neutrófilos marginales se
        despegan y pasan a la reserva circulante. Como en el humano casi la mitad de los neutrófilos de la sangre está marginada
        <Cite id="summers2010" />, el recuento puede subir mucho en minutos <b>sin que se haya producido ni una célula nueva</b>. Los
        corticoides también aumentan el recuento de neutrófilos, por otro mecanismo: más liberación desde la reserva medular, menos marginación
        y menos salida a los tejidos <Cite id="usask-cinetica" also={['msd-fisio']} />.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: la demarginación en gatos y caballos">
        Por miedo, excitación o manipulación del animal, el recuento total de leucocitos puede <b>duplicarse en minutos</b>
        <Cite id="msd-leucograma" />. Es muy frecuente en <b>gatos</b> (en los que, además, suben mucho los linfocitos) y en <b>caballos
        jóvenes</b> <Cite id="eclinpath-patrones" />.
      </Callout>
      <Callout kind="analogy" title="Analogía: un muestreo sesgado de un sistema con estado oculto">
        Un análisis de sangre extrae una muestra del <b>centro</b> del flujo, así que solo «ve» la reserva circulante <Tex>C</Tex>. La reserva
        marginal <Tex>M</Tex>, la reserva medular y las células en los tejidos son <b>variables latentes</b>. Un cambio en el recuento puede
        deberse a un cambio de producción (algo real) o a un simple cambio de <b>partición</b> entre <Tex>C</Tex> y <Tex>M</Tex> (un artefacto
        de observación). Es el clásico problema de inferir el estado de un sistema a partir de un sensor que mide una sola componente.
      </Callout>

      <Sec id="cinetica" />
      <p>
        El capítulo describe la secuencia de estadios y las dos reservas de la sangre. La fisiología une ambas cosas en un modelo de
        <b> compartimentos</b>, que es la clave para entender un análisis de sangre. En el humano adulto <Cite id="dancey1976" also={['summers2010', 'overbeeke2022']} />:
      </p>
      <ol>
        <li><b>Pool mitótico</b> o de proliferación (mieloblasto → promielocito → mielocito): las células se dividen y amplifican su número. En la MO humana hay ≈ <b>2,1 × 10⁹ células/kg</b> en este pool (promielocitos + mielocitos) <Cite id="dancey1976" />.</li>
        <li><b>Pool posmitótico</b>, de maduración y almacenamiento (metamielocito → banda → segmentado): ya no hay divisiones; las células maduran y quedan <b>almacenadas</b> en la MO como reserva. Contiene ≈ <b>5,6 × 10⁹ células/kg</b> y su tránsito dura <b>≈ 5–7 días</b> (6,6 días medidos con timidina tritiada; 4–6 o 5–6 días en revisiones posteriores; ≈ 5,8 días con glucosa deuterada) <Cite id="dancey1976" also={['summers2010', 'overbeeke2022', 'lahoz2016']} />.</li>
        <li><b>Sangre</b> (reservas circulante y marginal, ≈ 0,65 × 10⁹ células/kg) y, por último, <b>tejidos</b> <Cite id="summers2010" />.</li>
      </ol>
      <p>
        <b>Producción diaria:</b> ≈ 0,85–1,7 × 10⁹ neutrófilos/kg/día según el método <Cite id="dancey1976" also={['summers2010']} />, es
        decir, <b>del orden de 10¹¹ neutrófilos al día</b> en un adulto (5–10 × 10¹⁰ según Summers; «≈ 10¹¹» o «más de 10¹¹» en otras
        revisiones) <Cite id="summers2010" also={['overbeeke2022', 'rosales2018']} />. Para comparar: unos 1–2 millones de neutrófilos por segundo.
        La MO guarda <b>5–10 veces</b> más neutrófilos que toda la sangre <Cite id="overbeeke2022" />; Summers estima la reserva en ≈ 6 × 10¹¹
        células <Cite id="summers2010" />. Cuando la demanda aumenta, el tránsito por la MO puede acortarse <Cite id="usask-toxico" />.
      </p>
      <Diagram title="La granulopoyesis humana como cinta transportadora" sub="Esquema propio. Arriba: los compartimentos y sus tiempos. Abajo: tamaño de la reserva medular frente a la sangre en el humano." tag="Esquema">
        <GranuloKinetics />
      </Diagram>
      <h3 id="mielograma">¿Cuánto de la médula es granulopoyesis?</h3>
      <p>
        En un aspirado de MO normal, la línea granulocítica es la más abundante: alrededor de la <b>mitad</b> de las células nucleadas (49,9 %
        de media en 236 donantes sanos; intervalo de referencia del 95 %, 35–66 %), con una relación mieloide:eritroide ≈ 1,8
        <Cite id="parmentier2020" />. Los apuntes del curso dan un porcentaje orientativo para cada estadio; el gráfico los compara con ese estudio:
      </p>
      <Diagram title="Porcentaje de cada estadio granulocítico en la MO del adulto" sub="Fase mitótica frente a posmitótica. Barras naranjas: apuntes del curso. Barras azules: media de 236 donantes sanos (Parmentier et al., 2020)." tag="Datos humanos">
        <MarrowGranuloShare />
      </Diagram>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente (porcentajes en la MO)">
        <p>
          Los apuntes del curso redondean: mieloblasto ≈ 0,5 %, promielocito ≈ 5 %, mielocito ≈ 12 %, metamielocito + banda ≈ 22 % y segmentado
          ≈ 20 %. Los donantes sanos del estudio de 2020 dan 1,6; 1,3; 13,7; 20,2 y 9,8 %, y los intervalos de referencia son muy amplios (por
          ejemplo, promielocitos 0–5,5 % y segmentados 2,5–19,7 %) <Cite id="parmentier2020" />. Las tablas clásicas tampoco coinciden entre sí:
          los promielocitos van de ≈ 3 % (Wintrobe) a ≈ 8 % (Bain), según el mismo artículo.
        </p>
        <p style={{ marginBottom: 0 }}>
          Lo que sí coincide en todas: hay <b>pocos mieloblastos</b>, el <b>mielocito</b> es el estadio mitótico más numeroso (ahí se amplifica la
          producción) y la <b>fase posmitótica</b> (metamielocitos, bandas y segmentados) es mayor que la mitótica. Para el examen, usa las cifras
          del curso.
        </p>
      </Callout>
      <Callout kind="warning" title="Ojo: ¿cuánto vive un neutrófilo? Cifras que varían según la fuente">
        <ul style={{ margin: 0 }}>
          <li><b>Apuntes del curso:</b> el segmentado permanece <b>8–12 h en sangre</b> (en otra tabla, «menos de 12 h») y <b>hasta 48 h (1–2 días) en el tejido</b>.</li>
          <li><b>Capítulo (veterinario):</b> 12–24 h en sangre y de horas a 2 semanas en el tejido.</li>
          <li><b>Literatura humana:</b> t½ en sangre de <b>6–8 h (≈ 7 h)</b> con DFP radiactivo <Cite id="summers2010" />. Un estudio con agua
            pesada (Pillay, 2010) propuso una vida de <b>5,4 días</b>, pero el reanálisis con glucosa deuterada da una t½ de ≈ <b>19 h</b> y atribuye la
            cifra larga a un supuesto del modelo <Cite id="lahoz2016" also={['overbeeke2022']} />. Las estimaciones publicadas van, por tanto, de
            7–9 h a 5,4 días <Cite id="overbeeke2022" />.</li>
        </ul>
        <p style={{ margin: '8px 0 0' }}>
          No se contradicen tanto como parece: «vida media» (t½) y «tiempo medio» no son lo mismo (ver el simulador), cada método de marcaje
          tiene sus sesgos y la inflamación alarga la vida del neutrófilo. Para el examen: <b>horas en sangre (&lt; 12 h) y 1–2 días en el tejido</b>.
        </p>
      </Callout>
      <Callout kind="analogy" title="Analogía: un búfer con la ley de Little">
        <p>
          La reserva posmitótica funciona como un <b>búfer</b> entre un productor lento (la proliferación tarda días en acelerarse) y un
          consumidor que puede cambiar en horas (la inflamación). Para un sistema estable vale la <b>ley de Little</b> de la teoría de
          colas: <Tex>{String.raw`L = \lambda\,W`}</Tex> (elementos en el sistema = flujo × tiempo de permanencia).
        </p>
        <p>
          Con los datos humanos <Cite id="dancey1976" />: pool posmitótico <Tex>{String.raw`L \approx 5{,}59\times10^{9}`}</Tex>/kg y tránsito
          <Tex>{String.raw`W \approx 6{,}6`}</Tex> días, de modo que <Tex>{String.raw`\lambda = L/W \approx 0{,}85\times10^{9}`}</Tex> células/kg/día
          (así calcularon los autores la producción). Es decir, la MO guarda <b>casi una semana de producción</b>.
        </p>
        <p style={{ marginBottom: 0 }}>
          Ahora apliquemos la misma ley a la sangre, con <Tex>{String.raw`L_{\text{sangre}} \approx 0{,}65\times10^{9}`}</Tex>/kg <Cite id="summers2010" />:
          <Tex>{String.raw`\;W_{\text{sangre}} = 0{,}65/0{,}85 \approx 0{,}76`}</Tex> días ≈ 18 h de tiempo medio, que corresponde a una t½ de
          <Tex>{String.raw`\;18 \times \ln 2 \approx 13`}</Tex> h: entre las 7 h del DFP y las 19 h de la glucosa deuterada. Que los números de estudios
          distintos no «cierren» exactamente con la ley de Little es justamente lo que alimentó el debate sobre la vida del neutrófilo (cálculo
          propio a partir de los artículos citados).
        </p>
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: compartimentos, tiempos y reservas por especie">
        <p>
          En la mayoría de los animales domésticos, el pool mitótico dura unos <b>3 días</b> y el posmitótico otros <b>≈ 3 días</b>; en total,
          un neutrófilo tarda <b>unos 6 días</b> en producirse en perros, gatos y terneros <Cite id="usask-cinetica" also={['eclinpath-neutro']} />:
          la mitad que en el humano. En el perro, el tránsito posmitótico se midió en <b>82 h</b> (≈ 3,4 días), con una producción de
          <Tex>{String.raw`\;1{,}65\times10^{9}`}</Tex>/kg/día, un pool posmitótico de 5,61 × 10⁹/kg y una sangre con ≈ 0,67 × 10⁹/kg: la reserva medular
          es <b>unas 8 veces</b> mayor que la sangre, igual que en el humano <Cite id="deubelbeiss1975" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          Perros y gatos tienen una reserva medular grande, así que en una inflamación aguda suelen mostrar <b>neutrofilia</b>. Los
          <b> rumiantes</b> (bovinos) tienen una reserva mucho menor: en la inflamación aguda (mastitis, metritis) es habitual una
          <b> neutropenia</b> marcada con desviación a la izquierda <Cite id="eclinpath-patrones" also={['eclinpath-wbc', 'msd-leucograma']} />. La
          respuesta sostenida depende de aumentar la producción (hiperplasia mieloide), que tarda <b>unos 3–4 días</b> <Cite id="eclinpath-izq" />.
        </p>
      </Callout>

      <Sec id="regulacion-salida" />
      <p>
        La granulopoyesis se regula en dos niveles: <b>cuántas</b> células se fabrican (factores de crecimiento sobre los progenitores) y
        <b> cuándo salen</b> de la MO (señales de retención y de liberación). Los factores se estudian en detalle en el módulo
        {' '}<Link to="/m/regulacion">Regulación: citocinas y factores de crecimiento</Link>; aquí va la versión breve que pide el curso.
      </p>
      <div className="grid-2">
        <div className="card">
          <h4>Factores tempranos (multilinaje)</h4>
          <p className="small">Actúan sobre varios linajes y amplifican los progenitores mieloides comunes (CMP y GMP); por sí solos hacen poco:
            <b> FLT3L, SCF, IL-3, GM-CSF, IL-6, IL-11 y TPO</b>.</p>
        </div>
        <div className="card">
          <h4>Factores tardíos (específicos de linaje)</h4>
          <p className="small"><b>G-CSF</b> → neutrófilos · <b>M-CSF</b> → monocitos/macrófagos · <b>IL-5</b> → eosinófilos · <b>IL-3</b> → basófilos ·
            <b> SCF</b> → mastocitos.</p>
        </div>
      </div>
      <Callout kind="concept" title="Quién da la orden en una infección">
        <ol style={{ margin: 0 }}>
          <li>Los <b>macrófagos</b> del tejido (y los propios neutrófilos, a través de sus receptores tipo Toll) detectan al microorganismo y liberan
            <b> IL-1</b> y <b>TNF-α</b>.</li>
          <li>Esas citocinas estimulan al <b>endotelio</b> y a los <b>fibroblastos</b>, que producen <b>G-CSF, GM-CSF y M-CSF</b>.</li>
          <li>El G-CSF actúa a distancia, como una hormona: acelera la producción de neutrófilos en la MO y moviliza la reserva.</li>
        </ol>
        <p style={{ margin: '8px 0 0' }}>Es un lazo de realimentación negativa: más infección → más señal → más neutrófilos → menos infección.</p>
      </Callout>
      <h3 id="salida-mo">La salida de la MO: un tira y afloja entre CXCR4 y CXCR2</h3>
      <p>
        Los neutrófilos maduros no salen solos: dos receptores de quimiocinas tiran en sentidos opuestos <Cite id="eash2010" also={['overbeeke2022']} />:
      </p>
      <ul>
        <li><b><T id="cxcr4">CXCR4</T></b>, cuyo ligando es la quimiocina <T id="cxcl12">CXCL12</T> (SDF-1) que fabrica el estroma medular, los <b>retiene</b> en la MO.</li>
        <li><b><T id="cxcr2">CXCR2</T></b>, que responde a quimiocinas como CXCL1 y CXCL2 que expresa el endotelio medular, los <b>libera</b> hacia la sangre.</li>
        <li>El <b>G-CSF</b> inclina la balanza hacia la salida: en el ratón aumenta la expresión de ligandos de CXCR2 y, sin CXCR2, el G-CSF casi no
          moviliza neutrófilos. Si faltan los dos receptores, los neutrófilos salen de forma constitutiva: CXCR4 es el freno dominante <Cite id="eash2010" />.</li>
      </ul>
      <Callout kind="analogy" title="Analogía: un mutex con dos señales opuestas">
        La salida funciona como <code>release = señal(CXCR2) − freno(CXCR4) &gt; umbral</code>. El G-CSF sube el primer término y baja el segundo.
        Por eso un fármaco que bloquea CXCR4 aumenta los neutrófilos circulantes en horas, sin producir ni una célula nueva: abre el freno de una
        reserva que ya existía. Los datos mecanísticos son sobre todo de ratón; el G-CSF es importante, pero no imprescindible (los ratones sin
        G-CSF siguen fabricando neutrófilos) <Cite id="overbeeke2022" />.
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
      <Tex block>{String.raw`\frac{M^*}{C^*} = \frac{k_{cm}}{k_{mc} + k_{out}} = \rho \qquad (\rho \approx 1 \text{ en el humano y el perro};\ \rho = 3 \text{ en el gato})`}</Tex>
      <p>
        Cuidado con dos medidas de tiempo que se confunden a menudo. Si la salida es exponencial con tasa <Tex>{'k_{out}'}</Tex>, la
        <b> vida media</b> (tiempo hasta que queda la mitad de una cohorte marcada) y el <b>tiempo medio de permanencia</b> son distintos:
      </p>
      <Tex block>{String.raw`t_{1/2} = \frac{\ln 2}{k_{out}} = 7\ \text{h (humano)} \quad\Longrightarrow\quad \bar t = \frac{1}{k_{out}} = \frac{t_{1/2}}{\ln 2} \approx 10\ \text{h}`}</Tex>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Parámetro</th><th>Humano (por defecto)</th><th>Otras especies</th><th>De dónde sale</th></tr></thead>
          <tbody>
            <tr><td><Tex>{'k_{out}'}</Tex></td><td>ln 2 / 7 h</td><td>ln 2 / 6,7 h</td><td>Humano: t½ 6–8 h <Cite id="summers2010" />. Perro: <Cite id="deubelbeiss1975" /></td></tr>
            <tr><td><Tex>r</Tex></td><td>1 / 132 h (5,5 días)</td><td>1 / 82 h (perro y gato)</td><td>Humano: tránsito posmitótico de 4–7 días <Cite id="summers2010" also={['overbeeke2022', 'dancey1976']} />. Perro: <Cite id="deubelbeiss1975" />; para el gato se supone igual</td></tr>
            <tr><td><Tex>{String.raw`\rho = M^*/C^*`}</Tex></td><td>1 (51:49)</td><td>1 (perro, bovino) · 3 (gato)</td><td>Humano: <Cite id="summers2010" />. eClinPath: perro 0,7–1,3 y gato 2–3:1 <Cite id="eclinpath-neutro" /></td></tr>
            <tr><td><Tex>{String.raw`B^*/(C^*+M^*)`}</Tex></td><td>≈ 13</td><td>≈ 8,5 (perro, gato) · ≈ 1,7 (bovino)</td><td>Se deduce de los anteriores. En el humano, el dato medido directamente ronda 8–9 (ver la ley de Little: las cifras de distintos estudios no cierran del todo). Bovino: «reserva pequeña» <Cite id="eclinpath-patrones" />; el factor 0,2 es <b>ilustrativo</b></td></tr>
            <tr><td><Tex>{'k_d'}</Tex></td><td colSpan={2}>1 / 24 h</td><td>Ilustrativo (apuntes del curso: 1–2 días en el tejido; el capítulo: de horas a 2 semanas)</td></tr>
            <tr><td>Intensidad de los estímulos</td><td colSpan={2}>×2, ×3, ×6…</td><td>Ilustrativa: busca reproducir el sentido y la escala temporal de los cambios descritos en las fuentes, no sus valores exactos</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Integración numérica de Euler: <Tex>{String.raw`x_{n+1} = x_n + f(x_n)\,\Delta t`}</Tex> con <Tex>{String.raw`\Delta t = 0{,}02`}</Tex> h.
        Simplificación importante: el modelo trata la reserva medular como un depósito bien mezclado (salida exponencial), cuando en
        realidad se parece más a una cinta transportadora (las células salen aproximadamente en orden de llegada). Nota: el capítulo da
        12–24 h en sangre; el simulador usa la t½ medida con DFP (7 h en el humano, 6,7 h en el perro).
      </p>
      <Diagram title="Simulador de compartimentos de granulocitos" sub="Elige la especie, activa los escenarios y compara la curva roja (lo que mediría un análisis de sangre) con lo que ocurre en el resto del sistema." tag="Modelo ODE">
        <PoolSimulator />
      </Diagram>
      <Callout kind="key" title="Qué deberías observar">
        <ul style={{ margin: 0 }}>
          <li><b>Adrenalina</b>: <Tex>C</Tex> sube con rapidez y <Tex>M</Tex> baja en la misma medida; la reserva medular ni se entera. El recuento sube, pero el total de la sangre <Tex>C+M</Tex> no cambia. Compara <b>humano y gato</b>: con <Tex>{String.raw`\rho = 3`}</Tex> hay más células «escondidas» en la pared y el salto relativo es mayor.</li>
          <li><b>Infección en el humano</b>: con una reserva grande (casi una semana de producción), la MO libera neutrófilos y el recuento <b>sube</b> en horas; la reserva baja y se repone en los días siguientes, cuando la producción (estimulada por el G-CSF) se pone al día.</li>
          <li><b>Corticoides</b>: el recuento sube durante horas (más salida de la MO, menos marginación, menos salida a los tejidos) y la reserva medular baja un poco; al retirarse el estímulo, el modelo muestra un pequeño rebote por debajo del basal mientras la reserva se repone.</li>
          <li><b>Infección en el perro</b>: la MO vacía parte de su reserva y el recuento <b>sube</b> (neutrofilia); luego, al aumentar la producción, se mantiene alto. <b>Infección en el bovino</b>: con una reserva pequeña, el consumo supera a la liberación y el recuento <b>baja</b> (neutropenia) durante el primer día y medio, hasta que la producción se pone al día. El recuento sanguíneo es el <b>resultado neto</b> de flujos que entran y salen.</li>
        </ul>
      </Callout>

      <Sec id="cuenta-diferencial" />
      <p>
        La <b><T id="cuenta-diferencial">cuenta diferencial</T></b> (o fórmula leucocitaria) es la parte de la <b>biometría hemática</b> (BH, el hemograma) que informa, para
        cada uno de los cinco tipos principales de leucocitos, su <b>porcentaje</b> y su <b>recuento absoluto</b>. Se hace en sangre total con
        anticoagulante <b>EDTA</b>. Los valores de referencia del adulto que usan los apuntes del curso son estos (varían según el analizador y el
        laboratorio); el detalle del hemograma está en el módulo <Link to="/m/hemograma">Valores e índices del hemograma humano</Link>.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Población (adulto)</th><th>Media (× 10³/µL)</th><th>Rango (× 10³/µL)</th><th>% medio</th></tr></thead>
          <tbody>
            <tr><td>Leucocitos totales</td><td className="num">7,4</td><td>4,5–11,0</td><td className="num">100</td></tr>
            <tr><td>Neutrófilos</td><td className="num">4,4</td><td>1,8–7,7</td><td className="num">59</td></tr>
            <tr><td>Linfocitos</td><td className="num">2,5</td><td>1,0–4,8</td><td className="num">34</td></tr>
            <tr><td>Monocitos</td><td className="num">0,3</td><td>—</td><td className="num">4</td></tr>
            <tr><td>Eosinófilos</td><td className="num">0,2</td><td>—</td><td className="num">3</td></tr>
            <tr><td>Basófilos</td><td className="num">—</td><td>0,003–0,1 (3–100/mm³)</td><td className="num">0–1</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Valores de los apuntes del curso. Como contraste, StatPearls da un recuento absoluto de neutrófilos típico del adulto de ≈ 2500–7000/µL
        <Cite id="statpearls-neutrofilia" />: los intervalos cambian según la población de referencia y el método.
      </p>
      <h3 id="absoluto">Por qué manda el valor absoluto</h3>
      <p>
        El recuento absoluto se obtiene multiplicando el total de leucocitos por el porcentaje de cada tipo. Parece información redundante,
        pero no lo es: los porcentajes están obligados a sumar 100, así que <b>un cambio en un solo tipo celular mueve todos los porcentajes</b>.
        Prueba los escenarios:
      </p>
      <Diagram title="Cuenta diferencial: absoluto frente a porcentaje" sub="Mueve los recuentos absolutos y mira cómo cambian los porcentajes de los demás tipos, aunque no hayan cambiado." tag="Interactivo">
        <DifferentialCount />
      </Diagram>
      <Callout kind="analogy" title="Analogía: datos composicionales">
        Para un matemático, los porcentajes viven en un <b>símplex</b>: el vector (neutrófilos, linfocitos, monocitos, eosinófilos, basófilos)
        normalizado a suma 1 pierde un grado de libertad, y la covarianza entre componentes queda sesgada hacia lo negativo (si uno sube, otro
        tiene que bajar). El valor absoluto devuelve la información de escala que la normalización tiró. Por eso los apuntes insisten: el
        absoluto es el dato <b>más confiable</b>.
      </Callout>
      <h3 id="variantes">Qué eleva cada tipo (orientación fisiológica)</h3>
      <p>
        Los apuntes del curso resumen, como orientación, qué situaciones suelen elevar cada población. Encaja con lo que hace cada célula:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Tipo</th><th>Suele elevarse en…</th><th>Por qué tiene sentido</th></tr></thead>
          <tbody>
            <tr><td>Neutrófilos</td><td>Infecciones bacterianas agudas, estrés físico intenso, traumatismos</td><td>Fagocito de primera línea; la reserva medular y la demarginación responden en horas</td></tr>
            <tr><td>Eosinófilos</td><td>Reacciones alérgicas, parasitosis (helmintos)</td><td>IL-5 de los linfocitos T colaboradores tipo 2; gránulos tóxicos para helmintos</td></tr>
            <tr><td>Basófilos</td><td>Procesos inflamatorios, alérgicos o hematológicos (raro)</td><td>FcεRI e histamina</td></tr>
            <tr><td>Monocitos</td><td>Infecciones crónicas (p. ej., tuberculosis), enfermedades autoinmunes</td><td>Precursores de macrófagos, protagonistas de la inflamación crónica (módulo {displayNumOf(8)})</td></tr>
            <tr><td>Linfocitos</td><td>Infecciones virales, procesos crónicos</td><td>Respuesta adaptativa (módulo {displayNumOf(9)})</td></tr>
          </tbody>
        </table>
      </div>

      <Sec id="leucograma" />
      <p>
        En patología clínica veterinaria, la cuenta diferencial se llama <T id="leucograma" /> y se interpreta con patrones propios de cada especie.
        Se conserva aquí como ampliación del capítulo original.
      </p>
      <Callout kind="veterinaria" title="En veterinaria: patrones del leucograma">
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
