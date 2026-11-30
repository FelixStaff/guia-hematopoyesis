import { displayNumOf } from '../../content/modules'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { StageExplorer } from '../../components/diagrams/StageExplorer'
import { EndomitosisExplorer, MegaAnatomy, MitosisVsEndomitosis, PlateletFormation, ThromboOriginChain, ThromboScale } from '../../components/diagrams/Thrombo'
import { TpoSink } from '../../components/diagrams/ThromboModern'
import { PlateletAnatomy, PlateletFunction } from '../../components/diagrams/PlateletStructure'
import { Link } from 'react-router-dom'
import { MEGA } from '../../content/stages'

export default function M10() {
  return (
    <Lesson
      num={10}
      objectives={[
        'Trazar el camino UFC-MegE → UFC-Meg → megacarioblasto → promegacariocito → megacariocito → proplaquetas → preplaquetas → plaquetas.',
        'Definir la endomitosis, compararla con la mitosis y calcular la ploidía tras k rondas.',
        'Describir cada estadio (tamaño, núcleo, citoplasma, ubicación) y reconocerlo en un frotis de MO (Fig. 13).',
        'Explicar cómo el megacariocito libera plaquetas a través del endotelio sinusoidal.',
        'Ubicar la acción de la EPO y la TPO en la trombopoyesis.',
        'Dar las cifras de la plaqueta humana (recuento, vida, tamaño, VPM, secuestro esplénico, producción diaria) y describir su estructura: gránulos α y densos, sistema canalicular abierto, sistema tubular denso, banda marginal y receptores GPIb-IX-V y GPIIb/IIIa.',
        'Explicar la función básica de la plaqueta como una secuencia: adhesión → activación → agregación.',
      ]}
      summary={[
        <>Camino: <b>UFC-MegE (bipotente) → UFC-Meg → megacarioblasto → promegacariocito → megacariocito → proplaquetas → preplaquetas → plaquetas</b>. EPO y TPO actúan sobre la UFC-MegE; la TPO, además, sobre la maduración del megacariocito (Fig. 12).</>,
        <><b>Endomitosis</b>: replicación del ADN <b>sin división nuclear ni celular</b>. Cada ronda duplica la ploidía (2n → 4n → 8n …) y el tamaño celular, en lugar de producir más células.</>,
        <><b>Megacarioblasto</b> 15–25 µm, un núcleo arriñonado no lobulado, citoplasma basófilo → <b>promegacariocito</b> ~45 µm, 2–4 lóbulos unidos por puentes de cromatina, gránulos eosinofílicos → <b>megacariocito</b> 100–200 µm, núcleo multilobulado irregular sin nucléolos, citoplasma eosinofílico granular.</>,
        <>Tendencia <b>opuesta</b> a la del resto de linajes: aquí la célula <b>crece</b> (de ~20 a ~75 µm en humanos; ~150 µm con las cifras del PDF) y su núcleo se hace más grande y lobulado; sí comparte la pérdida de basofilia (gránulos eosinofílicos).</>,
        <>El megacariocito se ubica <b>junto al endotelio sinusoidal</b>; sus evaginaciones se proyectan entre las células endoteliales, se estrangulan en su base (<b>proplaquetas</b>) y se fragmentan dentro del sinusoide en <b>preplaquetas</b> y luego en <b>plaquetas</b>.</>,
        <>Humano: la endomitosis es un fallo tardío de la citocinesis por una activación insuficiente de <b>RhoA/ROCK</b>; megacariocito de ~50–100 µm (el PDF veterinario da 100–200); cada uno libera ~1000–3000 plaquetas.</>,
        <>Plaqueta humana: disco de <b>2–3 µm</b>, <b>150–400 × 10⁹/L</b>, vive <b>7–10 días</b>, <b>1/3 en el bazo</b>, se producen <b>~10¹¹ al día</b>; VPM 6–10 fL (curso). Gránulos <b>α</b> (50–80: fibrinógeno, vWF, PF4) y <b>densos</b> (3–8: ADP, serotonina, Ca²⁺); <b>SCA</b> (abierto al exterior) y <b>STD</b> (Ca²⁺, tromboxano); <b>GPIb-IX-V</b> (adhesión vía vWF) y <b>GPIIb/IIIa</b> (agregación vía fibrinógeno).</>,
      ]}
    >
      <p>
        La <T id="trombopoyesis" /> es el proceso de formación de las <T id="plaqueta">plaquetas</T>. Es el linaje más extraño de la
        médula: en vez de dividirse muchas veces para producir muchas células pequeñas, una sola célula se vuelve <b>gigante</b> y luego
        se fragmenta en miles de trocitos. Las plaquetas no son células completas sino <b>fragmentos de citoplasma</b> sin núcleo.
      </p>

      <Sec id="origen" />
      <PdfQuote page={202}>
        La trombopoyesis es el proceso de formación de plaquetas. Las primeras células de la serie que dan origen a las plaquetas son bipotentes y
        se denominan células madre megacariocíticas eritroides (UFC-MegE). Tras sucesivas divisiones y procesos de diferenciación celular dan
        origen a las UFC-Meg, de las que derivan los megacarioblastos; ellos se diferencian a promegacariocitos que, finalmente, originan a los
        megacariocitos maduros (Fig. 12).
      </PdfQuote>
      <Diagram title="Cadena de la trombopoyesis" sub="Esquema propio basado en las Figs. 4 y 12. Las etiquetas amarillas marcan dónde actúan la EPO y la TPO en la Fig. 12." tag="Esquema">
        <ThromboOriginChain />
      </Diagram>
      <ul>
        <li><T id="ufc-mege" />: <b>bipotente</b>; de ella salen también los eritrocitos (módulo {displayNumOf(6)}). Por eso eritrocitos y plaquetas son «linajes hermanos».</li>
        <li><T id="ufc-meg" />: ya comprometida con el linaje megacariocítico.</li>
        <li><T id="megacarioblasto" /> → <T id="promegacariocito" /> → <T id="megacariocito" />: precursores reconocibles al microscopio.</li>
      </ul>
      <Callout kind="concept" title="EPO y TPO: dos hermanas que cooperan">
        En la Fig. 12 la <T id="epo" /> y la <T id="tpo" /> actúan juntas sobre la UFC-MegE, y la TPO vuelve a aparecer sobre el paso
        promegacariocito → megacariocito. Según la tabla de regulación (módulo 5), la TPO es «el regulador principal de la proliferación y
        diferenciación de los megacariocitos» y además «promueve la eritropoyesis de forma sinérgica con la eritropoyetina». Tiene sentido:
        ambos linajes comparten progenitor.
      </Callout>

      <Sec id="endomitosis" />
      <p>
        La clave de este linaje es la <T id="endomitosis" />: la <b>replicación del ADN sin división nuclear ni celular</b>. Una célula normal
        replica su ADN y luego se divide en dos (mitosis + citocinesis). El megacarioblasto replica su ADN… y no se divide. El resultado es
        una célula con el doble de ADN, de mayor tamaño y con un único núcleo cada vez más grande y lobulado.
      </p>
      <Diagram title="Mitosis vs. endomitosis" sub="Esquema propio: misma replicación de ADN, distinto final." tag="Esquema">
        <MitosisVsEndomitosis />
      </Diagram>
      <Diagram title="Explorador de ploidía" sub="Cada ronda de endomitosis duplica la ploidía. Mueve el deslizador o haz clic en una barra." tag="Modelo">
        <EndomitosisExplorer />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un array dinámico que duplica su capacidad">
        <p>
          La <T id="ploidia">ploidía</T> crece como la capacidad de un <code>ArrayList</code> o un <code>std::vector</code>: cada «realloc» la
          duplica, <Tex>{String.raw`P_k = 2n\cdot 2^{k}`}</Tex>. Con apenas 5 rondas se pasa de 2n a 64n. ¿Por qué hacerlo? Más copias del
          genoma = más «hilos de transcripción» en paralelo para fabricar la enorme cantidad de citoplasma, proteínas y gránulos que luego se
          repartirán entre miles de plaquetas. Es escalado <b>vertical</b> (una máquina más grande) en lugar de <b>horizontal</b> (más máquinas).
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: ¿cuánto ADN llega a tener?">
        <p>
          Los megacariocitos acumulan contenidos de ADN de 4n, 8n, 16n, 32n, 64n e incluso 128n; el valor <b>medio es 16n</b>,
          y 64n–128n son los extremos observados. <Cite id="noetzli-2019" also={['machlus-2013']} /> Estos datos proceden sobre todo de humanos y
          ratones.
        </p>
        <p style={{ marginBottom: 0 }}>
          En la endomitosis la célula sí entra en mitosis, pero la división <b>falla al final, en la citocinesis</b> (la separación de las
          dos células hijas). Por eso el ADN duplicado queda dentro de una sola célula, con un único núcleo grande y lobulado.{' '}
          <Cite id="machlus-2013" />
        </p>
        <p style={{ marginBottom: 0 }}>
          En megacariocitos <b>humanos</b> se vio por qué falla: el surco de división se forma pero <b>regresa</b>, porque al anillo contráctil le llegan
          poca <b>RhoA</b> y poca actina; si se bloquea la vía <b>Rho/ROCK</b>, la ploidía aumenta todavía más <Cite id="lordier-2008" />. Es lo que los
          apuntes del curso resumen como «colapso del surco por falla de la vía RhoA/ROCK».
        </p>
        <p className="small muted" style={{ marginBottom: 0 }}>
          Corrección: una versión anterior de esta guía decía que la mitosis se «abortaba en la anafase tardía». La revisión consultada
          atribuye la endomitosis a un defecto tardío de la citocinesis.
        </p>
      </Callout>

      <Sec id="estadios" />
      <p>
        Recorre los estadios. Atención: aquí el eje de tamaños está en <b>escala logarítmica</b>, porque del megacarioblasto (~20 µm) al
        megacariocito (50–100 µm en humanos; hasta 200 µm según el PDF) el diámetro se multiplica varias veces y luego las plaquetas miden solo 2–3 µm.
      </p>
      <Diagram title="Morfómetro megacariocítico" sub="Megacarioblasto y promegacariocito: tamaños del PDF (dentro de los rangos humanos); megacariocito y plaqueta: valores humanos. En el modo «A escala» el radio dibujado es logarítmico.">
        <StageExplorer stages={MEGA} color="var(--l-meg)" sizeAxis="log" />
      </Diagram>

      <h3 id="megacarioblasto">Megacarioblasto</h3>
      <PdfQuote page={203}>
        Los megacarioblastos miden entre 15 y 25 µm. Poseen un único núcleo, arriñonado, no lobulado. Su citoplasma es basófilo. Estas células
        aumentan de tamaño y realizan una serie de endomitosis (replicación del ADN, sin división nuclear ni celular). Hacia el final de este
        proceso, su núcleo comienza a lobularse (Fig. 13).
      </PdfQuote>
      <h3 id="promegacariocito">Promegacariocito</h3>
      <PdfQuote page={203}>
        Como consecuencia de sucesivas endomitosis, en el estadio siguiente (promegacariocitos) la ploidía y el tamaño celular son mayores
        (45 µm). El citoplasma pierde progresivamente su basofilia, debido a la producción de gránulos eosinofílicos. El núcleo adquiere de dos a
        cuatro lóbulos que pueden parecer núcleos separados, pero se mantienen unidos por puentes de cromatina. La diferenciación continúa a
        medida que estas células se acercan a los sinusoides y llegan al estadio de megacariocito, que se encuentra adyacente al endotelio sinusoidal (Fig. 13).
      </PdfQuote>
      <h3 id="megacariocito">Megacariocito</h3>
      <PdfQuote page={203}>
        Los megacariocitos, de entre 100 y 200 µm de tamaño, poseen un núcleo multilobulado irregular, sin nucléolos. Su citoplasma es eosinofílico con abundantes gránulos.
      </PdfQuote>
      <Diagram title="Anatomía rotulada" sub="Esquema propio: las partes que hay que saber señalar en el promegacariocito y en el megacariocito." tag="Esquema">
        <MegaAnatomy />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Estadio</th><th>Tamaño (PDF · humano)</th><th>Núcleo</th><th>Citoplasma</th><th>Ubicación / proceso</th></tr></thead>
          <tbody>
            <tr><td><b>Megacarioblasto</b></td><td className="num">15–25 µm · 15–50</td><td>Único, arriñonado, no lobulado (al final empieza a lobularse)</td><td>Basófilo</td><td>Crece y realiza endomitosis</td></tr>
            <tr><td><b>Promegacariocito</b></td><td className="num">≈ 45 µm · 20–80</td><td>2–4 lóbulos unidos por <T id="puentes-cromatina">puentes de cromatina</T></td><td>Pierde basofilia; gránulos eosinofílicos</td><td>Mayor ploidía; se acerca a los sinusoides</td></tr>
            <tr><td><b>Megacariocito</b></td><td className="num">100–200 µm · 50–100</td><td>Multilobulado irregular, <b>sin nucléolos</b></td><td>Eosinofílico, abundantes gránulos</td><td>Adyacente al endotelio sinusoidal</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Columna «humano»: megacariocito de 50–100 µm según OpenStax <Cite id="openstax-18-4" /> (~100 µm en Patel et al. <Cite id="patel-2005" />); megacarioblasto y
        promegacariocito, rangos de un atlas de hematología humana. Las cifras del PDF proceden de un texto veterinario y son más altas.
      </p>
      <Callout kind="key" title="La excepción que confirma la regla">
        En todos los demás linajes la célula <b>se achica</b> al madurar. En la trombopoyesis la célula <b>crece</b> enormemente, porque la
        «división» se pospone al final y no es una división celular, sino una fragmentación del citoplasma. Lo que sí se repite es la pérdida de
        basofilia: el citoplasma pasa de azul (ribosomas) a eosinofílico (gránulos), igual que en granulocitos y eritrocitos.
      </Callout>
      <Callout kind="warning" title="Ojo en el microscopio">
        Los lóbulos del promegacariocito «pueden parecer núcleos separados». No es una célula multinucleada: es <b>un solo núcleo</b>
        poliploide con lóbulos unidos por puentes de cromatina.
      </Callout>

      <Sec id="plaquetas" />
      <PdfQuote page={203}>
        La producción de plaquetas comienza a partir de evaginaciones que forma el citoplasma del megacariocito y se proyectan entre las células
        del endotelio de los sinusoides. Luego, las evaginaciones se estrangulan en su base y se separan del resto de la célula, formando
        proplaquetas. Las proplaquetas se fragmentan nuevamente, dentro del sinusoide, en varias preplaquetas, que dan origen a las plaquetas
        propiamente dichas (Fig. 3).
      </PdfQuote>
      <Diagram title="De megacariocito a plaquetas" sub="Esquema propio animado, paso a paso. El megacariocito está en el compartimento hematopoyético, pegado a la pared del sinusoide." tag="Esquema">
        <PlateletFormation />
      </Diagram>
      <ol>
        <li><b>Evaginaciones</b> del citoplasma del <T id="megacariocito" /> que se proyectan <b>entre las células endoteliales</b> del <T id="sinusoide" />.</li>
        <li>Se <b>estrangulan en su base</b> y se separan de la célula: <T id="proplaqueta">proplaquetas</T>.</li>
        <li>Dentro del sinusoide se <b>fragmentan</b> en varias <T id="preplaqueta">preplaquetas</T>.</li>
        <li>Las preplaquetas dan origen a las <b>plaquetas</b> propiamente dichas.</li>
      </ol>
      <Callout kind="analogy" title="Analogía: fragmentar un archivo grande en paquetes">
        Es como enviar un archivo enorme por la red: no se manda de una vez, sino que se trocea primero en bloques grandes (proplaquetas),
        que luego se parten en paquetes más pequeños (preplaquetas → plaquetas) ya «dentro del canal» (el sinusoide). La célula aprovecha el
        flujo sanguíneo como «transporte» para terminar la fragmentación.
      </Callout>
      <Callout kind="veterinaria" title="En veterinaria: plaquetas en números">
        <ul style={{ margin: 0 }}>
          <li>Tamaño: en el perro, <b>2–4 µm</b>; en el gato, muy variable (desde 2 µm hasta el tamaño de un eritrocito). <Cite id="long-2025" /></li>
          <li>Vida en la circulación: en el perro, unos <b>5–7 días</b> (otra revisión da 4–6 días para perros y gatos). <Cite id="eclinpath-numero" also={['long-2025']} /></li>
          <li>Plaquetas por megacariocito: las estimaciones varían muchísimo según el método, <b>de ~200 a ~10 000</b>; en el pulmón del ratón se
            midió una mediana de ~500 por megacariocito. <Cite id="lefrancais-2017" also={['machlus-2013']} /></li>
          <li>Las <b>aves</b> no tienen plaquetas: tienen <b>trombocitos</b>, células completas y <b>nucleadas</b> (igual que sus eritrocitos).{' '}
            <Cite id="msd-plaquetas" also={['msd-clinhem']} /></li>
        </ul>
        <p className="small muted" style={{ margin: '6px 0 0' }}>
          Correcciones respecto a una versión anterior: la vida media se daba como «5–10 días» (mezcla de valores humanos y caninos) y la producción
          por megacariocito como «1000–3000», un rango demasiado estrecho para lo que se ha medido en animales (en humanos es la cifra habitual de los manuales; ver abajo).
        </p>
      </Callout>

      <Sec id="plaqueta-humana" />
      <p>
        Las plaquetas humanas son <b>discos de 2–3 µm</b> sin núcleo <Cite id="patel-2005" />. Estas son las cifras que hay que saber:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Dato (humano)</th><th>Valor</th><th>Fuente</th></tr></thead>
          <tbody>
            <tr><td>Recuento en sangre</td><td className="num">150–400 × 10⁹/L (MSD: 140–440)</td><td><Cite id="kuter-msd" /> · ver <Link to="/m/hemograma#plaquetas">hemograma</Link></td></tr>
            <tr><td>Vida en la circulación</td><td className="num">7–10 días (OpenStax: ~10)</td><td><Cite id="kuter-msd" also={['openstax-18-4', 'machlus-2013']} /></td></tr>
            <tr><td>Secuestro en el bazo</td><td className="num">~1/3 de la masa total</td><td><Cite id="kuter-msd" also={['kaushansky-2005']} /></td></tr>
            <tr><td>Producción diaria</td><td className="num">~10¹¹ plaquetas/día (ampliable más de 10 veces)</td><td><Cite id="kaushansky-2005" /></td></tr>
            <tr><td>Plaquetas por megacariocito</td><td className="num">~1000–3000</td><td><Cite id="kuter-msd" /> · apuntes del curso</td></tr>
            <tr><td>Megacariocitos producidos</td><td className="num">~10⁸ al día</td><td>apuntes del curso</td></tr>
            <tr><td>Megacariocitos en la MO</td><td className="num">~0,05–0,1 % de las células nucleadas</td><td>apuntes del curso</td></tr>
            <tr><td>Tiempo de la trombopoyesis</td><td className="num">~5–7 días (del megacariocito a la plaqueta)</td><td>apuntes del curso</td></tr>
            <tr><td>Diámetro · VPM</td><td className="num">2–3 µm · 6–10 fL (curso); 8–12 fL (otra revisión)</td><td><Cite id="patel-2005" also={['may-2019']} /></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Comprobación de coherencia (orden de magnitud)">
        Si se fabrican ~10⁸ megacariocitos al día y cada uno libera ~1000–3000 plaquetas, salen 10¹¹–3 × 10¹¹ plaquetas al día: el mismo orden que
        la producción diaria estimada a partir de la masa y la vida (10¹¹). Y con la ley de Little: 10¹¹/día × ~10 días ≈ 10¹², repartidas entre la sangre
        (2/3) y el bazo (1/3). Ver la «fábrica» del <Link to="/m/hemograma#produccion">módulo de hemograma</Link>.
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dan en una diapositiva una vida de ~10 días y en otra de 7–10; la cifra de «5–7 días» que aparece junto a la trombopoyesis es
        la <b>duración del proceso</b> de producción, no la vida de la plaqueta. Gránulos: los apuntes dan 40–80 gránulos α y 4–6 densos; las revisiones,
        50–80 y 3–8 <Cite id="blair-2009" also={['sharda-2018']} />. VPM: 6–10 fL en los apuntes; ~8–12 fL en una revisión, que insiste en que depende
        del analizador <Cite id="may-2019" />. Para el examen, usa las cifras del curso.
      </Callout>
      <h3 id="estructura">Estructura: un fragmento muy organizado</h3>
      <p>
        Aunque no tiene núcleo, la plaqueta conserva un citoesqueleto, mitocondrias y tres tipos de gránulos que heredó del megacariocito, más dos
        sistemas de membranas internas <Cite id="patel-2005" also={['blair-2009', 'sharda-2018', 'gerrard-1978']} />:
      </p>
      <Diagram title="Anatomía de la plaqueta humana" sub="Esquema propio de un corte de plaqueta en reposo. Haz clic en cada estructura." tag="Esquema"
        foot={<>Gránulos <Cite id="blair-2009" also={['sharda-2018']} />; SCA y banda marginal <Cite id="patel-2005" also={['sharda-2018']} />; STD <Cite id="gerrard-1978" />; GPIIb/IIIa <Cite id="bennett-2005" />.</>}>
        <PlateletAnatomy />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Estructura</th><th>Cuántos / cómo</th><th>Contenido o función</th></tr></thead>
          <tbody>
            <tr><td><T id="granulos-alfa"><b>Gránulos α</b></T></td><td>50–80 por plaqueta, 200–500 nm (curso: 40–80); ~10 % del volumen</td><td>Fibrinógeno, factor de von Willebrand, fibronectina, PF4, factores de coagulación y de crecimiento; P-selectina en la membrana <Cite id="blair-2009" /></td></tr>
            <tr><td><T id="granulos-densos"><b>Gránulos densos (δ)</b></T></td><td>3–8 por plaqueta (curso: 4–6, 200–300 nm)</td><td>ADP, ATP, serotonina, Ca²⁺, polifosfato <Cite id="sharda-2018" /></td></tr>
            <tr><td><b>Lisosomas</b></td><td>1–3 por plaqueta</td><td>Hidrolasas ácidas <Cite id="sharda-2018" /></td></tr>
            <tr><td><T id="sistema-canalicular-abierto"><b>Sistema canalicular abierto</b></T></td><td>Invaginaciones de la membrana, abiertas al exterior</td><td>Reserva de membrana (×2–3 de superficie) y vía de salida de los gránulos <Cite id="sharda-2018" also={['patel-2005']} /></td></tr>
            <tr><td><T id="sistema-tubular-denso"><b>Sistema tubular denso</b></T></td><td>Retículo endoplasmático liso, cerrado</td><td>Depósito de Ca²⁺ y síntesis de prostaglandinas y tromboxano A2 <Cite id="gerrard-1978" also={['millington-2021']} /></td></tr>
            <tr><td><b>Banda marginal</b></td><td>Haz de microtúbulos de 8–12 vueltas</td><td>Mantiene la forma de disco <Cite id="patel-2005" /></td></tr>
            <tr><td><T id="gp-ib-ix-v"><b>GPIb-IX-V</b></T></td><td>Glucoproteína de membrana</td><td>Une el vWF del subendotelio: adhesión <Cite id="yun-2016" /></td></tr>
            <tr><td><T id="gp-iib-iiia"><b>GPIIb/IIIa</b></T> (αIIbβ3)</td><td>~80 000 copias en reposo</td><td>Activada, une fibrinógeno: agregación <Cite id="bennett-2005" /></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="analogy" title="Analogía: SCA frente a STD">
        El <b>sistema canalicular abierto</b> es como un puerto expuesto a la red: está conectado con el exterior y por él salen los paquetes (los
        gránulos). El <b>sistema tubular denso</b> es memoria interna: no tiene salida, guarda Ca²⁺ y fabrica tromboxano. Una forma de recordarlos: «abierto»
        hacia fuera, «denso» hacia dentro.
      </Callout>
      <h3 id="funcion-basica">Función básica: adhesión, activación y agregación</h3>
      <p>
        La función de la plaqueta es formar el <b>tapón plaquetario</b> (hemostasia primaria) y ofrecer la superficie sobre la que trabaja la coagulación.
        Se entiende bien como una máquina de estados en la que cada paso usa una de las estructuras de arriba <Cite id="yun-2016" also={['millington-2021', 'bennett-2005']} />:
      </p>
      <Diagram title="La plaqueta en acción" sub="Esquema propio. Avanza paso a paso: reposo → adhesión → activación → agregación → superficie procoagulante." tag="Esquema">
        <PlateletFunction />
      </Diagram>
      <Callout kind="analogy" title="Analogía: realimentación positiva con freno externo">
        La activación es un bucle de realimentación <b>positiva</b>: cada plaqueta activada libera ADP y TXA2, que activan a sus vecinas. Un bucle así
        «explota» si nada lo limita; el freno lo ponen el endotelio sano (prostaciclina, óxido nítrico) y el hecho de que el colágeno solo está expuesto
        donde hay lesión. La coagulación, la fibrinólisis y los fármacos antiplaquetarios están en el módulo de <Link to="/m/hemostasia">hemostasia</Link>.
      </Callout>

      <Sec id="regulacion-moderna" />
      <p>
        El capítulo sitúa la <T id="tpo" /> en dos puntos de la Fig. 12. Desde que la TPO y su receptor, <T id="c-mpl">c-Mpl</T>, se clonaron en
        1994, se sabe que es la citocina más importante para el desarrollo de los megacariocitos: favorece su proliferación, su maduración y la
        formación de megacariocitos grandes y muy poliploides; además, ayuda a mantener a las propias células madre hematopoyéticas.{' '}
        <Cite id="noetzli-2019" also={['kaushansky-2005']} />
      </p>
      <h3 id="sumidero">Un control por «sumidero»</h3>
      <p>
        Lo elegante es cómo se regula. La TPO se produce sobre todo en el <b>hígado</b>. Las plaquetas y los megacariocitos tienen receptores
        c-Mpl de alta afinidad que <b>captan la TPO de la sangre y la destruyen</b>. Por tanto, el nivel de TPO libre es inverso a la masa de
        plaquetas y megacariocitos: si hay pocas plaquetas, sobra TPO y la médula acelera; si hay muchas, «se la comen» y la producción se frena.{' '}
        <Cite id="kaushansky-2005" />
      </p>
      <Diagram title="La TPO y el sumidero de plaquetas" sub="Modelo de juguete en estado estacionario. Mueve la masa de plaquetas y observa la TPO libre y el estímulo a la médula." tag="Modelo">
        <TpoSink />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un rate limiter que se autorregula">
        Es como un sistema de <i>backpressure</i>: el productor (hígado) emite tokens a ritmo casi fijo y los consumidores (plaquetas) los
        retiran. El número de tokens libres es la señal que dice «fabricad más». No hace falta un sensor que «cuente» plaquetas: el propio
        consumo del mensajero codifica la medida. Matemáticamente, el equilibrio es <i>T* = P / (c + kM)</i>, una hipérbola en la masa <i>M</i>.
      </Callout>
      <Callout kind="warning" title="Es una simplificación">
        No todos los receptores c-Mpl cuentan igual: las células endoteliales también tienen c-Mpl y apenas influyen en el nivel de TPO{' '}
        <Cite id="kaushansky-2005" />. Y la producción hepática no es del todo fija: la trombocitopenia también estimula que el hígado fabrique
        más TPO <Cite id="eclinpath-numero" />. El «sumidero» es el mecanismo clásico, pero no el único.
      </Callout>

      <h3 id="via-directa">¿Siempre pasa por la UFC-MegE?</h3>
      <p>
        El capítulo presenta el modelo clásico: HSC → UFC-GEMM → UFC-MegE → UFC-Meg → megacarioblasto. Investigaciones de la última década
        <b> en ratones</b> describen además una <b>vía directa</b>: una fracción de las células madre hematopoyéticas está «sesgada» hacia el linaje
        megacariocítico (expresan el factor de von Willebrand, una proteína típica de megacariocitos) y puede originar megacariocitos sin pasar por
        los progenitores intermedios clásicos, una ruta rápida útil, por ejemplo, en la inflamación. <Cite id="woolthuis-2016" also={['noetzli-2019']} />
      </p>
      <Callout kind="concept" title="Modelo clásico vs. modelo actual">
        Ambas cosas son compatibles: la ruta por la UFC-MegE existe, pero no sería la única. Según la revisión consultada, casi todos estos
        estudios se hicieron en ratones, y en humanos el sesgo megacariocítico de las HSC <b>aún no se ha confirmado</b>; en las especies
        domésticas no hay datos equivalentes. Para el examen del curso, usa el esquema del capítulo. <Cite id="woolthuis-2016" />
      </Callout>

      <h3 id="pulmon">Plaquetas fabricadas en el pulmón</h3>
      <p>
        El capítulo describe la liberación de plaquetas en los sinusoides de la MO. En 2017, Lefrançais y colaboradores filmaron con microscopía
        intravital el pulmón de <b>ratones</b> y vieron megacariocitos llegados desde la MO que, atrapados en los capilares pulmonares, emitían
        proplaquetas y liberaban plaquetas. Estimaron que el pulmón aporta <b>~50 % de la producción de plaquetas</b> en el ratón (más de 10
        millones por hora). <Cite id="lefrancais-2017" />
      </p>
      <Callout kind="warning" title="Cómo leer este hallazgo">
        Es un resultado en ratones. No contradice al capítulo: los megacariocitos se forman en la MO y allí liberan plaquetas, pero una parte
        viaja por la sangre y termina de fragmentarse en el pulmón. La magnitud de este aporte en otras especies sigue en estudio.
      </Callout>

      <Sec id="clinica" />
      <p className="small muted">
        La función humana de la plaqueta se explicó en la sección anterior y la hemostasia completa está en el <Link to="/m/hemostasia">módulo de hemostasia</Link>.
        Esta sección conserva el contenido veterinario de la versión original de la guía.
      </p>
      <h3 id="funcion">Para qué sirve una plaqueta</h3>
      <p>
        La <T id="hemostasia" /> se divide en tres fases: <b>primaria</b> (las plaquetas forman el tapón inicial en la pared dañada),
        <b> secundaria</b> (la coagulación forma una red de fibrina; las plaquetas aportan la superficie de fosfolípidos sobre la que se ensamblan
        los factores de coagulación) y <b>terciaria</b> (la fibrinólisis disuelve el coágulo). <Cite id="msd-plaquetas" /> Además, las plaquetas
        ayudan a mantener la integridad de los vasos, sellando pequeños defectos. <Cite id="eclinpath-numero" />
      </p>
      <h3 id="trombocitopenia">Trombocitopenia en veterinaria</h3>
      <p>
        La <T id="trombocitopenia" /> es un recuento de plaquetas bajo. Sus mecanismos encajan con lo visto en este módulo:{' '}
        <Cite id="eclinpath-recuento" also={['msd-trastornos']} />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Mecanismo</th><th>Ejemplos veterinarios</th></tr></thead>
          <tbody>
            <tr><td><b>Menor producción</b> en la MO</td><td>Fármacos, tóxicos, aplasia o fibrosis medular, neoplasias hematopoyéticas.</td></tr>
            <tr><td><b>Consumo</b></td><td>Hemorragia masiva; coagulación intravascular diseminada (CID), por ejemplo asociada a hemangiosarcoma.</td></tr>
            <tr><td><b>Destrucción</b></td><td><b>Trombocitopenia inmunomediada</b>: anticuerpos marcan las plaquetas y los macrófagos las retiran. Más frecuente en perros (hembras de mediana edad; Cocker Spaniel); recuentos a menudo &lt; 30 000/µL y con frecuencia &lt; 10 000/µL.</td></tr>
            <tr><td><b>Secuestro</b></td><td>Bazo agrandado (el bazo puede albergar hasta 1/3 de la masa plaquetaria). <Cite id="eclinpath-numero" /></td></tr>
            <tr><td><b>Infecciones</b></td><td><i>Ehrlichia</i> y <i>Anaplasma</i>, transmitidas por garrapatas, en perros; en gatos con trombocitopenia, el 29–50 % tenía una enfermedad infecciosa.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        El sangrado espontáneo no suele aparecer hasta que el recuento baja de ~30 000/µL; con traumatismos, por debajo de ~50 000/µL.{' '}
        <Cite id="msd-trastornos" />
      </p>
      <Callout kind="warning" title="Pseudotrombocitopenia: el gato y los agregados">
        Las plaquetas felinas se activan con facilidad durante la extracción y forman <b>agregados</b>. El contador las ve como «una» partícula
        grande (o directamente no las cuenta) y da un recuento <b>falsamente bajo</b>: los agregados son la causa más común de
        pseudotrombocitopenia. Por eso, ante un recuento bajo en un gato, hay que revisar el <T id="frotis" /> en busca de agregados. Además, los gatos sanos tienen
        muchas plaquetas grandes, lo que complica aún más el recuento automático. <Cite id="eclinpath-recuento" also={['long-2025', 'msd-plaquetas']} />
      </Callout>
      <Callout kind="ampliacion" title="Cavalier King Charles Spaniel: pocas plaquetas, pero grandes">
        Entre el 30 y el 50 % de los Cavalier King Charles Spaniels tiene una <b>macrotrombocitopenia hereditaria</b> causada por mutaciones en el
        gen de la β1-tubulina (una proteína del citoesqueleto): es un trastorno de la «división» de las plaquetas. Tienen menos plaquetas (a menudo
        50 000–100 000/µL), pero más grandes, de modo que la <b>masa total de plaquetas se conserva</b> y no sangran. No necesita tratamiento;
        lo importante es no confundirla con una trombocitopenia grave. <Cite id="msd-trastornos" also={['msd-plaquetas', 'long-2025']} />
        <p className="small muted" style={{ margin: '6px 0 0' }}>
          Conexión con el sumidero de TPO: si lo que regula la TPO es la <i>masa</i> de plaquetas y no su <i>número</i>, tiene sentido que
          estos perros no «compensen» fabricando más.
        </p>
      </Callout>
      <Callout kind="concept" title="El caballo: recuentos normales más bajos">
        Los rangos normales varían entre especies: para un caballo, 100 000 plaquetas/µL es normal, mientras que para un perro sería un valor
        bajo. Los terneros y potros, en cambio, suelen tener recuentos por encima del intervalo de los adultos. <Cite id="eclinpath-numero" />
      </Callout>

      <Sec id="escala" />
      <p>Para tener una intuición del tamaño del megacariocito, compáralo a escala con las otras células de la sangre:</p>
      <Diagram title="El gigante de la médula ósea a escala" sub="Todas las células dibujadas con la misma escala (µm). Usa el zoom para ver las pequeñas." tag="Escala">
        <ThromboScale />
      </Diagram>

      <Sec id="micrografias" />
      <p>
        Con los esquemas anteriores en mente, practica el reconocimiento con las figuras originales. Primero la Fig. 12 (esquema del capítulo),
        luego las microfotografías de la Fig. 13 y, por último, la Fig. 3, donde se ve el megacariocito junto al sinusoide.
      </p>
      <Figure
        src="fig12.jpg"
        label="Figura 12"
        maxH={560}
        caption={<>Esquema. Trombopoyesis. UFC-MegE: unidad formadora de colonias megacariocítica-eritroide; EPO: eritropoyetina; TPO: trombopoyetina.</>}
        credit="Autora: VU"
        hotspots={[
          { key: '1', x: 24, y: 10, text: <><b>UFC-MegE</b>: progenitor bipotente (megacariocítico + eritroide).</> },
          { key: 'F', x: 53, y: 9, text: <><b>EPO + TPO</b> actúan sobre la UFC-MegE.</> },
          { key: '2', x: 47, y: 25, text: <><b>Megacarioblasto</b>: núcleo único, arriñonado, citoplasma basófilo.</> },
          { key: '3', x: 58, y: 41, text: <><b>Promegacariocito</b>: núcleo con lóbulos (aquí dos) que parecen núcleos separados; citoplasma azulado que empieza a tener gránulos.</> },
          { key: 'T', x: 67, y: 52, text: <><b>TPO</b>: estimula la maduración a megacariocito.</> },
          { key: '4', x: 77, y: 64, text: <><b>Megacariocito</b>: enorme, núcleo multilobulado, citoplasma eosinofílico granular con borde irregular.</> },
          { key: '5', x: 80, y: 90, text: <><b>Plaquetas</b>: pequeños fragmentos sin núcleo.</> },
        ]}
      />
      <Figure
        src="fig13a.jpg"
        label="Figura 13"
        maxH={560}
        caption={<>Microfotografías. Médula ósea. Frotis. 1: megacarioblasto; flechas: núcleo bilobulado. 2: promegacariocito; 3: megacariocito. Metanol-Giemsa. 100X.</>}
        credit="Autora: VU"
        hotspots={[
          { key: '1', x: 6, y: 13, text: <><b>Megacarioblasto</b> (panel superior izquierdo): las flechas señalan un núcleo que empieza a ser <b>bilobulado</b>, el final de la etapa en que «el núcleo comienza a lobularse».</> },
          { key: '2', x: 72, y: 20, text: <><b>Promegacariocito</b> (panel superior derecho): célula grande, núcleo voluminoso y oscuro, citoplasma azul (aún basófilo).</> },
          { key: '2b', x: 13, y: 60, text: <><b>Promegacariocitos</b> (panel inferior izquierdo, tres células «2»): núcleos grandes y densos; compara su tamaño con el de las células vecinas.</> },
          { key: '3', x: 29, y: 24, text: <><b>Megacariocito</b> (superior izquierdo): citoplasma amplio, pálido y granular, núcleo lobulado, más claro.</> },
          { key: '3b', x: 79, y: 60, text: <><b>Megacariocito</b> (inferior derecho): el ejemplo más claro, con un <b>núcleo multilobulado</b> en racimo, sin nucléolos, y un citoplasma enorme y granular.</> },
        ]}
      />
      <Figure
        src="fig03.jpg"
        label="Figura 3"
        maxH={520}
        caption={<>Esquema. Distribución de línea eritroide, granulopoyética y megacariocítica. Migración celular del compartimento hematopoyético al compartimento vascular. 1: compartimento vascular; 2: compartimento hematopoyético; 3: islote eritroide; 4: granulopoyesis; 5: megacariocito; 6: tejido óseo; flecha: plaquetas.</>}
        credit="Autor: SRHS"
        hotspots={[
          { key: '5', x: 45, y: 40, text: <><b>Megacariocito</b> pegado a la pared (amarilla) del sinusoide: así se ubica el megacariocito maduro, adyacente al endotelio.</> },
          { key: '→', x: 34, y: 49, text: <><b>Plaquetas</b> (flecha): fragmentos ya liberados dentro de la luz del sinusoide.</> },
          { key: '1', x: 50, y: 51, text: <><b>Compartimento vascular</b> (luz del sinusoide).</> },
          { key: '2', x: 58, y: 55, text: <><b>Compartimento hematopoyético</b>, fuera del sinusoide.</> },
        ]}
      />
      <Callout kind="exam" title="Cómo identificar el estadio">
        <ol style={{ margin: 0 }}>
          <li>¿Fragmento pequeño (2–3 µm en humanos), sin núcleo y granular? → plaqueta.</li>
          <li>¿Célula gigante (la más grande del frotis), núcleo multilobulado en racimo, citoplasma rosado granular? → megacariocito.</li>
          <li>¿Grande (~45 µm), núcleo con 2–4 lóbulos que parecen núcleos separados, citoplasma que pierde el azul? → promegacariocito.</li>
          <li>¿15–25 µm, un núcleo arriñonado no lobulado, citoplasma basófilo? → megacarioblasto.</li>
        </ol>
      </Callout>
    </Lesson>
  )
}
