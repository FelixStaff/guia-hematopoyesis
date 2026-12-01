import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { MarrowCrossSection, SinusoidWall } from '../../components/diagrams/Marrow'
import { BoneTypesDiagram, RedYellowSlider, StromaAnatomy } from '../../components/diagrams/MarrowStructure'
import { MarrowNicheDiagram } from '../../components/diagrams/MarrowNiche'
import { CellularityByAge, MarrowCirculation, SkeletonMarrowExplorer } from '../../components/diagrams/HumanMarrow'
import { MarrowMicroenvDiagram } from '../../components/diagrams/MarrowMicroenv'

export default function M02() {
  return (
    <Lesson
      num={2}
      objectives={[
        'Ubicar la médula ósea en los huesos (planos y largos) y listar dónde persiste la MO roja en el adulto humano.',
        'Describir cómo cambia la distribución de la MO roja desde el nacimiento hasta la adultez (ley de Neumann) y estimar la celularidad esperada según la edad.',
        'Dar órdenes de magnitud de la MO humana: masa de MO activa e inactiva, número de células y proporción de grasa.',
        'Diferenciar la MO roja de la amarilla, explicar cómo se interconvierten y por qué la grasa medular se considera un tejido endocrino.',
        'Describir los dos compartimentos de la MO y qué contiene cada uno (parénquima, estroma, sinusoides, vena central).',
        'Explicar el microambiente medular: nicho endostal frente a vascular, componente mesenquimal (matriz y citocinas), osteoblastos, adipocitos e islotes eritroides.',
        'Trazar la irrigación de la MO de un hueso largo (arteria nutricia → sinusoides → seno venoso central) y su inervación.',
        'Describir la pared del sinusoide y las funciones de las células reticulares adventicias, y explicar cómo salen las células maduras a la sangre.',
        'Explicar por qué la MO es un órgano linfoide primario y reconocer los compartimentos en una microfotografía y en una biopsia de cresta ilíaca.',
        'Ampliación: relacionar las células adventicias con las células CAR/LepR+ y explicar la movilización con G-CSF (eje CXCL12/CXCR4).',
      ]}
      summary={[
        <>La MO está formada por <b>tejido conectivo reticular + células hematopoyéticas</b>. Se aloja entre las <b>trabéculas</b> de huesos planos (ilion, esternón) y en la <b>cavidad medular</b> de huesos largos (fémur, húmero).</>,
        <><b>Humano</b>: al nacer toda la MO es roja. La conversión a amarilla avanza <b>de la periferia al centro</b> (ley de Neumann): manos y pies primero, luego antebrazos y piernas, luego la mitad distal del fémur y del húmero. Hacia los 25 años se alcanza el patrón adulto: MO roja en el <b>esqueleto axial</b> (vértebras, costillas, esternón, cráneo), la <b>pelvis</b>, las escápulas y los <b>extremos proximales del fémur y del húmero</b>.</>,
        <>Cifras humanas de referencia (ICRP): MO activa ≈ <b>1170 g</b> en el hombre y <b>900 g</b> en la mujer adultos (50 g al nacer); MO inactiva ≈ 2,5 y 1,8 kg. La grasa ocupa ~70 % del volumen medular del adulto. La celularidad se estima con la regla «<b>100 − edad</b>», aunque los datos medidos bajan más despacio (~3 % por década).</>,
        <><b>MO roja</b> = hematopoyética; <b>MO amarilla</b> = adipocitos, sin hematopoyesis. Se interconvierten (tras una gran hemorragia, la amarilla vuelve a roja). La grasa medular es además un <b>tejido endocrino</b> (adiponectina) y, en el modelo clásico, los adipocitos <b>inhiben</b> la hematopoyesis.</>,
        <><b>Compartimento hematopoyético</b>: parénquima (CMHem, UFC, linajes) en un estroma de células reticulares, fibras reticulares, macrófagos y adipocitos, con sustancia fundamental de proteoglicanos y glicoproteínas multiadhesivas (fibronectina, laminina). Forma columnas entre los sinusoides.</>,
        <><b>Microambiente</b>: nicho <b>endostal</b> (osteoblastos; citocinas + matriz; protege y mantiene en reposo a las CMHem) y nicho <b>vascular</b> (endotelio + células mesenquimales; proliferación, diferenciación y salida). Componente mesenquimal: fibronectina, colágeno I y III, heparán sulfato, ácido hialurónico, IL-1, 6, 7, 8, 11 e IFN-β. Osteoblastos: IL-1, IL-6, VEGF, Ang-1, CXCL12. Componente hematopoyético: islotes eritroides con macrófagos productores de CSF.</>,
        <><b>Compartimento vascular</b>: arteria nutricia → arterias medulares → arteriolas radiales → <b>sinusoides</b> (endotelio con poros con diafragma, lámina basal discontinua) → seno o vena central → venas nutricias y transcorticales. Fibras simpáticas acompañan a los vasos. Las células maduras pasan por las <b>uniones intercelulares del endotelio</b>.</>,
        <><b>Células reticulares adventicias</b>: pericitos especiales; prolongaciones + fibras reticulares = red de sostén; actina de músculo liso (contráctiles); secretan colágeno III; se diferencian a adipocitos (roja → amarilla). <i>En veterinaria</i>: cubren 2/3 del sinusoide en el ratón y 1/4 en el perro.</>,
        <><i>Ampliación</i>: las adventicias corresponden en gran parte a las <b>células CAR/LepR+</b>, principal fuente de CXCL12 y SCF; el nicho es sobre todo <b>perivascular</b>. El G-CSF baja el CXCL12 y <b>moviliza</b> CMHem a la sangre.</>,
      ]}
    >
      <p>
        Antes de estudiar cómo se fabrican las células de la sangre, conviene conocer la «fábrica». La <T id="mo">médula ósea</T> (MO) es
        un órgano contenido dentro de algunos huesos. En la etapa posnatal es el sitio principal de la hematopoyesis y, además, un{' '}
        <T id="organo-linfoide-primario">órgano linfoide primario</T>. En este módulo veremos dónde está en el ser humano y cómo cambia con
        la edad, de qué está hecha, qué señales recibe de su entorno y cómo salen sus productos a la sangre.
      </p>

      <Sec id="ubicacion" />
      <PdfQuote page={189}>
        La médula ósea está constituida por tejido conectivo reticular y células hematopoyéticas. Se encuentra en los espacios existentes
        entre las trabéculas de algunos huesos planos, como el ilion y el esternón, y en la cavidad medular de ciertos huesos largos, como
        el fémur y el húmero.
      </PdfQuote>
      <p>Hay dos «envases» posibles para la MO:</p>
      <ul>
        <li><b>Huesos planos</b> (como el <b>ilion</b>, que es parte de la pelvis, y el <b>esternón</b>): la MO rellena los espacios entre las <T id="trabecula">trabéculas</T> del hueso esponjoso, como el agua dentro de una esponja.</li>
        <li><b>Huesos largos</b> (como el <b>fémur</b> y el <b>húmero</b>): la MO llena la <T id="cavidad-medular">cavidad medular</T>, el «tubo» central de la <T id="diafisis">diáfisis</T>.</li>
      </ul>
      <Diagram title="Dónde se aloja la médula ósea" sub="Esquema propio: corte de un hueso plano y de un hueso largo. Pasa el cursor sobre cada parte." tag="Esquema">
        <BoneTypesDiagram />
      </Diagram>
      <p>
        El tejido en sí es <b>tejido conectivo reticular</b> (un andamio de células y fibras reticulares) en el que viven las <b>células
        hematopoyéticas</b>. Esa división entre «andamio» y «células que trabajan» es la base de los compartimentos que veremos a continuación.
      </p>
      <Callout kind="veterinaria" title="En veterinaria: ¿dónde se toman las muestras?">
        En veterinaria, las muestras de MO para un aspirado o una biopsia se toman de los sitios que conservan MO roja en el adulto. En
        perros y gatos, el más usado es el <b>húmero proximal</b> (tubérculo mayor); también la <b>cresta ilíaca</b> dorsal (perros
        medianos a grandes) y el <b>fémur proximal</b> (gatos y razas miniatura). En los grandes animales se usan el <b>esternón</b> o las
        <b> costillas</b> proximales <Cite id="tvmdl" also={['raskin2012', 'msd-mo']} />. Lo verás en detalle en la última sección.
      </Callout>

      <Sec id="roja-amarilla" />
      <PdfQuote page={189}>
        Este órgano puede hallarse en dos estados que son estructural y funcionalmente diferentes, la MO roja, con actividad hematopoyética,
        o la MO amarilla; esta última posee gran cantidad de adipocitos y carece de capacidad hematopoyética. La proporción de MO roja
        disminuye con la edad, pero ambos tipos de MO pueden interconvertirse; por ejemplo, cuando ocurren hemorragias que generan una gran
        pérdida de sangre, parte de la MO amarilla se diferencia a roja.
      </PdfQuote>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th><T id="mo-roja" /></th><th><T id="mo-amarilla" /></th></tr></thead>
          <tbody>
            <tr><td>Función</td><td>Hematopoyética (produce sangre)</td><td>Sin capacidad hematopoyética; reserva de energía y tejido endocrino</td></tr>
            <tr><td>Contenido dominante</td><td>Células hematopoyéticas y sinusoides llenos de sangre (de ahí el color rojo)</td><td>Gran cantidad de <T id="adipocito">adipocitos</T> (de ahí el color amarillo de la grasa)</td></tr>
            <tr><td>Composición química (humano)</td><td>~40–60 % lípidos, 30–40 % agua, 10–20 % proteínas</td><td>~80 % lípidos, 15 % agua, 5 % proteínas</td></tr>
            <tr><td>Con la edad</td><td>Su proporción disminuye</td><td>Su proporción aumenta</td></tr>
            <tr><td>Tras una gran hemorragia</td><td>Aumenta</td><td>Parte se diferencia a MO roja</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">
        La fila de composición química procede de estudios de resonancia magnética en humanos <Cite id="karampinos2018" />: fíjate en que
        incluso la MO «roja» tiene mucha grasa, porque entre las células hematopoyéticas siempre hay adipocitos.
      </p>
      <Diagram title="MO roja ⇄ MO amarilla" sub="Esquema propio: mueve la fracción de adipocitos y observa cómo desaparece el tejido hematopoyético.">
        <RedYellowSlider />
      </Diagram>
      <Callout kind="analogy">
        Piensa en la MO como un clúster con capacidad elástica: la MO roja son nodos <b>activos</b>; la amarilla, nodos <b>apagados</b>
        (ocupados por grasa) pero <b>reservados</b>. Con la edad, la demanda baja y se apagan nodos; ante un pico de demanda (una gran
        hemorragia), se reactivan. Es un <i>autoscaling</i> lento, de días a semanas.
      </Callout>

      <Sec id="mo-humana" />
      <p>
        En el ser humano, la distribución de la MO roja cambia de forma ordenada a lo largo de la vida. En el feto y el recién nacido{' '}
        <b>toda la MO es roja</b>: solo poco antes del nacimiento aparece algo de grasa <Cite id="icrp89" />. Durante la infancia empieza la
        transformación en MO amarilla, que ocurre a distinta velocidad en cada hueso. En el adulto joven, casi toda la MO de las diáfisis de
        los huesos largos y parte de la MO trabecular ya es inactiva <Cite id="icrp89" />.
      </p>
      <h3 id="neumann">La ley de Neumann: la conversión es centrípeta</h3>
      <p>
        Ya en 1882, Neumann describió que la conversión de roja a amarilla avanza <b>de la periferia hacia el centro del esqueleto</b>: de
        las manos y los pies hacia el tronco <Cite id="karampinos2018" />. Por eso se dice que es <b>centrípeta</b>. Dentro de cada hueso
        largo también hay un orden: la conversión empieza en las <b>epífisis</b>, sigue por la <b>diáfisis</b> y termina en las{' '}
        <b>metáfisis</b>, más rápido hacia el extremo distal. Así, la última MO roja de un hueso largo queda en la <b>metáfisis proximal</b>{' '}
        <Cite id="karampinos2018" also={['chan2016']} />. El patrón adulto se alcanza hacia los <b>25 años</b> <Cite id="karampinos2018" />.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Edad (humano)</th><th>Dónde hay MO roja</th><th>Dato de referencia (ICRP)</th></tr></thead>
          <tbody>
            <tr><td>Recién nacido</td><td>En <b>todos</b> los huesos</td><td>Cráneo ≈ 27 % de toda la MO activa; miembros (sin cinturas) ≈ 34 %</td></tr>
            <tr><td>5 años</td><td>Todavía en todos los huesos, pero las manos y los pies ya casi no aportan</td><td>Mano 0,9 %, pie 2,5 %; tibia y peroné 9 %</td></tr>
            <tr><td>10 años</td><td>Manos y pies ya son amarillos</td><td>Mano y pie 0 %; antebrazo 1,1 %</td></tr>
            <tr><td>15 años</td><td>Antebrazos y piernas ya son amarillos</td><td>Tibia, peroné, cúbito y radio 0 %</td></tr>
            <tr><td>25 años o más (adulto)</td><td><b>Esqueleto axial</b> (vértebras, costillas, esternón, cráneo), <b>pelvis</b>, escápulas, clavículas y <b>mitad proximal del fémur y del húmero</b></td><td>Columna + sacro ≈ 40 %; pelvis ≈ 20 %; costillas + esternón ≈ 18 %; cráneo ≈ 8 %; fémur y húmero proximales ≈ 10 %</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">
        Porcentajes: qué parte de <b>toda</b> la MO roja del cuerpo aloja cada región (tabla de la ICRP basada en Cristy, 1981){' '}
        <Cite id="icrp89" />. Explóralo en el esqueleto:
      </p>
      <Diagram title="Mapa de la MO roja en el esqueleto humano según la edad" sub="Esquema propio con datos de referencia humanos. Mueve la edad o pulsa «Reproducir» para ver la conversión centrípeta; pasa el cursor sobre un hueso. Cambia a «Perro» para ver el esquema del capítulo." tag="Interactivo">
        <SkeletonMarrowExplorer />
      </Diagram>
      <Callout kind="analogy" title="Analogía: una función de reparto que se desplaza">
        Imagina el reparto de la MO roja como una distribución de probabilidad sobre los huesos: siempre suma 100 %. Con la edad, la masa
        de probabilidad «se retira» de los extremos (manos, pies, mitades distales) y se concentra en el eje (columna, pelvis, costillas).
        El cráneo es un caso curioso: su <b>porcentaje</b> cae de 27 % a 8 %, sobre todo porque el resto del esqueleto crece mucho más.
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        <p>
          Los apuntes del curso lo resumen así: <b>hasta los 5 años</b> la hematopoyesis ocurre en <b>todos los huesos</b> y <b>después de
          los 20 años</b>, solo en los <b>huesos planos o axiales</b>. Es una buena regla para el examen, y encaja con los datos de referencia:
          a los 5 años todos los huesos conservan algo de MO roja, y en el adulto ~90 % está en el esqueleto axial y las cinturas.
        </p>
        <p style={{ marginBottom: 0 }}>
          El matiz: en el adulto también queda MO roja en los <b>extremos proximales del fémur y del húmero</b> (≈ 10 % del total){' '}
          <Cite id="icrp89" />, y el patrón adulto termina de establecerse hacia los 25 años <Cite id="karampinos2018" />.
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: la reconversión sigue el camino inverso">
        Cuando aumenta la demanda (por ejemplo, tras una hemorragia o una hipoxia crónica), la MO amarilla vuelve a ser roja en el orden
        inverso: primero las zonas que se convirtieron más tarde (esqueleto axial y metáfisis proximales), y después las más periféricas. En
        resonancia, la reconversión es más irregular y en parches que la conversión <Cite id="chan2016" />.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: la lista del capítulo y el esqueleto del perro">
        <p>
          El capítulo dice: «En los animales adultos la MO roja solo se mantiene en las <b>vértebras</b>, el <b>esternón</b>, las{' '}
          <b>escápulas</b>, las <b>costillas</b>, los <b>huesos del cráneo</b>, la <b>pelvis</b> y las <b>diáfisis del húmero y el fémur</b>»
          (pág. 189). Es la misma idea que en el humano: <b>esqueleto axial</b>, <b>cinturas</b> y <b>parte proximal de los miembros</b>; los
          huesos distales (radio, tibia, metapodios, falanges) quedan con MO amarilla. Puedes verlo en la vista «Perro» del mapa.
        </p>
        <p>
          <b>Diáfisis o extremo proximal.</b> Las fuentes de patología clínica veterinaria lo formulan de otro modo: la mayor parte de la
          hematopoyesis del adulto ocurre en los huesos planos y en los <b>extremos</b> de los huesos largos, y la parte central de la cavidad
          medular tiende a ser grasa <Cite id="eclinpath-mo" />. Las muestras de la diáfisis de animales viejos suelen tener mucha grasa y
          pueden no representar la hematopoyesis activa <Cite id="raskin2012" />; por eso se punciona el extremo <b>proximal</b> del húmero o
          del fémur. Coincide con el patrón humano, donde la última MO roja del hueso largo queda en la metáfisis proximal.
        </p>
        <p style={{ marginBottom: 0 }}>
          En animales, la celularidad de la MO supera el 75 % en los jóvenes y ronda el 50 % o menos en los viejos{' '}
          <Cite id="eclinpath-citologia" />. No hay un calendario por especie tan detallado como el humano.
        </p>
      </Callout>

      <Sec id="celularidad" />
      <p>
        La <T id="celularidad">celularidad</T> es el porcentaje del espacio medular (entre las trabéculas) que ocupan las células
        hematopoyéticas; el resto es grasa. En el humano se estima sobre todo en biopsias de la <b>cresta ilíaca</b>. La regla clásica es
        rápida de recordar:
      </p>
      <Tex block>{String.raw`\text{celularidad esperada (\%)} \approx 100 - \text{edad (años)}`}</Tex>
      <p>
        Un estudio de 570 biopsias de personas de 1 a 93 años mostró que la celularidad del adulto baja más despacio, unos{' '}
        <b>3 % por década</b>, y que se describe mejor con intervalos por grupo de edad: 45–85 % antes de los 20 años, 40–70 % entre los 20
        y los 40, 35–65 % entre los 40 y los 60, y 30–60 % después de los 60 (sin caída adicional después de los 70){' '}
        <Cite id="wong2024" />.
      </p>
      <Diagram title="Celularidad según la edad: regla rápida frente a datos medidos" sub="Esquema propio con datos humanos. Mueve la edad y compara la recta «100 − edad» con los intervalos de referencia." tag="Interactivo">
        <CellularityByAge />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un modelo lineal frente a uno por tramos">
        La regla «100 − edad» es un modelo lineal con pendiente −1 %/año. Los datos se ajustan mejor a una función casi constante por
        tramos (pendiente ≈ −0,3 %/año) con una banda de tolerancia ancha (±15 %). En los jóvenes ambas coinciden; en los mayores la regla
        subestima: a los 80 años predice 20 %, pero lo normal ronda el 30–60 %.
      </Callout>
      <h3 id="masa">Masa y número de células: órdenes de magnitud</h3>
      <div className="grid-3">
        <div className="card"><h4>MO activa (roja)</h4><p>Adulto de referencia: <b>1170 g</b> (hombre) y <b>900 g</b> (mujer). Al nacer, unos 50 g <Cite id="icrp89" />.</p></div>
        <div className="card"><h4>MO inactiva (amarilla)</h4><p>Adulto: ≈ <b>2480 g</b> (hombre) y <b>1800 g</b> (mujer). Al nacer, prácticamente 0 g <Cite id="icrp89" />.</p></div>
        <div className="card"><h4>Toda la MO</h4><p>En el recién nacido, el 1,2–1,5 % de la masa corporal <Cite id="icrp89" />. En el adulto, la grasa ocupa ~70 % del volumen de la MO <Cite id="cawthorn2014" />.</p></div>
      </div>
      <p>
        En el adulto hay del orden de <Tex>{String.raw`2 \times 10^{10}`}</Tex> células nucleadas de MO por kilogramo de peso corporal, y
        aproximadamente <b>tres células no eritroides por cada eritroide</b> <Cite id="icrp89" />. Para una persona de 70 kg, eso son unos{' '}
        <Tex>{String.raw`1{,}4 \times 10^{12}`}</Tex> células: casi un billón y medio de células, repartidas en apenas un kilo de tejido activo.
      </p>
      <Callout kind="concept" title="Un cálculo para fijar ideas">
        Si la masa de MO activa casi no cambia entre los 15 años y la adultez (≈ 1 kg) pero la inactiva pasa de ≈ 1,4 a ≈ 2,5 kg, la{' '}
        <b>fracción activa</b> del hombre baja de 1080/(1080 + 1480) ≈ 42 % a 1170/(1170 + 2480) ≈ 32 %. La MO no «encoge»: el esqueleto
        crece y el espacio nuevo se llena de grasa, mientras el tejido productivo se concentra en el eje.
      </Callout>

      <Sec id="mo-amarilla" />
      <p>
        Durante mucho tiempo la MO amarilla se consideró un simple «relleno». Hoy se sabe que la <T id="grasa-medular">grasa medular</T>{' '}
        (en inglés, <i>marrow adipose tissue</i>, MAT) es un depósito graso con identidad propia:
      </p>
      <ul>
        <li><b>Es grande</b>: en mujeres sanas representó el <b>13 %</b> de toda la grasa corporal, y en pacientes con anorexia nerviosa, el
          31,5 % <Cite id="cawthorn2014" />.</li>
        <li><b>Se comporta al revés que la grasa blanca</b>: con la restricción calórica, la grasa subcutánea y visceral disminuye, pero la
          grasa medular <b>aumenta</b> <Cite id="cawthorn2014" />.</li>
        <li><b>Es endocrina</b>: los adipocitos medulares secretan <T id="adiponectina" /> en mayor cantidad que la grasa blanca y
          contribuyen a elevarla en la sangre durante la restricción calórica <Cite id="cawthorn2014" />. Por eso se la describe como un
          órgano endocrino, no solo como reserva de energía.</li>
        <li><b>Sale del estroma</b>: los adipocitos medulares derivan de las células reticulares perivasculares (CAR/LepR+), las mismas que
          sostienen la hematopoyesis <Cite id="zhou2014" />. Es la versión moderna de lo que dice el capítulo: las adventicias se diferencian
          a adipocitos.</li>
      </ul>
      <h3 id="adipocitos-inhiben">¿Los adipocitos frenan la hematopoyesis?</h3>
      <p>
        Los apuntes del curso afirman que los <b>adipocitos inhiben la hematopoyesis</b>. La prueba clásica viene del ratón: la MO de las
        vértebras de la cola, rica en adipocitos, tiene 2–3 veces menos progenitores que la MO casi sin grasa de las vértebras torácicas, y
        los adipocitos liberan factores difusibles que frenan la expansión de las células hematopoyéticas en cultivo{' '}
        <Cite id="naveiras2009" />. Es coherente con la observación de que donde hay MO amarilla no hay hematopoyesis.
      </p>
      <Callout kind="warning" title="Ojo: la relación grasa–hematopoyesis es de doble sentido">
        En los huesos largos del ratón, después de una irradiación, los adipocitos medulares secretan <b>SCF</b> y ayudan a regenerar la
        hematopoyesis; en cambio, en las vértebras de la cola inhiben la formación de vasos <Cite id="zhou2017" />. Para el examen, quédate
        con «los adipocitos inhiben»; como matiz, su efecto depende del hueso y de la situación.
      </Callout>

      <Sec id="compartimentos" />
      <PdfQuote page={189}>
        La médula ósea está dividida en dos compartimentos: un compartimento hematopoyético y un compartimento vascular.
      </PdfQuote>
      <div className="grid-2">
        <div className="card">
          <h4><T id="compartimento-hematopoyetico" /> (CH)</h4>
          <p>Donde se <b>fabrican</b> las células: parénquima hematopoyético + estroma. Forma columnas (cordones) entre los sinusoides.</p>
        </div>
        <div className="card">
          <h4><T id="compartimento-vascular" /> (CV, VC + S)</h4>
          <p>Por donde <b>circula</b> la sangre y por donde <b>salen</b> las células terminadas: sinusoides y vena central.</p>
        </div>
      </div>
      <Diagram title="Corte radial de la MO roja" sub="Reconstrucción interactiva de la Fig. 2. Activa y desactiva capas y pasa el cursor sobre cada zona.">
        <MarrowCrossSection />
      </Diagram>
      <Callout kind="analogy" title="Analogía: fábrica + red de distribución">
        <p>
          El <b>compartimento hematopoyético</b> es la planta de producción (o el entorno de <i>build</i>): ahí se compilan y prueban las
          células. El <b>compartimento vascular</b> es la «salida a producción»: el canal por donde los artefactos terminados se despliegan
          al sistema (la circulación). Fíjate en que la disposición es radial: cada cordón productor está al lado de un sinusoide, así que
          ninguna célula queda lejos de la salida.
        </p>
      </Callout>
      <Figure src="fig02.jpg" label="Figura 2" light maxH={360}
        caption={<>Esquema. Estructura de la médula ósea roja. TO: tejido óseo. CH: compartimento hematopoyético. VC+S: compartimento vascular. VC: vena central. S: sinusoides.</>}
        credit="Autora: Méd. Vet. Vanesa Ucedo (VU)" />

      <Sec id="hematopoyetico" />
      <PdfQuote page={189}>
        Está formado por un parénquima de células hematopoyéticas (las CMHem, las UFC y las células de los distintos linajes específicos)
        incluidas en un estroma formado por células reticulares (células estromales), fibras reticulares, macrófagos y adipocitos. El
        estroma forma estructuras columnares entre los sinusoides del compartimento vascular (Fig. 2). La sustancia fundamental está
        compuesta por proteoglicanos y glicoproteínas multiadhesivas (fibronectina y laminina, especialmente).
      </PdfQuote>
      <p>Desglosemos los componentes:</p>
      <ul>
        <li><b><T id="parenquima">Parénquima</T></b> (lo que hace la función): las <T id="cmhem" />, las <T id="ufc" /> y las células de cada linaje en maduración (los módulos de cada linaje: eritropoyesis, granulopoyesis, monocitopoyesis, linfopoyesis y trombopoyesis).</li>
        <li><b><T id="estroma">Estroma</T></b> (el soporte):
          <ul>
            <li><T id="celula-reticular">Células reticulares</T> (también llamadas células estromales): producen las fibras y el microambiente químico.</li>
            <li><T id="fibras-reticulares">Fibras reticulares</T> (<T id="colageno-iii">colágeno tipo III</T>): el andamio.</li>
            <li><T id="macrofago">Macrófagos</T>: limpieza y regulación local (por ejemplo, en el <T id="islote-eritroide">islote eritroide</T>).</li>
            <li><T id="adipocito">Adipocitos</T>.</li>
          </ul>
        </li>
        <li><b><T id="sustancia-fundamental" /></b>: proteoglicanos y glicoproteínas multiadhesivas, especialmente <T id="fibronectina">fibronectina y laminina</T>.</li>
      </ul>
      <Diagram title="Anatomía de un cordón hematopoyético" sub="Esquema propio. Selecciona cada componente para resaltarlo y leer su función.">
        <StromaAnatomy />
      </Diagram>
      <Callout kind="analogy" title="Analogía: el estroma como runtime">
        El estroma es como la infraestructura o el <i>runtime</i> sobre el que corren los procesos: no produce el resultado final, pero
        sin él no hay ejecución. Las fibras reticulares son el «sistema de archivos» donde se apoyan las células; la fibronectina y la
        laminina, los <i>bindings</i> que las mantienen en su sitio; y las señales de las células reticulares son las variables de
        entorno que deciden qué programa (linaje) ejecuta cada célula madre (sección siguiente y <Link to="/m/regulacion">módulo de regulación</Link>).
      </Callout>
      <Callout kind="concept" title="Parénquima vs. estroma (vale para cualquier órgano)">
        Todos los órganos se describen así: el <b>parénquima</b> realiza la función propia (en el hígado, los hepatocitos; en la MO, las
        células hematopoyéticas) y el <b>estroma</b> es el tejido conectivo que lo sostiene, lo nutre y lo organiza.
      </Callout>

      <Sec id="microambiente" />
      <p>
        El <T id="microambiente">microambiente medular</T> es «todo lo necesario para la hematopoyesis»: las células no hematopoyéticas que
        rodean a las CMHem, la matriz que fabrican y las señales que liberan. Su unidad funcional es el <T id="nicho">nicho</T>, el «hogar»
        de la CMHem. Siguiendo el esquema del curso, se distinguen dos nichos y dos componentes.
      </p>
      <div className="grid-2">
        <div className="card" style={{ borderLeft: '4px solid #3b7dd8' }}>
          <h4><T id="nicho-endostal">Nicho endostal</T></h4>
          <p>Junto al <T id="endostio" />, cerca de los <T id="osteoblasto">osteoblastos</T>. Aporta <b>citocinas + matriz extracelular</b> y
            <b> protege</b> a las CMHem: las retiene y las mantiene en <b>reposo</b> (quiescencia, G0).</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid #c48a14' }}>
          <h4><T id="nicho-vascular">Nicho vascular</T></h4>
          <p>Junto a los vasos: <b>células endoteliales + células mesenquimales</b> perivasculares. Favorece la <b>proliferación</b>, la
            <b> diferenciación</b> y el <b>transporte</b> (la salida de las células a la sangre y la entrada de las que llegan).</p>
        </div>
      </div>
      <Diagram title="Microambiente medular: quién produce qué" sub="Esquema propio. Cambia de nicho, pasa el cursor sobre cada célula para ver qué produce, o elige una molécula en el índice para ver quién la fabrica." tag="Interactivo">
        <MarrowMicroenvDiagram />
      </Diagram>
      <h3 id="mesenquimal">Componente mesenquimal</h3>
      <p>
        Las <b>células reticulares</b> y las células de <b>músculo liso vascular</b> son el componente mesenquimal (estromal). Fabrican dos
        tipos de matriz y un repertorio de citocinas <Cite id="leethedieck2022" />:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Producto</th><th>Ejemplos</th><th>Para qué sirve</th></tr></thead>
          <tbody>
            <tr><td>Matriz <b>estructural</b></td><td><T id="fibronectina" />, colágeno I, <T id="colageno-iii">colágeno III</T></td><td>Andamio y adhesión: las CMHem y los progenitores se fijan a la fibronectina con integrinas (α4β1, α5β1); el colágeno III forma las fibras reticulares; el colágeno I abunda junto al endostio y los vasos</td></tr>
            <tr><td>Matriz <b>reguladora</b></td><td>Heparán sulfato, ácido hialurónico</td><td>Fija y presenta citocinas (p. ej., el CXCL12) y media la adhesión de los progenitores tempranos; el hialuronano participa en la retención y el anidamiento</td></tr>
            <tr><td>Citocinas</td><td>IL-1, IL-6, IL-7, IL-8, IL-11, factores de crecimiento, IFN-β</td><td>Estimulan (IL-6, IL-11: progenitores tempranos; IL-7: linfopoyesis) o frenan (IFN-β) la proliferación</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Las células reticulares que rodean los sinusoides son, además, la principal fuente de <T id="cxcl12" /> y <T id="scf" />, las dos
        señales clave para retener y mantener a las CMHem (en el ratón, células CAR/LepR+) <Cite id="omatsu2023" />. Quiénes son y cómo
        se descubrieron está en la ampliación <Link to="/m/medula-osea#nicho">«El nicho de la MO hoy»</Link>.
      </p>
      <h3 id="osteoblastos-adipocitos">Osteoblastos y adipocitos</h3>
      <ul>
        <li><b>Osteoblastos</b>: según el curso, sintetizan IL-1 e IL-6, VEGF, angiopoyetina-1 (adhesión) y SDF-1 (CXCL12), y estimulan a los
          progenitores de granulocitos. Los estudios con osteoblastos humanos mostraron que producen <b>G-CSF</b>, GM-CSF e <b>IL-6</b>, entre
          otros factores <Cite id="panaroni2014" />. La <T id="angiopoyetina-1" /> actúa sobre el receptor Tie2 de la CMHem y favorece su
          quiescencia; el <b>VEGF</b> acopla la formación de hueso y de vasos <Cite id="smith2013" also={['boulais2015']} />.</li>
        <li><b>Adipocitos</b>: inhiben la hematopoyesis (sección «La MO amarilla»). Al convertirse la MO roja en amarilla, aumentan los
          adipocitos y disminuye la producción <Cite id="naveiras2009" />.</li>
      </ul>
      <h3 id="componente-hematopoyetico">Componente hematopoyético del microambiente</h3>
      <p>
        Parte del microambiente lo forman las propias células de origen hematopoyético. El ejemplo típico es el{' '}
        <T id="islote-eritroide">islote eritroide</T>: un <b>macrófago central</b> rodeado de eritroblastos, cerca del sinusoide. El
        macrófago los sujeta (adhesión célula-célula y célula-matriz), regula su proliferación con señales positivas y negativas y fagocita
        los núcleos que expulsan <Cite id="chasis2008" />. Los apuntes del curso añaden que estos macrófagos producen <b>factores
        estimulantes de colonias</b> (CSF de macrófagos, granulocitos y monocitos) e IL-1, IL-3, IL-6 y TNF-α.
      </p>
      <Callout kind="warning" title="Ojo: el nicho endostal hoy">
        La dicotomía «endostal frente a vascular» es la formulación clásica y la del curso, y es la que debes usar en el examen. Los estudios
        en ratón la matizan (la mayoría de las CMHem son perivasculares): lo verás, sin repetir lo de aquí, en la ampliación{' '}
        <Link to="/m/medula-osea#nicho">«El nicho de la MO hoy»</Link>.
      </Callout>
      <Callout kind="analogy" title="Analogía: un grafo bipartito células ↔ moléculas">
        El microambiente es un grafo bipartito: un conjunto de nodos son células (osteoblasto, célula reticular, endotelio…) y el otro,
        moléculas (CXCL12, SCF, IL-6…). Una arista significa «la produce». El diagrama te deja recorrerlo en los dos sentidos, como una
        lista de adyacencia y su índice inverso. Fíjate en que muchas moléculas tienen varios productores (redundancia) y muchas células
        producen varias moléculas: así el sistema tolera fallos de un componente.
      </Callout>

      <Sec id="vascular" />
      <PdfQuote page={190}>
        Las arterias nutricias que ingresan al interior de los huesos se ramifican y originan capilares de tipo sinusoide en la MO que
        drenan al sistema venoso. La pared de los sinusoides está revestida por células endoteliales que presentan poros con diafragma y
        apoyan en una lámina basal discontinua.
      </PdfQuote>
      <p>La ruta de la sangre dentro de la MO es:</p>
      <p className="center" style={{ fontWeight: 650 }}>
        <T id="arteria-nutricia">Arterias nutricias</T> → ramificación → capilares <T id="sinusoide">sinusoides</T> → <T id="vena-central">vena central</T> → sistema venoso
      </p>
      <h3 id="irrigacion">Irrigación de un hueso largo, paso a paso</h3>
      <p>
        En un hueso largo, la <b>arteria nutricia</b> entra en la diáfisis por el agujero (foramen) nutricio y se ramifica en arterias y
        arteriolas que llegan a toda la cavidad <Cite id="ramasamy2017" />. Las arteriolas se dirigen hacia el endostio y se continúan con
        una red de <b>sinusoides</b> que vuelve hacia el centro y drena en un <b>seno venoso central</b>. La sangre sale por las venas
        nutricias y por numerosos vasos pequeños que atraviesan la cortical <Cite id="marenzana2013" />. En el ratón, esos{' '}
        <b>vasos transcorticales</b> llevan más del 80 % de la sangre arterial y el 59 % de la venosa; también se han descrito en huesos
        humanos <Cite id="gruneboom2019" />. Los extremos del hueso reciben arterias metafisarias y epifisarias, y la cortical externa, ramas
        del periostio.
      </p>
      <Diagram title="Irrigación e inervación de la MO de un hueso largo" sub="Esquema propio, paso a paso. Activa o desactiva las fibras nerviosas." tag="Paso a paso">
        <MarrowCirculation />
      </Diagram>
      <h3 id="inervacion">Inervación</h3>
      <p>
        La MO está inervada. Las fibras <b>simpáticas</b> (positivas para tirosina hidroxilasa) se encuentran en la MO enrolladas alrededor de
        los vasos, y las fibras <b>sensitivas</b> acompañan a los vasos del hueso <Cite id="qin2022" />. No son solo vasomotoras: la señal
        simpática regula el CXCL12 con un ritmo circadiano, de modo que el número de CMHem que circulan en la sangre oscila a lo largo del
        día (ratón) <Cite id="mendezferrer2008" />.
      </p>
      <p>La pared del sinusoide tiene tres elementos, de la luz hacia afuera:</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Capa</th><th>Característica</th><th>Consecuencia</th></tr></thead>
          <tbody>
            <tr><td>Endotelio</td><td>Células endoteliales con <T id="poro-diafragma">poros con diafragma</T></td><td>Pared delgada y permeable</td></tr>
            <tr><td><T id="lamina-basal" /></td><td><b>Discontinua</b></td><td>No forma una barrera completa: las células pueden pasar</td></tr>
            <tr><td>Células reticulares adventicias</td><td>Cubren por fuera solo una parte de la superficie</td><td>Lo que dejan libre es superficie disponible para la salida</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="La pared del sinusoide, ampliada" sub="Esquema propio animado. Cambia de especie para ver cómo varía la superficie libre para la salida de células.">
        <SinusoidWall />
      </Diagram>
      <Callout kind="extra" title="Dato extra: tipos de capilares">
        Hay tres tipos básicos de capilares: <b>continuos</b> (endotelio unido por uniones estrechas y lámina basal completa; los más
        comunes, p. ej. en el músculo, el pulmón o el encéfalo), <b>fenestrados</b> (con poros en el citoplasma endotelial sobre una lámina
        basal continua: glándulas endocrinas, intestino, glomérulo renal) y <b>sinusoides o discontinuos</b> (más anchos, con grandes
        huecos entre las células endoteliales y lámina basal discontinua o ausente: MO, hígado, bazo, adrenales). Los órganos que necesitan
        intercambiar células o macromoléculas con la sangre usan sinusoides <Cite id="jennings-histo" />. Fíjate en que el sinusoide de la
        MO combina rasgos: según el capítulo, su endotelio también tiene poros con diafragma.
      </Callout>

      <Sec id="adventicias" />
      <PdfQuote page={190}>
        Por fuera se encuentra un tipo especial de pericitos: las células reticulares adventicias. Las células reticulares adventicias
        poseen prolongaciones que se introducen en el compartimento hematopoyético y junto con las fibras reticulares forman una red de
        sostén. Expresan actina de músculo liso y tienen capacidad contráctil.
      </PdfQuote>
      <p>Resumen de lo que hacen las <T id="adventicia">células reticulares adventicias</T> (un tipo especial de <T id="pericito">pericito</T>):</p>
      <div className="grid-2">
        <div className="card"><h4>1 · Sostén</h4><p>Sus prolongaciones penetran el compartimento hematopoyético y, con las fibras reticulares, forman una <b>red de sostén</b>.</p></div>
        <div className="card"><h4>2 · Contracción</h4><p>Expresan <b>actina de músculo liso</b>: tienen capacidad contráctil.</p></div>
        <div className="card"><h4>3 · Secreción</h4><p>Igual que las células reticulares del compartimento hematopoyético, secretan <b>colágeno tipo III</b>, que forma las fibras reticulares.</p></div>
        <div className="card"><h4>4 · Células madre</h4><p>Como otros pericitos, son células madre: se <b>diferencian a adipocitos</b> cuando la MO roja se transforma en amarilla.</p></div>
      </div>
      <p>
        En la <b>MO humana</b>, las células reticulares adventicias son células delgadas apoyadas sobre la cara externa de los sinusoides,
        identificables por el marcador <b>CD146</b>. Son las <b>células madre esqueléticas</b> de la MO: al trasplantarlas forman hueso y
        reconstruyen un microambiente que sostiene la hematopoyesis <Cite id="bianco2011" also={['sacchetti2007']} />.
      </p>
      <PdfQuote page={190}>
        En ratones las células reticulares adventicias cubren aproximadamente las dos terceras partes de la longitud de los sinusoides; sin
        embargo, en los perros solamente rodean la cuarta parte de la superficie sinusoidal, lo que permite una mayor superficie disponible
        en que las células sanguíneas se liberan hacia la circulación.
      </PdfQuote>
      <Callout kind="veterinaria" title="En veterinaria: cobertura adventicia en el ratón y en el perro">
        <div className="grid-2">
          <div className="card" style={{ borderLeft: '4px solid var(--l-meg)' }}>
            <h4>Ratón</h4>
            <div style={{ height: 14, background: 'var(--bg-sunken)', borderRadius: 7, overflow: 'hidden', margin: '6px 0' }}><div style={{ width: '66.7%', height: '100%', background: '#9d6bc0' }} /></div>
            <p>Cobertura ≈ <b>2/3</b> → superficie libre ≈ <b>1/3</b></p>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--l-ery)' }}>
            <h4>Perro</h4>
            <div style={{ height: 14, background: 'var(--bg-sunken)', borderRadius: 7, overflow: 'hidden', margin: '6px 0' }}><div style={{ width: '25%', height: '100%', background: '#9d6bc0' }} /></div>
            <p>Cobertura ≈ <b>1/4</b> → superficie libre ≈ <b>3/4</b> (más del doble que en el ratón)</p>
          </div>
        </div>
        <p>
          Las cifras vienen de un estudio de microscopía electrónica de MO canina (Deldar y col., 1989, citado en la bibliografía del
          capítulo). En el perro, la capa adventicia cubría en promedio solo el <b>23 %</b> de la pared del sinusoide (≈ 1/4), frente a
          un <b>~65 %</b> descrito en animales de laboratorio (≈ 2/3; el capítulo lo atribuye al ratón). Además, más del <b>38 %</b> de los
          sinusoides caninos no tenía ninguna célula adventicia, y esos sinusoides «desnudos» tenían más aberturas en su pared, la
          mayoría ocupadas por células en tránsito. Los autores proponen que en el perro la liberación de células a la sangre es
          relativamente rápida <Cite id="deldar1989" />. La cobertura varía mucho de un sinusoide a otro: 1/4 y 2/3 son promedios.
        </p>
        <p style={{ marginBottom: 0 }}>
          No encontré una cifra equivalente medida en la MO humana, así que el esquema animado solo compara ratón y perro.
        </p>
      </Callout>
      <Callout kind="analogy">
        La cobertura adventicia funciona como una máscara sobre el «ancho de banda» de salida: si la superficie libre es <i>1 − c</i>,
        el perro (<i>c</i> = 0,25) tiene 0,75 frente a 0,33 del ratón, unas 2,25 veces más superficie por la que pueden salir las células.
        Además, como son contráctiles, podrían regular dinámicamente esa «apertura».
      </Callout>
      <Callout kind="ampliacion" title="Las células reticulares adventicias con nombres modernos">
        <ul>
          <li>En el <b>ratón</b>, la población equivalente a las adventicias se llama <T id="celula-car">células CAR</T> (por <i>CXCL12-abundant
            reticular</i>) o células <b>LepR+</b> (por el receptor de leptina). Ambas definiciones se superponen ampliamente. Son células
            reticulares de prolongaciones largas, sobre todo perisinusoidales, y son la principal fuente de <T id="cxcl12" /> y de{' '}
            <T id="scf" /> <Cite id="omatsu2023" also={['zhou2014']} />.</li>
          <li>Las células LepR+ originan la mayoría de los <b>adipocitos</b> y del hueso que se forma en la MO adulta <Cite id="zhou2014" />.</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          <b>Con cautela</b>: no es una equivalencia exacta uno a uno. Las CAR/LepR+ son un grupo heterogéneo (con subtipos más
          adipogénicos o más osteogénicos), y los marcadores de humano y ratón no coinciden del todo <Cite id="omatsu2023" />. Lo razonable
          es decir que las «adventicias» del capítulo corresponden <b>en gran parte</b> a estas células.
        </p>
      </Callout>

      <Sec id="migracion" />
      <PdfQuote page={190}>
        Las células hematopoyéticas maduras pasan a través de las uniones intercelulares del endotelio desde el compartimento
        hematopoyético hacia al torrente sanguíneo (Fig. 3).
      </PdfQuote>
      <p>
        Es decir, las células <b>no</b> atraviesan el citoplasma de la célula endotelial: se escurren <b>entre</b> dos células endoteliales,
        deformándose. Cada linaje lo hace a su manera (lo verás en detalle en cada módulo):
      </p>
      <ul>
        <li><b>Eritrocitos</b>: maduran en el <T id="islote-eritroide">islote eritroide</T> cerca del sinusoide y salen como reticulocitos (módulo de eritropoyesis).</li>
        <li><b>Granulocitos</b>: maduran en grupos y migran hacia el sinusoide (granulopoyesis; recuadro 4 de la Fig. 3).</li>
        <li><b>Plaquetas</b>: el <T id="megacariocito">megacariocito</T> se ubica junto al endotelio y proyecta prolongaciones a la luz del sinusoide, que se fragmentan en plaquetas (trombopoyesis; flecha de la Fig. 3).</li>
      </ul>
      <Figure
        src="fig03.jpg"
        label="Figura 3"
        light
        caption={<>Esquema. Distribución de línea eritroide, granulopoyética y megacariocítica. Migración celular del compartimento hematopoyético al compartimento vascular. 1: compartimento vascular; 2: compartimento hematopoyético; 3: islote eritroide; 4: granulopoyesis; 5: megacariocito; 6: tejido óseo; flecha: plaquetas.</>}
        credit="Autor: Sergio Rafael Herrera Sampóns (SRHS), adaptado de Ortiz-Hidalgo y col."
        hotspots={[
          { key: '1', x: 45, y: 56, text: <><b>Compartimento vascular</b>: la luz del sinusoide, con eritrocitos y plaquetas. El borde amarillo es el endotelio.</> },
          { key: '2', x: 22, y: 36, text: <><b>Compartimento hematopoyético</b>: el tejido que rodea al sinusoide, donde maduran las células.</> },
          { key: '3', x: 20, y: 76, text: <><b>Islote eritroide</b> (ampliado): macrófago central violeta con prolongaciones, rodeado de precursores eritroides. Las flechas indican la expulsión de los núcleos (módulo de eritropoyesis).</> },
          { key: '4', x: 82, y: 63, text: <><b>Granulopoyesis</b> (ampliada): granulocitos que maduran y se dirigen hacia el sinusoide, atravesando el endotelio (abajo).</> },
          { key: '5', x: 46, y: 33, text: <><b>Megacariocito</b>: célula gigante con núcleo multilobulado, adosada al sinusoide (trombopoyesis).</> },
          { key: '6', x: 40, y: 10, text: <><b>Tejido óseo</b> (trabécula), con osteocitos en su interior. Las células azules alineadas debajo representan el endostio y las células asociadas.</> },
          { key: '→', x: 36, y: 53, text: <><b>Flecha: plaquetas</b> liberadas en la luz del sinusoide por el megacariocito.</> },
        ]}
      />

      <Sec id="nicho" />
      <p>
        El capítulo describe el estroma y, en la fase medular (<Link to="/m/hematopoyesis-prenatal#medular">hematopoyesis prenatal</Link>),
        menciona que las CMHem forman <T id="nicho">nichos</T> cerca del endostio o de los vasos. La sección{' '}
        <Link to="/m/medula-osea#microambiente">«Microambiente medular»</Link> presentó el esquema del curso (nicho endostal y vascular, qué produce cada
        célula). Esta sección lo complementa con la visión moderna: en los últimos veinte años, sobre todo con ratones modificados
        genéticamente, se ha podido identificar qué células forman ese nicho y qué señales usan. Está apoyada sobre todo en estudios en
        <b> ratón</b>.
      </p>
      <Diagram title="El nicho de la MO y la movilización de las CMHem" sub="Esquema propio. Pasa el cursor sobre cada componente y cambia el estado (basal, G-CSF, antagonista de CXCR4)." tag="Ampliación">
        <MarrowNicheDiagram />
      </Diagram>
      <h3 id="nicho-perivascular">Perivascular, más que endostal</h3>
      <ul>
        <li><b>El nicho clásico «endostal»</b> (junto a los osteoblastos del endostio) fue el primero que se propuso. Hoy se considera que los
          osteoblastos maduros <b>no</b> regulan directamente a las CMHem, aunque sí sostienen a algunos progenitores linfoides y producen
          factores que actúan en el nicho (ver la sección «Microambiente medular») <Cite id="pinho2019" also={['omatsu2023', 'boulais2015']} />.</li>
        <li><b>El nicho perivascular</b>: el SCF que necesitan las CMHem lo aportan sobre todo las células perivasculares y endoteliales, no los
          osteoblastos <Cite id="ding2012" />. Con imágenes tridimensionales de la MO completa del ratón, ~85 % de las CMHem estaban a menos de
          10 µm de un <b>sinusoide</b> y casi todas tocaban células LepR+/CXCL12 alto <Cite id="acar2015" />.</li>
        <li><b>Sinusoides frente a arteriolas</b>: otro grupo propuso que las CMHem más <b>quiescentes</b> se asocian a pequeñas
          <b> arteriolas</b>, rodeadas de pericitos NG2+ y más abundantes cerca del endostio <Cite id="kunisaki2013" />. La discrepancia sigue
          abierta, así que la dicotomía «endostio frente a vasos» del capítulo puede reinterpretarse hoy como un nicho <b>perivascular</b> con
          dos variantes: <b>periarteriolar</b> (cerca del hueso; CMHem más quiescentes) y <b>perisinusoidal</b> (en el centro de la MO).</li>
      </ul>
      <h3 id="nicho-otros">Otros vecinos que también regulan</h3>
      <div className="grid-3">
        <div className="card"><h4>Megacariocitos</h4><p>Una parte de las CMHem se adosa a megacariocitos, que secretan CXCL4 y TGF-β1: señales que las mantienen en reposo <Cite id="pinho2019" />.</p></div>
        <div className="card"><h4>Macrófagos</h4><p>Favorecen la <b>retención</b> de las CMHem actuando sobre el estroma, que produce el CXCL12 <Cite id="pinho2019" />.</p></div>
        <div className="card"><h4>Nervios simpáticos</h4><p>Su señal adrenérgica baja el CXCL12 con un ritmo circadiano: las CMHem circulantes oscilan durante el día <Cite id="mendezferrer2008" />.</p></div>
      </div>
      <h3 id="movilizacion">Movilización: el eje CXCL12/CXCR4 y el G-CSF</h3>
      <p>
        Las CMHem tienen el receptor <b>CXCR4</b>, que «lee» el <T id="cxcl12" /> del nicho. Mientras el CXCL12 sea alto, se quedan. El{' '}
        <T id="g-csf">G-CSF</T> administrado como fármaco <b>reduce el CXCL12</b> de la MO y aplana ese gradiente, de modo que las CMHem pasan a
        la sangre <Cite id="pinho2019" />. En ratones, esta salida depende de la inervación simpática <Cite id="katayama2006" />. Los
        antagonistas de CXCR4 (como el plerixafor) bloquean directamente el receptor y se combinan con el G-CSF <Cite id="bonig2013" />. Es
        la base fisiológica de la obtención de células madre de sangre periférica: se las <T id="movilizacion">moviliza</T> y se recolectan
        por aféresis <Cite id="bonig2013" />.
      </p>
      <Callout kind="analogy">
        El CXCL12 funciona como un campo de potencial: la CMHem, con su receptor CXCR4, sigue el gradiente y se queda en el «pozo» del
        nicho. El G-CSF baja la profundidad del pozo; el antagonista de CXCR4 hace que la célula deje de «ver» el campo. En los dos casos,
        el flujo sanguíneo se la lleva.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: movilización en perros">
        En perros con linfoma T se movilizaron CMHem con ciclofosfamida + G-CSF humano recombinante y se recolectaron por aféresis más de 2
        millones de células CD34+ por kg en los 15 perros; 13 de ellos recuperaron la hematopoyesis tras la irradiación corporal total{' '}
        <Cite id="warry2014" />.
      </Callout>

      <Sec id="organo-linfoide" />
      <PdfQuote page={188}>
        Además, la MO es un órgano linfoide primario ya que es el lugar de maduración y selección de linfocitos B en la mayoría de los mamíferos.
      </PdfQuote>
      <p>
        La MO cumple entonces <b>dos papeles</b>: es el órgano <b>hematopoyético</b> principal después del nacimiento y es un <b>órgano
        linfoide primario</b>, donde los linfocitos B maduran y se seleccionan. En el ser humano, la MO es el órgano linfoide primario de los
        linfocitos B, y el timo, el de los T.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Órganos linfoides primarios</th><th>Órganos linfoides secundarios</th></tr></thead>
          <tbody>
            <tr><td>Función</td><td>Producción, maduración y <b>selección</b> de linfocitos</td><td>Encuentro con antígenos y respuesta inmune (proliferación)</td></tr>
            <tr><td>Ejemplos (humano)</td><td><b>MO</b> (linfocitos B) y <T id="timo">timo</T> (linfocitos T)</td><td>Ganglios linfáticos, bazo, tejido linfoide asociado a mucosas</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="veterinaria" title="En veterinaria: no todos los mamíferos usan la MO para los linfocitos B">
        En rumiantes y cerdos, las placas de Peyer participan en la maduración de los linfocitos B, y en las aves lo hace la{' '}
        <T id="bolsa-fabricio">bolsa de Fabricio</T> (módulo de linfopoyesis).
      </Callout>

      <Sec id="micrografia" />
      <p>
        Con el modelo mental armado, ahora mira una MO real. En un corte teñido con HE se ve un mar de núcleos violetas (el CH) interrumpido
        por espacios con eritrocitos (los sinusoides), todo encerrado por hueso rosado.
      </p>
      <Figure
        src="fig01.jpg"
        label="Figura 1"
        maxH={480}
        caption={<>Microfotografía. Médula ósea roja y hueso. CH: compartimento hematopoyético; CV: compartimento vascular; TO: trabécula ósea; asteriscos: sinusoides. Archivo de la Cátedra de Histología. FCV-UNLP. 40X. HE.</>}
        hotspots={[
          { key: 'CH', x: 52, y: 25, text: <><b>Compartimento hematopoyético</b>: densidad de núcleos violetas (basófilos) de células en distintos estadios.</> },
          { key: 'CV', x: 82, y: 33, text: <><b>Compartimento vascular</b>: zonas con eritrocitos (rosados, sin núcleo) dentro de sinusoides.</> },
          { key: '*', x: 44, y: 42, text: <><b>Asterisco = sinusoide</b>: luz vascular de pared fina, con eritrocitos.</> },
          { key: 'TO', x: 46, y: 84, text: <><b>Trabécula ósea</b>: matriz ósea rosa (acidófila) con lagunas de osteocitos.</> },
          { key: '↑', x: 69, y: 64, text: <><b>Flecha</b>: el pie de figura no la explica. Señala una célula grande sobre la superficie del hueso (endostio), compatible con un osteoclasto o un megacariocito; no puede afirmarse con seguridad.</> },
        ]}
      />
      <h3 id="biopsia-humana">La biopsia de cresta ilíaca humana, como preparado histológico</h3>
      <p>
        En el ser humano, la MO se estudia histológicamente en un cilindro de hueso y médula obtenido de la <b>cresta ilíaca</b>{' '}
        (habitualmente la posterior), uno de los sitios con MO roja durante toda la vida adulta <Cite id="wong2024" also={['icrp89']} />. En
        el corte se reconocen los mismos elementos que en la Fig. 1:
      </p>
      <ul>
        <li><b>Trabéculas de hueso esponjoso</b> y, entre ellas, los espacios intertrabeculares ocupados por la MO.</li>
        <li><b>Adipocitos</b>: aparecen como vacuolas blancas redondas, porque la grasa se disuelve al procesar el tejido. Su proporción
          frente al tejido hematopoyético es la base para estimar la <b>celularidad</b> según la edad (sección «Celularidad»).</li>
        <li><b>Tejido hematopoyético</b>: cordones de células con núcleos violetas, <b>megacariocitos</b> grandes y aislados, a menudo junto a
          los sinusoides, e islotes eritroides.</li>
        <li><b>Sinusoides</b> de pared fina con eritrocitos y, en las zonas cercanas al hueso, arteriolas.</li>
      </ul>
      <Callout kind="exam" title="Cómo reconocer la MO en un preparado">
        <ol style={{ margin: 0 }}>
          <li>Busca <b>hueso</b> (rosa, homogéneo, con lagunas): la MO está entre las trabéculas o dentro de la cavidad.</li>
          <li>Si hay <b>muchas células pequeñas con núcleos violetas</b> → MO roja (CH). Si hay <b>grandes vacíos redondos</b> (adipocitos, cuya grasa se disolvió al procesar) → MO amarilla o mixta.</li>
          <li>Los <b>sinusoides</b> son espacios de pared muy fina llenos de eritrocitos.</li>
          <li>Las <b>células gigantes</b> junto a los sinusoides suelen ser megacariocitos.</li>
          <li>Estima la celularidad (células frente a vacuolas) y compárala con la esperada para la edad.</li>
        </ol>
      </Callout>

      <Sec id="diagnostico" />
      <Callout kind="veterinaria" title="En veterinaria: la MO como herramienta diagnóstica">
        <p>
          Todo lo anterior tiene una aplicación clínica directa en veterinaria: cuando la sangre periférica no explica un problema, el
          veterinario mira la «fábrica». Esta sección no está en el capítulo; resume fuentes de patología clínica veterinaria.
        </p>
        <h3 id="cuando">¿Cuándo se examina la MO?</h3>
        <p>
          Las indicaciones típicas son citopenias persistentes o sin explicación (anemia <b>no regenerativa</b>, neutropenia,
          trombocitopenia, pancitopenia), células anormales en sangre, gammapatía monoclonal y la estadificación de neoplasias como el
          linfoma o el mastocitoma <Cite id="msd-mo" also={['tvmdl']} />. Siempre se interpreta junto con un hemograma del mismo día:
          la MO solo tiene sentido comparada con lo que está saliendo a la sangre <Cite id="tvmdl" />.
        </p>
        <h3 id="aspirado-biopsia">Aspirado frente a biopsia</h3>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th></th><th>Aspirado (citología)</th><th>Biopsia con trocar (histología)</th></tr></thead>
            <tbody>
              <tr><td>Qué se obtiene</td><td>Partículas de MO aspiradas con jeringa y extendidas en portaobjetos</td><td>Un cilindro intacto de hueso y MO (aguja tipo Jamshidi), fijado en formol</td></tr>
              <tr><td>Fortalezas</td><td>Barato, rápido (resultados en minutos), excelente <b>morfología celular</b>: permite contar y clasificar células</td><td>Conserva la <b>arquitectura</b>: celularidad real, infiltrados focales, necrosis, <b>mielofibrosis</b>, metástasis</td></tr>
              <tr><td>Limitaciones</td><td>Puede no detectar lesiones focales o fibrosis; la dilución con sangre simula hipocelularidad</td><td>Requiere fijación y descalcificación: tarda días</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Lo ideal es hacer ambas, preferiblemente en sitios distintos <Cite id="raskin2012" also={['tvmdl']} />. Si el aspirado sale «seco» pese a
          una buena técnica, hace falta la biopsia, por ejemplo para buscar mielofibrosis <Cite id="eclinpath-citologia" />.
        </p>
        <h3 id="sitios">Sitios de punción por especie</h3>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Especie o situación</th><th>Sitios habituales</th><th>Observaciones</th></tr></thead>
            <tbody>
              <tr><td>Perro y gato adultos</td><td><b>Húmero proximal</b> (tubérculo mayor)</td><td>El más usado, también en animales obesos o musculosos; evitarlo en menores de ~6 meses por la placa de crecimiento</td></tr>
              <tr><td>Perros medianos a grandes, delgados</td><td><b>Cresta ilíaca</b> dorsal</td><td>Fácil acceso</td></tr>
              <tr><td>Gatos y razas miniatura</td><td><b>Fémur proximal</b> (fosa trocantérica)</td><td>Menos accesible; los cilindros de biopsia femorales se pierden con facilidad</td></tr>
              <tr><td>Grandes animales (caballo, rumiantes)</td><td><b>Esternón</b> (esternebras) o <b>costillas</b> proximales</td><td>En general, también se citan la cresta tibial y la unión costocondral de las costillas</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">Fuentes: <Cite id="raskin2012" also={['tvmdl', 'msd-mo']} />.</p>
        <h3 id="me">La relación mieloide:eritroide (M:E)</h3>
        <p>
          La <T id="relacion-me">relación M:E</T> compara el número de células de la línea mieloide (granulocitos y monocitos en todas sus
          etapas) con el de precursores eritroides nucleados. Se estima a simple vista o contando 200 a 500 células. En la mayoría de las
          especies ronda <b>1:1 a 2:1</b> <Cite id="eclinpath-citologia" />. Intervalos de referencia orientativos:
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Especie</th><th>Perro</th><th>Gato</th><th>Vaca</th><th>Caballo</th><th>Cerdo</th><th>Oveja</th><th>Cabra</th></tr></thead>
            <tbody>
              <tr><td>M:E</td><td>0,75–2,5</td><td>0,6–3,9</td><td>0,3–1,8</td><td>0,5–1,5</td><td>1,2–2,2</td><td>0,77–1,7</td><td>0,7–1,0</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small">
          Tabla del <i>MSD Veterinary Manual</i>, adaptada de textos de referencia de patología clínica <Cite id="msd-tabla" />. Otra
          revisión da 0,9–1,8 para el perro y 1,2–2,2 para el gato <Cite id="raskin2012" />. Los intervalos varían entre laboratorios, y en
          perros sanos la M:E también cambia según el sitio de punción (cresta ilíaca o húmero) y entre citología e histología{' '}
          <Cite id="gal2018" />. Como comparación, en la MO humana de referencia hay unas tres células no eritroides por cada eritroide{' '}
          <Cite id="icrp89" />.
        </p>
        <p>
          <b>Cómo se interpreta (es un cociente, no un recuento).</b> Una M:E alta puede significar <b>más mieloides</b> (hiperplasia
          mieloide) o <b>menos eritroides</b> (hipoplasia eritroide), y una baja, lo contrario. El cociente no distingue entre ambos casos:
          hay que mirarlo junto con la celularidad y el hemograma <Cite id="eclinpath-citologia" />. En términos matemáticos: M:E ={' '}
          <i>m</i>/<i>e</i>, y un mismo cambio de M:E es compatible con infinitas combinaciones de cambios en <i>m</i> y en <i>e</i>. Es un
          sistema subdeterminado: necesitas más ecuaciones (celularidad, hemograma) para resolverlo.
        </p>
        <p style={{ marginBottom: 0 }}>
          <b>Otras cosas que se evalúan.</b> La <b>celularidad</b> (en animales jóvenes, más del 75 % de células hematopoyéticas; en los
          viejos, 50 % o menos), los <b>megacariocitos</b> (unos 2–3 por partícula si el recuento de plaquetas es normal) y las{' '}
          <b>reservas de hierro</b> en los macrófagos (tinción de azul de Prusia). Ojo: en el <b>gato</b> normalmente no se ve hierro
          teñible en la MO, así que su ausencia no indica deficiencia <Cite id="eclinpath-citologia" />.
        </p>
      </Callout>
    </Lesson>
  )
}
