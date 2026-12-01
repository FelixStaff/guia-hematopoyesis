import { displayNumOf } from '../../content/modules'
import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { StainMixer } from '../../components/diagrams/StainMixer'
import { PlasmaComposition } from '../../components/diagrams/PlasmaComposition'
import { CellIcon } from '../../components/diagrams/CellGlyph'
import { CELLS } from '../../content/cells'
import {
  ApoptosisStrip, BloodTube, CellAnatomy, CellCycle, ChapterMap, CytokineSignal, MatureCellsGallery, ROOTS, ScaleRuler, StainChemistry, WordDecomposer,
} from '../../components/diagrams/Basics'

export default function M00() {
  return (
    <Lesson
      num={0}
      objectives={[
        'Ubicar cada tema de la guía en un mapa general y saber en qué orden estudiarlo.',
        'Describir qué es la sangre humana: funciones, composición (55 % plasma / 45 % elementos formes), volumen, pH, osmolalidad y hematocrito por sexo.',
        'Distinguir plasma y suero y nombrar las proteínas plasmáticas (albúmina, globulinas, fibrinógeno) con sus porcentajes y funciones.',
        'Recordar la tabla de leucocitos del curso: tamaño, porcentaje, núcleo, vida y función de cada tipo.',
        'Razonar en micrómetros: comparar el tamaño de las células a escala.',
        'Leer una célula al microscopio: núcleo, nucléolo, cromatina laxa o densa y color del citoplasma.',
        'Explicar por qué algo se tiñe de azul (basófilo) o de rosa (acidófilo), y la diferencia entre HE y Giemsa, y entre frotis y corte.',
        'Distinguir mitosis, G0, endomitosis y apoptosis, y entender cómo se comunican las células mediante citocinas.',
        'Descomponer los términos técnicos en sus raíces griegas para deducir su significado.',
      ]}
      summary={[
        <>La sangre = <b>plasma</b> (~55 %) + <b>elementos formes</b> (~45 %): eritrocitos (O₂), leucocitos (defensa: neutrófilo, eosinófilo, basófilo, monocito, linfocito) y plaquetas (hemostasia). Viven poco, así que hay que producirlos sin parar: eso es la <b>hematopoyesis</b>.</>,
        <>Adulto humano: ~5 L de sangre (≈ 8 % del peso), pH 7,35–7,45, ~290 mOsm/kg, ~38 °C. Hematocrito: hombre 42–52 %, mujer 37–47 % (la testosterona estimula la EPO).</>,
        <>Plasma: ~92 % agua, ~7 % proteínas (albúmina ~54–60 %, globulinas ~38 %, fibrinógeno ~7 %), ~1 % otros solutos. El <b>suero</b> es lo que queda tras coagular: sin fibrinógeno ni factores consumidos, pero <b>con</b> albúmina y globulinas.</>,
        <>Las células se miden en <b>micrómetros</b> (1 µm = 1/1000 mm). Humano: plaqueta ≈ 2–3 µm, eritrocito ≈ 7,5–8 µm, neutrófilo ≈ 10–12 µm, monocito 12–20 µm, megacariocito ≈ 50–100 µm (el PDF veterinario da 100–200).</>,
        <><b>Basófilo</b> = afín al colorante básico (azul): lo dan los ácidos nucleicos (ADN, ARN de los ribosomas). <b>Acidófilo/eosinófilo</b> = afín a la eosina (rosa): lo dan proteínas como la hemoglobina.</>,
        <>Núcleo con cromatina <b>laxa y nucléolos</b> = célula joven y activa; cromatina <b>densa, sin nucléolos</b> = célula madura. Citoplasma azul = fábrica de proteínas; rosa = producto acumulado.</>,
        <><b>G0</b> = reposo fuera del ciclo (muchas CMHem); <b>endomitosis</b> = replicar el ADN sin dividirse (megacariocitos); <b>apoptosis</b> = muerte ordenada (timo); las <b>citocinas</b> son señales que solo «escuchan» las células con el receptor adecuado.</>,
      ]}
    >
      <p>
        El capítulo original es denso porque da por sabidas muchas cosas: qué es un nucléolo, por qué una célula «es basófila» o qué
        significa «-blasto». Este módulo, <b>que no está en el PDF</b>, reúne todo ese conocimiento previo. Si ya lo dominas, puedes
        saltarlo; si no, te ahorrará muchas dudas más adelante.
      </p>

      <Sec id="mapa" />
      <p>
        El capítulo original responde a cuatro preguntas: <b>¿desde dónde?</b> (células madre), <b>¿en qué lugar?</b> (la médula ósea),
        <b> ¿cuándo y cómo se organiza?</b> (desarrollo prenatal y posnatal y su regulación) y <b>¿cómo se forma cada tipo de célula?</b> (los cinco
        linajes). Los módulos de Medicina añaden, en el orden de lectura, la regulación genética, la hemoglobina, el hierro, la B12 y el folato,
        la fisiología del eritrocito, la biometría hemática, el sistema inmunitario, la hemostasia y los grupos sanguíneos. El mapa muestra ese orden
        y sus dependencias:
      </p>
      <Diagram title="Mapa de la guía" sub="Cada caja es un módulo (con su número de orden de lectura) y las columnas siguen ese orden. Las flechas indican qué conviene saber antes. Haz clic para abrir.">
        <ChapterMap />
      </Diagram>
      <h3 id="como-usar">Cómo usar esta guía</h3>
      <div className="grid-2">
        <div className="card"><h4>Términos con subrayado punteado</h4><p>Pasa el ratón por encima (p. ej., <T id="ufc-gemm" />) para ver la definición; haz clic para ir al glosario. Usa <kbd>Ctrl</kbd>+<kbd>K</kbd> para buscar cualquier cosa.</p></div>
        <div className="card"><h4>Citas en cursiva</h4><p>Son el texto original del capítulo, con su página. Todo lo que dice el PDF está en la guía, explicado.</p></div>
        <div className="card"><h4>Recuadros de color</h4><p><b style={{ color: 'var(--info)' }}>Concepto</b>, <b style={{ color: 'var(--analogy)' }}>Analogía</b> (para programadores y matemáticos), <b style={{ color: 'var(--ok)' }}>Dato extra</b> (no está en el PDF), <b style={{ color: 'var(--warn)' }}>Ojo</b> (errores o ambigüedades), <b style={{ color: 'var(--accent)' }}>Idea clave</b>.</p></div>
        <div className="card"><h4>Diagramas interactivos</h4><p>Casi todos responden a clics, deslizadores o botones. Primero verás los esquemas propios; después, las figuras del PDF para practicar el reconocimiento.</p></div>
      </div>

      <Sec id="sangre" />
      <p>
        La sangre es un tejido conectivo líquido: células (los <T id="elementos-formes">elementos formes</T>) suspendidas en una matriz extracelular líquida,
        el <T id="plasma" />. Si se centrifuga un tubo de sangre con anticoagulante, se separa en tres capas: el plasma arriba, una delgada capa
        blanquecina de leucocitos y plaquetas, y los eritrocitos al fondo.
      </p>
      <div className="grid-3">
        <div className="card"><h4>1 · Transporte</h4><p>O₂ y CO₂, nutrientes, desechos, agua, calor y mensajes químicos (hormonas y citocinas).</p></div>
        <div className="card"><h4>2 · Regulación</h4><p>Del <b>pH</b> (amortiguadores como el bicarbonato y las proteínas), de la <b>presión osmótica</b> y de la <b>temperatura</b> (el agua absorbe y reparte el calor).</p></div>
        <div className="card"><h4>3 · Protección</h4><p>Coagulación (plaquetas y factores), leucocitos (fagocitosis, inmunidad) y proteínas defensivas: anticuerpos, interferones y complemento.</p></div>
      </div>
      <div className="table-wrap" style={{ marginTop: 14 }}>
        <table className="data">
          <thead><tr><th>La sangre del adulto humano en cifras</th><th>Valor</th><th>Fuente</th></tr></thead>
          <tbody>
            <tr><td>Volumen</td><td>~5 L (hombre 5–6 L; mujer 4–5 L); ≈ 8 % del peso corporal</td><td><Cite id="openstax-18-1" /></td></tr>
            <tr><td>Composición</td><td>~55 % plasma · ~45 % elementos formes</td><td><Cite id="statpearls-plasma" /></td></tr>
            <tr><td>pH</td><td>7,35–7,45 (ligeramente alcalino)</td><td><Cite id="openstax-18-1" /></td></tr>
            <tr><td>Osmolalidad</td><td>275–295 mOsm/kg (apuntes del curso: ~300 mOsm)</td><td><Cite id="medlineplus-osmo" /></td></tr>
            <tr><td>Temperatura</td><td>~38 °C, algo más que la corporal</td><td><Cite id="openstax-18-1" /></td></tr>
            <tr><td>Viscosidad</td><td>~5 veces la del agua</td><td><Cite id="openstax-18-1" /></td></tr>
            <tr><td>Proporción del líquido extracelular</td><td>~20 %</td><td>apuntes del curso</td></tr>
            <tr><td>Color</td><td>Rojo brillante si está muy saturada de O₂ (arterial); más oscuro si lo está menos (venosa)</td><td>apuntes del curso</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="Sangre centrifugada" sub="Haz clic en cada capa." tag="Dato extra"
        foot={<>Proporción y composición del plasma: datos humanos <Cite id="statpearls-plasma" also={['openstax-18-1']} />. Hematocrito humano <Cite id="openstax-18-1" />; canino: intervalo de un laboratorio <Cite id="eclinpath-hct" />.</>}>
        <BloodTube />
      </Diagram>
      <h3 id="hematocrito">El hematocrito y por qué es mayor en el hombre</h3>
      <p>
        El <T id="hematocrito" /> es el porcentaje del volumen de sangre ocupado por los eritrocitos compactados. En el adulto: <b>42–52 % en el hombre</b> y{' '}
        <b>37–47 % en la mujer</b> <Cite id="openstax-18-1" />. La diferencia tiene una base fisiológica: la <b>testosterona estimula la producción de EPO</b> y
        reduce la hepcidina, con lo que hay más estímulo y más hierro para fabricar eritrocitos <Cite id="bachman-2014" />. Los apuntes del curso añaden que
        el hematocrito baja con la menstruación y que el dopaje (con EPO o andrógenos) explota este mismo mecanismo. Detalle en el{' '}
        <Link to="/m/hemograma#variacion">módulo de hemograma</Link>.
      </p>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dan el hematocrito en dos formas: 42–52 % (H) y 37–47 % (M) en la tabla de la biometría hemática, y 39–50 % y 35–45 % en la
        diapositiva general. Ambas son intervalos de referencia razonables; cada laboratorio fija los suyos. Para el examen, usa los de la tabla de la
        biometría hemática, que coinciden con OpenStax.
      </Callout>
      <p>
        Los elementos formes tienen una vida limitada: un neutrófilo dura horas en la sangre, una plaqueta unos días y un eritrocito unos meses.
        Para que su número se mantenga estable, el organismo los fabrica de forma continua. Ese proceso es la <T id="hematopoyesis" />.
      </p>
      <Callout kind="analogy" title="Analogía: un sistema en estado estacionario">
        <p>
          Si <Tex>N</Tex> es el número de células de un tipo, <Tex>P</Tex> la producción por unidad de tiempo y <Tex>\tau</Tex> su vida media,
          entonces:
        </p>
        <Tex block>{String.raw`\frac{dN}{dt} = P - \frac{N}{\tau} \quad\Rightarrow\quad N^{*} = P\,\tau \text{ (en el equilibrio)}`}</Tex>
        <p>
          Cuanto más corta la vida de la célula, más producción hace falta para mantener el mismo número. Por eso la médula ósea es uno de los
          tejidos que más se dividen del cuerpo, y por eso necesita <b>regulación</b> (módulo {displayNumOf(5)}): si <Tex>N</Tex> baja (p. ej., tras una hemorragia),
          <Tex>P</Tex> debe subir.
        </p>
      </Callout>
      <Callout kind="extra">
        <p>
          La producción diaria se cuenta por <b>miles de millones</b> de células <Cite id="nih-hsc" />. El cálculo mejor documentado es humano: un adulto renueva
          ≈ 3,3 × 10¹¹ células al día y ≈ 86 % de ellas son células sanguíneas, sobre todo eritrocitos y neutrófilos <Cite id="sender-milo" />. El desglose por
          línea (≈ 2 × 10¹¹ eritrocitos, ≈ 10¹¹ plaquetas y ≈ 5–10 × 10¹⁰ neutrófilos al día) está en el <Link to="/m/hemograma#produccion">módulo de hemograma</Link>.
          (En veterinaria: para un perro de 20 kg no hay una medición equivalente; una regla de tres por masa corporal daría del orden de 10¹⁰–10¹¹ al día,
          estimación propia y solo orientativa.)
        </p>
        <p>
          En los vertebrados no mamíferos (aves, reptiles, anfibios y peces), los eritrocitos y los <b>trombocitos</b> (que cumplen la función de las plaquetas)
          <b> conservan el núcleo</b> <Cite id="svoboda" also={['msd-rbc']} />. Perder el núcleo (eritrocito) y fabricar plaquetas por fragmentación de un megacariocito poliploide
          son innovaciones de los mamíferos.
        </p>
      </Callout>

      <Sec id="plasma" />
      <p>
        El plasma es ~92 % agua, ~7 % proteínas y ~1 % otros solutos (electrolitos, glucosa, aminoácidos, lípidos, urea, hormonas, gases). Casi todas las
        proteínas plasmáticas se fabrican en el <b>hígado</b>; la excepción son las inmunoglobulinas, que secretan las células plasmáticas <Cite id="openstax-18-1" />.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Proteína</th><th>% de las proteínas del plasma</th><th>Función principal</th></tr></thead>
          <tbody>
            <tr><td><T id="albumina"><b>Albúmina</b></T></td><td className="num">~54 % (apuntes: ~50–60 %)</td><td>Presión oncótica (mantiene el agua en los vasos); transporte de ácidos grasos, hormonas, bilirrubina y fármacos</td></tr>
            <tr><td><T id="globulinas"><b>Globulinas</b></T></td><td className="num">~38 %</td><td>α y β (no inmunes): transporte (transferrina, lipoproteínas…); γ: inmunoglobulinas o anticuerpos</td></tr>
            <tr><td><b>Fibrinógeno</b></td><td className="num">~7 %</td><td>La proteína plasmática más grande; la trombina la convierte en fibrina, la red del coágulo</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">Porcentajes de OpenStax <Cite id="openstax-18-1" />; los apuntes del curso redondean la albúmina a ~50 %.</p>
      <Diagram title="De la sangre a las proteínas plasmáticas" sub="Cada barra amplía un segmento de la anterior. Cambia a «suero» para ver qué se pierde al coagular. Haz clic en los segmentos." tag="Esquema">
        <PlasmaComposition />
      </Diagram>
      <h3 id="suero">Plasma frente a suero</h3>
      <div className="grid-2">
        <div className="card"><h4>Plasma</h4><p>Sangre extraída <b>con anticoagulante</b> (EDTA, citrato, heparina) y centrifugada: la parte líquida conserva <b>todas</b> las proteínas, incluido el fibrinógeno.</p></div>
        <div className="card"><h4><T id="suero">Suero</T></h4><p>Sangre extraída <b>sin anticoagulante</b>: coagula y lo que queda líquido es el suero, el plasma <b>sin fibrinógeno ni los factores de coagulación consumidos</b> <Cite id="openstax-18-1" />.</p></div>
      </div>
      <Callout kind="warning" title="Ojo: el suero sí tiene proteínas">
        Una diapositiva de los apuntes dice que «el suero no tiene proteínas». Seguramente es un resumen apresurado de «no tiene las proteínas de la
        coagulación»: el suero conserva la albúmina y las globulinas (por eso se usa para medir anticuerpos o la albúmina). Lo que le falta es el fibrinógeno,
        convertido en fibrina dentro del coágulo, y los factores consumidos. Si en el examen preguntan la diferencia, la respuesta precisa es esa.
      </Callout>

      <Sec id="celulas-maduras" />
      <p>Estas son las células «terminadas» que aparecen en un análisis de sangre. La guía trata de cómo se fabrican y qué hacen:</p>
      <MatureCellsGallery />
      <p className="small muted" style={{ marginTop: 8 }}>
        Tamaños humanos <Cite id="openstax-18-3" also={['openstax-18-4']} />. Tiempos de vida humanos: eritrocito ≈ 120 días <Cite id="openstax-18-3" />; plaquetas 7–10 días <Cite id="kuter-msd" />;
        neutrófilos, semivida de horas <Cite id="lahoz-2016" />. Datos veterinarios: tamaños de perro <Cite id="tvp-frotis" />; eritrocito según la especie <Cite id="eclinpath-rbc" />;
        plaquetas caninas ≈ 6 días <Cite id="heilmann" />; neutrófilos caninos ≈ 10–15 h <Cite id="eclinpath-neut" />; macrófagos tisulares, datos de ratón <Cite id="yona" />.
      </p>
      <h3 id="tabla-leucocitos">La tabla de leucocitos del curso</h3>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Tipo</th><th>Tamaño</th><th>% en sangre</th><th>Núcleo</th><th>Vida</th><th style={{ minWidth: 220 }}>Función</th></tr></thead>
          <tbody>
            <tr><td style={{ color: 'var(--l-gran)' }}><b>Neutrófilo</b></td><td style={{ whiteSpace: 'nowrap' }}>10–12 µm</td><td style={{ whiteSpace: 'nowrap' }}>50–70 %</td><td>3–5 lóbulos unidos por puentes de cromatina</td><td>&lt; 12 h en sangre; 1–2 días en tejidos</td><td>Fagocito: primera línea contra bacterias; estallido respiratorio, mieloperoxidasa (el color del pus) y trampas extracelulares (NET)</td></tr>
            <tr><td style={{ color: 'var(--acido)' }}><b>Eosinófilo</b></td><td style={{ whiteSpace: 'nowrap' }}>10–12 µm</td><td style={{ whiteSpace: 'nowrap' }}>1–4 %</td><td>Bilobulado</td><td>Horas en sangre (&lt; 12 h); días en tejidos</td><td>Parásitos y reacciones alérgicas; gránulos con proteínas tóxicas (neurotoxina)</td></tr>
            <tr><td style={{ color: 'var(--baso)' }}><b>Basófilo</b></td><td style={{ whiteSpace: 'nowrap' }}>8–10 µm</td><td style={{ whiteSpace: 'nowrap' }}>0–0,4 %<br /><span className="small muted">&lt; 1 %</span></td><td>Lobulado, tapado por los gránulos</td><td>Horas en sangre</td><td>Libera histamina y heparina: vasodilatación, alergia (parecido al mastocito)</td></tr>
            <tr><td style={{ color: 'var(--l-lymph)' }}><b>Linfocito</b></td><td style={{ whiteSpace: 'nowrap' }}>6–15 µm</td><td style={{ whiteSpace: 'nowrap' }}>20–30 %</td><td>Redondo, con muy poco citoplasma</td><td>Meses a años (los de memoria, años)</td><td>Inmunidad específica: T (~80 %; CD4 cooperadores y CD8 citotóxicos), B (~15 %; anticuerpos) y NK (~5 %; células infectadas por virus)</td></tr>
            <tr><td style={{ color: 'var(--l-mono)' }}><b>Monocito</b></td><td style={{ whiteSpace: 'nowrap' }}>12–20 µm<br /><span className="small muted">curso ≈ 18</span></td><td style={{ whiteSpace: 'nowrap' }}>2–8 %<br /><span className="small muted">curso: 8–10 %</span></td><td>Arriñonado; citoplasma gris azulado</td><td>~1–3 días en sangre antes de migrar</td><td>Precursor del sistema fagocítico mononuclear: macrófagos (células de Kupffer, microglía, células de Langerhans)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Tabla de los apuntes del curso, contrastada con OpenStax <Cite id="openstax-18-4" />. Diferencias: el curso da 8–10 % de monocitos en esta tabla, pero 4 %
        (media) en su fórmula leucocitaria, más cerca del 2–8 % de OpenStax; los tamaños de eosinófilo y basófilo son los de OpenStax (otros atlas dan 10–16 µm).
        Valores absolutos y fórmula leucocitaria completa: <Link to="/m/hemograma#leucocitos">módulo de hemograma</Link>.
      </p>
      <p style={{ marginTop: 18 }}>Se suelen clasificar así (memorízalo: la guía usa esta jerarquía todo el tiempo):</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Grupo</th><th>Subgrupo</th><th>Células</th><th>Se forma por…</th></tr></thead>
          <tbody>
            <tr><td rowSpan={1}><b><T id="eritrocito">Eritrocitos</T></b> (glóbulos rojos)</td><td>—</td><td>Eritrocito</td><td><Link to="/m/eritropoyesis">Eritropoyesis</Link></td></tr>
            <tr><td rowSpan={2}><b>Leucocitos</b> (glóbulos blancos)</td><td><T id="granulocito">Granulocitos</T> (gránulos específicos)</td><td>Neutrófilo, eosinófilo, basófilo</td><td><Link to="/m/granulopoyesis">Granulopoyesis</Link></td></tr>
            <tr><td><T id="agranulocito">Agranulocitos</T></td><td>Monocito · Linfocito (B, T, NK)</td><td><Link to="/m/monocitopoyesis">Monocitopoyesis</Link> · <Link to="/m/linfopoyesis">Linfopoyesis</Link></td></tr>
            <tr><td><b><T id="plaqueta">Plaquetas</T></b></td><td>—</td><td>Fragmentos de megacariocito</td><td><Link to="/m/trombopoyesis">Trombopoyesis</Link></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: una jerarquía de tipos">
        <pre style={{ margin: 0, fontSize: '.82rem', lineHeight: 1.45, overflowX: 'auto' }}>{`ElementoForme
├── Eritrocito
├── Leucocito
│   ├── Granulocito  { granulosEspecificos: true }
│   │   └── Neutrofilo · Eosinofilo · Basofilo
│   └── Agranulocito { granulosEspecificos: false }
│       ├── Monocito  → (en tejido) Macrofago
│       └── Linfocito → B · T · NK
└── Plaqueta  { nucleo: null }   // fragmento, no célula completa`}</pre>
        <p style={{ marginTop: 8 }}>
          Ojo: esta jerarquía es de <b>tipos</b> (por morfología). La jerarquía de <b>origen</b> (quién deriva de quién) es distinta: por ejemplo, el monocito
          (agranulocito) comparte progenitor con los granulocitos. Lo verás en el árbol de linajes del módulo {displayNumOf(4)}.
        </p>
      </Callout>

      <Sec id="escala" />
      <p>
        La unidad de medida en histología es el <b>micrómetro</b>: <Tex>{String.raw`1\,\mu\text{m} = 10^{-3}\,\text{mm} = 10^{-6}\,\text{m}`}</Tex>. Un cabello
        humano mide aproximadamente entre 50 y 100 µm de grosor: sobre él cabrían en fila alrededor de diez eritrocitos (de ~7,5–8 µm cada uno). El capítulo da tamaños en µm para casi todos los
        precursores, y el tamaño es <b>una de las pistas principales para identificar una célula</b>.
      </p>
      <Diagram title="Las células a escala" sub="Diámetros típicos humanos. Activa la casilla para ver el salto de tamaño de los megacariocitos."
        foot={<>Humano: eritrocito 7–8 µm <Cite id="openstax-18-3" />; plaqueta, linfocito, neutrófilo, monocito y megacariocito <Cite id="openstax-18-4" />; proeritroblasto, atlas humano (14–19 µm). Promegacariocito: PDF. Valores caninos de una guía de frotis (plaqueta 1–3 µm, eritrocito 6–8, linfocito 7–10, neutrófilo 10–12, monocito 15–20) <Cite id="tvp-frotis" />: muy parecidos.</>}>
        <ScaleRuler />
      </Diagram>
      <Callout kind="extra" title="Dato extra: aumentos del microscopio">
        Las figuras del capítulo indican aumentos como «40X» o «100X»: es el aumento del <b>objetivo</b>. El ocular suele añadir 10X (o 16X en la Fig. 7), así que
        «objetivo 100X» ≈ 1000–1600 aumentos totales. El objetivo de 100X se usa con <b>aceite de inmersión</b> y es el estándar para estudiar frotis de sangre y de médula.
        En los frotis veterinarios se recorre primero toda la preparación con el objetivo de 10X y después se estudia la monocapa con los de 40X–100X <Cite id="tvp-frotis" />.
        El límite de resolución del microscopio óptico ronda los <b>0,2 µm</b> en el mejor de los casos <Cite id="mboc-micro" />: por eso los ribosomas no se ven uno a uno
        (y las mitocondrias, en el límite, apenas se adivinan), pero sí su efecto sobre el color.
      </Callout>

      <Sec id="anatomia-celula" />
      <p>
        Para seguir el capítulo basta con conocer unas pocas partes de la célula. Fíjate sobre todo en el recuadro <b>«En la tinción»</b>: es lo que
        verás realmente al microscopio.
      </p>
      <Diagram title="Anatomía mínima de una célula" sub="Esquema genérico (no corresponde a ninguna célula sanguínea concreta). Haz clic en cada estructura.">
        <CellAnatomy />
      </Diagram>
      <Callout kind="key" title="Idea clave: cómo «leer» una célula">
        <ol style={{ margin: 0 }}>
          <li><b>Tamaño</b> (en µm): los precursores jóvenes suelen ser grandes.</li>
          <li><b>Relación núcleo/citoplasma</b>: núcleo enorme y poco citoplasma = célula inmadura (o linfocito).</li>
          <li><b>Cromatina</b>: laxa y fina (joven, activa) frente a densa y grumosa (madura); <T id="picnosis">picnótica</T> = condensada al máximo.</li>
          <li><b><T id="nucleolo">Nucléolos</T></b>: visibles = célula joven fabricando ribosomas.</li>
          <li><b>Forma del núcleo</b>: redondo → arriñonado → herradura → lobulado (granulocitos); multilobulado (megacariocito).</li>
          <li><b>Color del citoplasma</b>: azul (ribosomas) → violeta → rosa (hemoglobina u otras proteínas).</li>
          <li><b>Gránulos</b>: ausentes, primarios o específicos (rosa-naranja, azul oscuro o tenues).</li>
        </ol>
        <p style={{ marginTop: 8 }}>Toda la morfología del capítulo se reduce a cómo cambian estas siete variables de un estadio a otro.</p>
      </Callout>

      <Sec id="tinciones" />
      <p>
        Las células son casi transparentes: para verlas se tiñen con colorantes. La regla química es sencilla, como la atracción entre cargas opuestas:
      </p>
      <Diagram title="Por qué el ARN es azul y la hemoglobina rosa" sub="Los colorantes se unen por atracción electrostática a estructuras de carga opuesta." tag="Esquema">
        <StainChemistry />
      </Diagram>
      <ul>
        <li><b>Colorantes básicos</b> (catiónicos, +): hematoxilina, azul de metileno, azures. Se unen a estructuras <b>ácidas</b>, sobre todo a los grupos fosfato de los ácidos nucleicos. Lo que los capta se llama <T id="basofilia">basófilo</T> («que ama lo básico»): el núcleo (ADN) y el citoplasma rico en ribosomas (ARN).</li>
        <li><b>Colorantes ácidos</b> (aniónicos, −): la eosina. Se une a proteínas con carga positiva, como la hemoglobina o ciertas proteínas de gránulos. Lo que la capta se llama <T id="acidofilia">acidófilo</T> o eosinófilo.</li>
        <li>Lo que no capta bien ninguno de los dos queda pálido: el complejo de Golgi, los gránulos del <b>neutrófilo</b> (de ahí su nombre, «neutro») o la grasa.</li>
      </ul>
      <Callout kind="ampliacion" title="La química real es algo más complicada">
        <p>
          El esquema de cargas opuestas es la idea correcta para empezar, pero tiene dos matices. Primero, la <b>hematoxilina</b> no es un colorante básico por sí
          misma: se oxida a hemateína y forma con el aluminio un complejo («hemalumbre») que sí se comporta como catión y se une sobre todo a los fosfatos del ADN.
          Sin embargo, la atracción electrostática no basta para explicar toda la tinción nuclear <Cite id="leica-hematoxilina" />.
        </p>
        <p>
          Segundo, en las tinciones de tipo <b>Romanowsky</b> (Giemsa, May Grünwald-Giemsa, Wright, Diff-Quik), el ingrediente clave no es el azul de metileno puro,
          sino su producto de oxidación, el <b>azur B</b>. Junto con la eosina Y produce un color <b>púrpura</b> que ninguno de los dos da por separado (el «efecto
          Romanowsky-Giemsa»): es el violeta de los núcleos y de algunos gránulos en los frotis <Cite id="horobin" />. Por eso la cromatina se ve violeta, no azul puro.
        </p>
      </Callout>
      <Callout kind="warning" title="Ojo: «eosinófilo» tiene dos significados">
        <b>Eosinófilo</b> como adjetivo = que se tiñe con eosina (sinónimo de acidófilo): «citoplasma eosinofílico». <b>Eosinófilo</b> como sustantivo = un tipo de granulocito.
        Lo mismo pasa con <b>basófilo</b>: adjetivo («citoplasma basófilo») o célula («el basófilo»). El contexto lo aclara.
      </Callout>
      <p>
        Juega con el colorímetro: es la clave de los nombres de la serie roja (módulo {displayNumOf(6)}), donde el citoplasma pasa de azul a rosa a medida que los ribosomas son sustituidos por hemoglobina.
      </p>
      <Diagram title="Colorímetro: ARN + hemoglobina = color del citoplasma" sub="Lo volverás a usar en la eritropoyesis.">
        <StainMixer />
      </Diagram>
      <h3 id="tecnicas">Técnicas que aparecen en las figuras del capítulo</h3>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th><T id="he">HE (hematoxilina-eosina)</T></th><th><T id="mgg">Giemsa · May Grünwald-Giemsa · Wright</T></th></tr></thead>
          <tbody>
            <tr><td>Tipo</td><td>Tinción histológica general</td><td>Tinciones tipo Romanowsky (hematológicas)</td></tr>
            <tr><td>Sobre qué</td><td><b>Cortes</b> de tejido (rebanadas finas de un bloque incluido en parafina)</td><td><b><T id="frotis">Frotis</T></b>: una gota extendida en monocapa sobre el portaobjetos</td></tr>
            <tr><td>Qué muestra mejor</td><td>La arquitectura del órgano: trabéculas, compartimentos, vasos</td><td>El detalle de cada célula: cromatina, nucléolos, gránulos, color del citoplasma</td></tr>
            <tr><td>En el capítulo</td><td>Fig. 1 (médula ósea y hueso, 40X)</td><td>Figs. 6, 9 A–D y 13 (metanol-Giemsa); Figs. 7 y 9E (MG-G)</td></tr>
            <tr><td>En el laboratorio humano</td><td>Biopsias de MO (cortes)</td><td>El frotis de sangre periférica se tiñe sobre todo con <T id="tincion-wright">Wright</T> o Wright-Giemsa (es la que muestran los apuntes del curso)</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy">
        Corte frente a frotis es como ver el <b>diagrama de arquitectura</b> de un sistema frente a inspeccionar <b>cada objeto en memoria</b>: el corte conserva las relaciones
        espaciales (qué está al lado de qué) y el frotis sacrifica la estructura para mostrar el detalle de cada célula aislada.
      </Callout>

      <Sec id="ciclo" />
      <p>
        Durante la hematopoyesis, unas células se dividen mucho, otras descansan, otras replican su ADN sin dividirse y otras mueren a propósito.
        Estos cuatro comportamientos aparecen una y otra vez en el capítulo:
      </p>
      <Diagram title="Ciclo celular: mitosis, G0 y endomitosis" sub="Observa cómo cambia el contenido de ADN (n = un juego de cromosomas) en cada modo.">
        <CellCycle />
      </Diagram>
      <Diagram title="Apoptosis paso a paso" sub="Muerte celular programada: ordenada, sin inflamación.">
        <ApoptosisStrip />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Proceso</th><th>Qué es</th><th>Dónde aparece en el capítulo</th></tr></thead>
          <tbody>
            <tr><td><T id="mitosis" /></td><td>División del núcleo (y luego del citoplasma) en dos células hijas idénticas.</td><td>Proliferación de UFC y precursores (proeritroblasto, mieloblasto, promielocito…).</td></tr>
            <tr><td><T id="g0" /></td><td>Reposo fuera del ciclo de división.</td><td>Muchas <T id="cmhem">CMHem</T> están en G0 (módulo {displayNumOf(4)}).</td></tr>
            <tr><td><T id="endomitosis" /></td><td>Replicar el ADN sin división nuclear ni celular → la <T id="ploidia">ploidía</T> se duplica.</td><td>Megacarioblasto y promegacariocito (módulo {displayNumOf(10)}).</td></tr>
            <tr><td><T id="apoptosis" /></td><td>Muerte programada mediante enzimas llamadas caspasas.</td><td>Selección de linfocitos T en el timo (más del 95 % muere <Cite id="bionumbers-timo" />, módulo {displayNumOf(9)}); la <T id="caspasa-3" /> también participa en la enucleación eritroide (módulo {displayNumOf(6)}).</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy">
        <p>
          Un ciclo celular es una <b>máquina de estados</b>: <code>G1 → S → G2 → M → G1</code>, con una transición de salida <code>G1 → G0</code> y una de
          retorno <code>G0 → G1</code>. La endomitosis es la misma máquina con la transición <code>G2 → M</code> sustituida por <code>G2 → G1</code>: tras <Tex>k</Tex> vueltas, la ploidía
          vale <Tex>{'2n \\cdot 2^{k}'}</Tex>. La apoptosis es un <code>process.exit()</code> controlado que libera los recursos ordenadamente (el macrófago hace de <i>garbage collector</i>).
        </p>
      </Callout>

      <Sec id="comunicacion" />
      <p>
        Las células de la médula ósea no deciden solas cuándo dividirse o diferenciarse: reciben órdenes químicas. Las <T id="citocina">citocinas</T> y
        los factores de crecimiento son proteínas que secreta una célula y que actúan sobre otras que tienen el <T id="receptor" /> adecuado en su
        membrana. Algunas <b>estimulan</b> la proliferación o la diferenciación y otras la <b>inhiben</b>.
      </p>
      <Diagram title="Señal → receptor → respuesta" sub="Elige una citocina: solo responden las células que tienen su receptor.">
        <CytokineSignal />
      </Diagram>
      <Callout kind="analogy" title="Analogía: publish/subscribe">
        <p>
          Las citocinas funcionan como un bus de eventos: la célula emisora <b>publica</b> un mensaje en un «tema» (EPO, G-CSF, TPO…) sin saber quién lo
          escucha; cada célula está <b>suscrita</b> a los temas de los receptores que expresa. Una misma señal puede tener varios suscriptores (la TPO actúa sobre
          megacariocitos <i>y</i> células madre), y una célula puede escuchar varias señales a la vez, que se combinan (sinergia).
        </p>
      </Callout>
      <p>
        Los orígenes que muestra el diagrama son datos extra verificados: en la mayoría de las especies, el <b>riñón</b> es a la vez el sensor de oxígeno y la fuente
        principal de <T id="epo" /> <Cite id="msd-rbc" />, y la <T id="tpo" /> la secretan sobre todo los <b>hepatocitos</b>; además, la TPO actúa sobre las células madre <Cite id="hoffmeister-tpo" />.
        El detalle de cada citocina y del control de la producción está en el <Link to="/m/regulacion">módulo {displayNumOf(5)}</Link>.
      </p>

      <Sec id="vocabulario" />
      <p>
        Casi todos los nombres del capítulo se construyen con un puñado de raíces griegas y latinas. Si las aprendes, podrás deducir qué es una célula solo por su nombre.
      </p>
      <Diagram title="Descomponedor de palabras" sub="Elige un término para ver sus partes.">
        <WordDecomposer />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Raíz</th><th>Significado</th><th>Ejemplo</th></tr></thead>
          <tbody>
            {[
              ['-poyesis', ROOTS.poyesis, 'eritropoyesis, trombopoyesis'],
              ['-blasto', ROOTS.blasto, 'mieloblasto, proeritroblasto'],
              ['-cito', ROOTS.cito, 'eritrocito, monocito'],
              ['pro-', ROOTS.pro, 'promielocito (antes del mielocito)'],
              ['meta-', ROOTS.meta, 'metamielocito (después del mielocito)'],
              ['-filo', ROOTS.filo, 'basófilo, eosinófilo, policromatófilo'],
              ['eritro-', ROOTS.eritro, 'eritrocito'],
              ['leuco-', ROOTS.leuco, 'leucocito'],
              ['trombo-', ROOTS.trombo, 'trombopoyesis, trombocito'],
              ['mielo-', ROOTS.mielo, 'mieloide, mieloblasto'],
              ['mega-', ROOTS.mega, 'megacariocito'],
              ['cario-', ROOTS.cario, 'megacariocito, cariorrexis'],
              ['picno-', ROOTS.picno, 'núcleo picnótico'],
              ['orto-', ROOTS.orto, 'ortocromático'],
              ['poli-', ROOTS.poli, 'policromatófilo, polirribosoma'],
              ['cromo- / cromato-', ROOTS.cromo, 'cromatina, ortocromático'],
            ].map(([r, m, e]) => (
              <tr key={r}><td className="mono"><b>{r}</b></td><td>{m}</td><td>{e}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Callout kind="concept" title="La regla «-blasto → pro- → -cito»">
        <p>Dentro de un linaje, el orden de los nombres suele seguir el patrón <b>-blasto</b> (el más inmaduro) → <b>pro-…-cito</b> → <b>…-cito</b> → <b>meta-…-cito</b> → célula madura:</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
          {(['mieloblasto', 'promielocito', 'mielocito', 'metamielocito', 'banda', 'neutrofilo'] as const).map((id, i, arr) => (
            <span key={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ textAlign: 'center' }}><CellIcon spec={CELLS[id].spec} size={50} seed={i + 2} /><br /><span className="small">{CELLS[id].name.split(' (')[0].replace('Neutrófilo ', '')}</span></span>
              {i < arr.length - 1 && <span className="muted">→</span>}
            </span>
          ))}
        </div>
        <p>La excepción es la serie roja, donde «pro-» va antes del blasto: <b>pro</b>eritro<b>blasto</b> → eritro<b>blastos</b> → eritro<b>cito</b>.</p>
      </Callout>
    </Lesson>
  )
}
