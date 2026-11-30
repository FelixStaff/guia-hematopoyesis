import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { CytokineExplorer, CytokineMatrix, EpoLoop, EpoSimulator, ProducersDiagram } from '../../components/diagrams/Regulation'
import { EpoPathway } from '../../components/diagrams/EpoPathway'

export default function M05() {
  return (
    <Lesson
      num={5}
      objectives={[
        'Nombrar las células que secretan las citocinas reguladoras en la médula ósea.',
        'Recitar las 8 filas de la tabla de regulación: qué hace cada citocina y sobre qué células actúa.',
        'Distinguir factores estimulantes de inhibidores, y factores multilinaje de factores específicos de linaje.',
        'Explicar la eritropoyesis como un lazo de realimentación negativa controlado por la EPO.',
        'Recorrer la cascada molecular de la EPO (PHD → HIF-2α → gen EPO → EPO-R/JAK2-STAT5) y relacionarla con la anemia de la enfermedad renal crónica y sus fármacos.',
        'Predecir, con el simulador, qué ocurre tras una hemorragia aguda o en la altura, y por qué existe la reserva de reticulocitos.',
      ]}
      summary={[
        <>Las <b>citocinas y factores de crecimiento</b> actúan sobre distintas líneas y estadios; las secretan las <b>células reticulares</b>, las <b>reticulares adventicias</b>, las <b>endoteliales</b>, los <b>osteoblastos</b> y las <b>células del endostio</b>.</>,
        <><b>Estimulantes</b>: M-CSF (monocitos), G-CSF (granulocitos; coestimula progenitores inmaduros), GM-CSF (UFC-GM → monocitos, neutrófilos, eosinófilos, basófilos), EPO (eritrocitos), TPO (megacariocitos; coestimula células madre; sinergia con EPO), IL-3 (serie mieloide y CMP).</>,
        <><b>Inhibidores</b>: TGF-β y TNF-α inhiben a los progenitores inmaduros pluripotenciales, pero estimulan a los maduros.</>,
        <>Hay factores <b>multilinaje</b> (IL-3, GM-CSF, TPO sobre células madre) y factores <b>específicos de linaje</b> (EPO, M-CSF, G-CSF).</>,
        <>La EPO forma un <b>lazo de realimentación negativa</b>: menos O₂ → más EPO → más eritrocitos → más O₂ → menos EPO. La reserva de reticulocitos cubre el retardo de varios días de la producción.</>,
        <>(Ampliación) El sensor son las <b>prolil-hidroxilasas</b> (PHD), que con O₂ marcan a HIF-2α para su destrucción; en la hipoxia, HIF-2α activa el gen de la EPO en las <b>células REP</b> del riñón. La EPO actúa sobre la UFC-E vía <b>JAK2–STAT5</b> y, sobre todo, <b>impide su apoptosis</b>. La ERC destruye ese sensor-productor: de ahí su anemia no regenerativa, tratable con EPO recombinante o con inhibidores de PHD.</>,
      ]}
    >
      <p>
        Hasta ahora vimos el <i>qué</i>: un árbol de células que se diferencian. Este módulo trata el <i>cómo se controla</i>: qué
        señales deciden cuánto se produce de cada linaje y en qué momento. Esas señales son proteínas solubles llamadas{' '}
        <T id="citocina">citocinas</T> o factores de crecimiento.
      </p>

      <Sec id="quien-secreta" />
      <PdfQuote page={194}>
        Las citocinas y factores de crecimiento inducen respuestas en diferentes líneas y estadios de diferenciación. Estas citocinas son
        secretadas por distintas poblaciones celulares que incluyen a las células reticulares del compartimento vascular, las células
        reticulares adventicias, las células endoteliales, los osteoblastos y las células del endostio. Algunas actúan estimulando y otras
        inhibiendo la proliferación o la diferenciación en los diferentes estadios de las células hematopoyéticas.
      </PdfQuote>
      <Diagram title="El nicho como fuente de señales" sub="Esquema propio. Las células del estroma, de la pared vascular y del hueso rodean a los progenitores y les envían citocinas. Pasa el cursor por cada fuente.">
        <ProducersDiagram />
      </Diagram>
      <ul>
        <li><b>Células reticulares</b> (<T id="celula-reticular">estromales</T>) y <b><T id="adventicia">reticulares adventicias</T></b>: las conociste en el módulo 2 como «esqueleto» del órgano; aquí se revela su otra función, la de emisoras de señales.</li>
        <li><b>Células endoteliales</b> del sinusoide.</li>
        <li><b><T id="osteoblasto">Osteoblastos</T></b> y <b>células del <T id="endostio" /></b>, en la superficie del hueso (de ahí la importancia de los nichos endostales, módulo 3).</li>
      </ul>
      <p>
        Fíjate en la expresión «<b>en diferentes líneas y estadios</b>»: una misma citocina puede actuar sobre varias células del
        árbol, y una misma célula puede recibir varias citocinas a la vez. El resultado depende de la <b>combinación</b>.
      </p>
      <Callout kind="concept" title="Dos efectos posibles: proliferar o diferenciarse">
        Una citocina puede estimular (o inhibir) la <b>proliferación</b> (más divisiones → más células del mismo estadio) o la
        <b> diferenciación</b> (avanzar al estadio siguiente). Ambos efectos aumentan la producción, pero de manera distinta: la
        proliferación amplifica y la diferenciación hace avanzar el proceso.
      </Callout>

      <Sec id="tabla" />
      <p>
        La tabla del capítulo (filas azules = estimulantes; filas rojas = inhibidores) transcrita literalmente, con una columna añadida
        que sitúa cada factor en el árbol de linajes:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Citocina / factor de crecimiento</th><th>Actividad principal (texto original)</th><th>Dónde actúa en el árbol</th></tr></thead>
          <tbody>
            <tr className="row-stim"><td><b><T id="m-csf">CSF-1 o M-CSF</T></b><br /><span className="small muted">Factor estimulante de colonias 1 o de macrófagos</span></td><td>Estimula la producción y diferenciación de los monocitos.</td><td>UFC-M → monocito</td></tr>
            <tr className="row-stim"><td><b><T id="g-csf">G-CSF</T></b><br /><span className="small muted">Factor estimulante de granulocitos</span></td><td>Estimula la producción y diferenciación de los granulocitos. Coestimula los progenitores inmaduros junto con otras citocinas.</td><td>UFC-G → neutrófilos, eosinófilos, basófilos (+ progenitores)</td></tr>
            <tr className="row-stim"><td><b><T id="gm-csf">GM-CSF</T></b><br /><span className="small muted">Factor estimulante de colonias de granulocitos-macrófagos</span></td><td>Estimula a UFC-GM y la diferenciación de monocitos, neutrófilos, eosinófilos y basófilos.</td><td>UFC-GM y toda su descendencia</td></tr>
            <tr className="row-stim"><td><b><T id="epo">EPO</T></b><br /><span className="small muted">Eritropoyetina</span></td><td>Estimula la producción de eritrocitos.</td><td>CMHem-E, UFC-E (Fig. 5)</td></tr>
            <tr className="row-stim"><td><b><T id="tpo">TPO</T></b><br /><span className="small muted">Trombopoyetina</span></td><td>Regulador principal de proliferación y diferenciación de los megacariocitos. Coestimula a las células madre pluripotenciales. Promueve la eritropoyesis de forma sinérgica con la eritropoyetina.</td><td>UFC-MegE, UFC-Meg, megacariocito (+ CMHem; + UFC-E)</td></tr>
            <tr className="row-stim"><td><b><T id="il3">IL-3</T></b><br /><span className="small muted">Interleucina 3</span></td><td>Estimula la serie mieloide y también a la CMP.</td><td>CMP, UFC-GEMM y progenitores mieloides</td></tr>
            <tr className="row-inhib"><td><b><T id="tgf-b">TGF-β</T></b><br /><span className="small muted">Factor de crecimiento transformante β</span></td><td rowSpan={2}>Inhiben a los progenitores inmaduros pluripotenciales, pero estimulan a los maduros.</td><td rowSpan={2}>Inhiben CMHem / CMP (la raíz del árbol)</td></tr>
            <tr className="row-inhib"><td><b><T id="tnf-a">TNF-α</T></b><br /><span className="small muted">Factor de necrosis tumoral α</span></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="exam" title="Cómo memorizar la tabla">
        <ul style={{ margin: 0 }}>
          <li><b>CSF</b> = <i>colony-stimulating factor</i> (factor estimulante de colonias). La letra delante dice la colonia: <b>M</b> (macrófago/monocito), <b>G</b> (granulocito), <b>GM</b> (ambos).</li>
          <li><b>-poyetina</b> = «que fabrica»: eritro-poyetina (eritrocitos), trombo-poyetina (trombocitos = plaquetas).</li>
          <li><b>IL-3</b> = la «multiusos» de la parte alta del árbol mieloide.</li>
          <li><b>Rojo</b> (TGF-β, TNF-α) = el freno de la raíz.</li>
        </ul>
      </Callout>
      <p>La misma información en forma de matriz citocina × célula (+ estimula, (+) coestimula, − inhibe):</p>
      <CytokineMatrix />
      <Figure
        src="tabla-citocinas.jpg"
        label="Tabla"
        light
        caption={<>Regulación molecular de la hematopoyesis (en azul, las primeras seis filas, estimulantes; en rojo, las dos últimas, inhibidores). Imagen original del capítulo.</>}
      />

      <Sec id="red" />
      <p>
        Selecciona una citocina para ver sobre qué células del árbol actúa. Así se ve de un vistazo si es un factor <b>de raíz</b>
        (actúa arriba, sobre células madre), <b>de rama</b> (sobre un progenitor bipotente) o <b>de hoja</b> (sobre un único linaje).
      </p>
      <Diagram title="Red citocina → diana sobre el árbol de linajes" sub="Verde = estimula; verde discontinuo = coestimula o acción secundaria; rojo = inhibe. Dianas según la tabla y las Figs. 5, 10 y 12.">
        <CytokineExplorer />
      </Diagram>
      <Callout kind="analogy" title="Analogía: alcance de variables (global vs. local)">
        <p>
          Los factores <b>multilinaje</b> (IL-3, GM-CSF, y la TPO cuando coestimula a las células madre) se comportan como <b>variables
          globales</b>: se declaran arriba en el árbol y afectan a todo lo que cuelga de ese nodo. Los factores <b>específicos de
          linaje</b> (EPO, M-CSF, G-CSF) son como <b>variables locales</b> de una función: solo modifican una rama.
        </p>
        <p>
          Desde el diseño de sistemas tiene sentido: para aumentar solo los eritrocitos (tras una hemorragia) basta con subir la EPO sin
          tocar a los leucocitos; para una respuesta general (inflamación grave) se usan factores de alcance amplio.
        </p>
      </Callout>
      <Callout kind="concept" title="La paradoja de TGF-β y TNF-α">
        <p>
          Inhiben a los progenitores <b>inmaduros</b> pluripotenciales, pero estimulan a los <b>maduros</b>. Una interpretación útil: frenan
          la entrada de células madre al sistema (protegen el reservorio, en línea con la quiescencia del módulo 4) mientras favorecen a
          las células que ya están avanzadas. El capítulo no especifica qué células «maduras» estimulan, así que en el árbol solo se
          marcan las dianas inhibidas.
        </p>
      </Callout>
      <Callout kind="analogy">
        Es como un <b>rate limiter</b> en la entrada de un pipeline combinado con prioridad para los trabajos ya en curso: se limita
        cuántas tareas nuevas arrancan y se aceleran las que están por terminar.
      </Callout>
      <Callout kind="extra" title="Dato extra: dónde se fabrican fuera de la MO">
        <ul style={{ margin: 0 }}>
          <li>
            <b>EPO</b>: sobre todo en el <b>riñón</b>, en células de tipo fibroblasto del intersticio peritubular (llamadas <b>células REP</b>,
            de <i>renal erythropoietin-producing</i>) de la corteza profunda y la médula externa; no la fabrican los túbulos ni el endotelio.
            Detectan la falta de O₂ mediante el factor de transcripción <b><T id="hif">HIF</T></b> (concretamente HIF-2). El hígado es
            el productor principal en el feto; en el adulto aporta EPO sobre todo cuando la hipoxia es intensa. <Cite id="haase-2013" also={['souma-2015']} />
          </li>
          <li>
            <b>TPO</b>: los <b>hepatocitos</b>. El modelo clásico dice que la producen a ritmo constante y que su concentración libre la
            regulan las plaquetas y los megacariocitos, que la captan y la destruyen (a menos plaquetas, más TPO libre). Hoy se sabe que la
            síntesis hepática también se regula: el hígado capta las plaquetas envejecidas y esto aumenta la producción de TPO; la IL-6 de
            la inflamación también la estimula. <Cite id="hoffmeister-2016" />
          </li>
          <li>
            <b>G-CSF</b>: macrófagos, linfocitos T, endotelio y fibroblastos lo secretan ante estímulos inflamatorios (IL-1, TNF-α, productos
            bacterianos). En la infección bacteriana sistémica, experimentos en ratón muestran que el <b>endotelio</b>, al detectar el LPS
            bacteriano, es la fuente principal. <Cite id="mehta-2015" also={['mitroulis-2018']} />
          </li>
          <li>
            <b>IL-3</b> (y parte del GM-CSF): sobre todo <b>linfocitos T activados</b>, lo que conecta la respuesta inmune con la producción
            de células mieloides. En reposo casi no se detecta, y los ratones sin IL-3 tienen una hematopoyesis normal: es una señal de
            «emergencia» más que de mantenimiento. <Cite id="podolska-2024" also={['mehta-2015']} />
          </li>
        </ul>
      </Callout>
      <Callout kind="extra" title="Dato extra: sinergia EPO + TPO">
        <T id="sinergia">«Sinérgico»</T> significa que el efecto conjunto es mayor que la suma de los efectos por separado. Tiene sentido porque ambas actúan
        sobre la UFC-MegE, el ancestro común de eritrocitos y plaquetas (Fig. 12). En términos de modelo: no es{' '}
        <Tex>{'y = aE + bT'}</Tex> sino algo con un término de interacción, <Tex>{'y = aE + bT + c\\,E\\,T'}</Tex>, con <Tex>{'c > 0'}</Tex>.
      </Callout>

      <Sec id="epo-lazo" />
      <p>
        De todas las citocinas, la EPO es la que mejor ilustra la <b>regulación por demanda</b> mediante <T id="realimentacion-negativa" />. El capítulo dice que «estimula la producción
        de eritrocitos». Si se añade qué la controla (dato extra), aparece un sistema de control clásico:
      </p>
      <Diagram title="Lazo de realimentación negativa de la EPO" sub="Esquema propio (el sensor renal es información extra). El signo − indica que la salida (más O₂) reduce la señal de control (EPO).">
        <EpoLoop />
      </Diagram>
      <ol>
        <li>Si baja el O₂ que llega a los tejidos (por una hemorragia, una anemia o la altura), el riñón lo detecta.</li>
        <li>Secreta más <T id="epo" />.</li>
        <li>La EPO estimula a la <T id="cmhem-e" /> y a la <T id="ufc-e" />: más proliferación y diferenciación eritroide.</li>
        <li>Días después aumenta la masa de eritrocitos y, con ella, el O₂ transportado.</li>
        <li>Al normalizarse el O₂, la secreción de EPO baja: el lazo se cierra.</li>
      </ol>
      <Callout kind="analogy" title="Analogía: un termostato (controlador con retardo)">
        <p>
          Sensor = riñón; señal de control = EPO; actuador = médula ósea; variable controlada = O₂ en los tejidos; perturbaciones =
          hemorragia o altura. Tiene dos dificultades típicas de la ingeniería de control:
        </p>
        <ul>
          <li><b>Retardo</b>: de la UFC-E al reticulocito pasan varios días. Un controlador con retardo y mucha ganancia tiende a <b>sobrepasar</b> el objetivo y oscilar.</li>
          <li><b>Error en estado estacionario</b>: un controlador puramente proporcional necesita un error residual para mantener la señal. En la altura, la EPO no vuelve exactamente al valor basal.</li>
        </ul>
        <p>Comprueba ambos efectos en el simulador.</p>
      </Callout>
      <Callout kind="key" title="Por qué existe la reserva de reticulocitos">
        El retardo de días es inevitable (son las divisiones y la maduración del módulo 6). La médula lo compensa con la{' '}
        <b>reserva de reticulocitos</b> ya casi terminados, que libera de inmediato en las hemorragias agudas. Es una respuesta rápida
        de capacidad limitada que «cubre el hueco» hasta que llega la respuesta lenta pero sostenida de la EPO.
      </Callout>

      <Sec id="epo-molecular" />
      <p>
        El lazo anterior tiene un «sensor de O₂» que el capítulo no describe. Hoy se conoce con detalle a nivel molecular (lo que valió
        el Premio Nobel de Medicina de 2019 a sus descubridores) y es la base de varios fármacos veterinarios. Se puede leer como un{' '}
        <b>pipeline</b> de seis etapas, de la célula renal a la médula ósea: <Cite id="haase-2013" also={['souma-2015', 'barminko-2016']} />
      </p>
      <Diagram title="Circuito molecular de la EPO: del sensor de O₂ al progenitor eritroide" sub="Esquema propio. Arriba, la célula REP del riñón; abajo, la llegada de la EPO a la UFC-E de la médula. Cambia de escenario con los botones." tag="Ampliación">
        <EpoPathway />
      </Diagram>
      <ol>
        <li>
          <b>El factor HIF-2α se fabrica sin parar y se destruye sin parar.</b> Con O₂ suficiente, unas enzimas llamadas{' '}
          <T id="phd">prolil-hidroxilasas (PHD1–3)</T> le añaden grupos –OH. Necesitan tres cosas para funcionar: <b>O₂</b>, hierro (Fe²⁺)
          y 2-oxoglutarato. Por eso actúan como sensor: su actividad depende literalmente del O₂ disponible. <Cite id="haase-2013" />
        </li>
        <li>
          <b>Marca de destrucción.</b> La proteína VHL reconoce a HIF-2α hidroxilado, lo etiqueta con ubiquitina y el proteasoma lo
          degrada. En normoxia, HIF-2α casi no llega a acumularse.
        </li>
        <li>
          <b>Hipoxia.</b> Sin O₂ las PHD se frenan, HIF-2α se estabiliza, entra al núcleo, se une a HIF-β y activa el <b>gen de la EPO</b>.
          Los estudios genéticos en ratón muestran que el regulador principal es HIF-2 (no HIF-1, el que se estudió primero en cultivos). <Cite id="haase-2013" also={['koury-haase-2015']} />
        </li>
        <li>
          <b>Reclutamiento de células REP.</b> El riñón no sube la EPO solo aumentando la producción de cada célula, sino también{' '}
          <b>encendiendo más células</b>: incluso en anemia grave, solo una fracción de las REP está activa en un momento dado. La EPO
          plasmática puede aumentar hasta ~1000 veces en la anemia grave y tiene una vida media corta, de 4–8 h. <Cite id="souma-2015" />
        </li>
        <li>
          <b>Receptor.</b> En la médula, la EPO se une al <b>EPO-R</b> de las UFC-E y de los eritroblastos tempranos. El receptor está
          asociado a la cinasa <b>JAK2</b>, que activa a <b>STAT5</b> (y otras vías: PI3K/AKT y MAPK). <Cite id="haase-2013" />
        </li>
        <li>
          <b>Antiapoptosis.</b> El efecto principal no es «ordenar divisiones», sino <b>impedir que la UFC-E muera</b> (sube la proteína
          antiapoptótica BCL-XL). La formación de BFU-E y UFC-E no requiere EPO: lo que la EPO decide es cuántas sobreviven y terminan de
          madurar. Además acorta la maduración y adelanta la salida de los reticulocitos. <Cite id="barminko-2016" also={['msd-rbc']} />
        </li>
      </ol>
      <Callout kind="analogy" title="Analogía: un interruptor de seguridad y un filtro de supervivencia">
        <p>
          HIF-2α es como un mensaje que el sistema borra continuamente mientras «todo va bien» (hay O₂). Basta con que el borrador se
          detenga para que el mensaje se acumule y dispare la alarma: es un <i>dead man&apos;s switch</i>, que se activa por la{' '}
          <i>ausencia</i> de una señal. Matemáticamente, si HIF se sintetiza a ritmo <Tex>{'s'}</Tex> y se degrada con una tasa{' '}
          <Tex>{String.raw`k_{\text{deg}}(\mathrm{O_2})`}</Tex>, su nivel estacionario es <Tex>{String.raw`s/k_{\text{deg}}(\mathrm{O_2})`}</Tex>:
          cuando la degradación se frena, el nivel se dispara de forma muy no lineal.
        </p>
        <p style={{ marginBottom: 0 }}>
          La EPO, por su parte, no es un «acelerador» de la fábrica sino un <b>filtro de supervivencia</b>: la médula produce de más
          UFC-E y, sin EPO suficiente, muchas se descartan por apoptosis. Subir la EPO equivale a relajar el umbral del filtro.
        </p>
      </Callout>
      <Callout kind="ampliacion" title="Clínica veterinaria: la anemia de la enfermedad renal crónica y sus fármacos">
        <p>
          En la <b>enfermedad renal crónica (ERC)</b>, las células REP se transforman en miofibroblastos que forman cicatriz y pierden la
          capacidad de producir EPO <Cite id="souma-2015" />. El resultado es una <b>anemia no regenerativa</b>, muy frecuente en el gato
          (hasta el 65 % de los gatos con ERC, más cuanto más avanzada) y también presente en el perro; contribuyen además una vida más
          corta de los eritrocitos y la alteración del hierro por la inflamación (hepcidina alta). <Cite id="vaden-2025" also={['fiocchi-2017']} />
        </p>
        <ul>
          <li>
            <b>EPO recombinante humana (rHuEPO)</b>: funciona, pero al ser una proteína de otra especie puede inducir anticuerpos que
            también neutralizan la EPO propia del animal y causan <b>aplasia pura de la serie roja</b>. La <b>darbepoetina</b> parece
            provocarla con menos frecuencia: en 33 perros con ERC, el 85 % alcanzó un hematocrito ≥ 30 % y en 2 se sospechó aplasia. <Cite id="fiocchi-2017" also={['vaden-2025']} />
          </li>
          <li>
            <b>Inhibidores de PHD</b>: en lugar de dar EPO, bloquean el sensor y hacen que el riñón «crea» que hay hipoxia. El{' '}
            <b>molidustat</b> (oral) recibió en 2023 la aprobación condicional de la FDA para la anemia no regenerativa de la ERC felina; en
            gatos sanos eleva la EPO y el hematocrito a partir del día 14. <Cite id="fda-molidustat" also={['boegel-2024', 'koury-haase-2015']} />
          </li>
          <li>
            <b>Caballos</b>: el uso de rHuEPO como dopaje puede inducir anticuerpos contra la EPO equina y una anemia mortal. <Cite id="cooper-2005" />
          </li>
        </ul>
      </Callout>
      <Callout kind="ampliacion" title="EPO y hierro: dos lazos acoplados">
        Fabricar más eritrocitos exige más hierro. HIF-2 también aumenta la absorción intestinal de hierro y, por otro lado, los
        eritroblastos estimulados por la EPO secretan <b>eritroferrona</b>, que reduce la <T id="hepcidina" /> del hígado. Con menos
        hepcidina queda activa la <T id="ferroportina" />, el «exportador» que deja salir el hierro de los enterocitos y de los
        macrófagos hacia la sangre. <Cite id="haase-2013" also={['coffey-ganz-2018']} /> El módulo 6 retoma este punto.
      </Callout>

      <Sec id="simulador" />
      <p>
        Un modelo de ecuaciones diferenciales mínimo del lazo anterior, integrado con el método de Euler en tu navegador
        (Δt = 0,02 días). Las variables están normalizadas (1 = valor normal):
      </p>
      <div className="grid-2">
        <Tex block>{String.raw`\begin{aligned}
O &= a\,H, \qquad d = 1 - O\\
\frac{dE}{dt} &= \frac{e^{\,g\,d} - E}{\tau_E}\\
f(E) &= \frac{E_{\max}\,E}{E_{\max}-1+E}
\end{aligned}`}</Tex>
        <Tex block>{String.raw`\begin{aligned}
\frac{dP_1}{dt} &= p_0 f(E) - kP_1\\
\frac{dP_{i}}{dt} &= k(P_{i-1}-P_{i}),\ i=2,3\\
\frac{dH}{dt} &= kP_3 + \rho - \frac{H}{L}\\
\frac{dR}{dt} &= \text{recarga} - \rho
\end{aligned}`}</Tex>
      </div>
      <ul className="small">
        <li><Tex>{'O = aH'}</Tex>: el O₂ entregado es proporcional a la masa eritrocitaria <Tex>{'H'}</Tex>; <Tex>{'a<1'}</Tex> en la altura (aire con menos O₂). <Tex>{'d'}</Tex> es el <b>déficit</b> (el error del controlador).</li>
        <li><Tex>{'E'}</Tex>: la EPO tiende a <Tex>{'e^{gd}'}</Tex>, es decir, crece <b>exponencialmente</b> con la hipoxia (ganancia <Tex>{'g'}</Tex>), con una constante de tiempo <Tex>{String.raw`\tau_E \approx 0{,}35`}</Tex> días (≈ 8 h).</li>
        <li><Tex>{'f(E)'}</Tex>: la respuesta medular es <b>saturable</b> (como mucho <Tex>{String.raw`E_{\max}=5`}</Tex> veces la basal) y <Tex>{'f(1)=1'}</Tex>.</li>
        <li><Tex>{String.raw`P_1\to P_2\to P_3`}</Tex>: precursores en maduración; tres compartimentos en serie con <Tex>{String.raw`k = 3/\tau`}</Tex> dan un <b>retardo</b> medio <Tex>{String.raw`\tau`}</Tex> (distribución de Erlang).</li>
        <li><Tex>{'H'}</Tex>: recibe los eritrocitos nuevos y la reserva liberada (<Tex>{String.raw`\rho = cR\max(0, d-\varepsilon)`}</Tex>) y pierde los envejecidos (<Tex>{'H/L'}</Tex>, donde <Tex>{'L'}</Tex> es la vida del eritrocito: 115 días en el perro por defecto).</li>
        <li><Tex>{'R'}</Tex>: reserva medular de reticulocitos, que se vacía con la hipoxia y se recarga lentamente. Con <Tex>{'p_0 = 1/L'}</Tex>, el estado <Tex>{'H = E = 1'}</Tex> es estacionario.</li>
      </ul>
      <Diagram title="Simulador: hemorragia, altura y recuperación" sub="Modelo conceptual. Arriba, la masa eritrocitaria y la reserva; abajo, la EPO en escala logarítmica. La línea roja vertical marca la perturbación (día 5)." tag="Simulación">
        <EpoSimulator />
      </Diagram>
      <Callout kind="ampliacion" title="¿De dónde salen los parámetros? (revisión con fuentes)">
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Parámetro</th><th>Valor en el modelo</th><th>Qué dicen las fuentes</th></tr></thead>
            <tbody>
              <tr><td><Tex>{String.raw`\tau_E`}</Tex> (inercia de la EPO)</td><td>0,35 días</td><td>Vida media plasmática de la EPO de 4–8 h; la constante de tiempo equivalente es <Tex>{String.raw`t_{1/2}/\ln 2 \approx 6\text{–}12`}</Tex> h. <Cite id="souma-2015" /> En ovejas anémicas, la EPO llega a su pico a los 0,5–2,6 días; en el modelo, ≈ 1 día después de la hemorragia. <Cite id="neelakantan-2009" /></td></tr>
              <tr><td><Tex>{'g'}</Tex> (ganancia)</td><td>7</td><td>Con un déficit del 30 % la EPO sube ≈ 7×, y con uno del 60 %, ≈ 66×. Las fuentes describen aumentos de cientos a ~1000 veces en la anemia grave, así que el orden de magnitud es razonable. <Cite id="souma-2015" also={['haase-2013']} /></td></tr>
              <tr><td><Tex>{String.raw`E_{\max}`}</Tex></td><td>5</td><td>En ovejas flebotomizadas, la EPO endógena multiplica por ~5 la producción de hemoglobina (función saturable de tipo Hill o Emax). <Cite id="freise-2007" /></td></tr>
              <tr><td><Tex>{String.raw`\tau`}</Tex> (retardo de maduración)</td><td>5 días</td><td>El precursor eritroide hace hasta 5 divisiones en ~5 días <Cite id="usask-eritro" />. Los reticulocitos suben a los 2–4 días y llegan al pico a los ~7–10 días <Cite id="usask-anemia" />. En el modelo, la producción nueva llega al pico ~9 días después de la hemorragia (en ovejas, el pico de reticulocitos se observó al día 8 <Cite id="neelakantan-2009" />).</td></tr>
              <tr><td><Tex>{'L'}</Tex> (vida del eritrocito)</td><td>perro 115 · gato 70 · caballo 145 · bovino 160 días</td><td>Perro 110–120, gato 65–76, caballo 140–150, bovino ~160 días. <Cite id="eclinpath-normal" /></td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginBottom: 0 }}>
          Consecuencia interesante del modelo: como la producción basal es <Tex>{'p_0 = 1/L'}</Tex> y la máxima es <Tex>{String.raw`E_{\max}\,p_0`}</Tex>,
          una especie con eritrocitos <b>longevos</b> tiene una producción basal más baja y <b>tarda más</b> en reponer el mismo porcentaje de
          masa (en el simulador, el gato recupera el 95 % en ≈ 12 días tras la hemorragia y el bovino en ≈ 24). En la realidad, los
          caballos son especialmente lentos: tras perder ~63 % de la masa eritrocitaria tardaron 63–98 días en recuperar los valores
          previos. <Cite id="lumsden-1975" />
        </p>
      </Callout>
      <Callout kind="warning" title="Modelo conceptual, no clínico">
        Los parámetros tienen un orden de magnitud razonable según las fuentes de la tabla, pero el modelo <b>no está ajustado</b> a datos de
        ninguna especie (varios valores proceden de ovejas o de humanos). Sirve para entender la <i>forma</i> de la respuesta (caída brusca,
        pico de EPO en el primer día, pico de producción hacia la semana, recuperación en semanas), no para predecir valores clínicos.
      </Callout>
      <Callout kind="exam" title="Experimentos sugeridos">
        <ol style={{ margin: 0 }}>
          <li><b>Hemorragia con y sin reserva</b>: activa y desactiva la reserva de reticulocitos. Con reserva, la masa repunta en las primeras horas o días; sin reserva, la curva queda «plana» hasta que llegan las células nuevas (unos τ días después).</li>
          <li><b>Retardo largo + ganancia alta</b> (τ = 10, g = 14): la masa sobrepasa 1 y oscila. El retardo desestabiliza el control.</li>
          <li><b>Ganancia baja</b> (g = 2): la recuperación es lenta, porque el sistema responde poco a la hipoxia.</li>
          <li><b>Altura</b>: para compensar el 20 % menos de O₂ del aire haría falta una masa de 1,25, pero el modelo se estabiliza en ≈ 1,21 y la EPO se queda algo por encima de 1. Es el error en estado estacionario de un control proporcional.</li>
          <li><b>Especies</b>: repite la hemorragia con gato, perro, caballo y bovino. ¿Por qué tarda más la especie con eritrocitos más longevos? (Pista: compara <Tex>{'p_0 = 1/L'}</Tex>.)</li>
        </ol>
      </Callout>
    </Lesson>
  )
}
