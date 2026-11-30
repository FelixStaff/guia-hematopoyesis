import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { BToPlasma, LymphoidOrgansMap, LymphoidTree, NkVsT, ThymusSchematic, ThymusSimulator } from '../../components/diagrams/Lympho'
import { ThymusStages, VdjGenerator } from '../../components/diagrams/ThymusDetail'
import { LYMPH } from '../../content/stages'

export default function M09() {
  return (
    <Lesson
      num={9}
      objectives={[
        'Trazar las ramas de la linfopoyesis: PL → CMLT (→ NK, pro-T → pre-T → linfocito T) y CMLB (→ pro-B → pre-B → linfocito B → célula plasmática).',
        'Describir los cambios morfológicos comunes de la linfopoyesis: el tamaño baja, el núcleo pasa de esférico y laxo a indentado y denso, y el citoplasma es escaso y basófilo.',
        'Explicar dónde ocurre la linfopoyesis B según la especie (MO, placas de Peyer, bolsa de Fabricio) y cuándo un linfocito B se convierte en célula plasmática.',
        'Explicar la selección positiva y la negativa en el timo, qué elimina cada una y por qué muere más del 95 % de las células.',
        'Distinguir los linfocitos NK de los linfocitos T por su origen, su lugar de diferenciación y sus marcadores.',
      ]}
      summary={[
        <>La <T id="pl">PL</T> (CML o UFC-L) origina la <T id="cmlt">CMLT</T> (→ <b>NK</b> en la MO y <b>pro-T → pre-T → linfocito T</b> en el timo) y la <T id="cmlb">CMLB</T> (→ <b>pro-B → pre-B → linfocito B</b>, que en los tejidos puede pasar a <b>célula plasmática</b>).</>,
        <>Rasgo morfológico central: <b>disminución progresiva del tamaño</b>. Los inmaduros tienen núcleo esférico y laxo y citoplasma escaso e intensamente basófilo (polirribosomas y algo de RER); al final, los linfocitos de la MO son <b>pequeños, con núcleo indentado y denso</b>. Pro/pre no se distinguen morfológicamente.</>,
        <><b>Linfopoyesis B</b>: empieza en el hígado fetal y sigue en la MO (mayoría de los mamíferos); en <b>rumiantes y cerdos</b> continúa en las <b>placas de Peyer</b>; en las <b>aves</b>, en la <b>bolsa de Fabricio</b>. Ante una reacción inflamatoria, B → célula plasmática, que sintetiza y secreta anticuerpos.</>,
        <><b>Linfopoyesis T</b>: las CML-pre T entran en el timo durante el desarrollo embrionario. La <b>selección positiva</b> conserva a las que reconocen el MHC con afinidad débil o moderada; la <b>negativa</b> elimina a las que reconocen con fuerza péptidos propios. Se elimina <b>más del 95 %</b>.</>,
        <><b>NK</b>: derivan de la CMLT, se diferencian en la MO, no tienen los receptores ni los marcadores del linaje T y se parecen a linfocitos grandes con gránulos. La formación de linfocitos continúa en los <b>órganos linfoides secundarios</b> (linfonodos, bazo).</>,
      ]}
    >
      <p>
        La <T id="linfopoyesis" /> es la formación de los <T id="linfocito">linfocitos</T>, los agranulocitos del sistema inmune. A
        diferencia de los otros linajes, aquí la morfología cambia poco (todos terminan siendo células pequeñas y redondas). Lo
        realmente interesante ocurre a nivel molecular: cada linfocito fabrica un receptor único y el organismo tiene que <b>comprobar</b> que
        ese receptor sirve y que no es peligroso. Por eso este módulo tiene más de "algoritmo" que de "morfología".
      </p>

      <Sec id="general" />
      <PdfQuote page={201}>
        A medida que las células madre linfoides (CML) pre T y CML-pre B se diferencian, la principal característica del proceso es la
        disminución progresiva del tamaño celular. Los linfocitos inmaduros, en general, poseen núcleo esférico y laxo. Su citoplasma es
        escaso e intensamente basófilo, debido a la presencia de polirribosomas y algunas cisternas del retículo endoplasmático rugoso.
      </PdfQuote>
      <ul>
        <li><b>Tamaño</b>: disminuye progresivamente; es <i>la</i> característica principal del proceso.</li>
        <li><b>Núcleo de los inmaduros</b>: esférico y laxo (<T id="cromatina">cromatina</T> poco condensada = genes activos).</li>
        <li><b>Citoplasma de los inmaduros</b>: escaso e intensamente <T id="basofilia">basófilo</T> por los <T id="polirribosoma">polirribosomas</T> y algunas cisternas del <T id="rer">RER</T>.</li>
        <li><b>Al final</b>: la mayoría de los linfocitos de la MO son <b>pequeños, con núcleo indentado y denso</b> (Fig. 11).</li>
        <li>La formación de nuevos linfocitos <b>prosigue en los <T id="organo-linfoide-secundario">órganos linfoides secundarios</T></b> (por ejemplo, <T id="linfonodo">linfonodos</T> y bazo).</li>
      </ul>
      <Diagram title="Morfómetro linfoide" sub="Dos estadios morfológicos: el inmaduro (pro/pre) y el linfocito pequeño maduro. Tamaños orientativos (no figuran en el PDF).">
        <StageExplorer stages={LYMPH} color="var(--l-lymph)" />
      </Diagram>
      <Callout kind="concept" title="Pro-T, pre-T, pro-B, pre-B: estados que no se ven">
        Según el capítulo, las células pro-T y pre-T «no se distinguen morfológicamente» (lo mismo vale para pro-B y pre-B). Son
        estadios definidos por <b>qué genes y proteínas expresa</b> la célula (por ejemplo, si ya reordenó los genes de su receptor), algo que
        se detecta con técnicas moleculares o con anticuerpos (citometría de flujo), no con una tinción de rutina.
      </Callout>
      <Callout kind="analogy">
        En los otros linajes el estado de la célula es «observable» con el microscopio (tamaño, color, núcleo). En los linfocitos, el estado
        relevante es una <b>variable oculta</b>: la secuencia del receptor y los marcadores de superficie. Es como dos procesos con el mismo
        binario y distinta configuración en memoria: para distinguirlos no basta con mirar el ejecutable.
      </Callout>

      <Sec id="arbol" />
      <p>
        Recordemos lo visto en la hematopoyesis posnatal (pág. 193): las <T id="cml">células madre linfoides (CML)</T> proliferan y originan
        células madre unipotentes específicas de línea, la <b>CMLT</b> y la <b>CMLB</b>. Las CMLT circulan por la sangre desde la médula
        ósea hasta el <T id="timo" />, donde se diferencian a células <T id="pro-pre">pro-T, luego pre-T</T> (que no se distinguen
        morfológicamente) y, por último, maduran y se convierten en <T id="linfocito-t">linfocitos T</T>. Las CMLB permanecen en la médula
        ósea en la mayoría de los animales domésticos (en los rumiantes se trasladan a las <T id="placas-peyer">placas de Peyer</T>), mientras que en
        las aves se dirigen a la <T id="bolsa-fabricio">bolsa de Fabricio</T>, donde maduran los <T id="linfocito-b">linfocitos B</T>. Estos
        linfocitos B se pueden diferenciar a <T id="celula-plasmatica">células plasmáticas</T> productoras de anticuerpos.
      </p>
      <Diagram title="El árbol linfoide" sub="Reconstrucción interactiva de la Fig. 11. Haz clic en una célula para ver qué es, dónde está y su camino desde la PL.">
        <LymphoidTree />
      </Diagram>
      <Figure
        src="fig11.jpg"
        label="Figura 11"
        maxH={520}
        caption={<>Esquema. Linfopoyesis. PL o UFC-L: progenitor linfoide o unidad formadora de colonias linfoide; CMLT: célula madre linfoide T; CMLB: células madre linfoide B. G-CSF: factor estimulante de colonias.</>}
        credit="Autora: VU"
        hotspots={[
          { key: 'PL', x: 47, y: 7, text: <><b>PL o UFC-L</b>: progenitor linfoide, raíz de todo el árbol.</> },
          { key: 'T', x: 35, y: 40, text: <><b>CMLT</b>: se ramifica hacia NK (izquierda) y hacia la línea T (pro-T → pre-T → linfocito T).</> },
          { key: 'NK', x: 17, y: 52, text: <><b>Natural killer</b>: dibujada más grande y con otro color que los linfocitos T: no es un linfocito T.</> },
          { key: 'B', x: 66, y: 39, text: <><b>CMLB</b>: pro-B → pre-B → linfocito B. Observa cómo cada estadio se dibuja algo más pequeño.</> },
          { key: 'PC', x: 64, y: 92, text: <><b>Célula plasmática</b>: la flecha curva indica que la diferenciación ocurre después, en los tejidos, ante una reacción inflamatoria.</> },
        ]}
      />
      <Callout kind="warning" title="Ojo: el pie de la Fig. 11 menciona «G-CSF»">
        El epígrafe de la figura define «G-CSF: factor estimulante de colonias», pero <b>el G-CSF no aparece en el dibujo</b>, y además
        es el factor estimulante de colonias de <i>granulocitos</i>, sin papel directo en la linfopoyesis según la tabla del capítulo. Es
        casi seguro un resto copiado de otra figura. No lo memorices como regulador de los linfocitos.
      </Callout>

      <Sec id="linfopoyesis-b" />
      <PdfQuote page={201}>
        La linfopoyesis B se inicia en el hígado fetal y continua en la médula ósea, en la mayoría de las especies, antes del nacimiento (en
        rumiantes y cerdos continúa en las placas de Peyer del intestino). Una vez formados los linfocitos B, circulan desde la MO o desde las
        placas de Peyer hacia los tejidos y órganos linfoides secundarios. En los tejidos, frente a una reacción inflamatoria pueden
        diferenciarse a células plasmáticas. Estas tienen capacidad de sintetizar y secretar anticuerpos.
      </PdfQuote>
      <div className="grid-3">
        <div className="card"><h4>1 · Dónde empieza</h4><p><b>Hígado fetal</b> (fase hepática, módulo 3), luego <b>MO</b>, en la mayoría de las especies, antes del nacimiento.</p></div>
        <div className="card"><h4>2 · Excepción</h4><p>En <b>rumiantes y cerdos</b> continúa en las <b>placas de Peyer</b> del intestino. En <b>aves</b>, en la <b>bolsa de Fabricio</b>.</p></div>
        <div className="card"><h4>3 · Destino</h4><p>Los B circulan desde la MO o las placas de Peyer a los <b>tejidos</b> y <b>órganos linfoides secundarios</b>. Ante una <b>inflamación</b> → <b>célula plasmática</b>.</p></div>
      </div>
      <Callout kind="ampliacion" title="La placa de Peyer ileal de los rumiantes: un «órgano linfoide primario» que caduca">
        <p>
          En ovinos y bovinos, el principal sitio de desarrollo de los linfocitos B y de diversificación de su repertorio no es la MO (como en los
          roedores) sino la <b>placa de Peyer ileal</b>. Funciona como un órgano linfoide <b>primario</b> durante la vida fetal y los primeros
          meses: allí los B proliferan, diversifican sus receptores y se seleccionan. Después <b>involuciona</b>: hacia la adolescencia casi ha
          desaparecido (en ovejas de 18 meses quedan pocos folículos ileales o ninguno), mientras que las placas de Peyer <b>yeyunales</b> persisten
          toda la vida como órganos linfoides secundarios. <Cite id="yasuda-peyer" />
        </p>
        <p className="small muted" style={{ marginBottom: 0 }}>
          La evidencia más sólida es la de ovinos y bovinos; el capítulo extiende la idea a los cerdos. Es el mismo patrón que siguen la bolsa de
          Fabricio de las aves y el timo: órganos primarios que se reducen después de la juventud.
        </p>
      </Callout>
      <Diagram title="Del linfocito B a la célula plasmática" sub="Esquema propio rotulado: qué cambia cuando un linfocito B se convierte en una fábrica de anticuerpos." tag="Esquema">
        <BToPlasma />
      </Diagram>
      <Callout kind="concept" title="Por qué la célula plasmática es tan basófila">
        Un <T id="anticuerpo" /> es una proteína de secreción, y las proteínas de secreción se sintetizan en el <T id="rer">RER</T>. Una
        célula dedicada a secretar enormes cantidades de anticuerpos llena su citoplasma de RER, es decir, de ribosomas (ARN), y por eso
        se tiñe intensamente de azul. Es la misma lógica que la del eritroblasto basófilo: <b>mucha síntesis de proteínas = mucha basofilia</b>.
      </Callout>
      <Callout kind="extra" title="Dato extra: aspecto típico de la célula plasmática">
        Núcleo redondo y <b>excéntrico</b>, con la cromatina en grumos dispuestos como los rayos de una rueda («en rueda de carro»), y un halo
        claro junto al núcleo, el <b>Golgi</b>, donde se empaquetan los anticuerpos. Todo cuadra con su función de célula secretora. En
        humanos mide unos 14–20 µm, bastante más que un linfocito pequeño (6–9 µm). <Cite id="statpearls-plasma" also={['statpearls-b']} />
      </Callout>

      <Sec id="linfopoyesis-t" />
      <PdfQuote page={201}>
        Con respecto a la linfopoyesis T, las CML-pre T durante el desarrollo embrionario ingresan en el timo y allí se distribuyen. Allí ocurren
        la selección positiva y la selección negativa, procesos por los cuales se eliminará a más del 95 % de las células.
      </PdfQuote>
      <p>
        El timo funciona como un «centro de control de calidad»: recibe precursores de la MO, los deja proliferar y diferenciarse, y
        después los somete a dos pruebas sucesivas. Recorre el proceso en este esquema:
      </p>
      <Diagram title="Recorrido de un timocito" sub="Esquema propio de un lóbulo tímico: entrada → diferenciación → selección positiva → selección negativa → salida." tag="Esquema">
        <ThymusSchematic />
      </Diagram>

      <Sec id="seleccion" />
      <h3 id="positiva">Selección positiva</h3>
      <PdfQuote page={201}>
        Durante la selección positiva los linfocitos T interactúan de forma débil o moderada con células que exhiben proteínas de membrana del
        grupo denominado complejo mayor de histocompatibilidad. Si en esa interacción existe afinidad, reciben una señal de supervivencia. De lo
        contrario, si no hay afinidad, reciben una señal que induce apoptosis. De esta manera se eliminan los linfocitos que son incapaces de
        reconocer al complejo mayor de histocompatibilidad y que, por lo tanto, no serían funcionales en la respuesta inmune.
      </PdfQuote>
      <h3 id="negativa">Selección negativa</h3>
      <PdfQuote page={201}>
        Durante la selección negativa, los linfocitos T que sobreviven a la selección positiva interactúan con otras células que expresan péptidos
        de superficie. Si tienen fuerte afinidad por estas moléculas, son inducidos a comenzar la apoptosis. Si no ocurriera esta selección negativa
        durante la etapa prenatal, estos linfocitos destruirían a las células normales del organismo que expresan dichos péptidos de superficie. Las
        células sobrevivientes experimentan su maduración final y salen del timo.
      </PdfQuote>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Selección positiva</th><th>Selección negativa</th></tr></thead>
          <tbody>
            <tr><td>Qué se evalúa</td><td>Interacción con proteínas del <T id="mhc">MHC</T></td><td>Afinidad por péptidos de superficie (propios)</td></tr>
            <tr><td>Sobrevive si…</td><td>hay afinidad <b>débil o moderada</b></td><td>la afinidad <b>no es fuerte</b></td></tr>
            <tr><td>Muere (apoptosis) si…</td><td><b>no hay afinidad</b></td><td>la afinidad es <b>fuerte</b></td></tr>
            <tr><td>Elimina linfocitos…</td><td>inútiles: no reconocen el MHC, «no serían funcionales»</td><td>peligrosos: «destruirían a las células normales del organismo»</td></tr>
            <tr><td>Orden</td><td>1.º</td><td>2.º (sobre las supervivientes de la positiva)</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: dos suites de tests antes del deploy">
        <p>
          Cada timocito es un build con un receptor generado al azar. La <b>selección positiva</b> es un <i>test de integración</i>: «¿el
          receptor funciona con la interfaz MHC?». Si no compila contra esa API, se descarta (apoptosis). La <b>selección negativa</b> es un
          <i> test de seguridad</i>: «¿este build ataca recursos propios?». Si reconoce con fuerza los péptidos propios, se descarta aunque
          funcione. Solo pasa a producción (sale del timo) lo que supera <b>ambas</b> suites: menos del 5 % de los builds.
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: MHC, TCR, CD4 y CD8 (contexto, con cautela)">
        <p>
          El linfocito T reconoce mediante su receptor, el <T id="tcr">TCR</T>, un péptido «montado» en una molécula del MHC. Hay dos clases:
          el <b>MHC de clase I</b> (en casi todas las células nucleadas), reconocido por los linfocitos T que llevan el correceptor <b>CD8</b>
          (citotóxicos), y el <b>MHC de clase II</b> (en las células presentadoras de antígeno), reconocido por los que llevan <b>CD4</b>
          (colaboradores). Durante la selección positiva cada timocito «elige» CD4 o CD8 según la clase de MHC que reconoce.
        </p>
        <p>
          La selección positiva ocurre en la <b>corteza</b> del timo, sobre las <b>células epiteliales corticales</b>; la negativa, sobre todo en la
          <b> unión corticomedular y la médula</b>, a cargo principalmente de células dendríticas y macrófagos derivados de la MO, además de las
          células epiteliales medulares, que presentan péptidos de muchos tejidos del cuerpo. <Cite id="janeway-seleccion" also={['laan-aire']} /> Nada
          de esto aparece en el capítulo: úsalo para entender, no como contenido de examen del curso.
        </p>
      </Callout>

      <Sec id="diversidad" />
      <p>
        ¿Por qué el timo tiene que «probar» cada linfocito en lugar de fabricarlos ya correctos? Porque el receptor <b>no está escrito tal cual en el
        genoma</b>: se ensambla al azar en cada célula. El gen de cada cadena del receptor (del <T id="tcr">TCR</T> y de los anticuerpos) viene en
        piezas: muchos segmentos <b>V</b> (variables), varios <b>D</b> (de diversidad, solo en algunas cadenas) y varios <b>J</b> (de unión). Durante
        el desarrollo, unas enzimas exclusivas de los linfocitos, <b>RAG-1 y RAG-2</b>, cortan el ADN y empalman <b>un segmento de cada tipo, elegido
        al azar</b>: es la <T id="vdj">recombinación V(D)J</T>. Además, la enzima <b>TdT</b> añade nucleótidos al azar en las uniones.{' '}
        <Cite id="janeway-diversidad" />
      </p>
      <Diagram title="Recombinación V(D)J: generar al azar" sub="Juguete con pocos segmentos. Cada clic simula el reordenamiento en una célula nueva; las uniones aleatorias pueden romper el marco de lectura." tag="Modelo">
        <VdjGenerator />
      </Diagram>
      <Callout kind="analogy" title="Analogía: generate-and-test (o fuzzing)">
        <p>
          El sistema inmune no puede saber de antemano qué patógenos encontrará, así que hace lo que un <i>fuzzer</i>: genera entradas aleatorias
          en masa y luego las filtra. La combinatoria es enorme: solo al combinar segmentos salen millones de variantes, y con las uniones
          aleatorias se estima que el repertorio de los linfocitos B podría llegar a ~10¹¹ receptores distintos <Cite id="janeway-diversidad" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          El precio de generar al azar es que muchos receptores no sirven (no reconocen el MHC) y algunos son peligrosos (reconocen lo propio).
          La selección tímica es el <b>test</b> del <i>generate-and-test</i>: la positiva pregunta «¿compila contra la API del MHC?», y la negativa,
          «¿ataca recursos propios?».
        </p>
      </Callout>

      <Sec id="timo-detalle" />
      <p>
        El capítulo describe la linfopoyesis T con tres nombres (pro-T → pre-T → linfocito T). La inmunología actual divide ese recorrido según
        dos marcadores de superficie, los correceptores <b>CD4</b> y <b>CD8</b>, y cada etapa ocupa un lugar dentro del timo.{' '}
        <Cite id="janeway-timo" also={['janeway-seleccion']} />
      </p>
      <Diagram title="Del DN al SP: el recorrido por el timo" sub="Esquema propio de un corte de lóbulo tímico, de la cápsula (izquierda) a la médula (derecha). Recorre las etapas." tag="Esquema">
        <ThymusStages />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Etapa</th><th>CD4 / CD8</th><th>% de timocitos (ratón)</th><th>Dónde</th><th>Prueba que afronta</th></tr></thead>
          <tbody>
            <tr><td><b>DN</b> (doble negativo)</td><td>− / −</td><td className="num">~5 %</td><td>Zona subcapsular</td><td>¿Se reordenó bien la cadena β? (pre-TCR)</td></tr>
            <tr><td><b>DP</b> (doble positivo)</td><td>+ / +</td><td className="num">~80 %</td><td>Corteza profunda</td><td>Selección <b>positiva</b>: ¿reconoce el MHC propio?</td></tr>
            <tr><td><b>SP</b> (simple positivo)</td><td>+ / − o − / +</td><td className="num">el resto</td><td>Médula</td><td>Selección <b>negativa</b>: ¿reconoce con fuerza lo propio?</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Equivalencia aproximada con el capítulo: pro-T ≈ DN temprano; pre-T ≈ DN tardío, ya con pre-TCR; linfocito T ≈ SP maduro. Es una
        correspondencia orientativa: el capítulo no usa los marcadores CD4/CD8.
      </p>
      <Callout kind="ampliacion" title="AIRE: el timo «imita» al resto del cuerpo">
        ¿Cómo puede el timo eliminar a un linfocito que atacaría, por ejemplo, al páncreas, si en el timo no hay páncreas? Las <b>células
        epiteliales medulares</b> expresan un regulador de la transcripción, <T id="aire">AIRE</T>, que les hace fabricar muchas proteínas
        típicas de otros tejidos y presentarlas a los timocitos: un «catálogo de lo propio». Sin AIRE la selección negativa falla: en humanos,
        sus mutaciones causan una enfermedad autoinmune rara que afecta a varios órganos (APECED), y los ratones sin Aire también desarrollan
        autoinmunidad. Este filtro dentro del timo es la <b>tolerancia central</b>. <Cite id="laan-aire" />
      </Callout>
      <Callout kind="ampliacion" title="¿Por qué muere más del 95 %?">
        <p>
          El capítulo dice «más del 95 %»; las mediciones en el ratón coinciden: alrededor del <b>98 %</b> de los timocitos muere dentro del timo
          y solo un ~<b>2 %</b> de los DP supera la doble selección. En un ratón adulto joven se generan unos 5 × 10⁷ timocitos al día y salen
          1–2 × 10⁶ linfocitos T. <Cite id="janeway-timo" />
        </p>
        <ul style={{ marginBottom: 0 }}>
          <li><b>La mayoría muere «por abandono»</b>: su receptor, generado al azar, no reconoce el MHC propio y no recibe la señal de supervivencia. <Cite id="janeway-seleccion" /></li>
          <li><b>Otra parte muere por selección negativa</b>: reconoce con demasiada fuerza lo propio.</li>
          <li>Antes ya cayeron las células cuyo reordenamiento de la cadena β falló (primer filtro, en la etapa DN). <Cite id="janeway-timo" /></li>
        </ul>
      </Callout>
      <Callout kind="ampliacion" title="Linfocitos T γδ: una especialidad de rumiantes y cerdos">
        La mayoría de los linfocitos T usa un receptor formado por cadenas <b>α y β</b>. Una minoría reordena en el timo otras dos cadenas,
        <b> γ y δ</b>: son los <b>linfocitos T γδ</b>. En el ratón son ~1 % de los timocitos <Cite id="janeway-timo" />, pero en los
        <b> rumiantes</b> representan el 15–60 % de los linfocitos circulantes, y en los terneros pueden ser hasta el 60 % de los linfocitos T{' '}
        <Cite id="guzman-gd" />. En el <b>cerdo</b> también forman una población prominente en sangre y órganos linfoides, a diferencia de lo que
        ocurre en el ratón y en el humano <Cite id="rodriguez-gd" />. Es un buen ejemplo de que los modelos «de ratón» no siempre valen tal cual en veterinaria.
      </Callout>
      <Callout kind="ampliacion" title="El timo también involuciona">
        La producción de linfocitos T es máxima antes de la pubertad; después, el timo empieza a encogerse, aunque sigue produciendo algunos
        linfocitos T durante toda la vida. <Cite id="janeway-timo" />
      </Callout>

      <Sec id="simulador" />
      <p>
        Formalicemos la idea. Supongamos que cada timocito tiene una afinidad <Tex>a</Tex> por el MHC + péptido propio. Las dos selecciones juntas
        equivalen a un <b>filtro pasa-banda</b>: sobreviven solo las células con afinidad entre dos umbrales. Como la mayoría de los receptores
        generados al azar no reconocen nada, la distribución de <Tex>a</Tex> está muy concentrada cerca de 0.
      </p>
      <Diagram title="Simulador: el timo como filtro pasa-banda" sub="Población sintética de timocitos (PRNG con semilla). Mueve los umbrales y observa qué fracción sobrevive." tag="Simulador">
        <ThymusSimulator />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un clasificador con falsos positivos y negativos">
        <p>
          El umbral alto es un clasificador de «autorreactividad». Si lo subes, más células autorreactivas se escapan (<b>falsos negativos</b> del
          filtro: riesgo de <i>autoinmunidad</i>). Si lo bajas, eliminas también células útiles (<b>falsos positivos</b>: repertorio más pobre
          y peor defensa). Es el clásico compromiso entre sensibilidad y especificidad: no existe un umbral perfecto, y el organismo paga
          un 95 % de «desperdicio» para mantener un error bajo.
        </p>
      </Callout>
      <Callout kind="extra">
        El filtro tímico no es perfecto: algunas células autorreactivas escapan. Existen mecanismos de «tolerancia periférica» (fuera del timo)
        que las controlan. Cuando todo falla aparecen las enfermedades autoinmunes. Una razón de las fugas: no todas las proteínas propias
        llegan a presentarse en el timo. <Cite id="janeway-seleccion" />
      </Callout>

      <Sec id="nk" />
      <PdfQuote page={201}>
        Por último, los linfocitos NK derivan de las CMLT, que se diferencian en la médula ósea (Fig. 11). Los NK no poseen ni los receptores, ni
        los marcadores específicos del linaje T. Morfológicamente se asemejan a los linfocitos más grandes, con gránulos en su citoplasma.
      </PdfQuote>
      <Diagram title="Linfocito NK vs. linfocito T" sub="Mismo progenitor (CMLT), distinto lugar de diferenciación y distinta identidad molecular." tag="Esquema">
        <NkVsT />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Linfocito T</th><th>Linfocito NK</th></tr></thead>
          <tbody>
            <tr><td>Origen</td><td>CMLT</td><td>CMLT</td></tr>
            <tr><td>Dónde se diferencia</td><td>Timo</td><td>Médula ósea</td></tr>
            <tr><td>Receptores / marcadores del linaje T</td><td>Sí</td><td><b>No</b></td></tr>
            <tr><td>Morfología</td><td>Linfocito pequeño, núcleo denso</td><td>Linfocito <b>grande</b> con <b>gránulos</b> citoplasmáticos</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="extra" title="Dato extra: qué hacen las NK">
        Son linfocitos de la inmunidad <b>innata</b>: destruyen células infectadas por virus y células tumorales sin necesidad de una
        sensibilización previa (de ahí «asesinas naturales»). Sus gránulos contienen proteínas citotóxicas, como la perforina y las granzimas, y
        atacan sobre todo a células que han perdido el MHC de clase I. En los frotis de animales domésticos aparecen como «linfocitos
        granulares» (1–10 % de los linfocitos en animales sanos), un grupo que incluye también linfocitos T citotóxicos.{' '}
        <Cite id="statpearls-nk" also={['statpearls-immune', 'eclinpath-leuc']} />
      </Callout>

      <Sec id="organos" />
      <p>
        Juntando todo: el lugar donde maduran los linfocitos B cambia según el grupo animal, mientras que el timo es el órgano de los T en
        todos. Los <T id="organo-linfoide-primario">órganos linfoides primarios</T> son los lugares de producción y selección; los secundarios,
        donde los linfocitos maduros se encuentran con los antígenos y siguen proliferando.
      </p>
      <Diagram title="Órganos linfoides según la especie" sub="Elige el grupo animal: cambia el sitio de maduración de los linfocitos B." tag="Esquema">
        <LymphoidOrgansMap />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Grupo</th><th>Linfocitos B</th><th>Linfocitos T</th><th>NK</th></tr></thead>
          <tbody>
            <tr><td>Mayoría de los mamíferos</td><td>Hígado fetal → <b>MO</b></td><td>Timo</td><td>MO</td></tr>
            <tr><td>Rumiantes y cerdos</td><td>Hígado fetal → MO → <b>placas de Peyer</b></td><td>Timo</td><td>MO</td></tr>
            <tr><td>Aves</td><td><b>Bolsa de Fabricio</b></td><td>Timo</td><td>—</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="extra" title="Dato extra: la «B» viene de «bursa»">
        El papel de la bolsa se descubrió en las aves: en 1956, Glick y Chang observaron que los pollos a los que se les había extirpado la
        bolsa (<i>bursa</i>) de Fabricio no producían anticuerpos. De ahí la letra B, que en los mamíferos coincide, por casualidad, con
        <i> bone marrow</i> (médula ósea, en inglés). La T viene de <b>timo</b>. <Cite id="ribatti-bursa" />
      </Callout>
      <Callout kind="exam" title="Preguntas típicas">
        <ol style={{ margin: 0 }}>
          <li>¿Qué selección elimina a los linfocitos «inútiles» y cuál a los «peligrosos»? (positiva / negativa)</li>
          <li>¿Dónde maduran los B en un bovino, un perro y una gallina? (placas de Peyer / MO / bolsa de Fabricio)</li>
          <li>¿Qué fracción de timocitos se elimina? (más del 95 %)</li>
          <li>¿En qué se diferencian NK y T? (lugar de diferenciación, receptores y marcadores, tamaño y gránulos)</li>
          <li>¿Cuándo se forma una célula plasmática y qué hace? (inflamación en los tejidos; sintetiza y secreta anticuerpos)</li>
        </ol>
      </Callout>
    </Lesson>
  )
}
