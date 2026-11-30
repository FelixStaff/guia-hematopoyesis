import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { AboBiosynthesis, AboInheritance, AntigenTypes, SugarIcon, SugarMatch } from '../../components/diagrams/BloodGroups'
import { CompatibilityMatrix, ComponentSeparation, CoombsTest, RhSensitization, TypingPlate } from '../../components/diagrams/Transfusion'

export default function M18() {
  return (
    <Lesson
      num={18}
      objectives={[
        'Distinguir los antígenos de grupo sanguíneo de carbohidrato y los proteicos, y explicar qué codifica el gen en cada caso.',
        'Describir la biosíntesis de los antígenos H, A y B (qué enzima añade qué azúcar) y explicar el grupo O y el fenotipo Bombay.',
        'Calcular las probabilidades del grupo ABO y Rh de un hijo a partir de los genotipos de los padres.',
        'Explicar por qué existen anticuerpos naturales anti-A y anti-B (IgM) y por qué el anti-D es inmune (IgG).',
        'Recorrer la secuencia de la sensibilización Rh hasta la enfermedad hemolítica del feto y explicar cómo la previene la RhIG.',
        'Interpretar una placa de tipificación directa e inversa y conocer el fundamento de la prueba cruzada y del Coombs directo e indirecto.',
        'Deducir la compatibilidad de eritrocitos y de plasma con lógica de conjuntos (O⁻, AB⁺ y AB como «universales»).',
        'Describir el contenido, el volumen aproximado y la conservación de cada hemocomponente.',
      ]}
      summary={[
        <>Un grupo sanguíneo es un conjunto de antígenos hereditarios del eritrocito. Los de <b>carbohidrato</b> (ABO, H, Lewis) son productos de <b>enzimas</b>; los <b>proteicos</b> (Rh, Kell, Duffy, Kidd, MNS) son la propia proteína. La ISBT reconoce hoy <b>48–49 sistemas</b> y entre <b>371 y 400 antígenos</b>, según la fecha del recuento (los apuntes: ~36 sistemas y &gt;300 antígenos).</>,
        <><b>ABO</b>: precursor → <b>H</b> (FUT1 añade <b>fucosa</b>) → <b>A</b> (+ <b>N-acetilgalactosamina</b>) o <b>B</b> (+ <b>galactosa</b>). En el grupo O la transferasa es inactiva (deleción de una base) y queda H. A y B son <b>codominantes</b>; O es <b>recesivo</b>. Bombay: sin H, no hay A ni B y hay anti-H.</>,
        <><b>Anticuerpos naturales</b>: cada persona tiene <b>IgM</b> contra los antígenos A/B que <b>no</b> tiene (aparecen a los 3–6 meses; explicación clásica: azúcares similares de bacterias y alimentos). A → anti-B; B → anti-A; O → anti-A y anti-B; AB → ninguno.</>,
        <><b>Rh</b>: genes RHD y RHCE (cromosoma 1); la proteína RhD cruza 12 veces la membrana. Rh⁺ = tiene D. El <b>anti-D no es natural</b>: es <b>IgG</b> y aparece tras una transfusión o un embarazo.</>,
        <>Secuencia: madre Rh⁻ con feto Rh⁺ → evento sensibilizante (sobre todo el parto) → sensibilización (IgM, luego IgG y memoria) → embarazo siguiente: respuesta secundaria, la IgG cruza la placenta (FcRn) → <b>EHFRN</b>. Prevención: <b>RhIG</b> a las ~28 semanas y ≤ 72 h tras el parto.</>,
        <><b>Tipificación</b>: directa (eritrocitos + anti-A, anti-B, anti-D) e inversa (plasma + células A₁ y B); deben concordar. Prueba cruzada: plasma del receptor + eritrocitos de la unidad. <b>Coombs</b> directo: IgG ya unida in vivo; indirecto: IgG libre en el suero.</>,
        <>Eritrocitos: compatibles si <b>antígenos del donador ⊆ antígenos del receptor</b> → O⁻ donador y AB⁺ receptor universales. Plasma: al revés → <b>AB</b> donador y <b>O</b> receptor universales de plasma.</>,
        <><b>Hemocomponentes</b>: sangre total (~500 mL), paquete globular (~250–300 mL; +1 g/dL de Hb y +3 % de Hto por unidad; 1–6 °C), concentrado plaquetario (20–24 °C en agitación), PFC (≤ −18 °C; todos los factores) y crioprecipitado (~15 mL; fibrinógeno, FVIII, FvW, FXIII).</>,
      ]}
    >
      <p>
        Transfundir sangre es, en esencia, un <b>trasplante de células</b>. Como en cualquier trasplante, el receptor puede reconocer
        moléculas del donador como extrañas. En el eritrocito esas moléculas son los <T id="grupo-sanguineo">grupos sanguíneos</T>: variantes
        hereditarias de su superficie. Este módulo explica de qué están hechas, cómo se heredan, por qué tenemos anticuerpos contra ellas y
        cómo se usa esa lógica para tipificar la sangre, elegir un donador compatible y fraccionar una donación en hemocomponentes.
      </p>

      {/* ───────────────────────────── 1 ───────────────────────────── */}
      <Sec id="antigenos" />
      <p>
        Un antígeno de grupo sanguíneo es cualquier estructura hereditaria de la superficie del eritrocito capaz de provocar una respuesta
        inmunitaria en otra persona que no la tiene. Hay dos naturalezas químicas, y la diferencia importa porque cambia lo que hace el gen <Cite id="dean-ch2" />:
      </p>
      <ul>
        <li><b>Carbohidratos</b> (ABO, H, Lewis, P1PK, I): el gen codifica una <T id="glicosiltransferasa" />, una enzima que añade un azúcar terminal a una cadena ya existente. El antígeno es el <i>producto</i> de la enzima. Estos azúcares están en glucoproteínas y glucolípidos del eritrocito y también en muchos epitelios y secreciones (por eso se llaman antígenos «histo-sanguíneos»).</li>
        <li><b>Proteínas</b> (Rh, Kell, Duffy, Kidd, MNS, Diego…): el gen codifica la propia proteína de membrana. El antígeno es una diferencia de secuencia, a veces de un solo aminoácido, en una parte expuesta al exterior.</li>
      </ul>

      <Diagram title="Dos tipos de antígeno en la membrana del eritrocito" sub="Cambia el foco para comparar los antígenos de carbohidrato (producto de una enzima) con los proteicos (la proteína misma). Símbolos de azúcares según la convención SNFG.">
        <AntigenTypes />
      </Diagram>

      <Callout kind="analogy">
        Un antígeno proteico es como un <b>dato escrito directamente en el código</b>: el gen contiene la secuencia de la proteína y el
        antígeno es esa secuencia. Un antígeno de carbohidrato es la <b>salida de una función</b>: el gen codifica la enzima
        <Tex>{String.raw`f`}</Tex> y el antígeno es <Tex>{String.raw`f(\text{precursor})`}</Tex>. Si la función está rota (alelo O),
        la salida es el precursor sin cambios. Y si falta el precursor (Bombay), ninguna función posterior puede ejecutarse: es un
        <i> pipeline</i> en el que cada etapa necesita la salida de la anterior.
      </Callout>

      <p>
        Las proteínas que portan antígenos no están ahí para «tener grupo»: tienen funciones propias en la fisiología del eritrocito <Cite id="dean-ch2" also={['westhoff-2007']} />.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Sistema</th><th>Molécula portadora</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td>Rh</td><td>RhD y RhCE (complejo con RhAG)</td><td>Estructura de la membrana; parentesco con los canales de amonio (familia Amt)</td></tr>
            <tr><td>Diego</td><td>Banda 3</td><td>Intercambiador Cl⁻/HCO₃⁻ y anclaje del citoesqueleto</td></tr>
            <tr><td>MNS</td><td>Glucoforinas A y B</td><td>Glucocáliz rico en ácido siálico (carga negativa)</td></tr>
            <tr><td>Kidd</td><td>Transportador de urea</td><td>Equilibra la urea al pasar por la médula renal</td></tr>
            <tr><td>Colton</td><td>Acuaporina 1</td><td>Canal de agua</td></tr>
            <tr><td>Duffy</td><td>Receptor de quimiocinas (ACKR1)</td><td>Capta quimiocinas; lo usa <i>Plasmodium vivax</i> para entrar</td></tr>
            <tr><td>Kell</td><td>Glucoproteína Kell</td><td>Endopeptidasa (enzima)</td></tr>
            <tr><td>Cromer</td><td>CD55 (DAF)</td><td>Regula el complemento sobre la propia célula</td></tr>
            <tr><td>Gerbich</td><td>Glucoforina C</td><td>Ancla el citoesqueleto (con la banda 4.1)</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        La Sociedad Internacional de Transfusión Sanguínea (ISBT) agrupa los antígenos en <b>sistemas</b>: cada sistema reúne los antígenos
        controlados por un mismo gen o por genes muy ligados. Su registro crece casi todos los años: en 2025 contaba <b>371 antígenos en 48 sistemas</b> <Cite id="isbt-2025" />
        y su página, actualizada en septiembre de 2026, lista <b>49 sistemas y 400 antígenos</b> <Cite id="isbt-web" />. De todos ellos,
        los dos que se tipifican siempre son <b>ABO</b> y <b>Rh (antígeno D)</b>, porque son los más inmunógenos y los que causan las reacciones más graves <Cite id="dean-abo" also={['dean-rh']} />.
      </p>

      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dicen «más de 300 antígenos en ~36 sistemas». Es un recuento correcto de hace unos años; la lista oficial de la
        ISBT ha seguido creciendo (48 sistemas en 2025 y 49 en la página actual). En el examen, «más de 300 antígenos en más de 30 sistemas»
        es compatible con ambas versiones; si te piden el número exacto, usa el de los apuntes y aclara que la cifra se actualiza.
      </Callout>

      {/* ───────────────────────────── 2 ───────────────────────────── */}
      <Sec id="abo" />
      <p>
        El sistema ABO tiene <b>cuatro fenotipos</b> (A, B, AB y O) definidos por dos antígenos de carbohidrato, A y B. Los antígenos
        se construyen paso a paso sobre una cadena de azúcares, como una línea de montaje <Cite id="dean-abo" also={['dean-mgs']} />:
      </p>
      <ol>
        <li><b>Precursor.</b> Cadenas que terminan en el disacárido galactosa–N-acetilglucosamina. En el eritrocito predominan las cadenas <b>tipo 2</b> (unión β1-4); en las secreciones y los epitelios, las <b>tipo 1</b> (β1-3).</li>
        <li><b>Antígeno H.</b> La fucosiltransferasa <b>FUT1</b> (gen <i>H</i>) añade una <SugarIcon kind="Fuc" size={12} /> <b>fucosa</b> en α1-2 a la galactosa terminal. Es el sustrato obligatorio de los dos pasos siguientes. En las secreciones lo hace la enzima hermana <b>FUT2</b> (gen secretor): ver <T id="secretor" />.</li>
        <li><b>Antígeno A o B.</b> El gen <b>ABO</b> (cromosoma 9q34) codifica una glicosiltransferasa que añade un azúcar más, en α1-3, a la galactosa del H:
          <ul>
            <li>transferasa <b>A</b>: <SugarIcon kind="GalNAc" size={12} /> <b>N-acetilgalactosamina</b> → antígeno A;</li>
            <li>transferasa <b>B</b>: <SugarIcon kind="Gal" size={12} /> <b>galactosa</b> → antígeno B;</li>
            <li>alelo <b>O</b>: la proteína no funciona y el <T id="antigeno-h" /> queda sin modificar. Por eso los eritrocitos O son los más ricos en H.</li>
          </ul>
        </li>
      </ol>
      <p>
        A nivel molecular la diferencia es mínima. Las transferasas A y B difieren en solo <b>4 aminoácidos</b>, que cambian el bolsillo
        donde la enzima reconoce el azúcar donador (UDP-N-acetilgalactosamina frente a UDP-galactosa). El alelo O más común tiene una
        <b> deleción de una sola base</b> (c.261delG) que desplaza el marco de lectura y produce una proteína truncada e inactiva <Cite id="dean-abo" also={['dean-mgs']} />.
      </p>

      <Diagram title="Línea de montaje de los antígenos H, A y B" sub="Elige los alelos ABO y si FUT1 funciona. Arriba, la reacción de cada enzima; abajo, cómo queda la superficie de un eritrocito con ese genotipo.">
        <AboBiosynthesis />
      </Diagram>

      <Diagram title="Ejercicio: ¿qué azúcar forma cada grupo?" sub="Relaciona cada grupo con el azúcar que se añade al precursor. Como en el ejercicio del curso, hay dos azúcares que sobran." tag="Ejercicio">
        <SugarMatch />
      </Diagram>

      <h3>Genética: tres alelos, seis genotipos, cuatro fenotipos</h3>
      <p>
        Cada persona hereda un alelo ABO de cada progenitor. Con tres alelos (A, B, O) hay <b>6 genotipos</b> (AA, AO, BB, BO, AB, OO) y
        <b> 4 fenotipos</b> <Cite id="dean-abo" />. Las reglas salen directamente de la bioquímica:
      </p>
      <ul>
        <li><b>A y B son codominantes</b>: en un heterocigoto AB funcionan las dos enzimas y el eritrocito lleva ambos antígenos.</li>
        <li><b>O es recesivo</b>: no fabrica ninguna enzima, así que no «añade» nada. Un AO es fenotipo A; solo el OO es fenotipo O.</li>
        <li>Variante: el antígeno A tiene subgrupos (el más común es A₁; A₂ expresa menos antígeno A). Por eso la prueba inversa usa células A₁.</li>
      </ul>

      <Diagram title="Calculadora de herencia ABO y Rh" sub="Elige los genotipos de la madre y del padre. El cuadro de Punnett enumera los cuatro hijos posibles, cada uno con probabilidad ¼; activa Rh para combinar los dos genes.">
        <AboInheritance />
      </Diagram>

      <Callout kind="analogy" title="Analogía para matemáticos: un producto cartesiano">
        <p>
          Si la madre tiene el genotipo <Tex>{String.raw`G_1 = \{a_1, a_2\}`}</Tex> y el padre <Tex>{String.raw`G_2 = \{b_1, b_2\}`}</Tex>,
          los hijos posibles son el producto cartesiano <Tex>{String.raw`G_1 \times G_2`}</Tex>, con 4 elementos equiprobables. El fenotipo es
          una función <Tex>{String.raw`\varphi`}</Tex> sobre pares de alelos (no inyectiva: AA y AO dan el mismo fenotipo), y
        </p>
        <Tex block>{String.raw`P(\text{hijo} = g) = \tfrac14\,\bigl|\{(a,b)\in G_1\times G_2 : \varphi(a,b) = g\}\bigr|`}</Tex>
        <p>
          ABO (cromosoma 9) y Rh (cromosoma 1) se heredan de forma independiente, así que <Tex>{String.raw`P(\text{A}^{+}) = P(\text{A})\cdot P(\text{Rh}^{+})`}</Tex>.
        </p>
      </Callout>

      <Callout kind="exam">
        Dos padres A (AO) y B (BO) pueden tener hijos de los <b>cuatro</b> grupos, con ¼ cada uno. Un padre AB y otro O solo pueden tener hijos
        A o B (nunca AB ni O). Dos padres O solo tienen hijos O.
      </Callout>

      <Callout kind="concept" title="El fenotipo Bombay">
        Es un fenotipo raro, descrito en Bombay (hoy Mumbai), en el que los genes <b>FUT1 y FUT2</b> son inactivos (genotipo <i>hh</i>). Sin
        antígeno H no hay sustrato para las transferasas, así que, aunque la persona tenga alelos A o B, sus eritrocitos <b>no tienen H, A ni B</b>
        y en la tipificación habitual parecen O. La diferencia está en el plasma: tiene <b>anti-A, anti-B y anti-H</b>, y el anti-H destruye
        incluso los eritrocitos O. Solo puede recibir sangre de otra persona Bombay. Es el ejemplo clásico de <b>epistasia</b>: un gen (H)
        oculta el efecto de otro (ABO). Ver <T id="fenotipo-bombay" />.
      </Callout>

      {/* ───────────────────────────── 3 ───────────────────────────── */}
      <Sec id="anticuerpos-abo" />
      <p>
        La regla de Landsteiner es sencilla: <b>cada persona tiene anticuerpos contra los antígenos A y B que no tiene</b> <Cite id="dean-abo" also={['openstax-18-6']} />.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Grupo</th><th>Genotipos</th><th>Antígenos en el eritrocito</th><th>Anticuerpos en el plasma</th></tr></thead>
          <tbody>
            <tr><td><b>A</b></td><td>AA, AO</td><td>A (y algo de H)</td><td>anti-B</td></tr>
            <tr><td><b>B</b></td><td>BB, BO</td><td>B (y algo de H)</td><td>anti-A</td></tr>
            <tr><td><b>AB</b></td><td>AB</td><td>A y B</td><td>ninguno</td></tr>
            <tr><td><b>O</b></td><td>OO</td><td>ni A ni B (mucho H)</td><td>anti-A y anti-B</td></tr>
            <tr><td>Bombay</td><td>cualquiera + hh</td><td>ni H, ni A, ni B</td><td>anti-A, anti-B y anti-H</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Estos <T id="isohemaglutininas">anticuerpos naturales</T> aparecen <b>sin transfusiones ni embarazos previos</b>. Al nacer no
        están (los que pueda haber son IgG de la madre); empiezan a formarse hacia los <b>3–6 meses</b> y son sobre todo <T id="igm" /> <Cite id="dean-abo" also={['mironov-2023']} />.
        Por eso en los recién nacidos solo se hace la tipificación directa <Cite id="sp-abo" />.
      </p>
      <p><b>¿Por qué existen, si nunca vimos eritrocitos ajenos?</b> La explicación clásica tiene dos piezas:</p>
      <ol>
        <li><b>Estímulo:</b> muchas bacterias de la microbiota intestinal y algunos alimentos tienen azúcares de superficie muy parecidos a A y B. Al colonizarse el intestino en los primeros meses, el sistema inmunitario los «ve» y responde con IgM contra ellos <Cite id="dean-abo" also={['branch-2015']} />.</li>
        <li><b>Tolerancia:</b> los linfocitos B que reconocerían los antígenos propios se eliminan o se inactivan durante su desarrollo. Una persona A no puede fabricar anti-A porque A es «propio», pero sí anti-B. Lo que queda es exactamente el anticuerpo contra lo que falta.</li>
      </ol>
      <Callout kind="warning" title="Ojo: el origen exacto todavía se discute">
        La hipótesis de la microbiota es la que dan los apuntes y la mayoría de los textos, y es la respuesta esperada en el examen. Sin
        embargo, algunas revisiones recientes señalan que los anticuerpos aparecen incluso con muy poca exposición bacteriana y proponen otros
        mecanismos (anticuerpos «naturales» espontáneos de linfocitos B1, o errores de glicosilación en el intestino) <Cite id="mironov-2023" also={['branch-2015']} />.
      </Callout>
      <p>
        Que sean IgM tiene consecuencias. La IgM es un pentámero con 10 sitios de unión: <b>aglutina</b> los eritrocitos con facilidad y
        <b> activa muy bien el complemento</b>, lo que perfora la membrana y causa <b>hemólisis intravascular</b> inmediata. Por eso una
        transfusión ABO incompatible es la reacción más peligrosa, y la causa más frecuente de muerte por transfusión es un error administrativo
        (identificar mal al paciente o la unidad) <Cite id="dean-abo" />. En cambio, la IgM <b>no cruza la placenta</b>, y por eso la incompatibilidad
        ABO entre madre e hijo suele causar una enfermedad hemolítica leve (además, los eritrocitos fetales expresan menos A y B) <Cite id="sp-abo" />.
      </p>

      {/* ───────────────────────────── 4 ───────────────────────────── */}
      <Sec id="rh" />
      <p>
        El sistema Rh debe su nombre a experimentos de 1940 con eritrocitos de mono <i>rhesus</i>. Hoy se sabe que depende de dos genes
        vecinos y muy parecidos del cromosoma 1, <b>RHD</b> y <b>RHCE</b> <Cite id="dean-rh" />:
      </p>
      <ul>
        <li><b>RHD</b> codifica la proteína RhD, que lleva el <T id="antigeno-d" />.</li>
        <li><b>RHCE</b> codifica la proteína RhCE, que lleva los antígenos C o c y E o e.</li>
        <li>Las recombinaciones entre ambos genes crean proteínas híbridas: el sistema tiene <b>más de 50 antígenos</b> <Cite id="sp-rh" />, aunque D es con mucho el más inmunógeno.</li>
      </ul>
      <p>
        A diferencia de ABO, el antígeno D es una <b>proteína transmembrana</b> no glicosilada que cruza la membrana <b>12 veces</b>, con
        los extremos N y C en el citoplasma. Forma un complejo con la glucoproteína asociada a Rh (RhAG), que a su vez se une al macrocomplejo de la banda 3 y
        se ancla al citoesqueleto; las proteínas Rh están emparentadas con los transportadores de amonio y son importantes para la integridad de la
        membrana <Cite id="westhoff-2007" />. Los antígenos D son las pequeñas diferencias de aminoácidos en sus asas externas.
      </p>
      <p>
        «<b>Rh⁺</b>» significa que el eritrocito tiene D; «<b>Rh⁻</b>», que no lo tiene. No existe un «antígeno d»: la letra <i>d</i> solo indica
        la ausencia de D. En las personas de origen europeo, el Rh⁻ se debe casi siempre a la <b>deleción completa del gen RHD</b>; en otras
        poblaciones es más frecuente un RHD presente pero inactivo (un pseudogén o un gen híbrido) <Cite id="dean-rh" />. En EE. UU., alrededor del
        <b> 85 %</b> de las personas es Rh⁺ <Cite id="openstax-18-6" />. Genéticamente, D es dominante: Rh⁺ puede ser DD o Dd; Rh⁻ es dd.
      </p>

      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>ABO</th><th>Rh (D)</th></tr></thead>
          <tbody>
            <tr><td>Naturaleza del antígeno</td><td>Carbohidrato (azúcar terminal)</td><td>Proteína transmembrana (12 pasos)</td></tr>
            <tr><td>Qué codifica el gen</td><td>Una enzima (glicosiltransferasa)</td><td>La propia proteína RhD</td></tr>
            <tr><td>Dónde está</td><td>Eritrocitos, muchos tejidos y secreciones</td><td>Solo en la línea eritroide</td></tr>
            <tr><td>Anticuerpos</td><td>Naturales: sin exposición previa</td><td>Inmunes: solo tras transfusión o embarazo</td></tr>
            <tr><td>Clase</td><td>Sobre todo IgM</td><td>IgG</td></tr>
            <tr><td>¿Cruza la placenta?</td><td>No (la IgM)</td><td>Sí</td></tr>
            <tr><td>Hemólisis típica</td><td>Intravascular (complemento)</td><td>Extravascular (macrófagos del bazo)</td></tr>
            <tr><td>¿Prueba inversa?</td><td>Sí</td><td>No (no hay anti-D esperado)</td></tr>
          </tbody>
        </table>
      </div>

      <Callout kind="key" title="¿Por qué no hay anti-D natural?">
        Para que exista un anticuerpo «natural» hace falta un estímulo ambiental parecido. Los azúcares A y B tienen imitadores en bacterias y
        alimentos; una proteína humana de 12 pasos transmembrana, exclusiva del eritrocito, no. El anti-D solo aparece si entran eritrocitos D⁺
        en una persona D⁻, y como es una respuesta a una proteína, depende de los linfocitos T, cambia de clase a <T id="igg" /> y deja memoria.
      </Callout>

      {/* ───────────────────────────── 5 ───────────────────────────── */}
      <Sec id="sensibilizacion" />
      <p>
        Una persona Rh⁻ puede <T id="sensibilizacion">sensibilizarse</T> por dos vías: una <b>transfusión</b> de sangre Rh⁺ o un <b>embarazo</b> con
        un feto Rh⁺ (que heredó D del padre) <Cite id="dean-hdn" also={['openstax-18-6']} />. El segundo caso es el más importante y sigue una secuencia
        fija, que el diagrama recorre paso a paso.
      </p>

      <Diagram title="De la sensibilización a la enfermedad hemolítica del feto" sub="Pulsa «Reproducir» o recorre los pasos. Cambia a «Con RhIG» para ver cómo la inmunoglobulina anti-D corta la secuencia en el paso 2." tag="Animado">
        <RhSensitization />
      </Diagram>

      <ol>
        <li><b>Embarazo:</b> madre Rh⁻ (dd), feto Rh⁺ (Dd). La placenta separa las circulaciones y la madre no tiene anti-D.</li>
        <li><b>Evento sensibilizante:</b> sobre todo el <b>parto</b>, cuando pasa a la madre una pequeña cantidad de sangre fetal; también abortos, procedimientos invasivos o traumatismos.</li>
        <li><b>Sensibilización:</b> respuesta primaria, primero IgM y después IgG anti-D, con linfocitos B de memoria. Es lenta: el primer hijo casi nunca se afecta.</li>
        <li><b>Embarazo siguiente:</b> otro feto Rh⁺ → respuesta secundaria rápida con mucha IgG.</li>
        <li><b>La IgG cruza la placenta</b> (receptor FcRn del sincitiotrofoblasto) y recubre los eritrocitos fetales D⁺.</li>
        <li><b>Hemólisis fetal:</b> los macrófagos del bazo y del hígado fetales destruyen los eritrocitos opsonizados → anemia, bilirrubina alta y eritroblastos en sangre: la <T id="ehrn" /> <Cite id="dean-hdn" />.</li>
      </ol>
      <Callout kind="extra" title="Un efecto protector inesperado de ABO">
        Si además hay incompatibilidad ABO (p. ej., madre O y feto A), los anti-A naturales de la madre destruyen rápidamente los eritrocitos
        fetales que pasan, antes de que su sistema inmunitario «vea» el antígeno D. Por eso la incompatibilidad ABO reduce el riesgo de
        sensibilización Rh <Cite id="dean-hdn" />. Es el mismo principio que usa la RhIG.
      </Callout>
      <p>
        <b>Prevención con <T id="rhig" /> (RhoGAM).</b> Se administra IgG anti-D de donantes a la madre Rh⁻ <b>no sensibilizada</b>: hacia la
        <b> semana 28</b> y otra vez <b>en las 72 h siguientes al parto</b> de un hijo Rh⁺, además de tras cualquier evento sensibilizante <Cite id="openstax-18-6" also={['sp-rh']} />.
        La anti-D pasiva recubre los eritrocitos fetales D⁺ y hace que los macrófagos maternos los retiren antes de que los linfocitos B
        maternos respondan (el mecanismo fino no está del todo aclarado). La dosis habitual en EE. UU. (300 µg) neutraliza unos 30 mL de sangre fetal total <Cite id="sp-rh" />.
        Solo sirve como <b>prevención</b>: si la madre ya tiene anti-D propio, la RhIG no lo borra.
      </p>
      <Callout kind="analogy">
        La RhIG funciona como un <b>recolector de basura</b> que borra los objetos extraños antes de que el sistema inmunitario los indexe.
        Si nunca se escriben en la «caché» (los linfocitos B de memoria), no hay respuesta secundaria rápida. Por eso hay que darla
        <b> en cada embarazo</b>: la RhIG no deja memoria y desaparece en semanas.
      </Callout>

      {/* ───────────────────────────── 6 ───────────────────────────── */}
      <Sec id="tipificacion" />
      <p>
        Tipificar es leer qué antígenos tiene una persona usando anticuerpos conocidos, y qué anticuerpos tiene usando eritrocitos conocidos.
        La lectura es la <T id="aglutinacion" />: un anticuerpo que une varios eritrocitos a la vez forma grumos visibles a simple vista <Cite id="openstax-18-6" />.
      </p>
      <Callout kind="concept" title="Por qué la IgM aglutina y la IgG casi nunca">
        Los eritrocitos tienen carga negativa en su superficie (el ácido siálico de las glucoforinas; lo viste en la membrana del eritrocito) y se
        repelen: entre dos células queda siempre un espacio. La IgM es un pentámero grande y sus brazos alcanzan a unir dos eritrocitos a través de
        ese espacio. La IgG, un monómero pequeño, se une a un eritrocito pero no llega al vecino: recubre las células sin aglutinarlas. Para
        «verla» hace falta un segundo anticuerpo que haga de puente: la prueba de Coombs (más abajo).
      </Callout>
      <ul>
        <li><b>Prueba directa (globular):</b> eritrocitos del paciente + reactivos <b>anti-A, anti-B</b> (a menudo también anti-A,B) y <b>anti-D</b>. Responde a «¿qué antígenos tiene?».</li>
        <li><b>Prueba inversa (sérica):</b> plasma o suero del paciente + eritrocitos reactivo <b>A₁</b> y <b>B</b>. Responde a «¿qué anticuerpos tiene?».</li>
      </ul>
      <p>
        Las dos pruebas deben <b>concordar</b> (un grupo A debe aglutinar con anti-A y su plasma debe aglutinar las células B). Si no concuerdan, se
        investiga la discrepancia antes de asignar el grupo y de entregar sangre <Cite id="sp-abo" />. Para Rh solo se hace la prueba directa: no se
        espera anti-D en el plasma.
      </p>

      <Diagram title="Simulador de la placa de tipificación" sub="Modo 1: elige un grupo y mira qué pocillos aglutinan. Modo 2: lee una placa al azar y deduce el grupo. Pocillo liso = no aglutina; grumos = aglutina.">
        <TypingPlate />
      </Diagram>

      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Grupo</th><th>Anti-A</th><th>Anti-B</th><th>Células A₁ (inversa)</th><th>Células B (inversa)</th></tr></thead>
          <tbody>
            <tr><td><b>A</b></td><td>+</td><td>−</td><td>−</td><td>+</td></tr>
            <tr><td><b>B</b></td><td>−</td><td>+</td><td>+</td><td>−</td></tr>
            <tr><td><b>AB</b></td><td>+</td><td>+</td><td>−</td><td>−</td></tr>
            <tr><td><b>O</b></td><td>−</td><td>−</td><td>+</td><td>+</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy">
        La tipificación doble es una <b>suma de verificación</b> (<i>checksum</i>): la directa mide el conjunto de antígenos <Tex>{String.raw`S`}</Tex> y la
        inversa mide los anticuerpos, que deberían ser el complemento <Tex>{String.raw`\{A,B\}\setminus S`}</Tex>. Si los dos resultados no son
        complementarios, hay un error en la muestra, en la técnica o una condición especial del paciente.
      </Callout>

      <h3>Prueba cruzada y Coombs</h3>
      <p>
        La tipificación ABO/Rh no detecta anticuerpos contra los otros cientos de antígenos. Antes de transfundir se busca además en el plasma del
        receptor cualquier anticuerpo «irregular» (rastreo de anticuerpos) y se hace la <T id="prueba-cruzada" />: el plasma del receptor se enfrenta
        con los eritrocitos <b>de la unidad concreta</b> que va a recibir. Siempre es preferible hacerla; solo se omite en emergencias que amenazan
        la vida, en las que se usa sangre O⁻ <Cite id="openstax-18-6" also={['dean-ch3']} />.
      </p>
      <p>
        Como los anticuerpos IgG no aglutinan por sí solos, estas pruebas usan la <T id="coombs">prueba de antiglobulina (Coombs)</T>: se añade
        una antiglobulina humana (anti-IgG o anti-C3) que hace de puente entre los eritrocitos recubiertos <Cite id="sp-coombs" />.
      </p>
      <Diagram title="Coombs directo e indirecto" sub="La pregunta cambia: ¿hay anticuerpos ya pegados a los eritrocitos del paciente (directo) o libres en su suero (indirecto)?">
        <CoombsTest />
      </Diagram>

      {/* ───────────────────────────── 7 ───────────────────────────── */}
      <Sec id="compatibilidad" />
      <p>
        Con todo lo anterior, la compatibilidad se deduce sin memorizar tablas. En una transfusión de <b>eritrocitos</b> lo peligroso es que el
        receptor tenga (o pueda fabricar) anticuerpos contra algún antígeno de las células que recibe. Llamemos <Tex>{String.raw`\mathrm{Ag}(X)`}</Tex> al
        conjunto de antígenos de la persona <Tex>{String.raw`X`}</Tex> entre <Tex>{String.raw`\{A, B, D\}`}</Tex>:
      </p>
      <Tex block>{String.raw`\text{eritrocitos: don} \to \text{rec compatibles} \iff \mathrm{Ag}(\text{don}) \subseteq \mathrm{Ag}(\text{rec})`}</Tex>
      <p className="small muted">(«don» = donador y «rec» = receptor; la letra D queda reservada para el antígeno D del Rh.)</p>
      <ul>
        <li><b>O⁻</b> tiene <Tex>{String.raw`\mathrm{Ag} = \varnothing`}</Tex>, que es subconjunto de todo: <b>donador universal</b> de eritrocitos.</li>
        <li><b>AB⁺</b> tiene <Tex>{String.raw`\mathrm{Ag} = \{A, B, D\}`}</Tex>, que contiene a todos: <b>receptor universal</b>.</li>
        <li>Lo contrario: O⁻ solo puede recibir O⁻, y AB⁺ solo puede donar eritrocitos a AB⁺.</li>
      </ul>
      <p>
        En el <b>plasma</b> la lógica se invierte, porque lo que viaja no son antígenos sino <b>anticuerpos</b>. Por la regla de Landsteiner, los
        anticuerpos ABO del donador son el complemento de sus antígenos, así que:
      </p>
      <Tex block>{String.raw`\text{plasma: don} \to \text{rec compatible} \iff \mathrm{Anti}(\text{don}) \cap \mathrm{Ag}(\text{rec}) = \varnothing \iff \mathrm{Ag}(\text{rec}) \subseteq \mathrm{Ag}(\text{don})`}</Tex>
      <p>
        Ahora el <b>AB</b> (sin anti-A ni anti-B) es el <b>donador universal de plasma</b> y el <b>O</b> (cuyo plasma lleva ambos anticuerpos) es el
        receptor universal de plasma. En el plasma no cuenta el Rh: no lleva eritrocitos y nadie tiene anti-D natural.
      </p>

      <Diagram title="Matriz de compatibilidad donador → receptor" sub="Columnas: donador; filas: receptor (como en los apuntes). Cambia entre eritrocitos y plasma y pulsa una casilla para ver el razonamiento con conjuntos.">
        <CompatibilityMatrix />
      </Diagram>

      <Callout kind="warning" title="Ojo: «O⁻ no tiene antígenos» es una simplificación">
        Los apuntes dicen que el O⁻ «no tiene antígenos». Es cierto <b>solo para A, B y D</b>: sus eritrocitos tienen mucho antígeno H y todos los
        demás antígenos de otros sistemas (Kell, Duffy, Kidd…). Además, en la práctica se transfunde sangre <b>del mismo grupo</b> siempre que se
        puede; el O⁻ se reserva para urgencias o pacientes O⁻. Y si se transfundiera sangre <i>total</i> O, su plasma llevaría anti-A y anti-B <Cite id="openstax-18-6" />.
      </Callout>
      <Callout kind="exam">
        Eritrocitos: <b>O⁻ dona a todos; AB⁺ recibe de todos</b>. Plasma: <b>AB dona a todos; O recibe de todos</b>. Un Rh⁻ no debe recibir
        eritrocitos Rh⁺ (se sensibilizaría), pero un Rh⁺ sí puede recibir Rh⁻.
      </Callout>

      {/* ───────────────────────────── 8 ───────────────────────────── */}
      <Sec id="hemocomponentes" />
      <p>
        Hoy casi nunca se transfunde sangre total: cada donación se <b>fracciona</b> por centrifugación y cada paciente recibe solo el componente que
        necesita. Así una sola donación puede servir a varios receptores, y cada componente se guarda en las condiciones que mejor lo conservan <Cite id="sp-transfusion" also={['msd-products']} />.
      </p>

      <Diagram title="De una donación a cinco productos" sub="Recorre el fraccionamiento: centrifugación por densidad, separación en bolsas satélite y obtención del crioprecipitado." tag="Paso a paso">
        <ComponentSeparation />
      </Diagram>

      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Hemocomponente</th><th>Contenido</th><th>Volumen aprox. (apuntes)</th><th>Conservación</th><th>Uso general</th></tr></thead>
          <tbody>
            <tr><td><b>Sangre total</b></td><td>Eritrocitos + plasma + plaquetas (en frío, plaquetas y factores lábiles pierden función)</td><td className="num">~500 mL</td><td>Refrigerada</td><td>Hemorragia aguda masiva (protocolo de transfusión masiva)</td></tr>
            <tr><td><b><T id="paquete-globular" /></b></td><td>Eritrocitos con poco plasma + solución aditiva</td><td className="num">~250–300 mL</td><td>1–6 °C, hasta 42 días</td><td>Aumentar la capacidad de transporte de O₂; 1 unidad: Hb +1 g/dL, Hto +3 %</td></tr>
            <tr><td><b><T id="concentrado-plaquetario" /></b></td><td>Plaquetas en plasma</td><td className="num">~300 mL (dosis de adulto)</td><td>20–24 °C en agitación, 5–7 días</td><td>Corregir un número insuficiente o una función inadecuada de las plaquetas</td></tr>
            <tr><td><b>Plasma fresco congelado (<T id="pfc" />)</b></td><td>Todos los factores de la coagulación (incluidos V y VIII), sin plaquetas</td><td className="num">~200 mL</td><td>≤ −18 °C, 1 año</td><td>Déficit de varios factores de la coagulación</td></tr>
            <tr><td><b><T id="crioprecipitado" /></b></td><td>Fibrinógeno (~250 mg), FVIII y FvW (~80 U), FXIII, fibronectina</td><td className="num">~15 mL/unidad</td><td>≤ −18 °C; usar ≤ 4 h tras descongelar</td><td>Déficit de fibrinógeno</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Volúmenes: los de los apuntes del curso. Conservación y contenido: MSD Manual y StatPearls <Cite id="msd-products" also={['sp-transfusion']} />. Los
        detalles (días, temperaturas) varían un poco entre países y bancos de sangre.
      </p>

      <Callout kind="analogy" title="Para matemáticos: por qué 1 unidad sube la Hb ~1 g/dL">
        <p>
          Un adulto tiene ~5 L de sangre = 50 dL. Una donación de ~450 mL con Hb ≈ 13,5 g/dL contiene unos
          <Tex>{String.raw`\;4{,}5\ \text{dL} \times 13{,}5\ \text{g/dL} \approx 60\ \text{g}`}</Tex> de hemoglobina, que van casi todos al paquete globular.
          Repartidos en el volumen sanguíneo del receptor:
        </p>
        <Tex block>{String.raw`\Delta \mathrm{Hb} \approx \frac{60\ \text{g}}{50\ \text{dL}} \approx 1{,}2\ \text{g/dL}`}</Tex>
        <p>
          Con el hematocrito pasa lo mismo: ~200 mL de eritrocitos en 5000 mL de sangre son un ~4 %, que en la práctica se queda en ~3 % (el volumen
          de sangre del receptor también aumenta y no todos los eritrocitos sobreviven). La cifra clínica «1 g/dL y 3 % por unidad» <Cite id="msd-products" also={['sp-transfusion']} /> es, por
          tanto, simple conservación de la masa.
        </p>
      </Callout>

      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        <ul style={{ margin: 0 }}>
          <li>Los ~300 mL del concentrado plaquetario de los apuntes corresponden a una <b>dosis de adulto</b>: una plaquetoféresis de un solo donante o la mezcla de las plaquetas de 4–5 donaciones de sangre total <Cite id="msd-products" />. La plaqueta de una sola donación es mucho más pequeña.</li>
          <li>Algunos manuales dan 20–22 °C para las plaquetas y 5 o 7 días de caducidad, según el sistema de bolsas y de control bacteriano. Lo esencial: <b>a temperatura ambiente y en agitación</b>, nunca en el refrigerador.</li>
          <li>Los apuntes mencionan el crioprecipitado para la hemofilia A <b>solo como último recurso</b>: lo de elección es el concentrado de factor VIII.</li>
        </ul>
      </Callout>

      {/* ───────────────────────────── 9 ───────────────────────────── */}
      <Sec id="otros-sistemas" />
      <p>
        Después de ABO y Rh, los anticuerpos contra antígenos de los sistemas <b>Kell, Duffy y Kidd</b> son los que con más frecuencia causan
        reacciones transfusionales y enfermedad hemolítica del feto <Cite id="dean-hdn" />. Lo más útil es relacionar cada sistema con su proteína <Cite id="dean-ch2" />:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Sistema</th><th>Molécula</th><th>Lo que conviene recordar</th></tr></thead>
          <tbody>
            <tr><td><b>Kell</b></td><td>Glucoproteína con actividad de endopeptidasa</td><td>El antígeno K es muy inmunógeno (después de D). La proteína aparece pronto en los progenitores eritroides: el anti-K materno, además de destruir eritrocitos, frena la eritropoyesis fetal.</td></tr>
            <tr><td><b>Duffy</b></td><td>Receptor de quimiocinas (ACKR1)</td><td>Es la puerta de entrada de <i>P. vivax</i>: el fenotipo Fy(a−b−), frecuente en personas de origen africano occidental, protege de esa malaria.</td></tr>
            <tr><td><b>Kidd</b></td><td>Transportador de urea</td><td>Sus anticuerpos bajan hasta ser indetectables y reaparecen rápido tras una nueva exposición: causa típica de reacciones hemolíticas <i>tardías</i>.</td></tr>
            <tr><td><b>MNS</b></td><td>Glucoforinas A y B</td><td>Las glucoforinas aportan gran parte del ácido siálico (carga negativa) de la membrana.</td></tr>
            <tr><td><b>Lewis</b></td><td>Glucolípidos (FUT3) adsorbidos del plasma</td><td>El eritrocito no los fabrica: los «toma» del plasma, y su fenotipo depende del estado secretor (FUT2). Sus anticuerpos suelen ser IgM de poca importancia clínica.</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Reacciones transfusionales (solo el concepto)</h3>
      <p>Las reacciones se entienden con los mecanismos de este módulo <Cite id="dean-ch3" also={['dean-abo']} />:</p>
      <ul>
        <li><b>Hemolítica aguda:</b> anticuerpos preformados que activan el complemento, típicamente IgM anti-A/anti-B en una transfusión ABO incompatible → hemólisis intravascular en minutos. Su causa principal es un error de identificación.</li>
        <li><b>Hemolítica tardía:</b> un receptor sensibilizado hace tiempo (anticuerpo ya indetectable, p. ej., anti-Kidd) monta una respuesta secundaria de IgG días después → hemólisis extravascular.</li>
        <li><b>No hemolíticas:</b> fiebre por citocinas o por anticuerpos contra los leucocitos del donador, reacciones alérgicas contra proteínas del plasma, y sobrecarga de volumen o lesión pulmonar. No dependen de los grupos eritrocitarios.</li>
      </ul>
      <Callout kind="key">
        Toda la medicina transfusional se reduce a una pregunta: <b>¿hay en algún lado un anticuerpo que encuentre su antígeno?</b> Los anticuerpos del
        receptor contra los eritrocitos del donador (compatibilidad de eritrocitos), los del plasma donado contra los eritrocitos del receptor
        (compatibilidad de plasma), y los de la madre contra los eritrocitos del feto (EHFRN).
      </Callout>
    </Lesson>
  )
}
