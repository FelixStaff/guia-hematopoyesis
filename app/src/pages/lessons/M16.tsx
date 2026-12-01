import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { DifferentialDemo, IndexCalculator, ProductionFactory, RdwHistogram, RetCalculator } from '../../components/diagrams/Hemograma'
import { AgeSexAltitude, AnalyzerLab, ReadingAlgorithm } from '../../components/diagrams/HemogramaLab'

export default function M16() {
  return (
    <Lesson
      num={16}
      objectives={[
        'Explicar qué mide la biometría hemática (BH, hemograma) y por qué se toma con EDTA.',
        'Estimar la producción diaria de eritrocitos, neutrófilos y plaquetas y relacionarla con su masa y su vida mediante N = P · τ (ley de Little).',
        'Definir Hb, Hto, recuento, VCM, HCM, CHCM y RDW, deducir sus fórmulas y calcularlos.',
        'Explicar por qué el recuento de reticulocitos mide la producción y calcular el recuento absoluto y la cuenta corregida.',
        'Leer una fórmula leucocitaria y justificar matemáticamente por qué los valores absolutos importan más que los porcentajes.',
        'Describir cómo cambian los valores con la edad, el sexo y la altitud, y por qué.',
        'Explicar los principios físicos del analizador (impedancia, dispersión de luz, fotometría de la Hb) y seguir el algoritmo de lectura del curso.',
      ]}
      summary={[
        <>La <b>biometría hemática</b> (BH, hemograma, <i>CBC</i>) cuenta y mide las células de una muestra de sangre total anticoagulada con <b>EDTA</b>, que quela el Ca²⁺.</>,
        <>Producción diaria de un adulto: <b>~2 × 10¹¹ eritrocitos</b>, <b>~5–10 × 10¹⁰ neutrófilos</b> y <b>~10¹¹ plaquetas</b>. En el equilibrio, masa = producción × tiempo de permanencia (<b>N = P·τ</b>), y la vida de la célula es la constante de tiempo de la respuesta.</>,
        <>Índices: <b>VCM = Hto×10/eritrocitos</b> (80–100 fL), <b>HCM = Hb×10/eritrocitos</b> (27–33 pg), <b>CHCM = Hb×100/Hto</b> (32–36 g/dL), <b>RDW = DE/VCM×100</b> (11–15 %). Valores del curso: Hb H 13–18 / M 12–15 g/dL; Hto H 42–52 / M 37–47 %; eritrocitos H 4,5–6,0 / M 4,0–5,4 × 10⁶/µL.</>,
        <>Los <b>reticulocitos</b> circulan ~1 día, así que su fracción (0,5–2,5 %) es una «foto» de la producción reciente. Como el porcentaje depende del denominador, se usa el <b>recuento absoluto</b> o la <b>cuenta corregida</b> = % × Hto/Hto normal.</>,
        <>Leucocitos 4,5–11,0 × 10³/µL (media 7,4); fórmula del adulto: neutrófilos ~59 %, linfocitos ~34 %, monocitos ~4 %, eosinófilos ~3 %, basófilos 0–1 %. Los porcentajes suman 100 (datos composicionales): por eso importan los <b>absolutos</b>.</>,
        <>Plaquetas ~150–400 × 10⁹/L; VPM 6–10 fL según el curso (8–12 fL en otras fuentes; depende del analizador).</>,
        <>El recién nacido tiene la Hb alta (y HbF); hay un <b>nadir fisiológico a los 2–3 meses</b> porque cae la EPO; en la infancia predominan los linfocitos; los andrógenos (EPO ↑, hepcidina ↓) y la altitud (hipoxia → EPO) suben la Hb.</>,
        <>El analizador cuenta y mide por <b>impedancia</b> (pulso ∝ volumen), clasifica leucocitos por <b>dispersión de luz</b> (FSC = tamaño, SSC = granularidad) y mide la Hb por <b>fotometría</b> (HiCN o SLS). El Hto suele ser un valor calculado.</>,
      ]}
    >
      <p>
        Los módulos anteriores describen la fábrica de eritrocitos; aquí se mide el <b>producto</b> completo: qué hay en la sangre de un adulto
        sano, cuánto se produce cada día y cómo se mide. Para los leucocitos y las plaquetas te basta la tabla del{' '}
        <Link to="/m/kit-de-supervivencia#celulas-maduras">kit de supervivencia</Link>; se estudian a fondo en{' '}
        <Link to="/m/granulopoyesis">granulopoyesis</Link>, <Link to="/m/monocitopoyesis">monocitopoyesis</Link> y{' '}
        <Link to="/m/trombopoyesis">trombopoyesis</Link>. En México el análisis se llama <b><T id="biometria-hematica">biometría hemática</T> (BH)</b>; en otros países,
        <i> hemograma</i>, y en inglés, <i>complete blood count</i> (CBC). Es el estudio de laboratorio que más se pide. Aquí se estudia como
        fisiología: qué significa cada número y de dónde sale. La interpretación clínica queda para cursos posteriores, salvo el algoritmo de
        lectura que el curso incluye y que se explica al final desde sus mecanismos.
      </p>

      <Sec id="que-es" />
      <div className="grid-3">
        <div className="card"><h4>Serie roja</h4><p>Hemoglobina, hematocrito, recuento de eritrocitos, índices (VCM, HCM, CHCM), RDW y, si se pide, reticulocitos.</p></div>
        <div className="card"><h4>Serie blanca</h4><p>Recuento total de leucocitos y <b>cuenta diferencial</b> (fórmula leucocitaria): porcentaje y valor absoluto de los cinco tipos.</p></div>
        <div className="card"><h4>Serie plaquetaria</h4><p>Recuento de plaquetas y volumen plaquetario medio (VPM).</p></div>
      </div>
      <p style={{ marginTop: 14 }}>
        La muestra es <b>sangre total</b> venosa en un tubo con <T id="edta">EDTA</T> (ácido etilendiaminotetraacético; tapón lila). El EDTA
        <b> quela el Ca²⁺</b>, y sin Ca²⁺ libre la cascada de coagulación no avanza (varios pasos necesitan Ca²⁺ como «puente» hacia los fosfolípidos;
        ver <Link to="/m/hemostasia">hemostasia</Link>). Además conserva bien la morfología de las células para el frotis. No sirve para estudiar la
        coagulación (para eso se usa citrato, tubo celeste) ni da suero (ver <Link to="/m/kit-de-supervivencia#plasma">plasma y suero</Link>).
      </p>
      <Callout kind="analogy" title="Analogía: un volcado de métricas del sistema">
        La BH es como un <i>snapshot</i> de las métricas de un servicio en producción: tamaño de cada cola (recuentos), tamaño medio de los
        mensajes (VCM), su dispersión (RDW) y la tasa de entrada reciente (reticulocitos). No dice por qué el sistema está así, pero obliga a
        que cualquier explicación sea coherente con esos números.
      </Callout>

      <Sec id="produccion" />
      <p>
        Un adulto renueva cada día unos <b>2 × 10¹¹ eritrocitos</b> <Cite id="dzierzak-2013" /> (≈ 2,3 millones por segundo), entre
        <b> 5 y 10 × 10¹⁰ neutrófilos</b> <Cite id="summers-2010" also={['dancey-1976']} /> y alrededor de <b>10¹¹ plaquetas</b>, una cifra que
        puede multiplicarse por más de 10 si hace falta <Cite id="kaushansky-2005" />. ¿Cómo encajan esos números con los recuentos? Con una
        sola ecuación.
      </p>
      <Callout kind="concept" title="Masa = producción × tiempo de permanencia (ley de Little)">
        <p>
          En un sistema en equilibrio, el número medio de elementos <Tex>N</Tex> es igual a la tasa de llegada <Tex>P</Tex> multiplicada por el
          tiempo medio que cada uno pasa dentro, <Tex>\tau</Tex>:
        </p>
        <Tex block>{String.raw`N = P\cdot\tau \qquad\text{(p. ej., eritrocitos: } 2\times10^{11}/\text{d}\times 120\ \text{d} = 2{,}4\times10^{13})`}</Tex>
        <p style={{ marginBottom: 0 }}>
          Y lo medido: ~5 × 10¹² eritrocitos/L × 5 L ≈ 2,5 × 10¹³. Coinciden. Si las células mueren al azar (salida exponencial con semivida
          {' '}<Tex>{String.raw`t_{1/2}`}</Tex>), el tiempo medio es <Tex>{String.raw`\tau = t_{1/2}/\ln 2`}</Tex>; si mueren por edad (eritrocitos),
          {' '}<Tex>\tau</Tex> es directamente la vida. Es la misma ecuación de estado estacionario del <Link to="/m/kit-de-supervivencia">kit de supervivencia</Link>.
        </p>
      </Callout>
      <Diagram title="La fábrica de sangre en cifras" sub="Arriba: producción, permanencia y masa de cada línea (escala logarítmica). Abajo: qué pasa con la masa si la producción cambia de golpe." tag="Modelo"
        foot={<>Producción: eritrocitos <Cite id="dzierzak-2013" />; neutrófilos <Cite id="summers-2010" also={['dancey-1976']} /> (≈ 0,87 × 10⁹/kg/día × 70 kg); plaquetas <Cite id="kaushansky-2005" />. Semivida del neutrófilo: 6–8 h <Cite id="summers-2010" /> o ≈ 19 h <Cite id="lahoz-2016" />.</>}>
        <ProductionFactory />
      </Diagram>
      <Callout kind="key" title="La vida de la célula es la constante de tiempo">
        El gráfico inferior muestra algo que se olvida a menudo: si la producción de neutrófilos se duplica, su número en sangre se duplica en
        horas; si se duplica la de eritrocitos, la masa eritrocitaria tarda <b>meses</b> en llegar al nuevo equilibrio, porque los eritrocitos
        viejos siguen vivos. Por eso la masa de eritrocitos es tan estable (un amortiguador lento) y la de neutrófilos tan cambiante.
      </Callout>
      <Callout kind="warning" title="Ojo: la vida media del neutrófilo">
        Curso: <b>&lt; 12 h en sangre y 1–2 días en los tejidos</b>; el botón del diagrama compara la semivida clásica de ~7 h <Cite id="summers-2010" />
        con las ≈ 19 h de un análisis más reciente <Cite id="lahoz-2016" />, y ninguna cambia el orden de magnitud de la masa. Por qué las cifras
        difieren se explica en <Link to="/m/granulopoyesis#cinetica">la granulopoyesis humana en cifras</Link>.
      </Callout>

      <Sec id="serie-roja" />
      <p>
        Tres medidas «primarias» describen la masa de eritrocitos y tres índices derivados describen al eritrocito medio:
      </p>
      <ul>
        <li><b>Hemoglobina (Hb)</b>: concentración de Hb en la sangre total (g/dL). Es la que define si hay anemia.</li>
        <li><b><T id="hematocrito">Hematocrito</T> (Hto)</b>: fracción del volumen de sangre ocupada por eritrocitos (%). Se mide centrifugando
          (microhematocrito) o, en los analizadores, se <b>calcula</b> como VCM × recuento <Cite id="king-2014" also={['elbrihi-2024']} />.</li>
        <li><b>Recuento de eritrocitos</b>: células por µL (× 10⁶/µL = × 10¹²/L); en promedio, ~5,4 millones/µL en el hombre y ~4,8 en la mujer <Cite id="openstax-18-3" />.</li>
        <li><T id="vcm">VCM</T> (volumen corpuscular medio, fL), <T id="hcm">HCM</T> (Hb corpuscular media, pg por célula) y <T id="chcm">CHCM</T> (concentración
          de Hb corpuscular media, g/dL de eritrocitos).</li>
      </ul>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr><th>Parámetro</th><th>Qué mide</th><th>Apuntes del curso<br />hombre · mujer</th><th>StatPearls <Cite id="elbrihi-2024" /><br />hombre · mujer</th></tr>
          </thead>
          <tbody>
            <tr><td><b>Hb</b></td><td>g de Hb por dL de sangre</td><td className="num">13–18 · 12–15 g/dL</td><td className="num">13–18 · 12–16 g/dL</td></tr>
            <tr><td><b>Hto</b></td><td>% del volumen ocupado por eritrocitos</td><td className="num">42–52 · 37–47 %</td><td className="num">40–54 · 36–48 %</td></tr>
            <tr><td><b>Eritrocitos</b></td><td>células/µL</td><td className="num">4,5–6,0 · 4,0–5,4 × 10⁶</td><td className="num">4,6–6,2 · 4,2–5,4 × 10⁶</td></tr>
            <tr><td><b>VCM</b></td><td>volumen medio de un eritrocito</td><td className="num">80–100 fL</td><td className="num">80–100 fL</td></tr>
            <tr><td><b>HCM</b></td><td>masa media de Hb por eritrocito</td><td className="num">27–33 pg</td><td className="num">27–32 pg</td></tr>
            <tr><td><b>CHCM</b></td><td>concentración de Hb dentro del eritrocito</td><td className="num">32–36 g/dL</td><td className="num">≈ 34 g/dL</td></tr>
            <tr><td><b>RDW</b></td><td>dispersión de los volúmenes (CV)</td><td className="num">11–15 %</td><td className="num">≈ 11,5–15 %</td></tr>
            <tr><td><b>Reticulocitos</b></td><td>% de eritrocitos jóvenes</td><td className="num">0,5–2,5 %</td><td className="num">0,5–2,5 % <Cite id="statpearls-retic" /></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        <p>
          Los intervalos no coinciden entre fuentes porque cada laboratorio los fija con su analizador y su población de referencia. Para el examen,
          usa los de los apuntes del curso (columna central). Diferencias que conviene conocer: los apuntes dan en otra diapositiva un Hto de
          39–50 % (H) y 35–45 % (M); OpenStax da 42–52 y 37–47 % <Cite id="openstax-18-1" />, igual que la tabla principal del curso; StatPearls amplía
          el límite superior de la Hb femenina a 16 g/dL. Los índices (VCM, HCM, CHCM) apenas varían entre fuentes, porque no dependen del sexo.
        </p>
      </Callout>
      <h3>De dónde salen las fórmulas</h3>
      <p>
        Los índices son cocientes con sentido físico. Por ejemplo, con Hto = 45 % y 5 × 10⁶ eritrocitos/µL:
      </p>
      <Tex block>{String.raw`\text{VCM}=\frac{\text{volumen de eritrocitos}}{\text{número de eritrocitos}}=\frac{0{,}45\ \text{L/L}}{5\times10^{12}\ \text{/L}}=9\times10^{-14}\ \text{L}=90\ \text{fL}`}</Tex>
      <Tex block>{String.raw`\text{HCM}=\frac{\text{Hb}}{\text{eritrocitos}}=\frac{150\ \text{g/L}}{5\times10^{12}\ \text{/L}}=30\ \text{pg}\qquad \text{CHCM}=\frac{\text{Hb}}{\text{Hto}}=\frac{15\ \text{g/dL}}{0{,}45}=33\ \text{g/dL}`}</Tex>
      <p>
        Con las unidades habituales de laboratorio, esto se resume en los factores 10 y 100 de la calculadora. La CHCM es el cociente de los otros
        dos (<Tex>{String.raw`\text{CHCM}=\text{HCM}/\text{VCM}`}</Tex>): solo dos de los tres índices son independientes.
      </p>
      <Diagram title="Calculadora de índices eritrocitarios" sub="Mueve Hb, Hto y recuento: los índices se recalculan y el eritrocito dibujado cambia de tamaño y de palidez. Intervalos de los apuntes del curso.">
        <IndexCalculator />
      </Diagram>
      <Callout kind="concept" title="Por qué el eritrocito «sano» tiene una CHCM casi constante">
        La CHCM ronda 33 g/dL en casi todas las personas sanas. Una explicación clásica es que el eritroblasto sigue dividiéndose hasta que su concentración de Hb llega a un umbral (una idea que encaja con lo que se observa, más que una ley demostrada); la palidez central
        (la zona delgada del disco bicóncavo) ocupa más o menos un tercio del diámetro. Si falta material para la Hb, la célula hace divisiones de
        más y sale pequeña (VCM bajo); si lo que falla es la síntesis de ADN, se divide de menos y sale grande (VCM alto). Ver{' '}
        <Link to="/m/hierro-b12-folato">hierro, B12 y folato</Link> y <Link to="/m/eritropoyesis">eritropoyesis</Link>.
      </Callout>

      <Sec id="rdw" />
      <p>
        El analizador no da solo un promedio: mide el volumen de <b>cada</b> eritrocito y construye un histograma. El VCM es su media; el{' '}
        <T id="rdw">RDW</T> (<i>red cell distribution width</i>) es su dispersión, normalmente como coeficiente de variación:
      </p>
      <Tex block>{String.raw`\text{RDW-CV}=\frac{\sigma_{\text{volumen}}}{\text{VCM}}\times 100\qquad(\text{curso: }11\text{–}15\,\%)`}</Tex>
      <p>
        También existe el RDW-SD, una anchura absoluta en fL (≈ 39–46 fL) <Cite id="may-2019" />. Un RDW alto indica <T id="anisocitosis" />{" "}
        (células de tamaños muy distintos). La <T id="poiquilocitosis" /> (formas distintas) no la mide el RDW: se ve en el frotis, aunque suelen
        acompañarse.
      </p>
      <Diagram title="Histograma de volúmenes y RDW" sub="Cambia la media y la dispersión, o añade una segunda población de células nuevas de otro tamaño." tag="Modelo">
        <RdwHistogram />
      </Diagram>
      <Callout kind="analogy" title="Para el matemático: la varianza de una mezcla">
        Cuando la médula empieza a fabricar células de otro tamaño, la sangre contiene una mezcla de dos poblaciones. La varianza total tiene dos
        términos: la varianza dentro de cada población y la varianza <i>entre</i> sus medias. Por eso el RDW puede subir antes de que el VCM se salga
        del intervalo: el segundo término crece con la diferencia de medias aunque la media global apenas cambie. Y por eso, como dicen los apuntes,
        «RDW normal no es igual a paciente sano»: una población uniforme de células pequeñas tiene RDW normal y VCM bajo.
      </Callout>

      <Sec id="reticulocitos" />
      <p>
        Los <T id="reticulocito">reticulocitos</T> son eritrocitos recién salidos de la médula que conservan ARN ribosómico (módulo de{' '}
        <Link to="/m/eritropoyesis">eritropoyesis</Link>). Maduran 1–3 días en la médula y 1–2 días en la sangre <Cite id="statpearls-retic" />. Se
        cuentan con tinciones supravitales (azul de metileno nuevo, que precipita el ARN como un «retículo») o, en los analizadores, con colorantes
        fluorescentes que se unen al ARN.
      </p>
      <Callout kind="key" title="Por qué miden la producción: otra vez N = P · τ">
        <p>
          Los reticulocitos son una «cola» con un tiempo de permanencia corto (~1 día en sangre). Aplicando la ley de Little a los reticulocitos y a
          todos los eritrocitos:
        </p>
        <Tex block>{String.raw`\frac{N_{\text{ret}}}{N_{\text{eri}}}=\frac{P\,\tau_{\text{ret}}}{P\,\tau_{\text{eri}}}=\frac{1\ \text{día}}{120\ \text{días}}\approx 0{,}8\,\%`}</Tex>
        <p style={{ marginBottom: 0 }}>
          ¡Justo dentro del intervalo normal (0,5–2,5 %)! El recuento absoluto de reticulocitos es, en esencia, la producción del último día:
          {' '}<Tex>{String.raw`P \approx N_{\text{ret}}/\tau_{\text{ret}}`}</Tex>. Por eso es el indicador por excelencia de la actividad eritropoyética.
        </p>
      </Callout>
      <h3>Porcentaje, recuento absoluto y cuenta corregida</h3>
      <p>
        El laboratorio suele dar un <b>porcentaje</b>: reticulocitos por cada 100 eritrocitos. Si el número de eritrocitos baja, el mismo número de
        reticulocitos da un porcentaje mayor, sin que la médula produzca más. Hay dos formas de corregirlo:
      </p>
      <ul>
        <li><b>Recuento absoluto</b>: <Tex>{String.raw`\text{ret}/\mu\text{L} = \%\text{ret}\times\text{eritrocitos}/\mu\text{L}`}</Tex>.</li>
        <li><b><T id="ccr">Cuenta corregida de reticulocitos</T> (CCR)</b>, la que usa el curso: <Tex>{String.raw`\text{CCR}=\%\text{ret}\times\dfrac{\text{Hto del paciente}}{\text{Hto normal}}`}</Tex>, con un Hto normal de ~45 %.</li>
        <li>Algunos textos añaden una segunda corrección por el tiempo de maduración en sangre, que se alarga cuando la EPO libera reticulocitos más jóvenes: el <b>índice de producción reticulocitaria</b> <Cite id="statpearls-retic" />. Los apuntes la presentan como contenido extra.</li>
      </ul>
      <Diagram title="Calculadora de reticulocitos" sub="Compara el porcentaje bruto, la cuenta corregida y el recuento absoluto. El segundo ejemplo es el de los apuntes del curso.">
        <RetCalculator />
      </Diagram>
      <Callout kind="concept" title="Médula «productiva» y «no productiva»">
        Cuando faltan eritrocitos, una médula sana recibe más EPO y multiplica su producción: la cuenta corregida sube claramente por encima de lo
        normal (médula <b>productiva</b>). Si la cuenta corregida no sube pese a la anemia, la fábrica no responde (médula <b>no productiva</b>): falta
        materia prima, falla la síntesis de ADN o faltan células troncales. Es la bifurcación central del algoritmo del final del módulo.
      </Callout>

      <Sec id="leucocitos" />
      <p>
        Recuento total del adulto: <b>4,5–11,0 × 10³/µL</b> (media 7,4 según los apuntes del curso; 4500–11 000/µL en StatPearls y MedlinePlus{' '}
        <Cite id="elbrihi-2024" also={['medlineplus-cbc']} />). La <b>cuenta diferencial</b> (fórmula leucocitaria) da el porcentaje y el valor
        absoluto de cada tipo:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr><th>Tipo</th><th>Media <span style={{ textTransform: 'none' }}>(× 10³/µL)</span>, curso</th><th>Rango <span style={{ textTransform: 'none' }}>(× 10³/µL)</span>, curso</th><th>% medio, curso</th><th>StatPearls <Cite id="elbrihi-2024" /></th></tr>
          </thead>
          <tbody>
            <tr><td><b>Leucocitos totales</b></td><td className="num">7,4</td><td className="num">4,5–11,0</td><td className="num">100</td><td className="num">4,5–11,0</td></tr>
            <tr><td style={{ color: 'var(--l-gran)' }}><b>Neutrófilos</b></td><td className="num">4,4</td><td className="num">1,8–7,7</td><td className="num">59</td><td className="num">40–60 % · 1,5–8,0</td></tr>
            <tr><td style={{ color: 'var(--l-lymph)' }}><b>Linfocitos</b></td><td className="num">2,5</td><td className="num">1,0–4,8</td><td className="num">34</td><td className="num">20–40 % · 1,0–4,0</td></tr>
            <tr><td style={{ color: 'var(--l-mono)' }}><b>Monocitos</b></td><td className="num">0,3</td><td className="num">—</td><td className="num">4</td><td className="num">2–8 % · 0,2–1,0</td></tr>
            <tr><td style={{ color: 'var(--acido)' }}><b>Eosinófilos</b></td><td className="num">0,2</td><td className="num">—</td><td className="num">3</td><td className="num">0–4 % · 0–0,5</td></tr>
            <tr><td style={{ color: 'var(--baso)' }}><b>Basófilos</b></td><td className="num">—</td><td className="num">—</td><td className="num">0–1</td><td className="num">0,5–1 % · 0–0,2</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Los apuntes advierten que los valores varían según el analizador y el laboratorio. En su tabla general de leucocitos dan 50–70 % de neutrófilos,
        20–30 % de linfocitos y 1–4 % de eosinófilos, como OpenStax <Cite id="openstax-18-4" />: son proporciones aproximadas, no intervalos de un laboratorio.
      </p>
      <h3>Por qué importan los valores absolutos</h3>
      <p>
        Los apuntes lo dicen con una frase: el valor absoluto es más confiable que el porcentaje. La razón es matemática. Los porcentajes
        {' '}<Tex>{String.raw`p_i = x_i/\sum_j x_j`}</Tex> son <b>datos composicionales</b>: viven en un símplex y siempre suman 100. Si solo cambia
        {' '}<Tex>{String.raw`x_1`}</Tex>, cambian <i>todos</i> los <Tex>{String.raw`p_i`}</Tex> (el «efecto de cierre»). Un descenso aislado de
        neutrófilos hace subir el porcentaje de linfocitos aunque no haya ni un linfocito más: una linfocitosis <b>relativa</b>, no absoluta.
      </p>
      <Diagram title="Porcentaje frente a cantidad" sub="Mueve los recuentos absolutos (o elige un escenario) y observa cómo cambian los porcentajes de todos los tipos, aunque no hayan cambiado." tag="Interactivo">
        <DifferentialDemo />
      </Diagram>
      <Callout kind="analogy" title="Analogía: cuota de mercado frente a ventas">
        Si una empresa mantiene sus ventas y la competencia se hunde, su cuota de mercado sube sin haber vendido más. El porcentaje de un tipo
        celular es su «cuota»; el recuento absoluto son sus «ventas». Para saber si la médula fabrica más (o el tejido consume más) de un tipo, hay que
        mirar las ventas: <Tex>{String.raw`x_i = p_i\times\text{leucocitos totales}`}</Tex>.
      </Callout>
      <Callout kind="key" title="Se profundiza en…">
        Aquí basta saber leer la fórmula. Qué hace cada leucocito y qué situaciones suelen elevar cada tipo se estudia en{' '}
        <Link to="/m/granulopoyesis#variantes">granulopoyesis</Link> (neutrófilos, eosinófilos y basófilos),{' '}
        <Link to="/m/monocitopoyesis">monocitopoyesis</Link> y <Link to="/m/linfopoyesis">linfopoyesis</Link>; las plaquetas, en{' '}
        <Link to="/m/trombopoyesis">trombopoyesis</Link>.
      </Callout>

      <Sec id="plaquetas" />
      <p>
        Recuento de adulto: <b>~150–400 × 10⁹/L</b> (150 000–400 000/µL en StatPearls y MedlinePlus <Cite id="elbrihi-2024" also={['medlineplus-cbc']} />;
        muchos laboratorios usan 150–450 × 10⁹/L). Las plaquetas viven ~7–10 días y un tercio está siempre en el bazo <Cite id="kaushansky-2005" also={['openstax-18-4']} />,
        así que el recuento ve solo dos tercios de la masa (de ahí el +1/3 del diagrama de la fábrica).
      </p>
      <p>
        El <T id="vpm">VPM</T> (volumen plaquetario medio) es el <b>tamaño medio de las plaquetas</b>: la media del histograma de volúmenes que el
        analizador obtiene por impedancia, igual que el VCM, pero en la región por debajo de ~20 fL.
      </p>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dan un VPM de <b>6–10 fL</b>; una revisión de 2019 da «habitualmente ~8–12 fL» y subraya que depende del analizador{' '}
        <Cite id="may-2019" />. Para el examen, 6–10 fL.
      </Callout>
      <Callout kind="key" title="Se profundiza en…">
        Cómo se forman las plaquetas a partir del megacariocito y cómo es su estructura, en{' '}
        <Link to="/m/trombopoyesis#plaqueta-humana">trombopoyesis</Link>; qué hacen al taponar una herida, en{' '}
        <Link to="/m/hemostasia">hemostasia</Link>.
      </Callout>

      <Sec id="variacion" />
      <p>Los «valores normales» dependen de quién se mida. Tres factores fisiológicos los desplazan:</p>
      <ul>
        <li>
          <b>Edad.</b> El recién nacido a término tiene ~16,5 g/dL de Hb (~18,5 a los 1–3 días), con mucha <b>HbF</b> (ver{' '}
          <Link to="/m/hemoglobina">hemoglobina</Link>). Al nacer y respirar, la oxigenación de los tejidos sube y la <b>EPO cae</b>: la eritropoyesis
          casi se detiene mientras los eritrocitos fetales envejecen, y la Hb baja hasta un <b>nadir fisiológico de 9–11 g/dL a los 2–3 meses</b>; después
          vuelve a subir <Cite id="msd-perinatal" />. En los leucocitos, los neutrófilos son máximos al nacer, y desde la lactancia hasta los ~5 años
          <b> predominan los linfocitos</b> (máximo hacia los 6 meses) <Cite id="li-2020" />.
        </li>
        <li>
          <b>Sexo.</b> Desde la pubertad, el hombre tiene más Hb y Hto. La testosterona aumenta la EPO y reduce la hepcidina (más hierro disponible):
          en un ensayo, subió la Hb y el Hto un 7–10 % y fijó un nuevo «punto de ajuste» de la EPO <Cite id="bachman-2014" />. Los apuntes añaden que
          el Hto disminuye con la menstruación y lo relacionan con el dopaje (con EPO o andrógenos).
        </li>
        <li>
          <b>Altitud.</b> Menos O₂ → HIF → más EPO: la EPO sube un 30 % a 1900 m y un 300 % a 4500 m. Los primeros días la Hb sube sobre todo porque
          se pierde volumen plasmático; el aumento real de la masa eritrocitaria tarda semanas o meses <Cite id="windsor-2007" />.
        </li>
      </ul>
      <Diagram title="Edad, sexo y altitud" sub="Curvas esquemáticas con los puntos que tienen fuente marcados. Altitud: Hb media de residentes a 3500–4000 m." tag="Gráfico"
        foot={<>Recién nacido y nadir <Cite id="msd-perinatal" />; leucocitos en niños <Cite id="li-2020" />; altitud <Cite id="windsor-2007" />; intervalos del adulto: apuntes del curso.</>}>
        <AgeSexAltitude />
      </Diagram>
      <Callout kind="extra" title="Dato extra: no todas las poblaciones de altura responden igual">
        Los residentes de los Andes tienen la Hb más alta; los tibetanos y los etíopes de altura, con adaptaciones genéticas distintas, la elevan mucho
        menos <Cite id="windsor-2007" />. Es un ejemplo de que el «punto de ajuste» del lazo EPO–Hb (módulo de <Link to="/m/regulacion">regulación</Link>) es
        en parte heredable.
      </Callout>

      <Sec id="medicion" />
      <p>
        Un analizador moderno combina tres principios físicos <Cite id="king-2014" />:
      </p>
      <ol>
        <li><b><T id="principio-coulter">Impedancia (principio de Coulter)</T></b>: las células, suspendidas en solución salina, pasan una a una por una abertura
          con corriente eléctrica. Cada célula desplaza electrolito y produce un pulso de resistencia cuya <b>altura es proporcional a su volumen</b>{' '}
          <Cite id="king-2014" also={['graham-2013']} />. Cuenta y mide a la vez: de ahí salen el recuento, el VCM, el RDW y el VPM.</li>
        <li><b>Citometría y dispersión de luz</b>: un láser ilumina cada célula; la luz dispersada hacia delante (FSC) indica el tamaño y la dispersada a los
          lados (SSC), la complejidad o granularidad <Cite id="king-2014" />. Así se separan los leucocitos para la cuenta diferencial (ver <T id="citometria-flujo" />).</li>
        <li><b>Fotometría de la Hb</b>: se lisan los eritrocitos y toda la Hb se convierte en un derivado estable que se lee por absorbancia: la
          cianmetahemoglobina (HiCN, 540 nm, método de referencia) o el método sin cianuro con laurilsulfato de sodio (SLS-Hb, 555 nm) <Cite id="king-2014" />.</li>
      </ol>
      <Diagram title="El laboratorio por dentro" sub="Simulador de impedancia, citograma de dispersión de luz y ley de Beer-Lambert para la Hb." tag="Simulador">
        <AnalyzerLab />
      </Diagram>
      <Callout kind="concept" title="El frotis sigue siendo necesario">
        El analizador clasifica por tamaño y dispersión, pero no «ve» la forma. Cuando un resultado es raro, se revisa un <T id="frotis" /> teñido con{' '}
        <b>Wright</b> (una tinción de Romanowsky; ver <Link to="/m/kit-de-supervivencia#tinciones">tinciones</Link>): ahí se reconocen la poiquilocitosis,
        los cuerpos de inclusión, los agregados de plaquetas o las células inmaduras.
      </Callout>

      <Sec id="algoritmo" />
      <p>
        Los apuntes del curso proponen un algoritmo de lectura de la serie roja. Su lógica se entiende con lo visto en la guía: cada rama corresponde a
        un punto distinto de la fábrica de eritrocitos.
      </p>
      <ol>
        <li><b>¿Hay anemia?</b> Hb (con Hto y recuento) por debajo del intervalo de su sexo.</li>
        <li><b>¿De qué tamaño son las células?</b> El VCM separa microcítica (&lt; 80 fL), normocítica (80–100) y macrocítica (&gt; 100). El tamaño
          es una huella del mecanismo: falta de material para la Hb → divisiones de más → células pequeñas; falta de ADN → divisiones de menos → células grandes.</li>
        <li><b>Tercer paso</b>: si es microcítica, la <b>ferritina</b> (la reserva de hierro) dice si falta hierro; si es normo- o macrocítica, la
          <b> cuenta corregida de reticulocitos</b> dice si la médula responde (productiva) o no.</li>
      </ol>
      <Diagram title="Árbol de lectura de la serie roja (algoritmo del curso)" sub="Mueve la Hb y el VCM y elige los resultados del tercer paso: el camino activo se resalta y abajo aparece el mecanismo fisiológico de esa rama.">
        <ReadingAlgorithm />
      </Diagram>
      <Callout kind="warning" title="Es una simplificación docente">
        El árbol del curso es un esquema para ordenar ideas, no una herramienta diagnóstica: hay anemias que encajan en varias ramas (la de la inflamación
        suele ser normocítica; la hemólisis puede dar un VCM algo alto por los reticulocitos, que son más grandes) y causas que no aparecen. Lo importante
        en este curso de ciencias básicas es el <b>porqué</b> de cada rama, que remite a los módulos de <Link to="/m/hierro-b12-folato">hierro, B12 y folato</Link>,
        {' '}<Link to="/m/hemoglobina">hemoglobina</Link> y <Link to="/m/fisiologia-eritrocito">fisiología del eritrocito</Link>.
      </Callout>
    </Lesson>
  )
}
