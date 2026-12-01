import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { ImmuneCellGallery, PatternDetector } from '../../components/diagrams/ImmuneCells'
import { HumanLymphoidMap, LymphNodeDiagram, SpleenDiagram } from '../../components/diagrams/LymphoidOrgans'
import { ComplementCascade, ExtravasationDiagram } from '../../components/diagrams/InnateImmunity'
import { AntibodyExplorer, BCellActivation, ClonalSelectionSim, MhcPathways } from '../../components/diagrams/AdaptiveImmunity'

export default function M19() {
  return (
    <Lesson
      num={19}
      objectives={[
        'Enumerar las cuatro funciones del sistema inmunitario (infecciones, inmunovigilancia tumoral, rechazo de injertos y daño por inflamación) y dar un ejemplo de cada una.',
        'Clasificar las células inmunitarias en fagocitos, granulocitos y mastocitos, APC y linfocitos, y decir qué hace cada una.',
        'Distinguir órganos linfoides primarios (MO y timo: producción y tolerancia central) y secundarios (ganglios, bazo y MALT: encuentro con el antígeno).',
        'Describir la histología funcional del ganglio linfático y del bazo, y seguir el recorrido de la linfa, de los linfocitos y de un eritrocito viejo.',
        'Explicar la inmunidad innata: barreras, PAMP/MAMP/DAMP y PRR, complemento, citocinas, proteínas de fase aguda, inflamación y fiebre.',
        'Describir los pasos de la extravasación leucocitaria con sus moléculas (selectinas, quimiocinas, integrinas, PECAM-1).',
        'Explicar la selección y expansión clonal, la memoria y la diferencia entre las respuestas primaria y secundaria.',
        'Relacionar estructura y función de las cinco clases de inmunoglobulinas, y comparar las vías de presentación por MHC I (→ CD8⁺) y MHC II (→ CD4⁺).',
      ]}
      summary={[
        <>Funciones: <b>defensa contra infecciones</b>, <b>inmunovigilancia tumoral</b> (NK, T CD8⁺), <b>rechazo de injertos</b> (HLA ajeno) y, cuando se descontrola, <b>daño por inflamación</b> (alergia, autoinmunidad).</>,
        <>Células: <b>fagocitos</b> (neutrófilos, monocitos/macrófagos), <b>granulocitos y mastocitos</b> (eosinófilos, basófilos, mastocitos), <b>APC</b> (dendríticas, macrófagos, linfocitos B) y <b>linfocitos</b> (T CD4⁺ y CD8⁺, B, NK). La dendrítica es el puente entre innata y adaptativa.</>,
        <>Órganos <b>primarios</b>: MO (B) y timo (T), donde se producen los linfocitos y se impone la <b>tolerancia central</b>. <b>Secundarios</b>: ganglios (filtran la linfa), bazo (filtra la sangre) y MALT (amígdalas, placas de Peyer), donde el antígeno encuentra a su linfocito.</>,
        <><b>Ganglio</b>: aferentes → seno subcapsular → corteza (<b>folículos B</b>, centros germinales) → <b>paracorteza</b> (T, <b>HEV</b>) → médula (plasmáticas) → eferente. <b>Bazo</b>: pulpa roja (cordones y sinusoides: retira eritrocitos viejos) y pulpa blanca (<b>PALS</b> = T, folículos = B), con la <b>zona marginal</b> frente a las bacterias encapsuladas.</>,
        <><b>Innata</b>: rápida, inespecífica (reconoce <b>patrones</b>: PAMP, MAMP, DAMP con <b>PRR</b> como TLR, NLR, RLR y lectinas) y sin memoria clásica. Primera línea: barreras físicas, químicas y biológicas; segunda: células, <b>complemento</b> (3 vías → C3 → opsonización, anafilotoxinas, MAC), citocinas e IFN, <b>PCR</b> y fase aguda, fiebre e inflamación.</>,
        <><b>Extravasación</b>: rodamiento (selectinas) → activación (quimiocinas) → adhesión firme (LFA-1/ICAM-1) → diapédesis (PECAM-1) → quimiotaxis (C5a, IL-8).</>,
        <><b>Adaptativa</b>: específica, diversa, con <b>selección y expansión clonal</b>, <b>memoria</b> (respuesta secundaria más rápida, mayor y de IgG) y <b>tolerancia</b>. Humoral: anticuerpos que neutralizan, opsonizan y activan el complemento (IgM primero; IgG la más abundante; IgA en mucosas; IgE en mastocitos; IgD en el BCR).</>,
        <>Celular: <b>MHC I</b> presenta péptidos <b>endógenos</b> (proteasoma → TAP → RE) a los <b>T CD8⁺</b>, que matan con perforinas y granzimas; <b>MHC II</b> presenta péptidos <b>exógenos</b> (endosoma) a los <b>T CD4⁺</b>, que ayudan con citocinas a los B y a los macrófagos. El B se activa con su BCR + ayuda T y hace <b>cambio de clase</b> en el centro germinal.</>,
      ]}
    >
      <p>
        Este módulo cambia de escala: ya no se trata de cómo se <i>fabrican</i> los leucocitos (lo vimos en{' '}
        <Link to="/m/granulopoyesis">granulopoyesis</Link>, <Link to="/m/monocitopoyesis">monocitopoyesis</Link> y{' '}
        <Link to="/m/linfopoyesis">linfopoyesis</Link>), sino de <b>qué hacen juntos</b> una vez formados. Es una introducción de ciencias
        básicas al sistema inmunitario, con la profundidad del primer contacto en Medicina, sin entrar en la inmunopatología.
      </p>

      <Sec id="funciones" />
      <p>
        El sistema inmunitario es el conjunto de células, tejidos y moléculas que distingue lo <b>propio</b> de lo <b>ajeno</b> y lo
        <b> inofensivo</b> de lo <b>peligroso</b>, y responde en consecuencia. <Cite id="sp-respuesta" /> Sus funciones fisiológicas son cuatro:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Función</th><th>Qué hace</th><th>Protagonistas principales</th></tr></thead>
          <tbody>
            <tr><td><b>Defensa contra infecciones</b></td><td>Elimina virus, bacterias, hongos y parásitos.</td><td>Todo el sistema: barreras, fagocitos, complemento, linfocitos</td></tr>
            <tr><td><b>Inmunovigilancia tumoral</b></td><td>Reconoce y destruye células propias transformadas (antígenos mutados, pérdida de MHC I, señales de estrés).</td><td>NK y T CD8⁺ citotóxicos</td></tr>
            <tr><td><b>Rechazo de injertos</b></td><td>Reconoce como ajenas las moléculas HLA (MHC) de otra persona: base del rechazo de trasplantes y de la compatibilidad HLA.</td><td>Linfocitos T (y anticuerpos)</td></tr>
            <tr><td><b>Daño por inflamación</b></td><td>La misma maquinaria, mal dirigida o descontrolada, lesiona los tejidos propios: alergias, autoinmunidad, inflamación crónica.</td><td>Cualquier componente</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="key" title="La idea que lo organiza todo">
        La defensa se reparte en dos sistemas que cooperan: la <T id="inmunidad-innata" /> (presente antes de la infección, rápida,
        reconoce patrones generales) y la <T id="inmunidad-adaptativa" /> (se induce, tarda días, reconoce con enorme especificidad y
        recuerda). La innata no solo actúa primero: además <b>decide</b> si la adaptativa se activa y de qué tipo será. <Cite id="janeway-principios" />
      </Callout>
      <Callout kind="analogy">
        <p>
          Piensa en la seguridad de un servidor. Las <b>barreras</b> son el cortafuegos. La <b>inmunidad innata</b> es un antivirus con
          firmas genéricas fijadas en el código (patrones que casi cualquier microbio tiene y no puede cambiar sin pagar un coste, como el LPS o
          la flagelina). La <b>adaptativa</b> es un sistema que genera reglas muy específicas a partir de cada ataque concreto y guarda un
          registro (<b>memoria</b>) para responder antes la próxima vez. Y la <b>tolerancia</b> es la lista blanca: sin ella el sistema
          bloquearía sus propios procesos (autoinmunidad).
        </p>
      </Callout>

      <Sec id="celulas" />
      <p>
        Todas las células inmunitarias, salvo algunos macrófagos residentes de origen embrionario, derivan de la célula madre hematopoyética de
        la <T id="mo" />: las <b>mieloides</b> (neutrófilos, eosinófilos, basófilos, monocitos y macrófagos, la mayoría de las dendríticas y los
        mastocitos) y las <b>linfoides</b> (linfocitos T, B y NK). El curso las agrupa por su <b>función</b>: <Cite id="sp-respuesta" also={['janeway-componentes']} />
      </p>
      <div className="grid-2">
        <div className="card"><h4>Fagocitos</h4><p><T id="neutrofilo">Neutrófilos</T>, <T id="monocito">monocitos</T> y <T id="macrofago">macrófagos</T>: primera línea celular; ingieren y destruyen microbios.</p></div>
        <div className="card"><h4>Otros granulocitos y mastocitos</h4><p><T id="eosinofilo">Eosinófilos</T>, <T id="basofilo">basófilos</T> y <T id="mastocito">mastocitos</T>: parásitos y alergia; liberan mediadores de la inflamación.</p></div>
        <div className="card"><h4>APC (células presentadoras de antígeno)</h4><p><T id="celula-dendritica">Dendríticas</T>, macrófagos y <T id="linfocito-b">linfocitos B</T>: capturan el antígeno y se lo muestran (en MHC II) a los linfocitos T. Ver <T id="apc" />.</p></div>
        <div className="card"><h4>Linfocitos</h4><p>T y B reconocen antígenos de forma <b>específica</b>, con un receptor distinto en cada clon. Los <T id="nk" /> son linfocitos de la inmunidad innata, sin receptor clonal.</p></div>
      </div>
      <Diagram title="Galería de células inmunitarias" sub="Filtra por grupo funcional o por tipo de inmunidad y haz clic en una célula para ver dónde vive, de dónde viene, sus marcadores CD y su función.">
        <ImmuneCellGallery />
      </Diagram>
      <h3>Los linfocitos en el lenguaje del curso</h3>
      <ul>
        <li><b>Linfocitos T (CD3⁺)</b>, con receptor <T id="tcr" />. <T id="linfocito-t-cd4">CD4⁺ ayudadores</T>: reconocen péptidos en <b>MHC II</b> y ayudan, mediante citocinas, a macrófagos, linfocitos B y otros leucocitos. <T id="linfocito-t-cd8">CD8⁺ citotóxicos</T>: reconocen péptidos en <b>MHC I</b> y matan a las células infectadas o tumorales con <T id="perforina">perforinas y granzimas</T>.</li>
        <li><b>Linfocitos B (CD19⁺, CD20⁺)</b>, con receptor <T id="bcr" />: responsables de la inmunidad humoral. El primer anticuerpo que producen es <b>IgM</b>; después cambian a <b>IgG</b> o a <b>IgA</b> (mucosas). Al activarse se convierten en <T id="celula-plasmatica">células plasmáticas</T> o en B de memoria.</li>
        <li><b>NK (CD56⁺, CD16⁺, sin CD3)</b>: innatos; matan con el mismo mecanismo que los CD8⁺, pero reconocen a la célula diana de otra forma: por la <b>ausencia de MHC I</b> («falta de lo propio») y por señales de estrés. <Cite id="sp-respuesta" /></li>
      </ul>
      <Callout kind="warning" title="Ojo: «presentan» o «reconocen»">
        Los apuntes del curso escriben, junto a los T CD4⁺ y CD8⁺, «presentan Ag MHC II» y «presentan Ag MHC I». Los linfocitos T no presentan
        el antígeno: lo <b>reconocen</b> con su TCR cuando otra célula se lo presenta. Quien presenta en MHC II es la APC (dendrítica,
        macrófago o B), y quien presenta en MHC I es cualquier célula nucleada. Lo que sí es exacto es el emparejamiento:{' '}
        <b>CD4 ↔ MHC II</b> y <b>CD8 ↔ MHC I</b>. <Cite id="janeway-mhc" />
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dan, para los linfocitos de la sangre, T ≈ 80 %, B ≈ 15 % y NK ≈ 5 %. Son proporciones orientativas: cambian con la
        edad y con el método de medida (citometría de flujo), y otras fuentes dan una fracción algo mayor de NK. Para el examen, usa las del curso;
        los valores de referencia de la biometría hemática están en el <Link to="/m/hemograma">módulo del hemograma</Link>.
      </Callout>

      <Sec id="organos" />
      <p>
        Los órganos linfoides se dividen por su función. En los <T id="organo-linfoide-primario">primarios</T> (o centrales) se
        <b> producen</b> los linfocitos y se <b>seleccionan</b>; en los <T id="organo-linfoide-secundario">secundarios</T> (o periféricos) los
        linfocitos maduros <b>se encuentran con el antígeno</b> y se activan. <Cite id="janeway-componentes" also={['openstax-21-1']} />
      </p>
      <div className="grid-2">
        <div className="card">
          <h4>Primarios: producción y tolerancia central</h4>
          <p>
            <b>Médula ósea</b> → linfocitos <b>B</b> (B de <i>bone marrow</i>). <b>Timo</b> → linfocitos <b>T</b>. En ambos se eliminan
            los linfocitos cuyos receptores reconocen con fuerza lo propio: es la <T id="tolerancia-inmunologica">tolerancia</T> central. El
            detalle (V(D)J, selección positiva y negativa, AIRE) está en <Link to="/m/linfopoyesis">linfopoyesis</Link>.
          </p>
        </div>
        <div className="card">
          <h4>Secundarios: el encuentro con el antígeno</h4>
          <p>
            <T id="linfonodo">Ganglios linfáticos</T> (filtran la linfa), <T id="bazo" /> (filtra la sangre) y <T id="malt" />: amígdalas,
            <T id="placas-peyer"> placas de Peyer</T> del íleon y agregados de las vías respiratorias y urogenitales. Atrapan antígenos y
            ofrecen el ambiente para activar a los linfocitos. <Cite id="openstax-21-1" />
          </p>
        </div>
      </div>
      <Diagram title="Mapa de los órganos linfoides humanos" sub="Rojo: primarios. Azul: secundarios. Haz clic en un órgano." tag="Esquema">
        <HumanLymphoidMap />
      </Diagram>
      <Callout kind="concept" title="Los linfocitos recirculan">
        Un linfocito virgen no se queda quieto esperando: circula por la sangre, entra en un ganglio a través de las <T id="hev" />, recorre su
        zona (T o B) durante horas y, si no encuentra su antígeno, sale por la linfa eferente, que desemboca en el conducto torácico y vuelve a la
        sangre. Así, cada clon «visita» muchos ganglios al día, y el antígeno solo tiene que llegar a uno. <Cite id="janeway-componentes" also={['sp-ganglio']} />
      </Callout>
      <Callout kind="veterinaria">
        En los rumiantes y en el cerdo, las placas de Peyer del íleon funcionan además como órgano linfoide <b>primario</b> de los linfocitos B
        durante la vida temprana, y en las aves ese papel lo cumple la bolsa de Fabricio. En el ser humano, las placas de Peyer son órganos
        <b> secundarios</b> (MALT). Ver <Link to="/m/linfopoyesis">linfopoyesis</Link>.
      </Callout>

      <Sec id="ganglio-bazo" />
      <h3>El ganglio linfático: el filtro de la linfa</h3>
      <p>
        La <T id="linfa" /> es el líquido intersticial que se escapa de los capilares sanguíneos y que los vasos linfáticos recogen para
        devolverlo a la sangre. En su camino atraviesa al menos un ganglio, que cumple dos funciones: <b>devolver líquido y proteínas</b> a la
        circulación y hacer <b>vigilancia inmunitaria</b>, porque lleva al ganglio los antígenos y las dendríticas de los tejidos que drena (por
        eso un ganglio «se inflama» cerca de una infección). <Cite id="sp-ganglio" also={['openstax-21-1']} /> El ser humano tiene unos{' '}
        <b>500–600 ganglios</b>. <Cite id="openstax-21-1" />
      </p>
      <Diagram title="Ganglio linfático: zonas y recorridos" sub="Haz clic en cada zona. Cambia de modo para ver por dónde circulan la linfa, los linfocitos que llegan de la sangre o una dendrítica con antígeno.">
        <LymphNodeDiagram />
      </Diagram>
      <ul>
        <li><b>Vasos aferentes</b> (cara convexa) → <b>seno subcapsular</b> (macrófagos que filtran) → senos corticales y medulares → <b>vaso eferente</b> (hilio).</li>
        <li><b>Corteza</b>: <b>folículos de linfocitos B</b>; al activarse forman <T id="centro-germinal">centros germinales</T>.</li>
        <li><T id="paracorteza" />: zona de <b>linfocitos T</b>; allí llegan las dendríticas a presentarles antígenos y allí están las <T id="hev">HEV</T>, por donde entran los linfocitos desde la sangre.</li>
        <li><b>Médula</b>: cordones con <b>células plasmáticas</b> que secretan anticuerpos, separados por senos. <Cite id="sp-ganglio-histo" also={['openstax-21-1']} /></li>
      </ul>
      <Callout kind="analogy" title="Analogía: un punto de encuentro para una búsqueda casi imposible">
        Un linfocito virgen específico para un antígeno concreto es rarísimo, y el antígeno puede entrar por cualquier punto de la piel o las
        mucosas. Recorrer todos los tejidos al azar sería una búsqueda <Tex>{String.raw`O(n)`}</Tex> enorme. El ganglio resuelve el problema
        como un <i>broker</i> de mensajes: los tejidos «publican» su antígeno en el ganglio regional (por la linfa) y los linfocitos se
        «suscriben» pasando por todos los ganglios. Concentrar ambos en un volumen pequeño hace que el emparejamiento ocurra en días y no en
        años.
      </Callout>

      <h3>El bazo: el filtro de la sangre</h3>
      <p>
        El <T id="bazo" /> hace con la sangre lo que el ganglio con la linfa, y tiene dos territorios: la <T id="pulpa-roja" /> («área de
        limpieza») y la <T id="pulpa-blanca" /> («área inmunitaria»), separadas por la <T id="zona-marginal" />. <Cite id="sp-bazo" also={['openstax-21-1']} />
      </p>
      <Diagram title="Bazo: pulpa blanca, zona marginal y pulpa roja" sub="Haz clic en las zonas. A la derecha, mueve la deformabilidad para ver qué ocurre con un eritrocito en la hendidura del sinusoide.">
        <SpleenDiagram />
      </Diagram>
      <ul>
        <li>
          <b>Pulpa roja</b>: cordones esplénicos y <b>sinusoides venosos de pared discontinua</b>. Parte de la sangre sale de los capilares
          a los cordones (<b>circulación abierta</b>) y debe «colarse» por las hendiduras de los sinusoides para volver: los eritrocitos
          viejos, rígidos o dañados quedan retenidos y los <b>macrófagos</b> los fagocitan. El hierro de su hemoglobina se recicla (ver{' '}
          <Link to="/m/fisiologia-eritrocito">fisiología del eritrocito</Link>).
        </li>
        <li>
          <b>Pulpa blanca</b>: tejido linfoide alrededor de las arteriolas centrales. Los <b>T</b> forman una vaina pegada a la arteriola, la
          <T id="pals"> PALS</T>, y los <b>B</b> forman <b>folículos</b> a un lado. Aquí se detectan los microbios que circulan en la sangre.
        </li>
        <li>
          <b>Zona marginal</b>: la sangre se enlentece y entra en contacto con macrófagos y con linfocitos B especializados que responden
          rápidamente, con IgM, a los polisacáridos de las <b>bacterias encapsuladas</b>. <Cite id="sp-bazo" />
        </li>
      </ul>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Ganglio linfático</th><th>Bazo</th></tr></thead>
          <tbody>
            <tr><td>Filtra</td><td>Linfa</td><td>Sangre</td></tr>
            <tr><td>Entrada del antígeno</td><td>Vasos aferentes (y dendríticas que llegan por ellos)</td><td>Arteria esplénica → zona marginal</td></tr>
            <tr><td>Entrada de los linfocitos</td><td>HEV de la paracorteza</td><td>Zona marginal (no tiene HEV)</td></tr>
            <tr><td>Zona T</td><td>Paracorteza</td><td>PALS</td></tr>
            <tr><td>Zona B</td><td>Folículos corticales</td><td>Folículos de la pulpa blanca</td></tr>
            <tr><td>Función extra</td><td>Devolver líquido y proteínas a la sangre</td><td>Retirar eritrocitos viejos y reciclar su hierro</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Correlación (una línea): sin bazo aumenta el riesgo de infecciones graves por bacterias encapsuladas como el neumococo; por eso se
        vacuna a las personas esplenectomizadas.
      </p>

      <Sec id="innata" />
      <p>
        La inmunidad innata son los mecanismos de defensa <b>presentes antes de la infección</b>. Sus rasgos, según el curso:{' '}
        <Cite id="sp-respuesta" also={['janeway-principios']} />
      </p>
      <div className="grid-3">
        <div className="card"><h4>Rápida</h4><p>Actúa en minutos u horas, mientras la adaptativa tarda días en ponerse en marcha (4–7 días en la primera respuesta). <Cite id="janeway-principios" /></p></div>
        <div className="card"><h4>Inespecífica</h4><p>No distingue un neumococo de otro, sino <b>patrones</b> que comparten grupos enteros de microbios. Sus receptores están codificados en la línea germinal: todas las células de un tipo tienen los mismos.</p></div>
        <div className="card"><h4>Sin memoria</h4><p>La segunda respuesta es, en esencia, igual a la primera.</p></div>
      </div>
      <Callout kind="extra" title="Matiz: la inmunidad entrenada">
        En una línea: los monocitos, los macrófagos y las NK (y sus progenitores de la MO) pueden quedar reprogramados epigenética y
        metabólicamente tras un estímulo, y responder distinto a un segundo estímulo durante meses; es una «memoria» innata, inespecífica y
        distinta de la adaptativa. <Cite id="netea-2020" />
      </Callout>
      <h3>Primera línea: las barreras</h3>
      <div className="grid-3">
        <div className="card"><h4>Físicas o mecánicas</h4><p>Piel queratinizada; epitelios con uniones estrechas; moco que atrapa; cilios que lo barren; flujo de lágrimas, saliva y orina; tos y estornudo.</p></div>
        <div className="card"><h4>Químicas</h4><p>pH ácido del estómago y de la piel; <b>lisozima</b> (lágrimas, saliva), que rompe la pared bacteriana; <b>péptidos antimicrobianos</b> (defensinas, catelicidinas), que perforan membranas. <Cite id="openstax-21-2" also={['sp-respuesta']} /></p></div>
        <div className="card"><h4>Biológicas</h4><p>La <b>microbiota</b> normal ocupa el espacio y consume los nutrientes, y produce sustancias que inhiben a los patógenos.</p></div>
      </div>
      <h3>Segunda línea: reconocimiento de patrones</h3>
      <p>
        Cuando un microbio cruza las barreras, las células centinela (macrófagos, dendríticas, mastocitos y también los propios epitelios) lo
        detectan con <T id="prr" />, receptores que reconocen tres tipos de señales: <Cite id="li-wu-2021" also={['sp-respuesta']} />
      </p>
      <ul>
        <li><T id="pamp">PAMP</T> (patrones moleculares asociados a patógenos): moléculas esenciales y conservadas de los microbios, ausentes en las células humanas: LPS, flagelina, peptidoglucano, ARN de doble cadena, ADN CpG no metilado, mananos de los hongos.</li>
        <li><b>MAMP</b> (asociados a microbios): el mismo concepto con un nombre más exacto, porque esos patrones también los tienen los microbios inofensivos de la microbiota; el contexto (lugar, daño) decide si hay respuesta.</li>
        <li><T id="damp">DAMP</T> (asociados a daño): moléculas propias que solo aparecen fuera de lugar cuando una célula muere por necrosis: ATP extracelular, HMGB1, ácido úrico, ADN fuera del núcleo. Permiten una inflamación «estéril», sin microbio.</li>
      </ul>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Familia de PRR</th><th>Dónde</th><th>Ejemplos y ligandos</th><th>Respuesta</th></tr></thead>
          <tbody>
            <tr><td><T id="tlr">TLR</T> (receptores tipo Toll; 10 en el ser humano)</td><td>Membrana plasmática y endosomas</td><td>TLR4–LPS; TLR2–lipoproteínas; TLR5–flagelina; TLR3–ARNdc; TLR7/8–ARN monocatenario; TLR9–ADN CpG</td><td>NF-κB → citocinas inflamatorias; IRF → IFN de tipo I</td></tr>
            <tr><td>NLR (tipo NOD)</td><td>Citosol</td><td>NOD1/NOD2–peptidoglucano; NLRP3 (inflamasoma)–DAMP, cristales, toxinas</td><td>NF-κB; caspasa-1 → IL-1β e IL-18 activas</td></tr>
            <tr><td>RLR (tipo RIG-I)</td><td>Citosol</td><td>RIG-I y MDA5–ARN viral</td><td>IFN de tipo I</td></tr>
            <tr><td>Lectinas tipo C</td><td>Membrana (y solubles, como la MBL)</td><td>Dectina-1–β-glucano; receptor de manosa</td><td>Fagocitosis, citocinas; la MBL activa el complemento</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Hay además sensores de ADN citosólico (cGAS–STING) que también inducen IFN de tipo I. <Cite id="li-wu-2021" />
      </p>
      <Diagram title="Detector de patrones: qué receptor ve cada señal" sub="Elige un PAMP o un DAMP: se ilumina el PRR que lo reconoce, su ubicación en la célula y la respuesta que desencadena.">
        <PatternDetector />
      </Diagram>
      <Callout kind="analogy">
        Los PRR son <b>expresiones regulares fijas</b> que buscan invariantes del «código» microbiano: estructuras que el microbio no puede
        cambiar sin romperse (su pared, su flagelo, su forma de replicar ARN). Por eso funcionan desde el primer minuto y frente a miles de
        especies, pero no distinguen variantes. Los receptores adaptativos, en cambio, se «compilan» para cada epítopo.
      </Callout>
      <p>
        La segunda línea incluye las <b>células</b> de la innata (fagocitos, granulocitos, mastocitos, NK y dendríticas, de la galería anterior)
        y los <b>mecanismos humorales</b> (proteínas plasmáticas) de la sección siguiente, más dos respuestas de todo el organismo: la
        inflamación aguda y la fiebre.
      </p>

      <Sec id="complemento" />
      <h3>El sistema del complemento</h3>
      <p>
        El <T id="complemento" /> es un conjunto de unas 30–40 proteínas plasmáticas y de membrana, sintetizadas sobre todo por el hígado, que
        se activan en <b>cascada</b>: cada enzima activa muchas moléculas de la siguiente, como en la coagulación. Debe su nombre a que
        «complementa» la acción de los anticuerpos. <Cite id="sp-complemento" also={['janeway-complemento']} /> Tres vías de inicio convergen en
        un mismo punto, el corte de <b>C3</b>:
      </p>
      <Diagram title="Cascada del complemento: tres entradas, una salida" sub="Elige la vía de activación y avanza por los pasos. Los botones de efecto resaltan qué fragmentos producen cada consecuencia.">
        <ComplementCascade />
      </Diagram>
      <div className="grid-3">
        <div className="card"><h4>Opsonización (C3b)</h4><p>C3b cubre al microbio y los fagocitos lo reconocen con sus receptores de complemento: la fagocitosis es mucho más eficiente. <T id="opsonizacion" /> = «preparar para comer».</p></div>
        <div className="card"><h4>Inflamación (C3a, C5a)</h4><p>Las <T id="anafilotoxina">anafilotoxinas</T> desgranulan mastocitos (histamina) y aumentan la permeabilidad vascular; C5a atrae neutrófilos (quimiotaxis).</p></div>
        <div className="card"><h4>Lisis (C5b-9)</h4><p>El <T id="complejo-ataque-membrana" /> abre un poro en la membrana. Importante contra <i>Neisseria</i>. <Cite id="janeway-complemento" /></p></div>
      </div>
      <p style={{ marginTop: 14 }}>
        Las células propias se protegen con proteínas reguladoras (CD59, DAF/CD55, factor H, factor I) que deshacen las convertasas o impiden el
        poro; los microbios no las tienen. El complemento también ayuda a retirar complejos antígeno-anticuerpo y a activar a los linfocitos B. <Cite id="sp-complemento" />
      </p>

      <h3>Citocinas e interferones</h3>
      <p>
        Las <T id="citocina">citocinas</T> son los mensajes de la respuesta inmunitaria. Las de la inmunidad innata las secretan sobre todo los
        macrófagos y las dendríticas al activar sus PRR: <Cite id="janeway-inducida" also={['sp-respuesta']} />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Citocina</th><th>Fuente principal</th><th>Efecto</th></tr></thead>
          <tbody>
            <tr><td><b>TNF-α</b>, <b>IL-1</b></td><td>Macrófagos</td><td>Activan el endotelio (selectina E, ICAM-1), fiebre; estimulan la producción de G-CSF y GM-CSF → neutrofilia</td></tr>
            <tr><td><b>IL-6</b></td><td>Macrófagos, endotelio</td><td>Fiebre; induce las proteínas de fase aguda en el hígado</td></tr>
            <tr><td><T id="quimiocina">Quimiocinas</T> (p. ej., CXCL8/IL-8)</td><td>Macrófagos, endotelio, epitelios</td><td>Atraen leucocitos (neutrófilos) y activan sus integrinas</td></tr>
            <tr><td><b>IL-12</b></td><td>Macrófagos, dendríticas</td><td>Activa a las NK; orienta a los T CD4⁺ hacia Th1</td></tr>
            <tr><td><T id="interferon">IFN de tipo I</T> (α, β)</td><td>Cualquier célula infectada por virus; dendríticas plasmacitoides</td><td>Estado <b>antiviral</b> en las células vecinas; aumentan el MHC I; activan a las NK</td></tr>
            <tr><td><b>IFN-γ</b> (tipo II)</td><td>NK, T CD4⁺ Th1, T CD8⁺</td><td>Activa a los macrófagos (más capacidad de matar y más MHC II)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        El vínculo con la hematopoyesis: TNF-α e IL-1 hacen que el endotelio y los fibroblastos aumenten G-CSF y GM-CSF, y la médula libera y
        produce más neutrófilos (ver <Link to="/m/granulopoyesis">granulopoyesis</Link>).
      </p>

      <h3>Proteínas de fase aguda</h3>
      <p>
        Las citocinas inflamatorias, sobre todo la <b>IL-6</b> (con IL-1 y TNF-α), reprograman al hepatocito: produce más <b>proteínas de fase
        aguda positivas</b> y menos de las negativas (albúmina, transferrina). <Cite id="sp-fase-aguda" /> Las más importantes:
      </p>
      <ul>
        <li>
          <T id="proteina-c-reactiva" /> (PCR): se une a la fosfocolina de la superficie bacteriana, <b>opsoniza</b> y activa C1q (vía
          clásica del complemento). Su concentración pasa de ~1 µg/mL a más de 500 µg/mL en 24–72 h tras una lesión grave (hasta 1000 veces en
          algunas infecciones bacterianas) y baja rápido al cesar el estímulo (vida media ≈ 19 h): por eso es un buen marcador de inflamación
          aguda. <Cite id="sproston-2018" />
        </li>
        <li>Fibrinógeno (aumenta la velocidad de sedimentación globular), amiloide A sérico, MBL y factores del complemento, ferritina.</li>
        <li>
          <b>Hepcidina</b>: bloquea la salida de hierro de los macrófagos y del intestino y «esconde» el hierro de los microbios; es la causa de la
          baja del hierro plasmático en la inflamación (ver <Link to="/m/hierro-b12-folato">hierro, B12 y folato</Link>).
        </li>
      </ul>

      <Sec id="inflamacion" />
      <p>
        La <T id="inflamacion" /> aguda es la respuesta local que lleva al tejido dañado o infectado lo que circula en la sangre: proteínas
        (complemento, anticuerpos, fibrinógeno) y leucocitos. La disparan los centinelas residentes (mastocitos y macrófagos) con mediadores
        como la histamina, las prostaglandinas, los leucotrienos, la bradicinina, C3a/C5a, TNF-α e IL-1. Sus <b>cambios vasculares</b> son
        tres, según el curso: <Cite id="openstax-21-2" also={['janeway-inducida']} />
      </p>
      <ol>
        <li><b>↑ Aporte sanguíneo</b>: vasodilatación arteriolar → más flujo (rubor, calor).</li>
        <li><b>↑ Permeabilidad capilar</b> (las células endoteliales de las vénulas se contraen y se separan): sale plasma con proteínas → edema (tumor).</li>
        <li><b>↑ Migración de leucocitos al tejido</b>: la sangre se enlentece, los leucocitos se marginan y salen (siguiente sección). Llegan primero los neutrófilos y después los monocitos.</li>
      </ol>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Signo clásico</th><th>Mecanismo</th></tr></thead>
          <tbody>
            <tr><td>Rubor (enrojecimiento)</td><td>Vasodilatación: más sangre en los capilares</td></tr>
            <tr><td>Calor</td><td>Más flujo de sangre caliente desde el interior del cuerpo</td></tr>
            <tr><td>Tumor (hinchazón)</td><td>Exudado por el aumento de permeabilidad (edema)</td></tr>
            <tr><td>Dolor</td><td>Bradicinina y prostaglandinas sensibilizan las terminaciones nerviosas; presión del edema</td></tr>
            <tr><td>Pérdida de función</td><td>Consecuencia del dolor y la hinchazón</td></tr>
          </tbody>
        </table>
      </div>
      <h3>La fiebre</h3>
      <p>
        La fiebre es una respuesta <b>sistémica</b>: la IL-1, el TNF-α y la IL-6 (pirógenos endógenos) llegan al hipotálamo, donde inducen la
        síntesis de <b>prostaglandina E2</b> (vía COX-2), que <b>eleva el punto de ajuste</b> del centro termorregulador. El cuerpo «cree» que
        tiene frío: vasoconstricción cutánea y escalofríos hasta alcanzar la nueva temperatura. <Cite id="sp-fiebre" /> Una temperatura algo
        mayor frena la replicación de algunos microbios y acelera las respuestas inmunitarias. Los antipiréticos (como el paracetamol o los
        AINE) actúan bloqueando la síntesis de prostaglandinas.
      </p>
      <Callout kind="analogy" title="Analogía: la fiebre es un cambio de consigna, no un fallo del control">
        En un lazo de control, el error es <Tex>{String.raw`e(t) = r(t) - T(t)`}</Tex>, donde <Tex>r</Tex> es la consigna y <Tex>T</Tex> la
        temperatura. En la hipertermia (golpe de calor), <Tex>r</Tex> sigue en ~37 °C y el sistema no logra disipar calor. En la fiebre, la PGE2
        <b> sube <Tex>r</Tex></b>: con <Tex>T</Tex> todavía en 37 °C el error es positivo y el controlador produce calor (escalofríos) y lo
        conserva (vasoconstricción), justo como si hiciera frío. Cuando la consigna vuelve a bajar, el error se invierte: sudoración y vasodilatación.
      </Callout>

      <Sec id="extravasacion" />
      <p>
        Los leucocitos viajan por la sangre, pero actúan en los tejidos. Para salir de una vénula poscapilar inflamada siguen una secuencia de
        pasos, cada uno con su par de moléculas. Esta sección es la explicación completa del mecanismo, que el curso llama{' '}
        <b>extravasación leucocitaria</b>: en <Link to="/m/granulopoyesis#reservas">granulopoyesis</Link> viste la <b>reserva marginal</b> (los
        neutrófilos que ruedan junto a la pared) y en <Link to="/m/monocitopoyesis">monocitopoyesis</Link> la <T id="diapedesis" /> del monocito, y
        ambos módulos remiten aquí. El ejemplo es un neutrófilo, el primero en llegar a un foco bacteriano. <Cite id="janeway-inducida" also={['schnoor-2015']} />
      </p>
      <Diagram title="Extravasación leucocitaria, paso a paso" sub="Animación de un neutrófilo. Pulsa un paso para detenerte en él o «Reproducir» para ver la secuencia completa. Debajo, quita una pieza: cada transición necesita su par receptor–ligando." tag="Máquina de estados">
        <ExtravasationDiagram />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Paso</th><th>Leucocito</th><th>Endotelio</th><th>Resultado</th></tr></thead>
          <tbody>
            <tr><td>0. Alarma</td><td>—</td><td>Se activa por la IL-1 y el TNF-α de los macrófagos del tejido</td><td>El vaso «se marca» como zona inflamada (selectinas, ICAM-1)</td></tr>
            <tr><td>1. Rodamiento</td><td>Ligandos glucídicos (sialil-Lewis X, PSGL-1); L-selectina</td><td><T id="selectina">Selectinas</T> P y E</td><td>Uniones débiles y transitorias: rueda</td></tr>
            <tr><td>2. Activación</td><td>Receptores de quimiocinas acoplados a proteína G (en el neutrófilo, <b>CXCR2</b>, receptor de la CXCL8)</td><td>Quimiocinas en la superficie (CXCL8)</td><td>Las integrinas pasan a alta afinidad</td></tr>
            <tr><td>3. Adhesión firme</td><td><T id="integrina">Integrinas</T> LFA-1 y Mac-1 (β2); VLA-4</td><td>ICAM-1; VCAM-1</td><td>Se detiene, se aplana y repta</td></tr>
            <tr><td>4. Diapédesis</td><td>PECAM-1, JAM</td><td>PECAM-1 (CD31), JAM, CD99 en las uniones</td><td>Cruza el endotelio (sobre todo entre células) y la membrana basal</td></tr>
            <tr><td>5. Quimiotaxis</td><td>Receptores de quimioatrayentes</td><td>— (gradiente en el tejido)</td><td>Avanza hacia el foco: C5a, CXCL8, LTB4 y <b>fMLP</b> (péptidos formilados que solo fabrican las bacterias)</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: una máquina de estados con guardas">
        Cada transición (<code>fluye → rueda → activado → adherido → transmigrando → en el tejido</code>) solo ocurre si se cumple una condición
        molecular (selectina AND ligando; quimiocina AND receptor; integrina activa AND ICAM-1). Es una forma de <b>autenticación en varios
        pasos</b>: ningún par de moléculas basta por sí solo, así que los leucocitos salen solo donde el endotelio está inflamado y no en cualquier
        vaso. Cambiando la combinación de moléculas (por ejemplo, L-selectina + CCL21 en las HEV) se dirige cada tipo de leucocito a un destino
        distinto: es el «código postal» del <i>homing</i>.
      </Callout>
      <Callout kind="concept" title="Qué pasa si falta una guarda">
        La falta congénita de las integrinas β2 en el ser humano (deficiencia de adhesión leucocitaria de tipo I) es el experimento natural: los
        neutrófilos ruedan y se activan, pero no pueden detenerse ni salir del vaso, así que abundan en la sangre y faltan en el foco. Pruébalo
        con el interruptor «sin integrinas β2» del diagrama. El mismo receptor <b>CXCR2</b> que activa las integrinas en la vénula inflamada saca a
        los neutrófilos de la médula ósea (ver <Link to="/m/granulopoyesis#regulacion-salida">la salida de la MO</Link>). <Cite id="janeway-inducida" also={['schnoor-2015']} />
      </Callout>

      <Sec id="adaptativa" />
      <p>
        La inmunidad adaptativa se <b>induce</b> con la exposición a un agente y se fortalece con cada encuentro. Reconoce
        <T id="antigeno"> antígenos</T>, y en concreto la pequeña parte de cada uno que encaja en el receptor, el <T id="epitopo" />. Sus
        características, según el curso: <Cite id="janeway-principios" also={['sp-respuesta']} />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Característica</th><th>Qué significa</th><th>De dónde sale</th></tr></thead>
          <tbody>
            <tr><td><b>Especificidad</b></td><td>Distingue entre antígenos muy parecidos</td><td>Cada linfocito tiene un único tipo de receptor (BCR o TCR)</td></tr>
            <tr><td><b>Diversidad</b></td><td>El repertorio total reconoce una cantidad enorme de antígenos distintos</td><td>Recombinación V(D)J aleatoria durante la linfopoyesis (ver <Link to="/m/linfopoyesis">linfopoyesis</Link>)</td></tr>
            <tr><td><b>Selección y expansión clonal</b></td><td>El antígeno activa solo a los clones que lo reconocen, que proliferan</td><td>Cada célula hija hereda el receptor de su madre</td></tr>
            <tr><td><b>Memoria</b></td><td>La siguiente respuesta es más rápida y más intensa</td><td>Linfocitos de memoria, más numerosos y fáciles de activar que los vírgenes</td></tr>
            <tr><td><b>Tolerancia</b></td><td>No reacciona contra lo propio</td><td>Selección negativa en MO y timo (central) y mecanismos periféricos (anergia, T reguladores)</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        La <T id="seleccion-clonal" /> (Burnet, 1957) es el principio central: los receptores <b>ya existen antes</b> de que llegue el
        antígeno; el antígeno no los «moldea», solo <b>elige</b> a los clones que encajan y los hace proliferar. <Cite id="janeway-principios" also={['openstax-21-3']} /> El
        clon expandido se diferencia en células <b>efectoras</b> (plasmáticas, T citotóxicos o ayudadores), que eliminan el antígeno y
        luego mueren en su mayoría, y en células de <T id="memoria-inmunologica">memoria</T>, que persisten.
      </p>
      <Diagram title="Selección clonal y cinética de anticuerpos" sub="Elige un antígeno y mueve el día. Arriba, el repertorio y el clon seleccionado; abajo, los títulos de IgM e IgG en la respuesta primaria y en la secundaria." tag="Simulación">
        <ClonalSelectionSim />
      </Diagram>
      <div className="grid-2">
        <div className="card"><h4>Respuesta primaria</h4><p>Retraso de varios días (hay que encontrar y expandir un clon raro), pico bajo, predominio inicial de <b>IgM</b> y descenso relativamente rápido. <Cite id="openstax-21-4" also={['janeway-principios']} /></p></div>
        <div className="card"><h4>Respuesta secundaria</h4><p>Casi sin retraso, pico mucho mayor y más duradero, sobre todo de <b>IgG</b> de alta afinidad (el cambio de clase y la maduración de la afinidad ya ocurrieron). Es el fundamento de las vacunas y sus refuerzos. <Cite id="openstax-21-4" /></p></div>
      </div>
      <Callout kind="analogy" title="Analogía: generar, filtrar, seleccionar">
        <p>
          El sistema adaptativo es un algoritmo de tipo «generar y probar» precomputado: genera al azar millones de receptores (V(D)J), descarta
          los que reconocen lo propio (prueba contra una «lista negra» en el timo y la MO), y en la infección <b>selecciona y amplifica</b> los
          que coinciden con el antígeno. En el centro germinal añade mutación + selección por afinidad: un <b>algoritmo genético</b> literal que
          optimiza el anticuerpo en pocas semanas. La memoria es una caché: la próxima consulta con la misma clave no recalcula desde cero.
        </p>
      </Callout>

      <Sec id="humoral" />
      <p>
        La inmunidad <b>humoral</b> la median los <T id="anticuerpo">anticuerpos</T> (inmunoglobulinas), la forma <b>secretada</b> del BCR. Su
        estructura básica es una Y de cuatro cadenas: <b>dos pesadas</b> y <b>dos ligeras</b> idénticas, con <b>dos sitios idénticos</b> de
        unión al antígeno en las puntas (regiones variables) y un tallo constante (<b>Fc</b>) que se comunica con el resto del sistema. <Cite id="janeway-anticuerpo" also={['openstax-21-4']} />{' '}
        La región variable decide <i>qué</i> reconoce; la región constante de la cadena pesada decide la <b>clase</b> (isotipo) y, con ella,
        <i> qué hace</i> el anticuerpo y <i>dónde</i>. <Cite id="janeway-isotipos" />
      </p>
      <Diagram title="Estructura y clases de inmunoglobulinas" sub="Elige una clase. En IgG puedes explorar las partes de la molécula.">
        <AntibodyExplorer />
      </Diagram>
      <h3>Qué hacen los anticuerpos</h3>
      <div className="grid-3">
        <div className="card"><h4><T id="neutralizacion">Neutralización</T></h4><p>Se unen a virus o toxinas y bloquean la parte con la que se adhieren a la célula: no necesitan ninguna otra célula. Típica de IgG e IgA.</p></div>
        <div className="card"><h4>Opsonización</h4><p>Cubren al microbio y los fagocitos lo reconocen por el Fc (receptores Fcγ): sobre todo IgG.</p></div>
        <div className="card"><h4>Activación del complemento</h4><p>C1q se une al Fc de IgM o IgG agrupadas sobre el antígeno → vía clásica → opsonización por C3b, inflamación y lisis.</p></div>
      </div>
      <p style={{ marginTop: 14 }}>
        Además: <b>citotoxicidad celular dependiente de anticuerpos</b> (ADCC: las NK matan a la célula cubierta de IgG a través de CD16),
        <b> desgranulación</b> de mastocitos por IgE, <b>aglutinación</b> (sobre todo IgM) y <b>inmunidad pasiva</b> del recién nacido (IgG por
        la placenta, IgA en la leche). <Cite id="janeway-isotipos" also={['openstax-21-4', 'sp-ig']} /> Las isohemaglutininas anti-A y anti-B
        son IgM y el anti-D es IgG (ver <Link to="/m/grupos-sanguineos">grupos sanguíneos</Link>).
      </p>
      <Callout kind="exam" title="Mnemotecnia de las clases">
        <ul style={{ margin: 0 }}>
          <li><b>IgM</b>: la <b>M</b>ás grande (pentámero) y la pri<b>M</b>era.</li>
          <li><b>IgG</b>: la que más hay en la san<b>G</b>re, la de la respuesta secundaria y la única que <b>G</b>esta (atraviesa la placenta).</li>
          <li><b>IgA</b>: <b>A</b>gua (secreciones: saliva, lágrimas, leche, moco) — dímero.</li>
          <li><b>IgE</b>: al<b>E</b>rgia y h<b>E</b>lmintos (mastocitos).</li>
          <li><b>IgD</b>: <b>D</b>e membrana (BCR del B virgen, junto con IgM).</li>
        </ul>
      </Callout>

      <Sec id="celular" />
      <p>
        Los linfocitos T no reconocen el antígeno nativo, sino <b>péptidos</b> unidos a moléculas del <T id="mhc" /> en la superficie de otra
        célula; en el ser humano el MHC se llama <b>HLA</b> y sus genes están en el cromosoma 6. <Cite id="janeway-mhc" also={['sp-mhc']} /> Hay
        dos clases, con dos «tuberías» de carga distintas que muestran al sistema dos compartimentos de la célula:
      </p>
      <Diagram title="Las dos vías de presentación de antígenos" sub="Avanza los pasos: a la izquierda, un péptido viral sintetizado dentro de la célula (MHC I → CD8⁺); a la derecha, una bacteria fagocitada por una APC (MHC II → CD4⁺).">
        <MhcPathways />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>MHC I (HLA-A, -B, -C)</th><th>MHC II (HLA-DP, -DQ, -DR)</th></tr></thead>
          <tbody>
            <tr><td>Lo expresan</td><td>Prácticamente todas las células nucleadas (los eritrocitos maduros, sin núcleo, casi no)</td><td>Las APC: dendríticas, macrófagos, linfocitos B (y otras células inducidas por IFN-γ)</td></tr>
            <tr><td>Origen del péptido</td><td><b>Endógeno</b> (citosol): proteínas propias, virales, tumorales</td><td><b>Exógeno</b>: proteínas captadas y digeridas en endosomas</td></tr>
            <tr><td>Procesamiento</td><td>Proteasoma → TAP → RE</td><td>Proteasas endosomales; cadena invariante → CLIP → HLA-DM</td></tr>
            <tr><td>Lo reconoce</td><td><b>T CD8⁺</b> (citotóxico)</td><td><b>T CD4⁺</b> (ayudador)</td></tr>
            <tr><td>Resultado</td><td>Muerte de la célula diana (perforinas, granzimas)</td><td>Citocinas y CD40L: ayuda a B y macrófagos</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="exam" title="La regla del 8">
        CD<b>4</b> × MHC <b>II</b> = 8 y CD<b>8</b> × MHC <b>I</b> = 8. El MHC I le dice al CD8⁺ «esto se fabrica dentro de mí» (¿estoy
        infectada?); el MHC II le dice al CD4⁺ «esto lo encontré afuera» (¿qué hay en el ambiente?). Las dendríticas pueden además cargar
        antígenos exógenos en MHC I (<b>presentación cruzada</b>) para activar a los CD8⁺ contra virus que no infectan a la propia dendrítica.
      </Callout>
      <h3>Cómo se activa un T virgen y qué hace después</h3>
      <p>
        Un linfocito T virgen solo se activa en un órgano linfoide secundario y con una dendrítica madura, que le da <b>tres señales</b>:
        (1) péptido-MHC + TCR (con CD4 o CD8), (2) <b>coestimulación</b> (CD80/CD86 de la dendrítica → CD28 del T) y (3) citocinas que orientan
        su diferenciación. La señal 1 sin la 2 lleva a la anergia (una forma de tolerancia periférica). Tras activarse, el T produce IL-2 y se
        expande. <Cite id="janeway-principios" also={['openstax-21-3']} />
      </p>
      <ul>
        <li><T id="linfocito-t-cd8">CD8⁺ citotóxico</T>: busca en los tejidos la célula con el péptido-MHC I y libera <b>perforina</b> (poros en la membrana) y <b>granzimas</b> (proteasas que activan las caspasas): la célula muere por apoptosis, sin inflamar, y el T pasa a la siguiente. También puede usar Fas-L.</li>
        <li><T id="linfocito-t-cd4">CD4⁺ ayudador</T>: según las citocinas del ambiente se especializa en subtipos (en el curso no hace falta profundizar): <b>Th1</b> (IFN-γ → activa macrófagos frente a microbios intracelulares), <b>Th2</b> (IL-4, IL-5, IL-13 → IgE, eosinófilos, helmintos), <b>Th17</b> (IL-17 → neutrófilos, bacterias extracelulares y hongos), <b>Tfh</b> (IL-21 → ayuda a los B en el centro germinal) y <b>Treg</b> (IL-10, TGF-β → frenan la respuesta: tolerancia periférica).</li>
      </ul>

      <Sec id="linfocito-b" />
      <p>
        Los apuntes resumen la activación del B así: <b>endocitosis</b> del microbio → lo <b>degrada</b> → pone el péptido en <b>MHC II</b> en la
        superficie → lo reconoce un <b>T CD4⁺</b> → el B se activa y se convierte en <b>célula plasmática</b> o en <b>B de memoria</b>; produce
        primero IgM y después IgG o IgA. Con detalle: <Cite id="openstax-21-4" also={['janeway-principios']} />
      </p>
      <Diagram title="Activación del linfocito B (respuesta dependiente de T)" sub="Recorre los seis pasos con los botones o haciendo clic en cada panel.">
        <BCellActivation />
      </Diagram>
      <h3>El cambio de clase</h3>
      <p>
        El <T id="cambio-de-clase" /> sustituye la región constante de la cadena pesada (de μ a γ, α o ε) mediante una recombinación del ADN
        que elimina los genes intermedios; lo cataliza la enzima <b>AID</b> en el centro germinal y lo dirige la ayuda T (CD40L) más las
        citocinas del ambiente: IFN-γ favorece IgG; IL-4, IgE; TGF-β, IgA. La <b>región variable no cambia</b>: el anticuerpo conserva su
        especificidad y solo cambia su función. <Cite id="openstax-21-4" /> En paralelo, la <b>hipermutación somática</b> de las regiones
        variables y la selección de los B que unen mejor el antígeno producen la <b>maduración de la afinidad</b>.
      </p>
      <Callout kind="concept" title="Antígenos independientes de T">
        Algunos antígenos, como los polisacáridos de las cápsulas bacterianas, tienen muchos epítopos repetidos que entrecruzan muchos BCR a la
        vez y activan al B <b>sin ayuda T</b>. La respuesta es rápida pero casi solo de IgM, con poca memoria y sin maduración de la afinidad: es
        la especialidad de los B de la zona marginal del bazo (y la razón por la que algunas vacunas conjugan el polisacárido a una proteína,
        para conseguir ayuda T).
      </Callout>

      <Sec id="integracion" />
      <p>
        Para cerrar, una herida en la piel contaminada con bacterias, ordenada en el tiempo. Cada fila usa piezas de las secciones anteriores. <Cite id="janeway-principios" also={['janeway-inducida']} />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Cuándo</th><th>Qué ocurre</th><th>Inmunidad</th></tr></thead>
          <tbody>
            <tr><td>Segundos a minutos</td><td>Se rompe la barrera. El complemento (vías alternativa y de lectinas) opsoniza las bacterias. Mastocitos y macrófagos residentes detectan PAMP y DAMP.</td><td>Innata</td></tr>
            <tr><td>Minutos a horas</td><td>Histamina, TNF-α, IL-1: vasodilatación, permeabilidad, selectinas e ICAM-1 en el endotelio → extravasación de neutrófilos → fagocitosis. IL-6 → PCR; fiebre si la respuesta es sistémica.</td><td>Innata</td></tr>
            <tr><td>Horas a 1–2 días</td><td>Las dendríticas capturan antígeno, maduran y viajan por la linfa aferente al ganglio regional. Llegan los monocitos y se diferencian a macrófagos.</td><td>Puente</td></tr>
            <tr><td>Días 3–7</td><td>En la paracorteza, la dendrítica activa a los pocos T CD4⁺ (y CD8⁺) específicos: selección y expansión clonal. Los B se activan con su BCR y con la ayuda T.</td><td>Adaptativa</td></tr>
            <tr><td>~1–2 semanas</td><td>Plasmáticas producen IgM y después IgG; T efectores migran al tejido; centros germinales (cambio de clase, afinidad).</td><td>Adaptativa</td></tr>
            <tr><td>Semanas a años</td><td>Eliminado el antígeno, la mayoría de las efectoras muere (contracción); quedan células de memoria y plasmáticas de vida larga en la MO.</td><td>Memoria</td></tr>
          </tbody>
        </table>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Innata</th><th>Adaptativa</th></tr></thead>
          <tbody>
            <tr><td>Rapidez</td><td>Minutos a horas</td><td>Días (primera vez)</td></tr>
            <tr><td>Reconoce</td><td>Patrones compartidos (PAMP, MAMP, DAMP)</td><td>Epítopos concretos</td></tr>
            <tr><td>Receptores</td><td>PRR codificados en la línea germinal, iguales en todas las células de un tipo</td><td>BCR y TCR reordenados, uno distinto por clon</td></tr>
            <tr><td>Memoria</td><td>No (salvo la inmunidad entrenada)</td><td>Sí</td></tr>
            <tr><td>Componentes</td><td>Barreras, fagocitos, granulocitos, mastocitos, NK, dendríticas, complemento, citocinas, fase aguda</td><td>Linfocitos T y B, anticuerpos</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="exam" title="Preguntas típicas">
        <ol style={{ margin: 0 }}>
          <li>¿Cuáles son los órganos linfoides primarios y qué se produce en cada uno? (MO → B; timo → T)</li>
          <li>¿Por dónde entran los linfocitos al ganglio? (HEV de la paracorteza) ¿Dónde están los B? (folículos de la corteza)</li>
          <li>¿Qué es la PALS? (vaina de linfocitos T alrededor de la arteriola central, pulpa blanca del bazo)</li>
          <li>¿Qué tienen en común las tres vías del complemento? (convergen en la C3 convertasa y el corte de C3)</li>
          <li>Ordena la extravasación: rodamiento (selectinas) → activación (quimiocinas) → adhesión (integrinas) → diapédesis → quimiotaxis.</li>
          <li>¿Qué anticuerpo aparece primero y cuál atraviesa la placenta? (IgM; IgG)</li>
          <li>Un virus dentro de una célula: ¿qué MHC y qué linfocito? (MHC I → T CD8⁺)</li>
        </ol>
      </Callout>
    </Lesson>
  )
}
