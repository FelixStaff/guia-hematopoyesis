import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { AgingBalance, HemeCatabolism, MembraneSkeleton, RbcMetabolism, RbcShape } from '../../components/diagrams/RedCell'

export default function M15() {
  return (
    <Lesson
      num={15}
      objectives={[
        'Explicar por qué la forma de disco bicóncavo (superficie sobrante respecto de una esfera del mismo volumen) permite deformarse en los capilares y en los cordones del bazo.',
        'Describir los lípidos de la membrana y su asimetría, las proteínas integrales (banda 3, glucoforinas) y el citoesqueleto con sus complejos vertical y horizontal.',
        'Recorrer las cuatro vías metabólicas del eritrocito (Embden-Meyerhof, Luebering-Rapoport, hexosa monofosfato y metahemoglobina reductasa) y qué aporta cada una.',
        'Explicar cómo envejece y muere un eritrocito humano (~120 días): eriptosis, fosfatidilserina, CD47 y macrófagos del bazo y del hígado.',
        'Seguir el hemo desde el macrófago hasta la estercobilina y la urobilina, y el hierro de vuelta a la médula ósea.',
      ]}
      summary={[
        <>Disco bicóncavo de <b>~7,5–8 µm</b> (7,8 µm en los apuntes del curso), ~90 fL y ~130–140 µm²: tiene ~40 % más superficie que una esfera de igual volumen. Esa <b>superficie sobrante</b> le permite deformarse sin estirar la membrana y atravesar capilares de ~5 µm y las hendiduras del bazo.</>,
        <>Membrana: bicapa <b>asimétrica</b> (PS y PE dentro, gracias a la <b>flipasa</b>); proteínas integrales <b>banda 3</b> (intercambio Cl⁻/HCO₃⁻ y anclaje) y <b>glucoforinas A y C</b> (carga negativa); citoesqueleto de <b>espectrina α/β</b> en red hexagonal, unida a la membrana por el complejo <b>vertical</b> (banda 3–anquirina–4.2) y en sus nudos por el <b>horizontal</b> (actina–4.1R–aducina–glucoforina C).</>,
        <>Metabolismo sin mitocondrias: <b>Embden-Meyerhof</b> (glucólisis anaerobia, 2 ATP/glucosa, lactato); <b>Luebering-Rapoport</b> (2,3-BPG, a costa de ATP); <b>hexosa monofosfato</b> (G6PD → NADPH → glutatión reducido); <b>metahemoglobina reductasa</b> (NADH-citocromo b5 reductasa: Fe³⁺ → Fe²⁺).</>,
        <>Vive <b>~120 días</b> (~1 % se renueva cada día). Al envejecer pierde superficie, se vuelve denso y rígido, expone <b>fosfatidilserina</b> (eriptosis) y forma agregados de banda 3; el <b>CD47</b> («no me comas») deja de protegerlo. Los <b>macrófagos</b> del bazo, del hígado y de la MO lo retiran (~90 % extravascular; ~10 % intravascular según el curso).</>,
        <>Hemo → <b>hemo oxigenasa</b> → biliverdina + CO + Fe²⁺ → <b>bilirrubina no conjugada</b> → <b>albúmina</b> → hígado (<b>UGT1A1</b>) → <b>conjugada</b> → bilis → <b>urobilinógeno</b> → <b>estercobilina</b> (heces) / urobilina (orina). El Fe vuelve a la MO por ferroportina → transferrina.</>,
      ]}
    >
      <p>
        El eritrocito humano maduro no tiene núcleo, ni ribosomas, ni mitocondrias: no puede fabricar proteínas nuevas ni reparar las que se
        dañan. Todo lo que necesita para vivir unos cuatro meses lo trae «de fábrica». Este módulo explica cómo lo consigue: una <b>forma</b> y una
        <b> membrana</b> pensadas para deformarse, un <b>metabolismo</b> mínimo pero suficiente y un sistema de <b>retirada</b> que lo recicla cuando
        envejece. La célula que lo produce está en <Link to="/m/eritropoyesis">Eritropoyesis</Link> y su proteína principal, en <Link to="/m/hemoglobina">Hemoglobina</Link>.
      </p>

      <Sec id="forma" />
      <div className="grid-3">
        <div className="card"><h4>Tamaño</h4><p>Disco de <b>7–8 µm</b> de diámetro <Cite id="openstax-rbc" /> (los apuntes del curso dan 7,8 µm), más delgado en el centro que en el borde: por eso se ve la <b>palidez central</b> en el frotis.</p></div>
        <div className="card"><h4>Volumen y superficie</h4><p>~<b>90 fL</b> (el VCM normal es 80–100 fL) y ~<b>130–140 µm²</b> de membrana. <Cite id="li-2021" /></p></div>
        <div className="card"><h4>Para qué sirve la forma</h4><p>Más superficie para el intercambio de gases y distancias de difusión cortas <Cite id="openstax-rbc" />, pero sobre todo <b>deformabilidad</b>.</p></div>
      </div>
      <p style={{ marginTop: 16 }}>
        La clave es geométrica. Una esfera de 90 fL tendría solo ~97 µm² de superficie; el disco bicóncavo tiene ~35–45 % más. Esa <b>membrana
        sobrante</b> permite que el eritrocito cambie de forma <b>sin cambiar de volumen ni estirar la membrana</b> (la bicapa casi no admite
        estiramiento: se rompería). Así atraviesa capilares de ~5 µm (más estrechos que la célula) y, sobre todo, las <b>hendiduras
        interendoteliales del bazo</b>: para volver de los cordones de la pulpa roja a los senos venosos, cada eritrocito debe pasar por aberturas
        estrechas entre las células endoteliales. <Cite id="li-2021" />
      </p>
      <Tex block>{String.raw`V = \tfrac{4}{3}\pi r^3 = 90\ \mu\text{m}^3 \;\Rightarrow\; r \approx 2{,}78\ \mu\text{m},\quad S_{\text{esfera}} = 4\pi r^2 \approx 97\ \mu\text{m}^2 \;<\; S_{\text{eritrocito}} \approx 135\ \mu\text{m}^2`}</Tex>
      <Diagram title="Superficie sobrante y paso por el bazo" sub="Esquema propio. Simula la pérdida de membrana que ocurre con el envejecimiento (vesiculación) y observa cuándo la célula deja de pasar por la hendidura esplénica.">
        <RbcShape />
      </Diagram>
      <Callout kind="extra" title="El bazo como filtro de calidad">
        En bazos humanos perfundidos, los eritrocitos que han perdido más de un <b>18 % de su superficie</b> (la relación superficie/volumen cae más
        de un 27 %) quedan atrapados de forma rápida y completa. <Cite id="safeukui-2012" /> El bazo también «pule» a los reticulocitos: les
        quita membrana sobrante en forma de vesículas hasta que adoptan la forma bicóncava madura. <Cite id="li-2021" />
      </Callout>
      <Callout kind="analogy" title="Analogía: una prueba de restricción geométrica">
        La hendidura es un <b>test de integración</b> que todo eritrocito debe pasar en cada vuelta por el bazo. La condición no es «ser blando» sino
        tener suficiente área para envolver su volumen en la forma que exige la abertura (dos esferas unidas por un cuello): es una
        <b> restricción de desigualdad</b> <Tex>{String.raw`S \geq S_{\min}(V)`}</Tex>. El que falla el test, se descarta.
      </Callout>

      <Sec id="membrana" />
      <p>
        La membrana del eritrocito es una envoltura de <b>colesterol y fosfolípidos</b> anclada, mediante proteínas transmembrana, a una
        <b> red elástica</b> de proteínas del citoesqueleto. <Cite id="mohandas-2008" /> Es la membrana mejor conocida de la biología, porque se puede aislar
        pura (los «fantasmas» de eritrocito).
      </p>
      <h3>Lípidos y asimetría</h3>
      <p>
        Las dos hemicapas no son iguales: la externa tiene sobre todo fosfatidilcolina y esfingomielina, y la interna, fosfatidiletanolamina y
        <b> <T id="fosfatidilserina" /> (PS)</b>. Mantener la PS dentro cuesta energía: una <b>flipasa</b> dependiente de ATP (en el eritrocito humano,
        sobre todo la <b>ATP11C</b>) la devuelve a la cara interna, y una <b>escramblasa</b> activada por Ca²⁺ puede mezclar ambas hemicapas.
        <Cite id="arashiki-2016" also={['foller-lang-2020']} /> La PS en la cara externa es una señal de «cómeme» (ver el envejecimiento).
      </p>
      <h3>Proteínas integrales</h3>
      <ul>
        <li><b><T id="banda-3" /></b> (AE1): la proteína integral más abundante. Intercambia Cl⁻ por HCO₃⁻ (clave para el transporte de CO₂), forma dímeros y tetrámeros, ancla el citoesqueleto y su extremo citoplasmático une hemoglobina y enzimas glucolíticas. <Cite id="mohandas-2008" /></li>
        <li><b><T id="glucoforina">Glucoforinas</T> A y C</b>: sialoglucoproteínas muy glucosiladas. El ácido siálico da a la superficie una <b>carga negativa</b> que hace que los eritrocitos se repelan y no se agreguen. La glucoforina C, además, ancla el complejo de unión. <Cite id="mohandas-2008" /></li>
        <li>Otras: el complejo Rh, los transportadores de glucosa (GLUT1) y de agua (acuaporina 1) y muchos antígenos de grupo sanguíneo (ver <Link to="/m/grupos-sanguineos">Grupos sanguíneos</Link>).</li>
      </ul>
      <h3>Citoesqueleto: una red de muelles</h3>
      <p>
        Bajo la membrana hay una red casi <b>hexagonal</b> de <T id="espectrina" />: heterodímeros α/β que se unen cabeza con cabeza en tetrámeros
        flexibles. Sus extremos convergen en <b>complejos de unión</b> con filamentos cortos de actina. La red se une a la bicapa por dos tipos de
        anclaje: <Cite id="mohandas-2008" />
      </p>
      <div className="grid-2">
        <div className="card"><h4>Complejo vertical (de la anquirina)</h4><p><b>Banda 3 → anquirina → espectrina β</b>, estabilizado por la <b>proteína 4.2</b>. Es perpendicular a la membrana: mantiene la bicapa <b>pegada</b> a la red. Si falla, la membrana se pierde en vesículas y la célula pierde superficie.</p></div>
        <div className="card"><h4>Complejo horizontal (de unión)</h4><p><b>Espectrina–espectrina</b> (tetrámeros) y <b>espectrina–actina–proteína 4.1R</b>, con aducina y tropomodulina, anclado a la <b>glucoforina C</b>. Es paralelo a la membrana: da a la red su <b>resistencia mecánica</b>.</p></div>
      </div>
      <Diagram title="Membrana y citoesqueleto del eritrocito" sub="Esquema propio basado en Mohandas y Gallagher (2008). Cambia de vista para resaltar cada complejo, ver la red desde dentro o estudiar la asimetría de los lípidos.">
        <MembraneSkeleton />
      </Diagram>
      <Callout kind="key" title="Vertical = cohesión; horizontal = resistencia">
        Una forma útil de recordarlo, en una sola línea de correlación: los defectos del complejo <b>vertical</b> (anquirina, espectrina, banda 3,
        4.2) se asocian a la <b>esferocitosis hereditaria</b>, en la que se pierde membrana; los del <b>horizontal</b> (espectrina–espectrina,
        4.1R), a la <b>eliptocitosis hereditaria</b>, en la que la red no recupera la forma. <Cite id="mohandas-2008" />
      </Callout>

      <Sec id="metabolismo" />
      <p>
        Sin mitocondrias, el eritrocito no puede oxidar la glucosa ni los ácidos grasos: su única fuente de ATP es la <b>glucólisis anaerobia</b>.
        Sobre esa vía central se montan tres derivaciones. Los apuntes del curso las llaman por sus nombres clásicos: <Cite id="key-2023" />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Vía</th><th>Qué produce</th><th>Para qué</th></tr></thead>
          <tbody>
            <tr><td><b>Embden-Meyerhof</b> (glucólisis anaerobia)</td><td>2 ATP netos por glucosa; NADH; lactato</td><td>Bombas iónicas (Na⁺/K⁺-ATPasa, Ca²⁺-ATPasa), flipasa, forma de la célula</td></tr>
            <tr><td><b>Luebering-Rapoport</b> (derivación de Rapoport-Luebering)</td><td>2,3-BPG</td><td>Bajar la afinidad de la Hb por el O₂ (más en la hipoxia crónica)</td></tr>
            <tr><td><b>Hexosa monofosfato</b> (vía de las pentosas)</td><td>NADPH (vía G6PD)</td><td>Mantener el <T id="glutation">glutatión</T> reducido (GSH) y eliminar el H₂O₂</td></tr>
            <tr><td><b>Metahemoglobina reductasa</b></td><td>— (usa el NADH glucolítico)</td><td>Reducir el Fe³⁺ de la metahemoglobina a Fe²⁺</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="Las cuatro vías del eritrocito" sub="Esquema propio. Elige una vía para resaltarla, activa el estrés oxidativo o mueve cuánto 1,3-BPG se desvía hacia el 2,3-BPG y mira el balance de ATP.">
        <RbcMetabolism />
      </Diagram>
      <p>
        El balance de la derivación de Luebering-Rapoport se puede escribir: por cada glucosa se gastan 2 ATP (hexocinasa y fosfofructocinasa) y se
        obtienen 2 en la piruvato cinasa y 2 en la fosfoglicerato cinasa, pero solo para las triosas que <i>no</i> se desvían. Si una fracción <Tex>f</Tex> del
        1,3-BPG pasa a 2,3-BPG:
      </p>
      <Tex block>{String.raw`\text{ATP}_{\text{neto}} = -2 + 2 + 2(1-f) = 2\,(1-f)`}</Tex>
      <ul>
        <li><b>Metahemoglobina</b>: el Fe²⁺ del hemo se oxida espontáneamente a Fe³⁺ en una pequeña fracción. La <b>NADH-citocromo b5 reductasa</b> (la «metahemoglobina reductasa» del curso) usa el NADH de la glucólisis para reducir el <b>citocromo b5</b>, que a su vez reduce la metahemoglobina: así se mantiene por debajo del <b>~1 %</b>. Existe una vía alternativa dependiente de NADPH, poco activa en condiciones normales. <Cite id="statpearls-methb" /></li>
        <li><b>Glutatión</b>: el NADPH de la vía de las pentosas regenera el glutatión reducido a partir del oxidado; el GSH protege la hemoglobina y la membrana del daño oxidativo. <Cite id="key-2023" /></li>
      </ul>
      <Callout kind="analogy" title="Analogía: una sola fuente de energía con tres «servicios» enganchados">
        La glucólisis es el bus principal. La vía de las pentosas es un <b>servicio de seguridad</b> (antioxidante) que se activa bajo demanda; la de
        Luebering-Rapoport, un <b>parámetro de configuración</b> del transporte de O₂ que se paga en ATP; y la metahemoglobina reductasa, un
        proceso de <b>mantenimiento</b> que corrige errores (Fe³⁺) con el NADH que la glucólisis produce de todos modos.
      </Callout>

      <Sec id="envejecimiento" />
      <p>
        Un eritrocito humano circula unos <b>120 días</b>. <Cite id="openstax-rbc" also={['deback-2014']} /> Como no puede reparar sus proteínas, envejece
        de forma acumulativa: pierde membrana en vesículas, se deshidrata y se vuelve más denso y rígido, su hemoglobina sufre daño oxidativo
        (hemicromos que se unen a la banda 3) y la banda 3 forma <b>agregados</b> que reconocen anticuerpos naturales. <Cite id="deback-2014" />
      </p>
      <h3>Eriptosis: la «apoptosis» del eritrocito</h3>
      <p>
        La <T id="eriptosis" /> es una muerte celular programada propia del eritrocito: un aumento del Ca²⁺ citosólico activa la escramblasa y expone la
        <b> fosfatidilserina</b>, abre el canal de K⁺ de Gardos (la célula pierde K⁺ y agua y se encoge) y produce vesiculación de la membrana.
        Elimina eritrocitos dañados <b>antes de que se rompan</b> y liberen su hemoglobina. <Cite id="lang-2012" also={['foller-lang-2020']} />
      </p>
      <h3>«Cómeme» frente a «no me comas»</h3>
      <ul>
        <li><b>Señales «cómeme»</b>: PS expuesta (reconocida por receptores de los macrófagos), agregados de banda 3 cubiertos de anticuerpos naturales y complemento, y pérdida de deformabilidad (retención en el bazo). <Cite id="deback-2014" /></li>
        <li><b>Señal «no me comas»</b>: el <T id="cd47" /> del eritrocito se une a <b>SIRPα</b> del macrófago e inhibe la fagocitosis. En ratones, los eritrocitos sin CD47 son eliminados rápidamente por los macrófagos de la pulpa roja. <Cite id="oldenborg-2000" /> Con la edad, el CD47 puede incluso cambiar de conformación y pasar a favorecer la fagocitosis. <Cite id="deback-2014" /></li>
      </ul>
      <Diagram title="Envejecimiento: el balance de señales" sub="Esquema propio e ilustrativo: mueve la edad y observa cómo se inclina la decisión del macrófago.">
        <AgingBalance />
      </Diagram>
      <Callout kind="analogy" title="Para matemáticos: la ley de Little">
        <p>
          En estado estacionario, el número de eritrocitos circulantes es <Tex>{String.raw`L = \lambda\,W`}</Tex> (ley de Little): producción diaria por
          tiempo de permanencia. Con <Tex>{String.raw`\lambda \approx 2\times 10^{11}`}</Tex> células/día y <Tex>{String.raw`W \approx 120`}</Tex> días,
          <Tex>{String.raw`L \approx 2{,}4\times 10^{13}`}</Tex> eritrocitos, que coincide con ~5 millones/µL × ~5 L de sangre.
        </p>
        <p style={{ marginBottom: 0 }}>
          Y si todos vivieran exactamente 120 días, cada día moriría <Tex>{String.raw`1/120 \approx 0{,}8\,\%`}</Tex> de la población: el «~1 % al día» de los
          apuntes del curso. La retirada no es aleatoria (no es un decaimiento exponencial) sino por edad: es una cola FIFO.
        </p>
      </Callout>
      <Callout kind="concept" title="¿Dónde y cómo se destruyen? (cifras del curso)">
        Los apuntes del curso indican que ~<b>90 %</b> de los eritrocitos se destruye por vía <b>extravascular</b>, dentro de los macrófagos del bazo, el
        hígado y la médula ósea <Cite id="openstax-rbc" />, y ~<b>10 %</b> por vía <b>intravascular</b>, con liberación de poca hemoglobina al plasma.
        Esa hemoglobina libre se une a la <b>haptoglobina</b> y el complejo lo captan los macrófagos a través del receptor CD163. <Cite id="deback-2014" />
      </Callout>

      <Sec id="bilirrubina" />
      <p>
        Dentro del macrófago, la hemoglobina se separa en <b>globina</b> (que se degrada a aminoácidos reutilizables) y <b>hemo</b>. El hemo no se
        recicla entero: se abre su anillo, se recupera el hierro y el resto se elimina como pigmento biliar. <Cite id="statpearls-bili" also={['openstax-rbc']} />
      </p>
      <Diagram title="Del eritrocito viejo a la estercobilina" sub="Esquema propio. Recorre los pasos: dónde ocurre cada uno, qué pigmento se forma y a dónde va el hierro.">
        <HemeCatabolism />
      </Diagram>
      <ol>
        <li><b>Hemo oxigenasa</b> (paso limitante): abre el anillo de porfirina con O₂ y NADPH y libera <b>biliverdina</b> (verde), <b>CO</b> y <b>Fe²⁺</b>. <Cite id="statpearls-bili" /></li>
        <li><b>Biliverdina reductasa</b>: biliverdina → <T id="bilirrubina" /> <b>no conjugada</b> (indirecta), liposoluble. <Cite id="statpearls-bili" /></li>
        <li>En el plasma viaja unida a la <b>albúmina</b>.</li>
        <li>En el hepatocito, la <b>UGT1A1</b> la conjuga con ácido glucurónico → <b>bilirrubina conjugada</b> (directa), hidrosoluble, que se secreta a la bilis. <Cite id="statpearls-bili" /></li>
        <li>En el colon, las bacterias la convierten en <b>urobilinógeno</b>; la mayor parte se elimina como <b>estercobilina</b> (color de las heces) y una fracción reabsorbida se elimina por la orina como <b>urobilina</b>. <Cite id="statpearls-bili" also={['openstax-rbc']} /></li>
      </ol>
      <p>
        El adulto produce unos <b>4 mg de bilirrubina por kg al día</b>, en su mayoría del recambio de eritrocitos. <Cite id="statpearls-bili" />
      </p>
      <h3>El hierro vuelve a la médula</h3>
      <p>
        El hierro liberado sale del macrófago por la <b>ferroportina</b>, viaja unido a la <b>transferrina</b> hasta los eritroblastos de la médula ósea o se
        almacena como ferritina o hemosiderina. <Cite id="openstax-rbc" /> Los macrófagos de la pulpa roja del bazo son los principales responsables de
        devolver a la médula el hierro de los eritrocitos viejos <Cite id="deback-2014" />: la eritropoyesis de cada día se alimenta sobre todo de
        hierro reciclado, no del de la dieta. La regulación (hepcidina) está en <Link to="/m/hierro-b12-folato">Hierro, vitamina B12 y ácido fólico</Link>.
      </p>
      <Callout kind="analogy" title="Analogía: un recolector de basura con reciclaje">
        El bazo y el hígado son el <i>garbage collector</i> del sistema: detectan los objetos «marcados» (PS, banda 3 agregada, sin CD47 efectivo), los
        retiran y <b>reciclan los recursos caros</b> (hierro y aminoácidos), mientras que el «residuo» que no merece la pena reciclar (el anillo de
        porfirina) se exporta por la bilis.
      </Callout>
    </Lesson>
  )
}
