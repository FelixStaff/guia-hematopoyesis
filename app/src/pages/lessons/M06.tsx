import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { StainMixer } from '../../components/diagrams/StainMixer'
import { AmplificationTree, EnucleationDiagram, ErythroOriginChain } from '../../components/diagrams/Erythro'
import { RegenTimeline } from '../../components/diagrams/ErythroClinic'
import { ERYTHRO } from '../../content/stages'

export default function M06() {
  return (
    <Lesson
      num={6}
      objectives={[
        'Trazar el camino desde la célula troncal hasta el eritrocito (BFU-E → CFU-E → proeritroblasto → … → reticulocito), con los nombres del capítulo y los de la hematología humana (normoblastos).',
        'Distinguir las tres fases de la eritropoyesis humana (compromiso, expansión dependiente de EPO y maduración terminal) y dar sus cifras: ~2 × 10¹¹ eritrocitos al día, 5–7 días en la MO y 1–2 días como reticulocito en la sangre.',
        'Explicar por qué cambian el tamaño, el núcleo y el color del citoplasma, y deducir el nombre de cada estadio a partir de su color.',
        'Reconocer cada estadio en un frotis de médula ósea (Fig. 6) y distinguir reticulocito y eritrocito en sangre (Fig. 7).',
        'Describir la expulsión del núcleo, el papel del macrófago del islote eritroide y en qué se parece y se diferencia de la mitosis y la apoptosis.',
        'Explicar la función de la reserva de reticulocitos y usar su recuento (0,5–2,5 % en el adulto) como indicador de la actividad eritropoyética.',
        'En veterinaria: distinguir una anemia regenerativa de una no regenerativa y saber por qué el caballo es un caso especial.',
      ]}
      summary={[
        <>Camino: <b>célula troncal → (progenitor megacariocítico-eritroide) → BFU-E → CFU-E → proeritroblasto → eritroblasto (normoblasto) basófilo → policromatófilo → ortocromático → reticulocito → eritrocito</b>. El capítulo llama UFC-GEMM, CMHem-E y UFC-E a los progenitores.</>,
        <>Humano: <b>~2 × 10¹¹ eritrocitos al día</b> (~2 millones por segundo); <b>5–7 días</b> del proeritroblasto al reticulocito en la MO; el reticulocito madura <b>1–2 días</b> en la sangre y es el <b>0,5–2,5 %</b> de los eritrocitos. Fases: <b>compromiso</b>, <b>expansión</b> (EPO, sobre la CFU-E) y <b>maduración terminal</b>. GATA-1 dirige la diferenciación eritroide.</>,
        <>Tres tendencias simultáneas: <b>el tamaño baja</b> (20–25 → 16–18 → 12–15 → 10–15 µm), <b>el núcleo se achica, se condensa y se expulsa</b>, y <b>los ribosomas bajan mientras la hemoglobina se acumula</b> (azul → gris-violeta → rosa).</>,
        <>Los nombres describen el color del citoplasma: <i>basófilo</i> (ARN), <i>policromatófilo</i> (ARN + Hb), <i>ortocromático</i> (Hb, el color "correcto" del eritrocito).</>,
        <>El núcleo picnótico se expulsa con un halo de citoplasma y lo fagocita el <b>macrófago del islote eritroide</b>. La condensación usa piezas de la mitosis (láminas, histonas) y de la apoptosis (caspasa 3), pero es un proceso distinto.</>,
        <><b>Reticulocito</b>: sin núcleo, con algunos ribosomas y mitocondrias; madura en sangre en <b>24–48 h</b>. Hay una reserva medular permanente que se libera en las hemorragias agudas. Su recuento es el indicador por excelencia de la actividad eritropoyética.</>,
        <>(En veterinaria) Una anemia es <b>regenerativa</b> si la médula responde con reticulocitosis, visible a los <b>3–4 días</b> y con pico a los ~7–10. En el perro se cuentan todos los reticulocitos, en el gato solo los <b>agregados</b>, y en el <b>caballo</b> no sirven (se usan el VCM, el RDW y la evolución del hematocrito).</>,
      ]}
    >
      <p>
        La eritropoyesis es la formación de los <T id="eritrocito">eritrocitos</T> (glóbulos rojos). Es el linaje que mejor ilustra la
        lógica de toda la hematopoyesis: una célula grande, inmadura y "dedicada a fabricar" se transforma paso a paso en una célula
        pequeña, especializada y sin capacidad de dividirse. Si entiendes bien este módulo, los demás linajes son variaciones del mismo tema.
      </p>
      <p>
        El capítulo original procede de un libro de histología veterinaria; aquí damos prioridad a los <b>datos humanos</b> y dejamos lo propio de
        los animales en recuadros «En veterinaria». Lo que la célula fabrica se estudia en <Link to="/m/hemoglobina">Hemoglobina</Link>, sus insumos en{' '}
        <Link to="/m/hierro-b12-folato">Hierro, vitamina B12 y ácido fólico</Link> y la vida del producto terminado en{' '}
        <Link to="/m/fisiologia-eritrocito">Fisiología del eritrocito</Link>.
      </p>

      <Sec id="origen" />
      <PdfQuote page={195}>
        La formación de los eritrocitos se inicia en la médula ósea con un progenitor común con los leucocitos y plaquetas, la UFC-GEMM.
        Esta célula pluripotencial se diferencia a CMHem-E (célula madre hematopoyética eritroide) que es unipotente, específica de este
        linaje. Luego esta célula se diferencia a UFC-E, a partir de la cual, mediante proliferación y diferenciación, se forman los proeritroblastos.
      </PdfQuote>
      <p>
        Es decir, hay una fase de <b>progenitores</b>, células que todavía no se reconocen al microscopio (se parecen a linfocitos
        pequeños), y una fase de <b>precursores</b>, células que sí tienen un aspecto característico y que empiezan con el
        proeritroblasto:
      </p>
      <ul>
        <li><T id="ufc-gemm" />: progenitor mieloide común a eritrocitos, leucocitos mieloides y plaquetas.</li>
        <li><T id="ufc-mege" />: aparece en la Fig. 4 entre la UFC-GEMM y la CMHem-E; es bipotente (eritroide + megacariocítica). El texto de esta sección la omite y pasa directamente a la CMHem-E.</li>
        <li><T id="cmhem-e" />: unipotente, solo puede producir células eritroides.</li>
        <li><T id="ufc-e" />: prolifera mucho y genera los proeritroblastos.</li>
      </ul>

      <Diagram title="Cadena de origen del linaje eritroide" sub="Basada en las Figs. 4 y 5. La EPO (eritropoyetina) actúa sobre la CMHem-E y la UFC-E (flechas rojas de la Fig. 5)." tag="Esquema">
        <ErythroOriginChain />
      </Diagram>

      <Callout kind="warning" title="Ojo: «pluripotencial»">
        El texto llama a la UFC-GEMM «célula pluripotencial». En sentido estricto es <b>multipotente</b>: puede originar todas las
        células <i>mieloides</i>, pero no linfocitos. Pluripotente, en sentido estricto, solo es la CMHem. Si en un examen
        preguntan por la potencialidad de la UFC-GEMM, la respuesta más precisa es "multipotente (todas las líneas mieloides)".
      </Callout>
      <h3>Los mismos progenitores con los nombres de la hematología humana</h3>
      <p>
        En la literatura médica (y en los apuntes del curso), los progenitores eritroides se definen por las colonias que forman en cultivo:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Hematología humana</th><th>Qué es</th><th>Nombre en el capítulo</th></tr></thead>
          <tbody>
            <tr><td>Célula troncal hematopoyética (HSC)</td><td>Autorrenovable, multipotente</td><td>CMHem</td></tr>
            <tr><td>Progenitor megacariocítico-eritroide (MEP)</td><td>Bipotente: eritrocitos y plaquetas</td><td>UFC-MegE</td></tr>
            <tr><td><b>BFU-E</b> (unidad formadora de brotes eritroides)</td><td>Primer progenitor comprometido <b>solo</b> con el linaje eritroide; forma colonias grandes en «brotes» tras ~1–2 semanas de cultivo</td><td>≈ CMHem-E</td></tr>
            <tr><td><b>CFU-E</b> (unidad formadora de colonias eritroides)</td><td>Progenitor más maduro, de colonias pequeñas; el más sensible a la EPO</td><td>UFC-E</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        La equivalencia CMHem-E ≈ BFU-E es nuestra lectura: el capítulo describe la CMHem-E como el primer progenitor unipotente eritroide, que es la
        definición de la BFU-E. <Cite id="dzierzak-2013" />
      </p>
      <Callout kind="concept" title="Quién da las órdenes: GATA-1, GATA-2 y la EPO">
        <ul style={{ margin: 0 }}>
          <li><b>GATA-2</b> mantiene y hace proliferar a los progenitores tempranos; <b>GATA-1</b> lo sustituye a medida que la célula se compromete y dirige la diferenciación eritroide (genes de globina, de la síntesis del hemo, del receptor de EPO). El detalle del «relevo GATA» está en <Link to="/m/regulacion-genetica">Regulación genética</Link>.</li>
          <li>La <b>EPO</b> es la hormona que regula la eritropoyesis: los apuntes del curso indican que el adulto la produce en un <b>~90 % en el riñón</b> y un <b>~10 % en el hígado</b>, en respuesta a la hipoxia (altitud, enfermedad pulmonar, insuficiencia cardíaca).</li>
        </ul>
      </Callout>
      <Callout kind="warning" title="Ojo: ¿HIF-1 o HIF-2?">
        Los apuntes del curso dicen que la hipoxia activa <b>HIF-1</b>, que estimula la EPO. Es una simplificación: hay dos factores inducibles por
        hipoxia con funciones distintas, y en el adulto el principal regulador de la producción de EPO (en los fibroblastos peritubulares del riñón)
        es <b>HIF-2</b> (su subunidad HIF-2α), mientras que HIF-1 controla sobre todo la glucólisis anaerobia. <Cite id="haase-2013" /> En el examen,
        si se pregunta en general, «HIF» es correcto; si se pregunta específicamente por la EPO renal, la respuesta precisa es <b>HIF-2α</b>.
      </Callout>

      <Sec id="fases" />
      <p>
        Los apuntes del curso dividen la eritropoyesis en tres fases, que encajan con lo anterior:
      </p>
      <div className="grid-3">
        <div className="card"><h4>1 · Compromiso eritroide</h4><p>Célula troncal → MEP → <b>BFU-E</b> → <b>CFU-E</b>. Las células aún no se reconocen al microscopio (parecen linfocitos pequeños).</p></div>
        <div className="card"><h4>2 · Expansión</h4><p>Multiplicación masiva y rápida de la CFU-E y los primeros precursores. Es la fase que depende de la <b>EPO</b>: sin ella, las CFU-E mueren por apoptosis.</p></div>
        <div className="card"><h4>3 · Maduración terminal</h4><p>Proeritroblasto → … → reticulocito: unas 4 divisiones, síntesis de hemoglobina, condensación del núcleo y <b>enucleación</b>.</p></div>
      </div>
      <h3>La eritropoyesis humana en cifras</h3>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Parámetro (humano adulto)</th><th>Valor</th><th>Fuente</th></tr></thead>
          <tbody>
            <tr><td>Producción diaria</td><td><b>~2 × 10¹¹ eritrocitos/día</b> (≈ 2 millones por segundo)</td><td><Cite id="dzierzak-2013" also={['openstax-eritro']} /></td></tr>
            <tr><td>Del proeritroblasto al reticulocito (en la MO)</td><td><b>~5–7 días</b></td><td>apuntes del curso; <Cite id="pathout-eritro" /></td></tr>
            <tr><td>Divisiones de la maduración terminal</td><td>~4 (de 1 proeritroblasto, hasta ~16 eritrocitos)</td><td><Cite id="pathout-eritro" also={['barminko-2016']} /></td></tr>
            <tr><td>Maduración del reticulocito en la sangre</td><td><b>1–2 días</b></td><td><Cite id="statpearls-reti" also={['openstax-eritro']} /></td></tr>
            <tr><td>Reticulocitos en sangre</td><td><b>0,5–2,5 %</b> de los eritrocitos</td><td><Cite id="statpearls-reti" /></td></tr>
            <tr><td>Vida del eritrocito</td><td>~120 días</td><td><Cite id="openstax-eritro" /></td></tr>
            <tr><td>Diámetro del eritrocito</td><td>7–8 µm (7,8 µm en los apuntes del curso)</td><td><Cite id="openstax-eritro" /></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Las cifras cuadran: ley de Little">
        Producción × tiempo de permanencia = población: <Tex>{String.raw`2\times10^{11}\ \text{día}^{-1} \times 120\ \text{días} \approx 2{,}4\times10^{13}`}</Tex>{' '}
        eritrocitos, lo mismo que ~5 millones/µL × ~5 L de sangre. Y el ~1 % de reticulocitos tiene sentido: si cada eritrocito pasa ~1 día de sus ~120
        como reticulocito, la fracción esperada es ~1/120 ≈ 0,8 %; si pasan 2 días, ~1,7 %. (Más detalle en <Link to="/m/fisiologia-eritrocito">Fisiología del eritrocito</Link>.)
      </Callout>
      <Callout kind="concept" title="Eritropoyesis primitiva frente a definitiva">
        La que describe este módulo es la eritropoyesis <b>definitiva</b> (hígado fetal y después médula ósea), que produce eritrocitos pequeños y
        anucleados. Antes, en el saco vitelino, hay una eritropoyesis <b>primitiva</b> que produce eritrocitos grandes y nucleados, con hemoglobinas
        embrionarias, y que madura sobre todo dentro de los vasos. <Cite id="dzierzak-2013" /> Ver <Link to="/m/hematopoyesis-prenatal">Hematopoyesis prenatal</Link> y,
        para el cambio de hemoglobinas, <Link to="/m/hemoglobina">Hemoglobina</Link>.
      </Callout>

      <Sec id="tendencias" />
      <PdfQuote page={195}>
        Mientras ocurre el proceso de diferenciación eritroide disminuye el tamaño de las células y su núcleo; este último se expulsa al
        final del proceso. Simultáneamente, disminuye la cantidad de ribosomas, pero se mantiene la hemoglobina sintetizada previamente y
        como consecuencia el eritrocito maduro es acidófilo.
      </PdfQuote>
      <p>Este párrafo resume todo el proceso. Contiene tres tendencias que ocurren al mismo tiempo:</p>
      <div className="grid-3">
        <div className="card"><h4>1 · El tamaño baja</h4><p>20–25 µm → 16–18 → 12–15 → 10–15 → eritrocito (7–8 µm en el humano <Cite id="openstax-eritro" />; ≈ 7 µm en el perro <Cite id="adili-2016" />). Cada división reparte el citoplasma entre dos hijas.</p></div>
        <div className="card"><h4>2 · El núcleo se apaga</h4><p>Pasa de grande y laxo, con nucléolos, a pequeño y denso, y al final <b>picnótico</b>, hasta que es expulsado. Un núcleo condensado ya no transcribe genes.</p></div>
        <div className="card"><h4>3 · Los ribosomas se cambian por hemoglobina</h4><p>Los ribosomas (ARN, que se tiñe de azul) fabrican hemoglobina (que se tiñe de rosa). Al final la fábrica se desmonta y queda solo el producto.</p></div>
      </div>

      <Callout kind="concept" title="Por qué cambia el color (clave para entender los nombres)">
        <p>
          En una tinción tipo Giemsa, los <b>colorantes básicos</b> (azules) se unen a lo ácido, sobre todo a los ácidos nucleicos (ADN, ARN),
          y la <b>eosina</b> (ácida, rosa) se une a las proteínas básicas, como la hemoglobina. Por eso un citoplasma lleno de
          <T id="polirribosoma"> polirribosomas</T> es <T id="basofilia">basófilo</T> (azul) y uno lleno de hemoglobina es <T id="acidofilia">acidófilo</T> (rosa).
        </p>
        <p>
          Los nombres de los estadios describen literalmente ese color: <b>basófilo</b> = azul; <b>policromatófilo</b> = "ama muchos
          colores" (azul + rosa → gris-violeta); <b>ortocromático</b> = "color correcto", el mismo que el del eritrocito maduro.
        </p>
      </Callout>

      <Diagram title="Colorímetro: ARN + hemoglobina = color del citoplasma" sub="Mueve las dos variables y observa qué estadio se obtiene. Los botones cargan valores típicos de cada estadio.">
        <StainMixer />
      </Diagram>

      <Callout kind="analogy">
        <p>
          Piensa en el color observado como un modelo lineal de dos señales latentes: <Tex>{String.raw`\text{color} \approx w_1\,[\text{ARN}] + w_2\,[\text{Hb}]`}</Tex>.
          A lo largo de la diferenciación, <Tex>{String.raw`[\text{ARN}]`}</Tex> sube primero (se monta la fábrica) y luego baja,
          mientras que <Tex>{String.raw`[\text{Hb}]`}</Tex> crece de forma monótona (es un acumulador: la proteína ya sintetizada «se mantiene»).
          El estadio policromatófilo es justo el cruce de ambas curvas. Es como ver el estado interno de un proceso a través de una única
          métrica agregada: los histólogos nombraron los estadios por esa métrica.
        </p>
      </Callout>

      <Sec id="morfometro" />
      <p>
        El siguiente explorador recorre los seis estadios morfológicos. En modo <b>«A escala»</b> verás el tamaño relativo real (la línea
        discontinua es el estadio anterior). Debajo, un gráfico resume las tendencias de todo el proceso.
      </p>
      <Diagram title="Morfómetro eritroide" sub="Estadios de la Fig. 5. Tamaños humanos (atlas de hematología); en cada ficha se indica también el valor del PDF veterinario.">
        <StageExplorer stages={ERYTHRO} color="var(--l-ery)" showHb />
      </Diagram>

      <Sec id="estadios" />
      <p>A medida que las células se diferencian cambian sus propiedades tintoriales y, por eso, reciben nombres distintos:</p>

      <Callout kind="concept" title="Nomenclatura: «eritroblasto» y «normoblasto»">
        <p>
          El capítulo usa <b>«normoblasto»</b> solo como sinónimo del eritroblasto ortocromático. En la hematología humana, en cambio, se llama
          <b> normoblastos</b> a <i>todos</i> los precursores nucleados de la serie roja normal (el nombre los distingue de los <i>megaloblastos</i>, ver{' '}
          <Link to="/m/hierro-b12-folato">B12 y folato</Link>). Los apuntes del curso usan «eritroblasto policromático» en vez de «policromatófilo». <Cite id="pathout-eritro" />
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Capítulo y curso</th><th>Hematología humana (serie normoblástica)</th></tr></thead>
            <tbody>
              <tr><td>Proeritroblasto</td><td>Pronormoblasto</td></tr>
              <tr><td>Eritroblasto basófilo</td><td>Normoblasto basófilo</td></tr>
              <tr><td>Eritroblasto policromatófilo (policromático)</td><td>Normoblasto policromatófilo</td></tr>
              <tr><td>Eritroblasto ortocromático (normoblasto)</td><td>Normoblasto ortocromático</td></tr>
              <tr><td>Reticulocito</td><td>Reticulocito (eritrocito policromatófilo en el frotis)</td></tr>
            </tbody>
          </table>
        </div>
      </Callout>

      <h3 id="proeritroblasto">Proeritroblasto (pronormoblasto)</h3>
      <p>
        Es el <b>primer precursor reconocible al microscopio</b> de la serie roja. Células <b>grandes y ovaladas</b> (<b>20 a 25 µm</b>). Su núcleo es <b>grande, central y con uno o dos <T id="nucleolo">nucléolos</T></b>. El
        citoplasma es <b>moderadamente basófilo</b>. Después de una división mitótica se diferencian a eritroblastos basófilos.
      </p>
      <p className="small muted">
        Interpretación: los nucléolos fabrican ribosomas, así que su presencia indica que la célula está montando su maquinaria de síntesis.
      </p>

      <h3 id="basofilo">Eritroblasto basófilo (normoblasto basófilo)</h3>
      <p>
        Células más pequeñas (<b>16–18 µm</b>), con un núcleo de menor tamaño y <b>más denso</b>, <b>sin nucléolo evidente</b>. El
        citoplasma es <b>intensamente basófilo</b>, excepto en un área pálida donde se encuentra el <b>complejo de Golgi</b> (flecha delgada de la Fig. 6B).
      </p>
      <p className="small muted">
        Interpretación: es el momento de máxima cantidad de ribosomas (máxima basofilia). Ya no hacen falta nucléolos porque la fábrica de
        ribosomas está completa. El Golgi no capta colorante y por eso queda como un "hueco" claro junto al núcleo.
      </p>

      <h3 id="policromatofilo">Eritroblasto policromatófilo (policromático)</h3>
      <p>
        Son más pequeños (<b>12–15 µm</b>). En su citoplasma se observan <b>áreas basófilas y otras acidófilas</b> (policromatofilia): la
        basofilia se debe a la abundante cantidad de polirribosomas y la acidofilia al depósito de hemoglobina. El tamaño del núcleo
        disminuye y este ocupa, aproximadamente, <b>la mitad del volumen celular</b>.
      </p>

      <h3 id="ortocromatico">Eritroblasto ortocromático o normoblasto</h3>
      <p>
        Los policromatófilos se dividen y se diferencian a eritroblastos ortocromáticos o <T id="eritroblasto-ortocromatico">normoblastos</T> (<b>10–15 µm</b>), con
        <b> citoplasma acidófilo</b> y <b>núcleo pequeño, <T id="picnosis">picnótico</T> y excéntrico</b> (flecha gruesa de la Fig. 6D). Este
        núcleo se expulsa rodeado por un halo de citoplasma y es fagocitado por el macrófago que se encuentra en el islote eritroide (Fig. 3).
      </p>

      <Callout kind="veterinaria" title="En veterinaria: otra nomenclatura">
        En los textos de patología clínica veterinaria se usa a menudo la serie <i>rubri-</i>: <b>rubriblasto</b> (= proeritroblasto),{' '}
        <b>prorrubricito</b> (= eritroblasto basófilo), <b>rubricito</b> (= policromatófilo), <b>metarrubricito</b> (= ortocromático o
        normoblasto) y <b>eritrocito policromatófilo</b> (= reticulocito en el frotis con Giemsa). Son las mismas células con otros nombres. <Cite id="usask-eritro" />
      </Callout>

      <Callout kind="analogy" title="Analogía: un pipeline con amplificación">
        <p>
          Los estadios de proeritroblasto a policromatófilo se dividen; el ortocromático ya no. Si entre el proeritroblasto y el
          ortocromático ocurren <Tex>k</Tex> divisiones, cada proeritroblasto produce <Tex>{'N = 2^k'}</Tex> eritrocitos.
          Es una etapa de <i>fan-out</i> en un pipeline: cada «job» de entrada se multiplica mientras avanza.
        </p>
      </Callout>
      <Diagram title="Amplificación por divisiones" sub="Cada nivel es una ronda de mitosis; el color pasa de azul a violeta mientras se acumula hemoglobina." tag="Modelo">
        <AmplificationTree k={4} />
      </Diagram>
      <Callout kind="extra">
        En humanos y ratones, los estadios proeritroblasto : basófilo : policromatófilo : ortocromático : reticulocito aparecen en proporción{' '}
        <b>1 : 2 : 4 : 8 : 16</b>, es decir, cada proeritroblasto origina del orden de <b>16 eritrocitos</b> (rango 8–32 según el número de
        divisiones); se describen unas <b>3 a 5 divisiones</b> entre la CFU-E y el final de la maduración. <Cite id="barminko-2016" also={['pathout-eritro']} /> El
        capítulo no da esta cifra, pero ayuda a entender por qué la médula responde con rapidez cuando aumenta la EPO. (En veterinaria, el texto de la
        Universidad de Saskatchewan describe hasta 5 divisiones en unos 5 días. <Cite id="usask-eritro" />)
      </Callout>

      <Sec id="hierro-hemo" />
      <p>
        El capítulo dice que «disminuye la cantidad de ribosomas, pero se mantiene la hemoglobina sintetizada previamente». ¿Qué fabrica
        exactamente la célula y con qué materia prima? La <T id="hemoglobina" /> tiene dos partes: cuatro cadenas de <b>globina</b>{' '}
        (proteína) y cuatro grupos <b>hemo</b>, cada uno con un átomo de hierro que une el O₂. <Cite id="msd-rbc" />
      </p>
      <div className="grid-3">
        <div className="card"><h4>Globina: en los ribosomas</h4><p>Se traduce en los polirribosomas del citoplasma. Esta es la «fábrica» que da la basofilia de los estadios tempranos.</p></div>
        <div className="card"><h4>Hemo: en la mitocondria</h4><p>Ocho enzimas: la primera (glicina + succinil-CoA) y la última (la <b>ferroquelatasa</b>, que inserta el Fe²⁺ en la protoporfirina IX) trabajan en la mitocondria; las intermedias, en el citosol. <Cite id="fujiwara-2015" also={['msd-rbc']} /></p></div>
        <div className="card"><h4>Hierro: por la transferrina</h4><p>Los eritroblastos captan el hierro de la transferrina plasmática a través de su receptor (endocitosis). <Cite id="fujiwara-2015" /></p></div>
      </div>
      <p style={{ marginTop: 16 }}>
        Las dos líneas de montaje están sincronizadas: si falta hemo, la cinasa <b>HRI</b> frena la traducción de las globinas; al
        acumularse el hemo durante la diferenciación, HRI se inactiva y la síntesis de globina se dispara. <Cite id="fujiwara-2015" /> Así
        no se fabrica globina «sin pareja». Por eso el citoplasma pasa de azul a rosa: primero se monta la fábrica (ribosomas, ARN →
        basofilia) y después se acumula el producto (hemoglobina, proteína básica que capta la eosina → acidofilia), mientras los ribosomas
        se desmontan.
      </p>
      <Callout kind="ampliacion" title="De dónde sale el hierro: hepcidina y ferroportina">
        <p>
          El hierro sale a la sangre (desde el intestino, el hígado y los macrófagos que reciclan los eritrocitos viejos) a través de un único
          «exportador», la <T id="ferroportina" />. La <T id="hepcidina" />, una hormona del hígado, se une a la ferroportina y provoca su
          degradación: <b>más hepcidina = menos hierro disponible</b>. <Cite id="haase-2013" also={['coffey-ganz-2018']} />
        </p>
        <ul style={{ marginBottom: 0 }}>
          <li><b>Cuando hace falta producir más eritrocitos</b>, los eritroblastos estimulados por la EPO secretan <b>eritroferrona</b>, que reduce la hepcidina y libera el hierro. <Cite id="coffey-ganz-2018" /></li>
          <li><b>En la inflamación</b> la hepcidina sube y el hierro queda «secuestrado»: contribuye a la anemia de la inflamación (y, en veterinaria, a la anemia de la enfermedad renal crónica del gato). <Cite id="vaden-2025" /></li>
          <li>Si falta hierro, la célula fabrica menos hemoglobina por célula y sigue dividiéndose: salen eritrocitos <b>más pequeños y pálidos</b> (microcíticos e hipocrómicos), el signo típico de la ferropenia (en perros y gatos suele deberse a pérdidas crónicas de sangre). <Cite id="usask-ferropenia" /></li>
        </ul>
      </Callout>
      <Callout kind="key" title="Para saber más">
        La estructura de la hemoglobina, las ocho enzimas del hemo (con la ALAS2 regulada por el hierro), los genes de globina y la curva del O₂ están
        en <Link to="/m/hemoglobina">Hemoglobina</Link>; la absorción, el transporte y la regulación del hierro (y la B12 y el folato, necesarios para
        las divisiones), en <Link to="/m/hierro-b12-folato">Hierro, vitamina B12 y ácido fólico</Link>.
      </Callout>

      <Sec id="enucleacion" />
      <p>
        La expulsión del núcleo ocurre dentro de un <T id="islote-eritroide" />: un macrófago central rodeado por precursores eritroides,
        situado cerca del sinusoide (Fig. 3, recuadro 3). Recorre el proceso paso a paso:
      </p>
      <Diagram title="Islote eritroide y enucleación" sub="Reconstrucción esquemática inspirada en el recuadro 3 de la Fig. 3.">
        <EnucleationDiagram />
      </Diagram>

      <PdfQuote page={197}>
        El proceso de condensación nuclear es diferente tanto al que ocurre en la mitosis como al que se desencadena en la apoptosis. Sin
        embargo, incluye cambios en las proteínas lámina y en las histonas como los descriptos durante la mitosis y activación de la enzima
        caspasa 3 como en la apoptosis.
      </PdfQuote>
      <p>
        El eritroblasto reutiliza <b>herramientas</b> de otros dos procesos celulares, pero con otro fin: compactar el núcleo para poder
        expulsarlo <b>sin morir</b> y <b>sin dividirse</b>.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Característica</th><th>Mitosis</th><th>Apoptosis</th><th>Condensación nuclear eritroide</th></tr></thead>
          <tbody>
            <tr><td>Objetivo</td><td>Repartir el ADN en dos células</td><td>Eliminar la célula</td><td>Compactar y expulsar el núcleo; la célula sobrevive</td></tr>
            <tr><td>Cambios en <T id="laminas">láminas</T> e <T id="histonas">histonas</T></td><td>Sí</td><td>—</td><td><b>Sí</b> (como en la mitosis)</td></tr>
            <tr><td>Activación de <T id="caspasa-3" /></td><td>No</td><td>Sí (ejecutora)</td><td><b>Sí</b> (como en la apoptosis)</td></tr>
            <tr><td>Resultado</td><td>Dos células hijas</td><td>Cuerpos apoptóticos fagocitados</td><td>Reticulocito + núcleo fagocitado por el macrófago</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy">
        Es reutilización de código: la célula llama a funciones de dos «librerías» (<code>mitosis.condenseChromatin()</code> y
        <code> apoptosis.activateCaspase3()</code>) para construir un programa nuevo, <code>enucleate()</code>, que no es ninguno de los dos.
      </Callout>
      <Callout kind="ampliacion" title="Cómo se expulsa el núcleo en los mamíferos (estudios en células humanas y de ratón)">
        <ol style={{ marginBottom: 8 }}>
          <li><b>Condensación</b>: mientras sube la hemoglobina, aumentan las desacetilasas de histonas y baja la acetiltransferasa Gcn5; la cromatina se compacta y el núcleo se reduce. <Cite id="ji-2011" /></li>
          <li><b>Polarización</b>: el núcleo se desplaza hacia un polo de la célula (por eso el ortocromático tiene el núcleo excéntrico).</li>
          <li><b>Expulsión</b>: un <b>anillo contráctil de actina</b> (vía Rac–mDia2) estrangula la célula en un proceso parecido a la citocinesis: de un lado queda el núcleo rodeado de un poco de citoplasma y membrana (el <i>pirenocito</i>); del otro, el reticulocito. <Cite id="ji-2011" /></li>
          <li><b>Fagocitosis</b>: el pirenocito expone fosfatidilserina durante unos minutos tras la expulsión y el macrófago central del islote lo engulle. <Cite id="deback-2014" /></li>
        </ol>
        <p style={{ marginBottom: 0 }}>
          <b>El capítulo frente a la literatura:</b> el texto menciona la activación de la caspasa 3, que se ha descrito en eritroblastos; la revisión de
          Ji y colaboradores señala, sin embargo, que la condensación y la enucleación podrían <b>no requerir</b> caspasas. <Cite id="ji-2011" /> Es un
          punto aún en discusión: para el examen, quédate con la idea del capítulo (herramientas «prestadas» de la mitosis y la apoptosis) y con que el
          mecanismo de expulsión se parece a una citocinesis asimétrica.
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: ¿por qué no tienen núcleo?">
        Al final de la maduración el eritrocito pierde el núcleo y, por autofagia, también los ribosomas y las mitocondrias. La explicación
        más aceptada es mecánica: los eritrocitos de mamífero son <b>más deformables</b> que los eritrocitos nucleados de las aves, lo que
        les permite atravesar lechos capilares estrechos; también suele mencionarse que queda más volumen libre para la hemoglobina. Los
        eritrocitos de las <b>aves</b>, reptiles y otros vertebrados no mamíferos <b>conservan el núcleo</b> (en las aves son ovales y
        con núcleo oval). Entre los mamíferos domésticos, los camélidos tienen eritrocitos sin núcleo pero <b>elípticos</b> en lugar de
        bicóncavos. <Cite id="barminko-2016" also={['msd-rbc']} />
      </Callout>

      <Sec id="reticulocitos" />
      <PdfQuote page={197}>
        Las siguientes células de la serie eritroide que se originan son los reticulocitos, son eritrocitos inmaduros, que presentan algunos
        ribosomas y mitocondrias en su citoplasma (Fig. 7). Los reticulocitos se liberan a la circulación y maduran en 24-48 h (al finalizar
        la síntesis de hemoglobina), es decir, se convierten en eritrocitos.
      </PdfQuote>
      <ul>
        <li><b>Reticulocito</b>: ya no tiene núcleo, pero conserva algunos ribosomas, así que todavía sintetiza un poco de hemoglobina. Esos ribosomas residuales le dan un tono ligeramente azulado (flecha delgada de la Fig. 7).</li>
        <li><b>Maduración</b>: en sangre, en <b>24–48 h</b>, cuando termina la síntesis de hemoglobina, se convierte en <b>eritrocito</b>.</li>
        <li><b>Reserva</b>: existe una reserva permanente de reticulocitos en la MO, que se liberan si se produce una gran pérdida de eritrocitos, como en las <T id="hemorragia-aguda">hemorragias agudas</T> (pérdidas masivas y rápidas de sangre por pérdida de la integridad de la pared de los vasos sanguíneos).</li>
      </ul>
      <Callout kind="analogy">
        La reserva de reticulocitos funciona como un <b>buffer precargado</b> o un <i>warm pool</i> de instancias: la producción desde cero
        (de UFC-E a reticulocito) tarda días, así que el sistema mantiene un stock casi terminado para absorber picos de demanda
        inmediatos mientras la fábrica (estimulada por la EPO, módulo 5) aumenta su capacidad.
      </Callout>
      <Callout kind="key" title="En el humano">
        El reticulocito madura en la sangre en <b>1–2 días</b> (coincide con las 24–48 h del capítulo) y representa el <b>0,5–2,5 %</b> de los
        eritrocitos del adulto. <Cite id="statpearls-reti" /> Como su vida en sangre es corta y fija, su número es una «foto» de lo que la médula
        produjo en los últimos días: por eso el recuento de reticulocitos es <b>el indicador por excelencia de la actividad eritropoyética</b>. Su
        corrección por el hematocrito se ve en <Link to="/m/hemograma">Valores e índices del hemograma humano</Link>.
      </Callout>
      <Callout kind="extra" title="Dato extra: cómo se ven y se cuentan los reticulocitos">
        Para contarlos se usan <b>tinciones supravitales</b> (sobre células vivas, antes de fijar), como el <b>azul de metileno nuevo</b>{' '}
        o el azul de cresil brillante: tiñen el ARN ribosómico residual, que precipita en forma de gránulos o de una red («retículo», de
        ahí el nombre). En el frotis con Giemsa o Wright, esas mismas células se ven como <b>policromatófilos</b> (azul-violeta). <Cite id="burton-lalande" also={['eclinpath-regen']} /> Hoy
        los analizadores automáticos los cuentan con colorantes fluorescentes de ARN.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: los reticulocitos según la especie">
        <p style={{ marginBottom: 0 }}>
          El recuento indica si una anemia es <b>regenerativa</b> (la MO responde) o <b>no regenerativa</b>, y hay grandes diferencias
          entre especies: el <b>perro</b> es la especie con mayor capacidad de liberar formas inmaduras; el <b>gato</b> tiene dos tipos de
          reticulocitos (<b>agregados</b> y <b>punteados</b>); los <b>rumiantes</b> no muestran policromatófilos en la salud y los liberan
          en anemias intensas; y en el <b>caballo</b> no se ven reticulocitos en la sangre del animal sano y rara vez aparecen en una
          anemia, porque la médula los retiene hasta que maduran: su regeneración no se puede evaluar con reticulocitos. <Cite id="eclinpath-regen" also={['eclinpath-normal', 'usask-anemia']} /> (Con
          analizadores automáticos sí se detecta una liberación pequeña en caballos muy anémicos o tratados con EPO. <Cite id="cooper-2005" />)
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: cuánto vive un eritrocito">
        <p>
          La vida de un eritrocito en circulación (no confundir con una «vida media» en sentido estadístico: los eritrocitos mueren
          sobre todo por envejecimiento, no al azar) es de unos <b>120 días en el humano</b> <Cite id="openstax-eritro" /> y depende de la especie
          (las demás filas son especies veterinarias y de laboratorio):
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Especie</th><th>Vida del eritrocito</th><th>Fuente</th></tr></thead>
            <tbody>
              <tr><td><b>Humano</b></td><td><b>~120 días</b></td><td><Cite id="openstax-eritro" /></td></tr>
              <tr><td>Perro</td><td>110–120 días</td><td><Cite id="eclinpath-normal" also={['miglio-2023']} /></td></tr>
              <tr><td>Gato</td><td>65–76 días</td><td><Cite id="eclinpath-normal" /></td></tr>
              <tr><td>Caballo</td><td>140–150 días (hasta 155–160 según el estudio)</td><td><Cite id="eclinpath-normal" also={['lumsden-1975', 'miglio-2023']} /></td></tr>
              <tr><td>Bovino</td><td>≈ 160 días (130–160)</td><td><Cite id="eclinpath-normal" also={['miglio-2023']} /></td></tr>
              <tr><td>Cabra</td><td>≈ 125 días</td><td><Cite id="eclinpath-normal" /></td></tr>
              <tr><td>Oveja</td><td>≈ 110–120 días (112 con hierro radiactivo)</td><td><Cite id="giles-1975" /></td></tr>
              <tr><td>Cerdo</td><td>≈ 86 días</td><td><Cite id="smood-2019" /></td></tr>
              <tr><td>Llama</td><td>≈ 60 días</td><td><Cite id="eclinpath-normal" /></td></tr>
              <tr><td>Ratón (laboratorio)</td><td>≈ 55–60 días</td><td><Cite id="miglio-2023" /></td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginBottom: 0 }}>
          Al final de su vida, los macrófagos (sobre todo los del bazo) los retiran de la circulación; en el animal sano, solo ~1 % se
          destruye dentro de los vasos. <Cite id="msd-rbc" /> Los apuntes del curso, para el humano, dan ~90 % de destrucción extravascular y
          ~10 % intravascular: ambas fuentes coinciden en que la vía principal es el macrófago, pero difieren en la fracción intravascular. Ver{' '}
          <Link to="/m/fisiologia-eritrocito">Fisiología del eritrocito</Link>.
        </p>
      </Callout>

      <Sec id="anemia-regenerativa" />
      <p>
        El capítulo explica la reserva de reticulocitos; en la práctica, esa respuesta se <b>mide</b>. Como el reticulocito vive solo 1–2 días en la
        sangre, su recuento es <b>la medida de la actividad eritropoyética de la médula</b>: si la médula responde a una pérdida de eritrocitos (por
        ejemplo, tras una hemorragia), los reticulocitos suben; si no puede responder, no suben. <Cite id="statpearls-reti" /> En el humano adulto el
        intervalo normal es 0,5–2,5 %; cómo se corrige ese porcentaje por el hematocrito se explica en <Link to="/m/hemograma">Valores e índices del hemograma humano</Link>.
      </p>
      <p>
        La respuesta no es inmediata: la EPO sube en horas, pero la médula necesita días para acelerar la producción (es el mismo retardo que
        modela el simulador del módulo de regulación). El resto de esta sección procede del capítulo veterinario y de la patología clínica veterinaria.
      </p>
      <Callout kind="veterinaria" title="En veterinaria: anemia regenerativa y no regenerativa">
        <p>
          En la clínica veterinaria, ante un animal con anemia, la primera
          pregunta es: ¿la médula está respondiendo? Si responde, la anemia es <b><T id="anemia-regenerativa">regenerativa</T></b> (pérdida de sangre o destrucción de
          eritrocitos, con la médula sana); si no, es <b>no regenerativa</b> (el problema está en la producción: enfermedad renal crónica,
          inflamación crónica, enfermedades de la médula…). <Cite id="msd-regen" also={['usask-anemia']} />
        </p>
        <p style={{ marginBottom: 0 }}>
          <b>El retardo: una anemia aguda parece no regenerativa al principio.</b>{' '}
          Tras una hemorragia o una crisis hemolítica, la reticulocitosis tarda <b>3–4 días</b> en hacerse evidente y llega al pico a los
          ~<b>7–10 días</b>, según la especie. Si se mide demasiado pronto, una anemia que sí será regenerativa parece no regenerativa: a veces
          hay que repetir el hemograma a los pocos días. <Cite id="msd-anemia" also={['usask-anemia', 'eclinpath-regen']} /> Es el mismo retardo que
          modela el simulador del módulo 5.
        </p>
      </Callout>
      <Diagram title="En veterinaria: cronología de la respuesta regenerativa tras una hemorragia aguda" sub="Esquema propio con datos de varias fuentes (la curva de EPO procede de ovejas). La banda clara es el periodo en que se detecta el cambio; la oscura, el pico." tag="Ampliación">
        <RegenTimeline />
      </Diagram>
      <p className="small muted">
        Datos: EPO (ovejas) <Cite id="neelakantan-2009" />; reticulocitos del perro <Cite id="msd-anemia" also={['usask-anemia']} />; gato y caballo <Cite id="eclinpath-regen" />.
      </p>
      <Callout kind="veterinaria" title="En veterinaria: cómo se cuantifica y diferencias entre especies">
        <h4>Cómo se cuantifica</h4>
        <ul>
          <li>
            <b>Recuento absoluto de reticulocitos</b> (el más recomendado): <Tex>{String.raw`\text{reticulocitos}/\mu\text{L} = \%\text{reticulocitos} \times \text{eritrocitos}/\mu\text{L}`}</Tex>.
            Un porcentaje alto puede engañar si hay pocos eritrocitos; el valor absoluto no. <Cite id="eclinpath-arc" />
          </li>
          <li>
            <b>Porcentaje corregido</b>: <Tex>{String.raw`\%\text{ret} \times \frac{\text{Hto del paciente}}{\text{Hto normal}}`}</Tex>, con un
            hematocrito normal de 45 % en el perro y 35 % en el gato. Se considera regenerativa por encima de ~1 % en el perro y ~0,4 % en el gato. <Cite id="eclinpath-regen" also={['msd-regen']} />
          </li>
        </ul>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Grado de regeneración (eClinPath)</th><th>Perro (reticulocitos, miles/µL)</th><th>Gato (solo agregados, miles/µL)</th></tr></thead>
            <tbody>
              <tr><td>Nula o inadecuada</td><td>&lt; 92</td><td>&lt; 61</td></tr>
              <tr><td>Dudosa</td><td>93–153</td><td>61–85</td></tr>
              <tr><td>Leve</td><td>154–200</td><td>86–100</td></tr>
              <tr><td>Moderada</td><td>201–300</td><td>101–200</td></tr>
              <tr><td>Marcada</td><td>&gt; 300</td><td>&gt; 200</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small muted">
          Umbrales orientativos de un laboratorio <Cite id="eclinpath-arc" />. El manual MSD usa un corte más simple: regenerativa si hay más de
          60 000/µL en el perro o más de 50 000 agregados/µL en el gato <Cite id="msd-regen" />. Cada laboratorio debe usar sus propios
          intervalos de referencia.
        </p>
        <h4>Diferencias entre especies</h4>
        <ul>
          <li><b>Perro</b>: la especie que más libera formas inmaduras. Se cuentan todos los reticulocitos (agregados y punteados), que viven ~1–2,5 días en sangre. <Cite id="eclinpath-regen" /></li>
          <li>
            <b>Gato</b>: los reticulocitos <b>agregados</b> (con grumos de ARN) pasan a <b>punteados</b> (con puntitos) en 12–24 h, y los punteados
            persisten ~7 días (hasta 21). Por eso solo los agregados reflejan la respuesta <i>actual</i>; muchos punteados sin agregados indican
            una regeneración pasada. <Cite id="eclinpath-regen" also={['burton-lalande']} />
          </li>
          <li>
            <b>Caballo</b>: no se usan reticulocitos. Se evalúa la regeneración con los <b>macrocitos</b> (VCM y RDW suben hacia el día 14, con
            pico a los 21–28 días), la evolución del hematocrito y, si hace falta, una punción de médula ósea. <Cite id="eclinpath-regen" also={['usask-anemia']} />
          </li>
          <li><b>Rumiantes</b>: los policromatófilos indican regeneración en la pérdida aguda de sangre o la hemólisis; el recuento de reticulocitos aporta poco más. <Cite id="eclinpath-regen" /></li>
          <li><b>Camélidos</b>: responden mal a la pérdida de sangre y pueden tardar semanas o meses en recuperarse. <Cite id="eclinpath-regen" /></li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          <b>Ojo: eritrocitos nucleados no es lo mismo que regeneración.</b>{' '}
          Ver eritrocitos nucleados (metarrubricitos) en la sangre sin policromasia no debe tomarse como prueba de regeneración (eClinPath lo
          advierte expresamente para los camélidos): pueden tener otras causas. La prueba de regeneración son los reticulocitos (o, en el
          caballo, los macrocitos). <Cite id="eclinpath-regen" />
        </p>
      </Callout>

      <Sec id="micrografias" />
      <p>
        Ahora aplica todo lo anterior a imágenes reales. Haz clic en los marcadores; también puedes hacer clic en la imagen para ampliarla.
        Fíjate en tres variables: <b>tamaño</b>, <b>color del citoplasma</b> y <b>aspecto del núcleo</b>.
      </p>
      <Figure
        src="fig06.jpg"
        label="Figura 6"
        wide
        caption={<>Microfotografías. Médula ósea (frotis). Células de la línea eritroide. A: proeritroblasto; B: eritroblasto basófilo; flecha delgada: zona del complejo de Golgi; C: eritroblasto policromatófilo; D: eritroblasto ortocromático; flecha gruesa: núcleo picnótico. Metanol–Giemsa. 100x.</>}
        credit="Autora: VU"
        hotspots={[
          { key: 'A', x: 11, y: 30, text: <><b>Proeritroblasto</b>: grande, núcleo enorme con cromatina fina (laxa) que ocupa casi toda la célula; anillo de citoplasma azul.</> },
          { key: 'B', x: 29, y: 22, text: <><b>Eritroblasto basófilo</b>: citoplasma azul intenso; la flecha señala la zona pálida del <b>Golgi</b>, junto al núcleo.</> },
          { key: 'C', x: 53, y: 30, text: <><b>Eritroblasto policromatófilo</b>: más pequeño, citoplasma gris-violeta (azul + rosa), núcleo más denso.</> },
          { key: 'C·D', x: 74, y: 22, text: <><b>Comparación</b>: a la izquierda un policromatófilo; a la derecha una célula más pequeña con núcleo más condensado, ya en transición a ortocromático.</> },
          { key: 'D', x: 90, y: 60, text: <><b>Eritroblasto ortocromático</b>: citoplasma pálido-rosado, <b>núcleo picnótico</b> (pequeño, negro-violeta, homogéneo) y excéntrico: está a punto de ser expulsado.</> },
        ]}
      />
      <Figure
        src="fig07.jpg"
        label="Figura 7"
        maxH={460}
        caption={<>Microfotografía. Frotis sanguíneo. Flechas gruesas: eritrocitos maduros; flecha delgada: reticulocito; estrellas: crenocitos. May Grünwald-Giemsa (MG-G), objetivo de 100X y ocular 16X.</>}
        credit="Autor: SRHS"
        hotspots={[
          { key: '1', x: 11, y: 19, text: <><b>Eritrocito maduro</b>: disco rosado con <b>palidez central</b> (es bicóncavo: más delgado en el centro, donde hay menos hemoglobina en el trayecto de la luz).</> },
          { key: '2', x: 33, y: 52, text: <><b>Reticulocito</b>: algo más grande, <b>azul-violeta</b> y sin palidez central. Los ribosomas residuales dan basofilia (la «policromasia» de la sangre).</> },
          { key: '3', x: 50, y: 63, text: <><b>Crenocito</b> (equinocito): eritrocito con el borde festoneado o espiculado. Suele ser un <b>artefacto</b> de la muestra (almacenamiento, exceso de EDTA); ver el recuadro bajo la figura.</> },
        ]}
      />
      <Callout kind="extra" title="Dato extra: los crenocitos suelen ser un artefacto">
        La crenación (formación de <b>equinocitos</b>, eritrocitos con espículas cortas y regulares) aparece con frecuencia como cambio
        <i> in vitro</i>: por el envejecimiento de la muestra almacenada o por <b>exceso de EDTA</b> cuando se llena poco el tubo (el EDTA es
        hipertónico y deshidrata los eritrocitos). Por eso se recomienda hacer el frotis en el momento de la extracción. <Cite id="eclinpath-sample" />
      </Callout>
      <Figure
        src="fig05.jpg"
        label="Figura 5"
        maxH={420}
        caption={<>Esquema. Eritropoyesis. UFC-GEMM: unidad formadora de colonias granulocítica-eritroide-monocítica-megacariocítica; CMHem-E: célula madre hematopoyética eritroide; EPO: eritropoyetina.</>}
        credit="Autora: VU"
      />
      <Callout kind="exam" title="Cómo identificar el estadio en un examen práctico">
        <ol style={{ margin: 0 }}>
          <li>¿Tiene núcleo? No → reticulocito (azulado, sin palidez) o eritrocito (rosa, con palidez central).</li>
          <li>¿Tiene nucléolos y cromatina fina, y es muy grande? → proeritroblasto.</li>
          <li>¿Citoplasma azul intenso con un halo claro junto al núcleo? → eritroblasto basófilo.</li>
          <li>¿Citoplasma gris-violeta y núcleo de la mitad del tamaño celular? → policromatófilo.</li>
          <li>¿Citoplasma rosado y núcleo pequeño, negro y excéntrico? → ortocromático (normoblasto).</li>
        </ol>
      </Callout>
    </Lesson>
  )
}
