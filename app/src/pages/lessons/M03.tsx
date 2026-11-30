import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { EmbryonicWavesDiagram } from '../../components/diagrams/EmbryonicWaves'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { EmbryoMigration, FetalLiverTree, HemangioblastDiagram, O2Curve, PrenatalTimeline } from '../../components/diagrams/Prenatal'
import { NicheDiagram } from '../../components/diagrams/PrenatalNiche'

export default function M03() {
  return (
    <Lesson
      num={3}
      objectives={[
        'Nombrar las tres fases de la hematopoyesis prenatal y el órgano protagonista de cada una, y explicar que se solapan.',
        'Ubicar en el calendario humano (semanas posconcepción y de gestación) el inicio del saco vitelino, la AGM, el hígado, el bazo, el timo y la MO, y el momento en que la MO pasa a ser el órgano principal.',
        'Describir el hemangioblasto y por qué los primeros eritrocitos son nucleados, macrocíticos y con hemoglobinas embrionarias.',
        'Nombrar las hemoglobinas humanas de cada fase (Gower 1, Gower 2, Portland, HbF, HbA, HbA2) con sus cadenas y explicar con la curva de disociación por qué las prenatales tienen más afinidad por el O₂.',
        'Ubicar la región AGM y los demás sitios con endotelio hemogénico, y trazar la migración de las CMHem.',
        'Distinguir las tres oleadas embrionarias (primitiva, pro-definitiva y CMHem) y explicar el origen embrionario de los macrófagos residentes.',
        'Describir la fase hepática en el feto humano y comparar lo que dice el capítulo sobre el ratón y los rumiantes.',
        'Explicar cómo se originan y adónde van los primeros linfocitos, y qué ocurre en la fase medular (nichos, islotes eritroides).',
      ]}
      summary={[
        <>Tres fases según el órgano protagonista: <b>vitelina → hepática (hepatoesplénica) → medular</b>, con solapamiento entre ellas.</>,
        <><b>Calendario humano</b> (semanas <b>posconcepción</b>; súmale 2 para semanas de gestación): saco vitelino desde ~2,5 semanas (días 16–18,5; latido y circulación hacia los días 21–23); CMHem en la AGM a las 4–5 semanas; hígado colonizado hacia la semana 6 y principal en el primer y el segundo trimestre (sobre todo semanas 7–17); MO colonizada hacia la semana 11, con CMHem funcionales a la 12, y <b>dominante después de la semana 20</b>. Los apuntes del curso: saco vitelino semana 3, hígado semana 6, MO desde el 5.º mes.</>,
        <><b>Vitelina</b>: los <b>hemangioblastos</b> del mesodermo del saco vitelino originan células endoteliales y hematopoyéticas, sobre todo eritroblastos <b>primitivos</b>: grandes, <b>nucleados</b> y con Hb embrionarias. En el humano se enuclean entre las semanas 5 y 10 en la placenta.</>,
        <><b>Hemoglobinas humanas</b>: Gower 1 (ζ₂ε₂), Gower 2 (α₂ε₂) y Portland (ζ₂γ₂) en la etapa embrionaria → <b>HbF (α₂γ₂)</b> desde la fase hepática → <b>HbA (α₂β₂)</b> después del nacimiento (cambio completo hacia los 6 meses), con algo de HbA2 (α₂δ₂). Las prenatales tienen más afinidad por el O₂ (P₅₀ HbF ≈ 19 frente a ≈ 27 mmHg).</>,
        <>Después, <b>células endoteliales hemogénicas</b> de la <b>AGM</b> (y del alantoides, la placenta y la arteria umbilical) forman CMHem: la producción pasa a ser <b>intraembrionaria</b>. Las CMHem migran al hígado, el timo y el bazo, y luego a la MO fetal. Por origen hay tres <b>oleadas</b>: primitiva, pro-definitiva (EMP; origina macrófagos residentes) y CMHem definitivas.</>,
        <><b>Hepática</b>: más del 70 % del volumen hepático es hematopoyético en el pico; la hematopoyesis es <b>extravascular</b>; el bazo produce menos. En el humano, el hígado pasa de una producción sobre todo eritro-megacariocítica (primer trimestre) a otra multilinaje (segundo). Primeros progenitores: <b>eritromieloides</b> y <b>mielolinfoides</b>; primeras células en diferenciarse: <b>eritroblastos</b> → eritrocitos anucleados.</>,
        <>Linfocitos: precursores en hígado y bazo; <b>CMLT</b> → NK y T (va al timo); <b>CMLB</b> → MO. <b>Medular</b>: las células reticulares crean el microambiente; las CMHem forman <b>nichos</b> (endostio vs. vasos); hay islotes eritroides cerca del sinusoide. En el humano, la MO es el órgano principal desde la mitad de la gestación y durante toda la vida posnatal.</>,
      ]}
    >
      <p>
        Antes de que exista una médula ósea funcional, el embrión ya necesita sangre: debe transportar oxígeno desde muy temprano. La
        solución es una secuencia de «fábricas provisionales» que se van relevando. Este módulo cuenta esa historia con el calendario del
        embrión humano y, en recuadros aparte, las diferencias con el ratón y los animales domésticos.
      </p>

      <Sec id="vista-general" />
      <PdfQuote page={191}>
        La hematopoyesis prenatal se divide en tres fases: vitelina, hepática y medular, según cuál sea la estructura u órgano que cumple el
        rol más importante en el proceso.
      </PdfQuote>
      <p>
        Lo importante es la frase «el rol <b>más importante</b>»: las fases <b>no</b> son compartimentos estancos. Durante un tiempo, dos
        órganos producen sangre a la vez (por ejemplo, el hígado y la MO «se superponen», dice el texto). Mueve el cursor sobre el gráfico:
      </p>
      <Diagram title="Línea temporal de la hematopoyesis prenatal" sub="Esquema propio. Actividad relativa de cada órgano a lo largo de la gestación humana; cambia a ratón o rumiante para comparar. En la vista humana verás también la hemoglobina predominante y la masa de MO." tag="Interactivo">
        <PrenatalTimeline />
      </Diagram>
      <Callout kind="analogy" title="Analogía: una migración de servidores sin tiempo de inactividad">
        Es como migrar un servicio crítico entre tres infraestructuras sin apagarlo nunca: se levanta el nuevo servidor (MO) mientras el
        anterior (hígado) sigue atendiendo, se trasvasa la carga y, cuando el nuevo está estable, se apaga el viejo. El sistema circulatorio
        no puede quedarse sin servicio ni un día, así que siempre hay solapamiento.
      </Callout>

      <Sec id="calendario-humano" />
      <p>
        Antes de dar fechas, una advertencia de unidades. En embriología se cuentan las <T id="semanas-posconcepcion">semanas
        posconcepción</T> (desde la fecundación). En obstetricia se usan las <b>semanas de gestación</b>, contadas desde la última
        menstruación, que son <b>dos semanas más</b>. Los estudios de embriones también usan los <T id="estadio-carnegie">estadios de
        Carnegie</T> (CS), que clasifican al embrión por su morfología <Cite id="calvanese2023" />.
      </p>
      <Tex block>{String.raw`\text{semanas de gestación} = \text{semanas posconcepción} + 2`}</Tex>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Semanas posconcepción (CS)</th><th>≈ Semanas de gestación</th><th>Qué ocurre (humano)</th></tr></thead>
          <tbody>
            <tr><td>2,5 (CS7; días 16–18,5)</td><td>4,5</td><td>Empieza la hematopoyesis <b>primitiva</b> en el <b>saco vitelino</b>: eritroblastos primitivos, megacariocitos y macrófagos <Cite id="calvanese2023" /></td></tr>
            <tr><td>~3–3,25 (CS8–9)</td><td>~5</td><td>Segunda oleada, <b>pro-definitiva</b>, en el saco vitelino (progenitores mieloides que no dependen de CMHem) <Cite id="calvanese2023" /></td></tr>
            <tr><td>~3 (CS10; días 21–23)</td><td>~5</td><td>Empieza el latido cardíaco: los eritroblastos primitivos entran en la circulación <Cite id="calvanese2023" /></td></tr>
            <tr><td>~4 (CS12)</td><td>~6</td><td>Los progenitores mieloides del saco vitelino colonizan el <b>hígado</b> <Cite id="calvanese2023" /></td></tr>
            <tr><td>4–5 (CS14–16)</td><td>6–7</td><td>Nacen las <b>CMHem</b> en la pared ventral de la aorta dorsal (<b>AGM</b>) <Cite id="calvanese2023" also={['popescu2019']} /></td></tr>
            <tr><td>~6 (CS17)</td><td>~8</td><td>Las CMHem, tras pasar por la placenta y el saco vitelino, colonizan el <b>hígado</b> <Cite id="calvanese2023" /></td></tr>
            <tr><td>5–10</td><td>7–12</td><td>Los eritroblastos primitivos se enuclean en la placenta; los reemplazan eritrocitos fetales con <b>HbF</b> formados en el hígado <Cite id="calvanese2023" /></td></tr>
            <tr><td>7–9</td><td>9–11</td><td>Aparecen en el hígado precursores linfoides, incluidos los que van a colonizar el <b>timo</b> y los de linfocitos B <Cite id="calvanese2023" also={['popescu2019']} /></td></tr>
            <tr><td>7–17</td><td>9–19</td><td>El <b>hígado</b> es el sitio predominante de la hematopoyesis <Cite id="popescu2019" /></td></tr>
            <tr><td>~11–12</td><td>~13–14</td><td>Se coloniza la <b>MO</b>; a las 12 semanas ya contiene CMHem funcionales <Cite id="jardine2021" also={['zheng2022']} /></td></tr>
            <tr><td>12–19</td><td>14–21</td><td>La MO se llena: la relación células sanguíneas:estroma pasa de 5:1 a 18:1 <Cite id="jardine2021" /></td></tr>
            <tr><td>&gt; 20</td><td>&gt; 22 (≈ 5.º mes)</td><td>La <b>MO</b> pasa a ser el sitio <b>dominante</b> <Cite id="popescu2019" /></td></tr>
            <tr><td>Nacimiento (~38)</td><td>~40</td><td>Toda la MO es roja; el cambio de HbF a HbA se completa hacia los 6 meses de vida <Cite id="icrp89" also={['sankaran2010']} /></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        <p>
          Los apuntes del curso dan tres fechas redondas: <b>saco vitelino, semana 3</b> (con «células nucleadas macrocíticas»),{' '}
          <b>hígado, semana 6</b> (progenitores definitivos) y <b>MO, a partir del 5.º mes</b>. Encajan con la literatura si se leen así:
        </p>
        <ul>
          <li><b>Semana 3</b>: la hematopoyesis vitelina empieza a las 2,5 semanas posconcepción y la sangre circula desde la semana 3.</li>
          <li><b>Semana 6</b>: es cuando las CMHem llegan al hígado; los primeros progenitores del saco vitelino ya lo habían colonizado hacia la semana 4.</li>
          <li><b>5.º mes</b>: es cuando la MO pasa a ser el sitio <b>principal</b> (después de la semana 20). La MO empieza a colonizarse antes, hacia la semana 11–12 (tercer mes).</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          Fíjate además en la unidad: muchos libros clínicos cuentan semanas de gestación (+2). Para el examen, usa las fechas del curso y
          recuerda la diferencia entre «empieza» y «es el órgano principal».
        </p>
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: el calendario en el ratón y en el bovino">
        <p>
          <b>Ratón</b> (gestación de unos 19–20 días): la hematopoyesis del saco vitelino empieza hacia E7,25–7,5 (E = día embrionario); las
          primeras CMHem trasplantables aparecen en la AGM hacia E10,5 <Cite id="lin2014" />; el hígado fetal es el órgano principal desde
          ~E11–12, y entre E12 y E17 las CMHem circulan y siembran gradualmente el bazo y la MO <Cite id="christensen2004" />. Una gestación
          completa de ratón (3 semanas) equivale aproximadamente al comienzo del período fetal humano (semana 9) <Cite id="calvanese2023" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          <b>Bovino</b> (gestación de unos 283 días): entre los días 32 y 60 tras la inseminación ya hay CMHem en la aorta dorsal y
          hematopoyesis en el hígado embrionario, con megacariocitos y precursores granulocíticos; la linfopoyesis B hepática se detecta
          desde el día 58 <Cite id="kritzenberger2004" />. No encontré una fecha fiable para el inicio de la hematopoyesis medular en los
          rumiantes, así que esa parte de la curva es cualitativa.
        </p>
      </Callout>

      <Sec id="vitelina" />
      <PdfQuote page={191}>
        Durante el final de la gastrulación empiezan a formarse los precursores hematopoyéticos (los hemangioblastos) que dan origen tanto
        a los elementos formes de la sangre como a los primeros vasos sanguíneos. Los hemangioblastos son células pluripotenciales que se
        forman en el mesodermo del saco vitelino y que originan células endoteliales y hematopoyéticas; en su mayoría son precursores de
        eritrocitos embrionarios. Estos eritrocitos son nucleados y tienen hemoglobina embrionaria.
      </PdfQuote>
      <p>Puntos clave:</p>
      <ul>
        <li><b>Cuándo</b>: al final de la <T id="gastrulacion">gastrulación</T>; en el humano, a las 2,5 semanas posconcepción, antes de que lata el corazón <Cite id="calvanese2023" />.</li>
        <li><b>Dónde</b>: en el <T id="mesodermo">mesodermo</T> del <T id="saco-vitelino">saco vitelino</T>, un anexo embrionario y por lo tanto <b>fuera</b> del embrión (fase <b>extraembrionaria</b>).</li>
        <li><b>Quién</b>: el <T id="hemangioblasto">hemangioblasto</T>, una célula pluripotencial que es el ancestro común de los <b>vasos</b> (células endoteliales) y de la <b>sangre</b> (células hematopoyéticas).</li>
        <li><b>Qué produce sobre todo</b>: eritroblastos <b>primitivos</b>: grandes (<b>macrocíticos</b>), <b>nucleados</b> y con <b>hemoglobinas embrionarias</b>. También megacariocitos y macrófagos <Cite id="calvanese2023" />.</li>
      </ul>
      <Diagram title="El hemangioblasto: un ancestro común para vasos y sangre" sub="Esquema propio." tag="Esquema">
        <HemangioblastDiagram />
      </Diagram>
      <Callout kind="extra" title="Dato extra: los islotes sanguíneos y el destino de los eritroblastos primitivos">
        <p>
          En el mesodermo del saco vitelino, las células precursoras se agrupan en <b>islotes sanguíneos</b>: las periféricas se aplanan y
          forman endotelio (un tubo) y las centrales se convierten en células sanguíneas que quedan dentro. Así nacen a la vez el primer vaso
          y su contenido.
        </p>
        <p style={{ marginBottom: 0 }}>
          Los eritroblastos primitivos <b>no</b> son nucleados porque la enucleación «todavía no funcione»: salen nucleados a la circulación y
          se enuclean más tarde. En el <b>humano</b>, lo hacen entre las semanas 5 y 10 en las vellosidades de la <b>placenta</b>, ayudados por
          macrófagos placentarios (<T id="celula-hofbauer">células de Hofbauer</T>); después los reemplazan eritrocitos fetales anucleados
          formados en el hígado <Cite id="calvanese2023" />. En el ratón se enuclean en la sangre entre E12,5 y E16,5 <Cite id="kingsley2004" />.
          Lo que el capítulo describe («nucleados») es su estado mientras circulan durante la fase vitelina.
        </p>
      </Callout>
      <Callout kind="ampliacion" title="¿Un hemangioblasto por islote? El debate">
        La idea de que cada islote nace de un único hemangioblasto se puso a prueba en el ratón marcando células con colores distintos: cada
        islote recibe aportes de <b>varios clones</b> <Cite id="ueno2006" />. En cultivo, el hemangioblasto existe, pero produce sangre a través
        de una etapa intermedia de <b>endotelio hemogénico</b> <Cite id="lancrin2009" />. Así, los dos modelos (hemangioblasto y endotelio
        hemogénico) no se excluyen: el capítulo usa el primero para la fase vitelina y el segundo para la AGM, y hoy se piensa que la
        transición desde el endotelio es un paso común a ambas.
      </Callout>
      <Callout kind="analogy">
        El hemangioblasto es como un <i>bootstrap</i>: para arrancar el sistema circulatorio hace falta a la vez la red de tuberías (vasos)
        y lo que circula por ella (sangre). Una sola célula de origen produce ambos componentes, igual que un compilador que se compila a sí mismo
        resuelve el problema del huevo y la gallina.
      </Callout>

      <Sec id="hemoglobinas" />
      <PdfQuote page={191}>
        En fases siguientes de la etapa prenatal predominará la hemoglobina fetal, que en la etapa posnatal será reemplazada por la
        hemoglobina denominada adulta. Los tipos de hemoglobinas que se encuentran durante la etapa prenatal tienen más afinidad por el
        oxígeno, lo que es importante para que ocurra el intercambio gaseoso en la placenta donde la presión parcial de oxígeno es menor que
        en el aire inspirado.
      </PdfQuote>
      <p>
        La hemoglobina es un tetrámero de cuatro cadenas de globina: dos de tipo α (α o ζ) y dos de tipo β (ε, γ, β o δ). Lo que cambia en
        cada fase es <b>qué genes de globina se expresan</b>, y con ello qué hemoglobina se forma. En el ser humano:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Hemoglobina</th><th>Cadenas</th><th>Fase en que predomina</th><th>Dónde se fabrica</th></tr></thead>
          <tbody>
            <tr><td><b>Gower 1</b></td><td>ζ₂ε₂</td><td>Embrionaria</td><td rowSpan={3}>Eritroblastos primitivos del saco vitelino</td></tr>
            <tr><td><b>Gower 2</b></td><td>α₂ε₂</td><td>Embrionaria</td></tr>
            <tr><td><b>Portland</b></td><td>ζ₂γ₂</td><td>Embrionaria (y algo en la fetal)</td></tr>
            <tr><td><b>HbF</b> (fetal)</td><td>α₂γ₂</td><td>Fetal: desde la fase hepática hasta el nacimiento</td><td>Hígado fetal y luego MO</td></tr>
            <tr><td><b>HbA</b> (adulta)</td><td>α₂β₂</td><td>Posnatal: la principal del adulto</td><td>MO</td></tr>
            <tr><td><b>HbA2</b></td><td>α₂δ₂</td><td>Posnatal: componente minoritario</td><td>MO</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Hay dos grandes <b>cambios de globinas</b>. El primero (ζ y ε → α y γ) acompaña el paso del saco vitelino al hígado fetal: en los
        eritroblastos humanos se ve el paso de expresar los genes <i>HBZ</i> y <i>HBE1</i> a expresar <i>HBA1</i> y <i>HBG2</i>{' '}
        <Cite id="popescu2019" also={['sankaran2010']} />. El segundo (γ → β, de HbF a HbA) ocurre <b>después del nacimiento</b> y se completa
        durante la lactancia, hacia los <b>6 meses</b> <Cite id="sankaran2010" />. La regulación de estos cambios (BCL11A, KLF1 y otros) se
        estudia en el módulo <Link to="/m/hemoglobina">Hemoglobina: estructura, síntesis y cambio de globinas</Link>.
      </p>
      <p>
        ¿Por qué hace falta una Hb con <b>más afinidad</b>? El feto no respira aire: obtiene O₂ de la sangre materna en la{' '}
        <T id="placenta">placenta</T>, donde la <T id="po2" /> es mucho menor que en el pulmón. Para «robar» O₂ a la Hb materna a esa pO₂ baja, la Hb
        fetal debe unirse al O₂ con más fuerza. Esto se ve con la curva de disociación, que se modela con la <b>ecuación de Hill</b>:
      </p>
      <Tex block>{String.raw`S(p) = \frac{p^{\,n}}{P_{50}^{\,n} + p^{\,n}}`}</Tex>
      <p className="small">
        <Tex>S</Tex> = fracción de Hb saturada; <Tex>p</Tex> = pO₂; <Tex>{'P_{50}'}</Tex> = pO₂ con el 50 % de saturación (<T id="p50" />); <Tex>n</Tex> ≈ 2,8 = coeficiente
        de Hill (cooperatividad: la curva es sigmoidea; 1 sería sin cooperatividad y 4 el máximo teórico para cuatro sitios de unión){' '}
        <Cite id="jakubowski-hill" />. <b>Más afinidad = <Tex>{'P_{50}'}</Tex> menor = curva desplazada a la izquierda.</b> En humanos, la
        P₅₀ de la Hb fetal es de unos 19 mmHg y la de la adulta, de unos 27 mmHg <Cite id="statpearls-hbf" />. La HbF tiene más afinidad
        porque sus cadenas γ se unen peor al <b>2,3-DPG</b> (2,3-difosfoglicerato o 2,3-BPG), una molécula del eritrocito que reduce la
        afinidad de la Hb por el O₂ <Cite id="statpearls-hbf" />.
      </p>
      <Diagram title="Curva de disociación del O₂: Hb embrionaria, fetal y adulta" sub="Esquema propio. Desliza la pO₂ y compara cuánto O₂ carga cada hemoglobina en la placenta y en el pulmón. Cambia a «vaca» para ver valores medidos en un rumiante.">
        <O2Curve />
      </Diagram>
      <Callout kind="analogy">
        Matemáticamente, una <Tex>{'P_{50}'}</Tex> menor es una traslación del umbral de una función sigmoidea (como bajar el sesgo de una
        neurona logística): para la misma entrada <Tex>p</Tex>, la salida <Tex>S</Tex> es mayor. En la zona placentaria (la parte empinada
        de la curva), una diferencia pequeña de <Tex>{'P_{50}'}</Tex> produce una gran diferencia de saturación, y ese gradiente es el que
        mueve el O₂ de la madre al feto.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: las hemoglobinas prenatales por especie (con cautela)">
        <p>
          El esquema humano no se puede trasladar sin más a los animales: cada linaje de mamíferos conservó un juego distinto de genes de
          globina embrionaria <Cite id="opazo2008" />. Un estudio clásico que midió sangre fetal y materna en tres especies domésticas
          encontró dos estrategias <Cite id="comline1974" />:
        </p>
        <ul>
          <li><b>Vaca (rumiantes)</b>: hay una <b>Hb fetal propia</b>. La P₅₀ fetal media fue de 24,8 mmHg frente a 35,5 mmHg en la madre.
            Como en los rumiantes el 2,3-DPG casi no modifica la afinidad, la diferencia se atribuye a la HbF.</li>
          <li><b>Yegua y cerda</b>: la diferencia de afinidad entre feto y madre se asocia a una <b>menor concentración de 2,3-DPG</b> en los
            eritrocitos fetales (en la yegua, la P₅₀ fetal fue solo unos 2–5 mmHg menor que la materna).</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          Además, los rumiantes y los felinos tienen muy poco o nada de 2,3-DPG en sus eritrocitos, con hemoglobinas que se adaptaron a
          funcionar sin él <Cite id="scott1976" />. <b>Corrección</b> (esta guía decía antes otra cosa): la idea de que el perro carece de
          una HbF distinta y depende del 2,3-DPG aparece en textos antiguos, pero no encontré un estudio fetal canino que la confirme; para
          el caballo y el cerdo sí hay datos funcionales.
        </p>
      </Callout>

      <Sec id="agm" />
      <PdfQuote page={192}>
        Posteriormente, la hematopoyesis prosigue a partir de algunas células endoteliales que tienen la capacidad de actuar como células
        madre y formar, a su vez, CMHem. Estas células endoteliales se ubican principalmente en una banda mesodérmica, en la región dorsal
        del embrión, denominada aorta-gonadal-mesonefros (AGM), aunque también en otras localizaciones como el alantoides, la placenta y la
        arteria umbilical. Por lo tanto, la producción pasa a ser principalmente intraembrionaria y no extraembrionaria como era previamente
        en el saco vitelino. Estas CMHem tienen la potencialidad de diferenciarse a los precursores de todos los linajes celulares sanguíneos;
        ellas migran hacia diferentes órganos: primero al hígado, al timo y al bazo y posteriormente a la MO fetal.
      </PdfQuote>
      <ul>
        <li>Las <T id="endotelio-hemogenico">células endoteliales hemogénicas</T> son células del revestimiento de los vasos que pueden <b>actuar como células madre</b> y producir <T id="cmhem" />.</li>
        <li>Sitio principal: la <T id="agm" /> (aorta-gónada-mesonefros), una banda de mesodermo en la región <b>dorsal</b> del embrión, alrededor de la aorta. Otros sitios: <T id="alantoides">alantoides</T>, placenta y arteria umbilical.</li>
        <li>Cambio clave: la producción pasa de <b>extraembrionaria</b> (saco vitelino) a <b>intraembrionaria</b>.</li>
        <li>Estas CMHem son <b>pluripotentes</b>: pueden originar todos los linajes. Migran <b>primero al hígado, al timo y al bazo</b> y <b>después a la MO fetal</b>.</li>
      </ul>
      <p>
        <b>En el embrión humano</b>, las CMHem aparecen entre las <b>semanas 4 y 5</b> posconcepción (CS14–16) en la pared ventral de la
        aorta dorsal, a partir de cúmulos de células adheridos al endotelio (cúmulos intraaórticos). Son muy escasas: en ensayos de trasplante
        se detecta del orden de <b>una CMHem trasplantable por embrión</b>. Salen por las arterias umbilicales y vitelinas, pasan por la
        placenta y el saco vitelino y regresan al embrión para colonizar el <b>hígado hacia la semana 6</b> (CS17) <Cite id="calvanese2023" />.
        En la placenta humana se detectan progenitores con fenotipo de CMHem fetal desde la semana 5 <Cite id="calvanese2023" />.
      </p>
      <Diagram title="Dónde nace la sangre y hacia dónde migra" sub="Esquema propio, paso a paso. Usa los botones para avanzar por las etapas." tag="Paso a paso">
        <EmbryoMigration />
      </Diagram>
      <Callout kind="key">
        Las CMHem «definitivas» (las que colonizan el hígado y luego la MO y sostienen la hematopoyesis toda la vida) se originan en el
        <b> endotelio</b>. La sangre y los vasos están emparentados de principio a fin: primero por el hemangioblasto y luego por el endotelio hemogénico.
      </Callout>
      <Callout kind="extra">
        El nombre AGM describe los tres elementos de esa región: la <b>aorta</b> dorsal, las <b>gónadas</b> en desarrollo y el
        <b> mesonefros</b> (un riñón embrionario transitorio). Las CMHem surgen sobre todo de la pared <b>ventral</b> («el piso») de la aorta
        dorsal, donde se ven cúmulos de células hematopoyéticas adheridos al endotelio en varias especies de vertebrados, el humano
        incluido <Cite id="taoudi2007" also={['boisset2010', 'calvanese2023']} />.
      </Callout>

      <Sec id="oleadas" />
      <p>
        El capítulo organiza la hematopoyesis prenatal por <b>órganos</b> (vitelina → hepática → medular). La investigación actual la
        organiza además por <b>oleadas</b>: tandas de células de distinto origen que se superponen en el tiempo{' '}
        <Cite id="calvanese2023" also={['lin2014']} />. Las dos clasificaciones son compatibles: una dice <i>dónde</i> se fabrica la sangre y la
        otra, <i>quién</i> la fabrica.
      </p>
      <Diagram title="Tres oleadas de hematopoyesis embrionaria" sub="Esquema propio. Selecciona cada oleada; abajo, las fases del capítulo para compararlas. Cambia entre humano y ratón." tag="Interactivo">
        <EmbryonicWavesDiagram />
      </Diagram>
      <ol>
        <li><b>Primitiva</b> (saco vitelino; humano: 2,5 semanas, CS7): eritroblastos grandes, nucleados al circular y con Hb embrionarias,
          más megacariocitos y macrófagos. No depende de CMHem <Cite id="calvanese2023" />.</li>
        <li><b>Pro-definitiva o EMP</b> (saco vitelino; humano: 3,25 semanas, CS8–9): progenitores que <b>no son CMHem</b> (no se autorrenuevan),
          colonizan el hígado antes que ellas y producen allí las primeras células mieloides y eritroides de tipo definitivo{' '}
          <Cite id="calvanese2023" also={['frame2013']} />.</li>
        <li><b>CMHem definitivas</b> (AGM; humano: 4–5 semanas, CS14–16): nacen por la <T id="eht">transición endotelio-hematopoyética</T>, que se
          ha filmado en tiempo real en el ratón: una célula endotelial plana se redondea y se suelta de la pared <Cite id="boisset2010" />. En
          humanos surgen de un endotelio arterial especial de la AGM <Cite id="calvanese2023" />. Colonizan el hígado y luego la MO, y sostienen
          la hematopoyesis adulta.</li>
      </ol>
      <h3 id="macrofagos-residentes">Macrófagos residentes de origen embrionario</h3>
      <p>
        Una consecuencia sorprendente de las oleadas es que no todos los macrófagos del adulto vienen de monocitos de la MO. En el embrión
        humano, los primeros macrófagos se originan en el <b>saco vitelino</b>, a partir de progenitores mieloides propios (YSMP), y contribuyen
        de forma importante a la <b>microglía</b> <Cite id="bian2020" />. Los progenitores independientes de las CMHem originan macrófagos
        residentes como la microglía, las células de Langerhans y las células de Kupffer, que pueden durar hasta la vida adulta{' '}
        <Cite id="calvanese2023" />. Los macrófagos de la placenta humana (células de Hofbauer) se generan allí mismo, sin aporte de células
        circulantes <Cite id="calvanese2023" />.
      </p>
      <p>
        El resultado es un sistema mieloide «en capas»: <b>macrófagos residentes de origen embrionario</b>, que se mantienen dividiéndose en
        el propio tejido, y <b>monocitos y granulocitos</b> que se renuevan constantemente desde las CMHem de la MO{' '}
        <Cite id="perdiguero2016" />. Es un matiz importante para el módulo de monocitopoyesis, donde el capítulo presenta el esquema clásico
        monocito → macrófago.
      </p>
      <Callout kind="ampliacion" title="La prueba en el ratón">
        Los estudios de trazado de linaje, que en el humano no se pueden hacer, se hicieron en el ratón: la mayoría de los{' '}
        <b>macrófagos residentes</b> del hígado (<T id="celula-kupffer">células de Kupffer</T>), del encéfalo (<T id="microglia" />), de la piel
        (células de Langerhans) y del pulmón (macrófagos alveolares) <b>derivan de los EMP del saco vitelino</b>, no de las CMHem{' '}
        <Cite id="gomez2015" />. En el ratón, la microglía parece venir sobre todo de la oleada primitiva <Cite id="calvanese2023" />. Los
        datos humanos, basados en transcriptómica de células individuales, son compatibles con ese modelo, aunque no son pruebas de linaje{' '}
        <Cite id="bian2020" />.
      </Callout>
      <Callout kind="warning" title="Cómo conciliar esto con el capítulo">
        <ul style={{ margin: 0 }}>
          <li>Los «<b>progenitores eritromieloides</b>» del capítulo coinciden en nombre y en función con los EMP. La diferencia es de origen:
            el capítulo los presenta como el primer paso de las CMHem en el hígado; según la visión actual, la primera tanda llega al hígado
            desde el saco vitelino <b>antes</b> que las CMHem y no deriva de ellas <Cite id="frame2013" />.</li>
          <li>Que «las primeras células en diferenciarse en el hígado son los eritroblastos» encaja con esto: los EMP abastecen la eritropoyesis
            hepática temprana.</li>
          <li>La palabra «definitiva» se usa de forma inconsistente: algunos autores llaman definitivos a los EMP (porque producen eritrocitos
            de tipo adulto) y otros reservan el término para la oleada de las CMHem. Por eso en el humano se habla de oleada «pro-definitiva»
            o «definitiva transitoria».</li>
        </ul>
      </Callout>

      <Sec id="hepatica" />
      <PdfQuote page={192}>
        El hígado funciona cómo órgano hematopoyético temporal en el que se forman todos los linajes sanguíneos en el feto. En el momento de
        máxima actividad hematopoyética hepática más del 70 % del volumen del hígado está formado por tejido hematopoyético. Posteriormente,
        este porcentaje disminuye ya que la MO comienza a ser activa (el hígado y la MO se superponen en la función generadora de elementos
        formes de la sangre).
      </PdfQuote>
      <div className="grid-3">
        <div className="card"><h4>Órgano temporal</h4><p>En el hígado fetal se forman <b>todos</b> los linajes sanguíneos.</p></div>
        <div className="card"><h4>&gt; 70 %</h4><p>En el pico, más del 70 % del <b>volumen del hígado</b> es tejido hematopoyético: el hígado fetal es, ante todo, una fábrica de sangre.</p></div>
        <div className="card"><h4>Solapamiento</h4><p>El porcentaje baja cuando la MO se activa; durante un tiempo ambos órganos producen a la vez.</p></div>
      </div>
      <h3 id="higado-humano">El hígado fetal humano</h3>
      <ul>
        <li><b>Cuándo</b>: recibe progenitores del saco vitelino hacia la semana 4 y CMHem hacia la semana 6; es el sitio principal durante el
          <b> primer y el segundo trimestre</b>, y predomina claramente entre las semanas 7 y 17 <Cite id="calvanese2023" also={['popescu2019']} />.</li>
        <li><b>Un crisol de oleadas</b>: en el hígado se mezclan las células de las tres oleadas; las CMHem se expanden y maduran allí antes
          de pasar a la MO <Cite id="calvanese2023" />.</li>
        <li><b>Qué produce</b>: en el primer trimestre, sobre todo eritrocitos y megacariocitos; en el segundo, una producción mieloide,
          linfoide y multilinaje <Cite id="calvanese2023" />. Los eritrocitos ya son <b>anucleados</b> y llevan <b>HbF</b>.</li>
        <li><b>Islotes eritroides</b>: los macrófagos del hígado fetal humano están rodeados de eritroblastos; un subtipo VCAM1+ interactúa con
          ellos a través de la integrina α4 (ITGA4) de los eritroblastos <Cite id="popescu2019" />, la misma organización que verás en la MO.</li>
        <li><b>Linfocitos B</b>: hay precursores pre-B entre las semanas 7 y 8, y linfocitos B maduros después de la semana 9 <Cite id="popescu2019" />.</li>
      </ul>
      <h3 id="raton-rumiante">Diferencias entre especies: lo que dice el capítulo</h3>
      <PdfQuote page={192}>
        En los mamíferos cuyas crías nacen con desarrollo menos avanzado (por ejemplo, el ratón), el hígado mantiene una intensa actividad
        hematopoyética durante el inicio del periodo posnatal. En cambio, en las crías que nacen con un desarrollo más avanzado (por ejemplo,
        rumiantes), el hígado pierde su capacidad hematopoyética durante la última parte de la etapa fetal.
      </PdfQuote>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Humano</th><th>Crías menos desarrolladas al nacer (ratón)</th><th>Crías más desarrolladas al nacer (rumiantes)</th></tr></thead>
          <tbody>
            <tr><td>Hematopoyesis hepática</td><td>Principal en el 1.er y 2.º trimestre; la MO domina después de la semana 20 <Cite id="popescu2019" /></td><td>Intensa todavía al <b>inicio del período posnatal</b></td><td>Se pierde en la <b>última parte de la etapa fetal</b></td></tr>
            <tr><td>Lógica</td><td>El relevo hígado → MO ocurre a mitad de la gestación</td><td>Nacen «antes» en términos de desarrollo: el relevo hígado → MO no terminó</td><td>El relevo ya terminó antes de nacer</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">Usa el selector de especie de la línea temporal de arriba para ver esta diferencia.</p>
      <h3 id="bazo-fetal">El bazo</h3>
      <PdfQuote page={192}>
        Simultáneamente, el bazo también genera elementos formes de la sangre; pero la cantidad que produce es mucho menor a la del hígado.
        Algunas CMHem que llegan al bazo se diferencian a macrófagos maduros, que son los reguladores intraesplénicos de la eritropoyesis.
      </PdfQuote>
      <ul>
        <li>El <T id="bazo">bazo</T> produce <b>mucho menos</b> que el hígado (de ahí el nombre «hepatoesplénica», con el hígado como protagonista).
          En el feto humano, a diferencia de la MO, no se detectaron CMHem funcionales en el bazo hasta la semana 14 <Cite id="zheng2022" />.</li>
        <li>Algunas CMHem que llegan al bazo se diferencian a <T id="macrofago">macrófagos</T> maduros, que <b>regulan la eritropoyesis</b> dentro del bazo (un antecedente de los macrófagos centrales de los islotes eritroides).</li>
      </ul>
      <h3 id="extravascular">Una hematopoyesis extravascular y transitoria</h3>
      <PdfQuote page={192}>
        Las hematopoyesis hepática y esplénica son extravasculares debido a que no intervienen células endoteliales. Su participación
        disminuye a medida que avanza la gestación; progresivamente es reemplazada por la hematopoyesis en MO. El hígado y el bazo pueden
        retomar su función hematopoyética en ciertas condiciones patológicas; en algunas especies de roedores el bazo mantiene la capacidad
        hematopoyética durante toda la vida.
      </PdfQuote>
      <ul>
        <li><b><T id="hematopoyesis-extravascular">Extravascular</T></b>: ocurre en el tejido del órgano, fuera de los vasos y sin participación de células endoteliales (a diferencia de la producción a partir del endotelio hemogénico de la etapa anterior).</li>
        <li><b>Transitoria</b>: disminuye a medida que avanza la gestación y la reemplaza la MO.</li>
        <li><b>Reversible</b>: el hígado y el bazo pueden <b>retomar</b> la hematopoyesis en ciertas condiciones (<T id="hematopoyesis-extramedular" />), como una «fábrica fetal» de respaldo que se vuelve a encender cuando aumenta la demanda o la MO no puede responder <Cite id="eclinpath-mo" />.</li>
        <li><b>Excepción</b>: en algunos roedores, el bazo es hematopoyético <b>toda la vida</b>.</li>
      </ul>
      <Callout kind="veterinaria" title="En veterinaria: la hematopoyesis extramedular (HEM) en animales">
        <ul style={{ margin: 0 }}>
          <li><b>Perro</b>: la HEM es un hallazgo frecuente en el bazo. En una serie de 89 perros con HEM esplénica confirmada por citología,
            el 62 % tenía un bazo multinodular en la tomografía y el 16 %, una masa <Cite id="cordella2020" />. Por eso, ante un nódulo
            esplénico, la HEM (junto con la hiperplasia nodular) entra en el diagnóstico diferencial frente a un tumor, y se necesita
            citología o histología para distinguirlos.</li>
          <li><b>Gato</b>: es menos habitual, pero puede aparecer en sitios inesperados. Se describió un gato con anemia no regenerativa crónica
            con masas de tejido hematopoyético (sobre todo precursores eritroides y megacariocitos) debajo de la pleura y junto a la médula
            espinal <Cite id="bolfa2018" />.</li>
          <li><b>Ratón</b>: el bazo murino conserva hematopoyesis toda la vida (como dice el capítulo) y ante una anemia aguda monta una
            <b> eritropoyesis de estrés</b> en el bazo y el hígado, con señales propias como BMP4, Hedgehog y SCF <Cite id="paulson2011" />. Por eso
            el bazo del ratón crece mucho tras una hemorragia o una hemólisis, algo a tener en cuenta en los modelos experimentales.</li>
        </ul>
      </Callout>
      <h3 id="progenitores-fetales">Primeros progenitores y primeras células</h3>
      <PdfQuote page={192}>
        El primer paso de la diferenciación de las CMHem en el hígado y en el bazo lleva a la formación de progenitores eritromieloides (dan
        origen a eritrocitos y células mieloides) y progenitores mielolinfoides (dan origen a células mieloides y linfoides). Las primeras
        células en diferenciarse en el hígado son los eritroblastos. Estas células forman, posteriormente, eritrocitos anucleados.
      </PdfQuote>
      <Diagram title="Primera diferenciación en el hígado y el bazo fetales" sub="Esquema propio. Pasa el cursor sobre cada nodo." tag="Árbol">
        <FetalLiverTree />
      </Diagram>
      <Callout kind="concept" title="Dos progenitores que se solapan">
        <p>
          Fíjate en que <b>ambos</b> progenitores pueden producir células mieloides: el <T id="progenitor-eritromieloide">eritromieloide</T>{' '}
          (eritrocitos + mieloides) y el <T id="progenitor-mielolinfoide">mielolinfoide</T> (mieloides + linfoides). En conjuntos:
        </p>
        <Tex block>{String.raw`\begin{aligned} \text{EM} &= \{\text{eritroide}, \text{mieloide}\} \\ \text{ML} &= \{\text{mieloide}, \text{linfoide}\} \\ \text{EM} \cap \text{ML} &= \{\text{mieloide}\} \end{aligned}`}</Tex>
        <p>
          A diferencia de la MO adulta (módulo 4), donde la primera bifurcación separa limpiamente linfoide y mieloide, en el hígado fetal
          los destinos se reparten de otro modo. Y los primeros <T id="eritroblasto">eritroblastos</T> hepáticos ya producen eritrocitos{' '}
          <b>anucleados</b>, a diferencia de los eritrocitos embrionarios nucleados del saco vitelino.
        </p>
      </Callout>

      <Sec id="linfocitos-fetales" />
      <PdfQuote page={192}>
        En esta fase empiezan a diferenciarse los linfocitos. Los precursores linfoides se forman tanto en el hígado como en el bazo. Las
        células madre linfoides T (CMLT) forman dos tipos de colonias, el linaje NK (que permanecerá en la médula ósea y origina a las
        células natural killer) y el linaje T que circula hacia el timo (órgano en el cual se diferencian). Las células madre linfoides B
        (CMLB) se dirigen a la médula ósea, en la mayoría de los mamíferos.
      </PdfQuote>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Precursor</th><th>Se forma en</th><th>Origina</th><th>Destino</th></tr></thead>
          <tbody>
            <tr><td rowSpan={2}><T id="cmlt" /></td><td rowSpan={2}>Hígado y bazo</td><td>Linaje <T id="nk" /></td><td>Permanece en la <b>MO</b> → células natural killer</td></tr>
            <tr><td>Linaje T</td><td>Circula hacia el <T id="timo">timo</T>, donde se diferencia</td></tr>
            <tr><td><T id="cmlb" /></td><td>Hígado y bazo</td><td>Linaje B</td><td>Se dirige a la <b>MO</b> (en la mayoría de los mamíferos)</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        <b>En el feto humano</b>, entre las semanas 7 y 9 aparecen en el hígado varios precursores linfoides: los que colonizarán el timo, los
        de linfocitos B y los de células linfoides innatas <Cite id="calvanese2023" />. Los linfocitos T salen del timo hacia el hígado fetal
        después de la semana 12 <Cite id="popescu2019" />. Más tarde, la MO fetal establece todo el repertorio de células sanguíneas e
        inmunitarias en apenas 6–7 semanas al comienzo del segundo trimestre <Cite id="jardine2021" />.
      </p>
      <p className="small muted">Revisa el paso 5 («Rutas de los linfocitos») del esquema de migración y la parte inferior del árbol anterior.</p>
      <Callout kind="veterinaria" title="En veterinaria: «en la mayoría de los mamíferos»">
        La excepción para los linfocitos B: en rumiantes (y cerdos) la maduración continúa en las <T id="placas-peyer">placas de Peyer</T>, y en las aves
        ocurre en la <T id="bolsa-fabricio">bolsa de Fabricio</T>. En el humano, como en la mayoría de los mamíferos, es la MO. Lo verás en el módulo de linfopoyesis.
      </Callout>

      <Sec id="medular" />
      <PdfQuote page={193}>
        En esta fase, en el interior de los huesos comienzan a diferenciarse las células reticulares secretoras de sustancias que favorecen la
        creación del microambiente necesario para la diferenciación de las CMHem a los diferentes linajes. En este momento, la MO pasa a ser
        el principal órgano hematopoyético.
      </PdfQuote>
      <PdfQuote page={193}>
        Las CMHem que llegan a la MO se ubican en diferentes regiones, se forman nichos o compartimentos. Estas CMHem originan a las células
        madre de los distintos linajes según se localicen cerca de los vasos sanguíneos o del endostio que generan diferentes mensajes
        inductores. Por ejemplo, se forman islotes eritroides, constituidos por un macrófago central rodeado por precursores eritroides
        (Fig. 3) que se ubican cercanos al sinusoide. En la mayoría de los mamíferos euterios, la MO es el órgano hematopoyético principal en
        los últimos meses de la etapa fetal y en la vida posnatal.
      </PdfQuote>
      <ol>
        <li>Primero se prepara el terreno: las <T id="celula-reticular">células reticulares</T> secretan sustancias que crean el <T id="microambiente">microambiente hematopoyético</T>.</li>
        <li>Llegan las CMHem y se instalan en distintas regiones: los <T id="nicho">nichos</T>.</li>
        <li>La <b>ubicación</b> decide el destino: cerca de los <b>vasos</b> o del <T id="endostio">endostio</T>, los mensajes inductores son diferentes.</li>
        <li>Ejemplo: los <T id="islote-eritroide">islotes eritroides</T> (macrófago central + precursores eritroides), situados cerca del sinusoide.</li>
        <li>En la mayoría de los <T id="euterio">euterios</T>, la MO es el órgano principal en los últimos meses fetales y durante toda la vida posnatal.</li>
      </ol>
      <h3 id="mo-fetal-humana">La MO fetal humana en cifras</h3>
      <div className="grid-3">
        <div className="card"><h4>Semana 11–12</h4><p>Empieza la hematopoyesis medular; a la semana 12 ya hay CMHem capaces de reconstituir la hematopoyesis a largo plazo <Cite id="jardine2021" also={['zheng2022']} />.</p></div>
        <div className="card"><h4>Semanas 12–19</h4><p>La relación entre células sanguíneas y estromales sube de 5:1 a 18:1: la MO se «llena» <Cite id="jardine2021" />.</p></div>
        <div className="card"><h4>Después de la 20</h4><p>La MO es el sitio <b>dominante</b> <Cite id="popescu2019" />; las CMHem entran en un reposo más profundo y terminan de madurar <Cite id="calvanese2023" />.</p></div>
      </div>
      <p>
        La masa de MO activa crece de forma casi exponencial durante la vida fetal: unos 0,07 g a las 8 semanas, 2,4 g a las 15, 14 g a las
        25 y 50 g a término. El número de células de la MO pasa de unos <Tex>{'10^8'}</Tex> a las 13 semanas a <Tex>{'10^9'}</Tex> a las 22 y{' '}
        <Tex>{String.raw`2 \times 10^{10}`}</Tex> al nacer <Cite id="icrp89" />. Al nacer, <b>toda</b> la MO es roja <Cite id="icrp89" />; su
        conversión posterior a amarilla se estudia en el módulo de la médula ósea (<Link to="/m/medula-osea">ley de Neumann</Link>).
      </p>
      <Diagram title="Nichos en la MO fetal: la posición decide el destino" sub="Esquema propio. Pasa el cursor sobre cada elemento." tag="Esquema">
        <NicheDiagram />
      </Diagram>
      <Callout kind="analogy" title="Analogía: configuración por entorno">
        Las CMHem son el mismo binario desplegado en distintos entornos. Lo que cambia su comportamiento no es el código (todas tienen el
        mismo genoma), sino la configuración que reciben del entorno: las señales del nicho (endostio vs. vaso) actúan como variables de
        entorno que seleccionan qué rama del programa de diferenciación se ejecuta.
      </Callout>
      <Callout kind="ampliacion" title="¿Qué se sabe hoy de esos nichos?">
        La dicotomía «endostio frente a vasos» del capítulo es la formulación clásica. Hoy se sabe, sobre todo por estudios en ratón, que las
        señales clave (CXCL12 y SCF) las producen principalmente células reticulares perivasculares (CAR/LepR+) y el endotelio, y que la
        mayoría de las CMHem adultas son perisinusoidales; la colonización fetal de la MO también depende de CXCL12 y SCF{' '}
        <Cite id="christensen2004" />. Lo verás en detalle en el módulo de la médula ósea (microambiente y «El nicho de la MO hoy»).
      </Callout>

      <Sec id="comparacion" />
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Fase vitelina</th><th>Fase hepática (hepatoesplénica)</th><th>Fase medular</th></tr></thead>
          <tbody>
            <tr><td>Calendario humano (semanas posconcepción)</td><td>Desde 2,5 (CS7); declina hacia la semana 8</td><td>Desde ~4–6; principal en el 1.er y 2.º trimestre (sobre todo 7–17)</td><td>Desde ~11–12; dominante después de la 20 y toda la vida</td></tr>
            <tr><td>Según los apuntes del curso</td><td>Semana 3</td><td>Semana 6</td><td>A partir del 5.º mes</td></tr>
            <tr><td>Órgano protagonista</td><td>Saco vitelino (+ luego AGM, alantoides, placenta, a. umbilical)</td><td>Hígado (bazo en menor medida)</td><td>Médula ósea</td></tr>
            <tr><td>Ubicación</td><td>Extraembrionaria → intraembrionaria (AGM)</td><td>Intraembrionaria</td><td>Intraembrionaria (dentro de los huesos)</td></tr>
            <tr><td>Célula de origen</td><td>Hemangioblasto; luego endotelio hemogénico</td><td>Progenitores del saco vitelino y CMHem que migraron (desde la AGM)</td><td>CMHem que llegan a la MO y forman nichos</td></tr>
            <tr><td>Productos destacados</td><td>Eritroblastos primitivos <b>nucleados</b> y macrocíticos; macrófagos; células endoteliales</td><td>Todos los linajes; primero eritroblastos → eritrocitos <b>anucleados</b>; primeros linfocitos</td><td>Todos los linajes</td></tr>
            <tr><td>Relación con los vasos</td><td>Unida al endotelio</td><td><b>Extravascular</b> (sin células endoteliales)</td><td>Cordones entre sinusoides (módulo 2)</td></tr>
            <tr><td>Hemoglobina (humano)</td><td>Embrionarias: Gower 1 (ζ₂ε₂), Gower 2 (α₂ε₂), Portland (ζ₂γ₂)</td><td>Fetal: HbF (α₂γ₂)</td><td>HbF → HbA (α₂β₂) y HbA2 (α₂δ₂) después del nacimiento</td></tr>
            <tr><td>Fin</td><td>Reemplazada por la intraembrionaria</td><td>Humano: cede ante la MO en la segunda mitad de la gestación. Ratón: inicio posnatal; rumiantes: final de la vida fetal. Puede reactivarse en patologías</td><td>Persiste toda la vida</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Las filas «Relación con los vasos» y «Hemoglobina» combinan lo que dice el texto con una interpretación didáctica (la hematopoyesis
        vitelina y la de la AGM dependen del endotelio, lo opuesto a la «extravascular» hepática).
      </p>
      <Callout kind="exam" title="Preguntas típicas">
        <ul style={{ margin: 0 }}>
          <li>¿Qué célula origina a la vez vasos y sangre? → El hemangioblasto.</li>
          <li>¿Cuándo empieza la hematopoyesis en el saco vitelino humano? → Hacia la semana 3 (2,5 semanas posconcepción, días 16–18,5).</li>
          <li>¿Desde cuándo la MO es el órgano principal en el humano? → Desde la mitad de la gestación (~5.º mes; después de la semana 20 posconcepción).</li>
          <li>¿Qué cadenas tienen la HbF, la HbA y la Gower 1? → α₂γ₂, α₂β₂ y ζ₂ε₂.</li>
          <li>¿Qué significa AGM y dónde está? → Aorta-gónada-mesonefros; región dorsal del embrión.</li>
          <li>¿Por qué la hematopoyesis hepática es «extravascular»? → Porque no intervienen las células endoteliales.</li>
          <li>¿Qué porcentaje del hígado es hematopoyético en el pico? → Más del 70 % de su volumen.</li>
          <li>¿De dónde vienen la microglía y otros macrófagos residentes? → En gran parte, de progenitores del saco vitelino, no de monocitos de la MO.</li>
        </ul>
      </Callout>
    </Lesson>
  )
}
