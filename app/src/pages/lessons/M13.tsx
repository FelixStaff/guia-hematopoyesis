import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { GlobinSwitch, HbStructure, HemePipeline, O2Modulators } from '../../components/diagrams/Hemoglobin'
import { O2Curve } from '../../components/diagrams/Prenatal'

export default function M13() {
  return (
    <Lesson
      num={13}
      objectives={[
        'Describir la estructura de la hemoglobina adulta (α₂β₂), el grupo hemo y el papel de las histidinas proximal y distal.',
        'Recorrer los 8 pasos de la síntesis del hemo con su compartimento y explicar cómo el hierro y la vitamina B6 controlan el primero (ALAS2).',
        'Situar los genes de globina en los cromosomas 16 y 11, explicar el LCR y el cambio ε → γ → β, y nombrar los represores de la γ (BCL11A y LRF).',
        'Nombrar las hemoglobinas de cada etapa (Gower 1 y 2, Portland, HbF, HbA, HbA₂) con su composición y sus proporciones en el adulto.',
        'Explicar la cooperatividad con los estados T y R, la ecuación de Hill (n ≈ 2,7–2,8; P₅₀ ≈ 26–27 mmHg) y los modelos concertado y secuencial.',
        'Predecir hacia dónde desplazan la curva el pH (efecto Bohr), el 2,3-BPG, la temperatura y el CO₂, y por qué la HbF une menos 2,3-BPG.',
      ]}
      summary={[
        <>La <b>HbA</b> es un tetrámero <b>α₂β₂</b>; cada cadena lleva un <b>hemo</b> (protoporfirina IX + <b>Fe²⁺</b>). El Fe se une a la <b>His F8 proximal</b>; el O₂ ocupa el sexto ligando, junto a la <b>His E7 distal</b>. Cada eritrocito contiene del orden de 270–300 millones de moléculas.</>,
        <><b>Hemo</b>: 8 enzimas, <b>mitocondria → citosol → mitocondria</b>. Empieza con glicina + succinil-CoA (<b>ALAS2</b>, cofactor <b>vitamina B6</b>, paso limitante, con un <b>IRE</b> que la frena si falta hierro) y termina con la <b>ferroquelatasa</b>, que inserta el Fe²⁺. El hemo libera la traducción de las globinas (HRI).</>,
        <>Genes: <b>cromosoma 16</b> (ζ, α2, α1) y <b>cromosoma 11</b> (ε, Gγ, Aγ, δ, β), en el orden en que se expresan, bajo el control de un <b>LCR</b> que forma bucles con el promotor activo. <b>BCL11A</b> y <b>LRF/ZBTB7A</b> silencian la γ en el adulto.</>,
        <>Etapas: <b>Gower 1 (ζ₂ε₂), Gower 2 (α₂ε₂), Portland (ζ₂γ₂)</b> → <b>HbF (α₂γ₂)</b> → <b>HbA (α₂β₂)</b>. Adulto: HbA ~95–98 %, HbA₂ (α₂δ₂) ~2–3,5 %, HbF ≲ 1–2 %. La HbF baja sobre todo en los primeros 6 meses de vida.</>,
        <><b>Cooperatividad</b>: el paso T → R hace sigmoidea la curva. Hill: <Tex>{String.raw`S = p^n/(P_{50}^n + p^n)`}</Tex>, con n ≈ 2,7–2,8 y P₅₀ ≈ 26–27 mmHg. Es una logística en <Tex>{String.raw`\ln p`}</Tex>; su pendiente máxima está hacia los 20 mmHg y la descarga es <Tex>{String.raw`S(p_a) - S(p_v)`}</Tex>.</>,
        <><b>Derecha</b> (menos afinidad, más descarga): ↓ pH y ↑ CO₂ (<b>Bohr</b>), ↑ <b>2,3-BPG</b>, ↑ <b>temperatura</b>. La <b>HbF</b> une poco 2,3-BPG (Ser143 en la γ) → más afinidad. El CO₂ viaja sobre todo como bicarbonato y en parte como <b>carbaminohemoglobina</b>; la Hb también transporta NO.</>,
      ]}
    >
      <p>
        La eritropoyesis existe para fabricar un solo producto: la <T id="hemoglobina" />. Un eritrocito maduro es, en la práctica, una bolsa de
        membrana llena de esta proteína. En este módulo verás <b>cómo está hecha</b>, <b>cómo se fabrican sus dos partes</b> (el hemo y las globinas),
        <b> por qué cambia de forma a lo largo de la vida</b> y <b>cómo carga y descarga el O₂</b>. La parte celular (el eritroblasto que la produce)
        está en <Link to="/m/eritropoyesis">Eritropoyesis</Link> y el hierro que necesita, en <Link to="/m/hierro-b12-folato">Hierro, vitamina B12 y ácido fólico</Link>.
      </p>

      <Sec id="estructura" />
      <p>
        La hemoglobina adulta (<b>HbA</b>) es un <b>tetrámero</b>: dos cadenas <b>α</b> (141 aminoácidos) y dos <b>β</b> (146), organizadas como
        dos dímeros αβ. Cada cadena de <T id="globina" /> se pliega como la mioglobina (ocho hélices, de la A a la H) y envuelve un
        grupo <T id="hemo" />: un anillo de <T id="protoporfirina">protoporfirina IX</T> con un ion <b>ferroso (Fe²⁺)</b> en el centro. Así, cada
        molécula transporta hasta <b>cuatro O₂</b>. <Cite id="statpearls-hbsint" also={['jakubowski-o2']} />
      </p>
      <div className="grid-3">
        <div className="card"><h4>Fe²⁺ y sus 6 enlaces</h4><p>Cuatro con los nitrógenos de la porfirina, el quinto con la <b>His F8 (proximal)</b> y el sexto, libre, para el O₂. <Cite id="jakubowski-o2" /></p></div>
        <div className="card"><h4>His E7 (distal)</h4><p>Está al otro lado del hemo, demasiado lejos para unirse al Fe: forma un puente de hidrógeno con el O₂ unido y estabiliza el complejo. <Cite id="jakubowski-o2" /></p></div>
        <div className="card"><h4>Solo Fe²⁺ sirve</h4><p>Si el hierro se oxida a Fe³⁺ (<T id="metahemoglobina" />) ya no une O₂. El eritrocito tiene una enzima para revertirlo: ver <Link to="/m/fisiologia-eritrocito">Fisiología del eritrocito</Link>.</p></div>
      </div>
      <h3>Dos conformaciones: T y R</h3>
      <p>
        La desoxihemoglobina adopta el estado <b>T</b> (<i>tense</i>, tenso), estabilizado por puentes salinos entre subunidades y de <b>baja afinidad</b>; la
        oxihemoglobina, el estado <b>R</b> (<i>relaxed</i>, relajado), de <b>alta afinidad</b>. En la desoxi-Hb el Fe²⁺ queda un poco por encima del
        plano del hemo; al unirse el O₂ entra en el plano, «tira» de la His F8 y de toda la hélice F, y ese movimiento se propaga a las interfaces entre
        dímeros: el dímero α₂β₂ gira respecto del α₁β₁ y la cavidad central entre las cadenas β se estrecha. <Cite id="jakubowski-o2" />
      </p>
      <Diagram title="La hemoglobina por dentro: tetrámero, hemo y cambio T → R" sub="Esquema propio. Añade O₂ uno a uno y observa el Fe, la His F8 y la cavidad central donde se aloja el 2,3-BPG.">
        <HbStructure />
      </Diagram>
      <Callout kind="analogy" title="Analogía: una máquina de estados con histéresis">
        El tetrámero se comporta como una <b>máquina de dos estados</b> (T, R) cuyas probabilidades dependen de cuántos sitios están ocupados.
        Cada O₂ unido inclina el equilibrio hacia R, y en R los sitios libres tienen más afinidad: es una <b>realimentación positiva</b>. Por eso la
        respuesta no es lineal sino un «interruptor» suave, como un comparador con umbral.
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dicen que cada eritrocito contiene <b>~280 millones</b> de moléculas de hemoglobina; OpenStax da <b>~300 millones</b>. <Cite id="openstax-hb" /> Son
        la misma estimación redondeada de forma distinta (depende de la HCM que se tome). En el examen, usa la cifra del curso.
      </Callout>

      <Sec id="hemo" />
      <p>
        El hemo se fabrica sobre todo en dos tejidos: los <b>eritroblastos</b> (para la hemoglobina) y el <b>hígado</b> (para los citocromos). <Cite id="statpearls-hemo" /> La
        ruta tiene <b>ocho enzimas</b>: la primera y las tres últimas trabajan en la <b>mitocondria</b> y las cuatro intermedias en el <b>citosol</b>, así que
        el sustrato sale de la mitocondria y vuelve a entrar. <Cite id="fujiwara-2015" also={['statpearls-hbsint']} />
      </p>
      <Diagram title="Síntesis del hemo: un pipeline que sale de la mitocondria y vuelve" sub="Esquema propio basado en Fujiwara y Harigae (2015). Haz clic en cada enzima; cambia el hierro o la vitamina B6 para ver dónde se frena la línea.">
        <HemePipeline />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Paso</th><th>Enzima</th><th>Reacción</th><th>Dónde</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><T id="alas2">ALAS2</T> (ALA sintasa eritroide)</td><td>glicina + succinil-CoA → ácido δ-aminolevulínico (ALA)</td><td>mitocondria (matriz)</td></tr>
            <tr><td>2</td><td>ALA deshidratasa</td><td>2 ALA → porfobilinógeno (PBG)</td><td>citosol</td></tr>
            <tr><td>3</td><td>Hidroximetilbilano sintasa</td><td>4 PBG → hidroximetilbilano</td><td>citosol</td></tr>
            <tr><td>4</td><td>Uroporfirinógeno III sintasa</td><td>→ uroporfirinógeno III</td><td>citosol</td></tr>
            <tr><td>5</td><td>Uroporfirinógeno descarboxilasa</td><td>→ coproporfirinógeno III</td><td>citosol</td></tr>
            <tr><td>6</td><td>Coproporfirinógeno oxidasa</td><td>→ protoporfirinógeno IX</td><td>mitocondria (espacio intermembrana)</td></tr>
            <tr><td>7</td><td>Protoporfirinógeno oxidasa</td><td>→ protoporfirina IX</td><td>mitocondria (membrana interna)</td></tr>
            <tr><td>8</td><td><T id="ferroquelatasa" /></td><td>protoporfirina IX + Fe²⁺ → hemo</td><td>mitocondria (matriz)</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">Enzimas y compartimentos según Fujiwara y Harigae (2015). <Cite id="fujiwara-2015" /></p>
      <h3>El primer paso manda: ALAS2</h3>
      <ul>
        <li><b>Cofactor</b>: el piridoxal 5′-fosfato, forma activa de la <b>vitamina B6</b>. <Cite id="fujiwara-2015" /></li>
        <li><b>Dos isoformas</b>: ALAS1, de todos los tejidos, reprimida por el propio hemo (retroalimentación clásica); y ALAS2, <b>exclusiva de los eritroblastos</b>, que se induce con fuerza al final de la diferenciación (su promotor tiene sitios para GATA-1). <Cite id="fujiwara-2015" /></li>
        <li><b>Control por el hierro</b>: el ARNm de ALAS2 tiene un <b>elemento de respuesta al hierro (IRE)</b> en su extremo 5′. Si falta hierro, las proteínas reguladoras del hierro (IRP) se unen al IRE y bloquean la traducción; con hierro suficiente, las IRP se sueltan y ALAS2 se traduce. <Cite id="fujiwara-2015" /> El sistema IRP/IRE completo se explica en <Link to="/m/hierro-b12-folato">Hierro, vitamina B12 y ácido fólico</Link>.</li>
        <li><b>El final</b>: el Fe²⁺ llega a la mitocondria por la <b>mitoferrina 1</b> y la ferroquelatasa lo inserta en la protoporfirina IX. <Cite id="fujiwara-2015" /></li>
      </ul>
      <Callout kind="analogy" title="Analogía: un pipeline con control de admisión y contrapresión">
        <p>
          El IRE de ALAS2 funciona como un <b>control de admisión</b> en la primera etapa: no tiene sentido fabricar protoporfirina si no habrá
          hierro para el último paso (acumularla sería tóxico). Es una puerta lógica: <code>traducir(ALAS2) = hierro_suficiente AND GATA1_activo</code>.
        </p>
        <p style={{ marginBottom: 0 }}>
          Al otro lado, la cinasa <b>HRI</b> actúa como <b>contrapresión</b> (<i>backpressure</i>): si falta hemo, fosforila eIF2α y frena la
          traducción de las globinas; cuando el hemo abunda, HRI se inactiva y las globinas se traducen. <Cite id="fujiwara-2015" /> Así las dos
          líneas de producción (hemo y globina) avanzan acopladas y no quedan globinas «sin hemo».
        </p>
      </Callout>
      <Callout kind="concept" title="Globina en el citosol, hemo entre dos compartimentos">
        Tal como lo resumen los apuntes del curso: la <b>globina</b> se traduce en los ribosomas del citosol del eritroblasto (por eso es tan basófilo
        al principio) y el <b>hemo</b> se fabrica entre la mitocondria y el citosol. Por eso el reticulocito, que aún conserva ribosomas y algunas
        mitocondrias, todavía fabrica un poco de hemoglobina.
      </Callout>

      <Sec id="globinas" />
      <p>
        Los genes de las cadenas «tipo α» y «tipo β» están en <b>cromosomas distintos</b>: <b>16</b> y <b>11</b>, respectivamente. <Cite id="statpearls-hbsint" also={['hardison-2025']} /> En
        cada locus los genes están ordenados de 5′ a 3′ en el <b>mismo orden en que se expresan durante el desarrollo</b>:
      </p>
      <div className="grid-2">
        <div className="card"><h4>Locus α (cromosoma 16)</h4><p><span className="mono">LCR · ζ · α2 · α1</span>. ζ en el embrión; α desde el periodo fetal y toda la vida. Hay <b>dos genes α</b> por cromosoma: cuatro copias por célula.</p></div>
        <div className="card"><h4>Locus β (cromosoma 11)</h4><p><span className="mono">LCR · ε · Gγ · Aγ · δ · β</span>. ε en el embrión, las dos γ (Gγ y Aγ, que difieren en un aminoácido) en el feto, y β (más un poco de δ) en el adulto.</p></div>
      </div>
      <h3>El LCR: un potenciador para varios genes</h3>
      <p>
        A varios miles de bases de los genes, cada locus tiene una <b>región de control del locus (LCR)</b>: un conjunto de sitios
        hipersensibles a la DNasa (HS1–HS5 en el locus β) donde se unen los factores eritroides GATA-1, TAL1, KLF1 y NFE2. El LCR es un
        potenciador muy fuerte y, según el modelo más aceptado, actúa formando un <b>bucle de cromatina</b> que lo pone en contacto con el promotor
        del gen que toca expresar: con la γ en los eritroblastos fetales y con la β y la δ en los adultos. <Cite id="hardison-2025" />
      </p>
      <h3>Los represores de la γ: BCL11A y LRF</h3>
      <ul>
        <li><b><T id="bcl11a" /></b>: factor de transcripción que se une al LCR y al promotor de los genes γ (motivo TGACCA) y, con el complejo correpresor NuRD, impide que se activen. KLF1 activa a BCL11A. <Cite id="hardison-2025" /></li>
        <li><b>LRF (ZBTB7A)</b>: segundo represor, que se une hacia la posición −200 del promotor de la γ y mantiene la cromatina compacta. Actúa de forma <b>independiente</b> de BCL11A: si se elimina cualquiera de los dos, la γ se reactiva en células adultas. <Cite id="masuda-2016" also={['hardison-2025']} /></li>
      </ul>
      <p className="small">
        Esta biología explica por qué reactivar la HbF es una estrategia terapéutica en las enfermedades de la β-globina (una línea basta aquí). <Cite id="sankaran-orkin-2013" />
      </p>

      <Sec id="cambio" />
      <p>
        El <b>cambio de hemoglobinas</b> sigue a las oleadas de eritropoyesis (ver <Link to="/m/hematopoyesis-prenatal">Hematopoyesis prenatal</Link>): la eritropoyesis
        <b> primitiva</b> del saco vitelino fabrica hemoglobinas embrionarias, y la <b>definitiva</b> (hígado fetal y luego médula ósea) fabrica HbF y,
        hacia el nacimiento, HbA. <Cite id="hardison-2025" /> Mueve el cursor del tiempo:
      </p>
      <Diagram title="Del ζ y el ε a la β: expresión de cada globina y hemoglobinas resultantes" sub="Esquema propio (curvas aproximadas). Arriba, la fracción de cada cadena; abajo, los dos loci con su LCR. Activa el «experimento» para ver qué pasaría sin los represores de la γ.">
        <GlobinSwitch />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Hemoglobina</th><th>Cadenas</th><th>Etapa</th><th>En el adulto sano</th></tr></thead>
          <tbody>
            <tr><td>Gower 1</td><td>ζ₂ε₂</td><td>embrionaria (saco vitelino)</td><td>—</td></tr>
            <tr><td>Gower 2</td><td>α₂ε₂</td><td>embrionaria</td><td>—</td></tr>
            <tr><td>Portland</td><td>ζ₂γ₂</td><td>embrionaria</td><td>—</td></tr>
            <tr><td><b>HbF</b></td><td>α₂γ₂</td><td>fetal (dominante desde ~la semana 10 hasta el nacimiento)</td><td>≲ 1–2 %</td></tr>
            <tr><td><b>HbA</b></td><td>α₂β₂</td><td>adulta (sube desde el final del embarazo)</td><td>~95–98 %</td></tr>
            <tr><td>HbA₂</td><td>α₂δ₂</td><td>adulta (minoritaria: el gen δ se expresa poco)</td><td>~2–3,5 %</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Composición de las hemoglobinas embrionarias y proporciones del adulto según LibreTexts y StatPearls. <Cite id="libretexts-hbnormal" also={['statpearls-hbsint']} /> Los
        umbrales exactos de HbF y HbA₂ varían entre laboratorios.
      </p>
      <Callout kind="key" title="Dos cambios, no uno">
        Hay un <b>cambio embrionario → fetal</b> (ζ → α y ε → γ, hacia las semanas 6–10, al pasar de la eritropoyesis primitiva a la definitiva) y
        un <b>cambio fetal → adulto</b> (γ → β, alrededor del nacimiento). El segundo ocurre <i>dentro</i> del mismo linaje definitivo: cambia qué gen
        lee la célula, no qué célula hay. <Cite id="hardison-2025" also={['sankaran-orkin-2013']} />
      </Callout>
      <Callout kind="analogy">
        Piensa en el LCR como un <b>enrutador</b> con una sola salida activa y en BCL11A/LRF como <b>reglas de bloqueo</b> sobre la ruta hacia la γ. En el
        feto la regla está desactivada y el LCR enruta hacia la γ; después del nacimiento la regla se activa y el tráfico pasa a la β. Quitar la regla
        (el «experimento» del diagrama) devuelve tráfico a la γ.
      </Callout>

      <Sec id="oxigeno" />
      <p>
        Si la hemoglobina tuviera un solo sitio (como la mioglobina), su curva de saturación sería una <b>hipérbola</b>. La de la hemoglobina es
        <b> sigmoidea</b>: la unión de un O₂ aumenta la afinidad de los sitios restantes (<T id="cooperatividad" />). <Cite id="statpearls-bohr" also={['jakubowski-o2']} /> El
        modelo empírico más usado es la <b>ecuación de Hill</b>:
      </p>
      <Tex block>{String.raw`S(p) = \frac{p^{\,n}}{P_{50}^{\,n} + p^{\,n}} \qquad\Longleftrightarrow\qquad \ln\frac{S}{1-S} = n\,\ln p \;-\; n\,\ln P_{50}`}</Tex>
      <ul>
        <li><Tex>S</Tex>: fracción de sitios ocupados; <Tex>p</Tex>: pO₂ (<T id="po2" />).</li>
        <li><Tex>{'P_{50}'}</Tex> (<T id="p50" />): pO₂ con la mitad de los sitios ocupados. En el adulto, <b>≈ 26–27 mmHg</b> a pH 7,4 y 37 °C. <Cite id="statpearls-o2" /></li>
        <li><Tex>n</Tex>, coeficiente de Hill: <b>≈ 2,7–2,8</b> para la HbA. Mide la cooperatividad (1 = ninguna; 4 = máximo teórico para cuatro sitios). <Cite id="jakubowski-o2" /></li>
      </ul>
      <p>
        <b>Más afinidad = <Tex>{'P_{50}'}</Tex> menor = curva desplazada a la izquierda.</b> Es lo que distingue a las hemoglobinas
        prenatales de la materna: la HbF tiene una P₅₀ de ~19 mmHg frente a ~27 de la HbA, así que a la pO₂ baja de la placenta se carga
        más que la sangre materna y el O₂ pasa hacia el feto (la causa molecular, el 2,3-BPG, está en la sección siguiente). <Cite id="statpearls-co2" />
      </p>
      <Diagram title="Madre frente a feto: Hb embrionaria, fetal y adulta en el mismo gráfico" sub="Esquema propio. Desliza la pO₂ y compara cuánto O₂ carga cada hemoglobina en la placenta (~20–40 mmHg) y en el pulmón. Aquí cambia la hemoglobina; en el diagrama de la sección siguiente cambian los moduladores." tag="Interactivo">
        <O2Curve />
      </Diagram>
      <Callout kind="veterinaria" title="En veterinaria: el botón «Vaca»">
        El botón «Vaca» del diagrama usa P₅₀ medidas en vacas gestantes: 24,8 mmHg en la sangre fetal frente a 35,5 mmHg en la materna
        (Comline y Silver, 1974) <Cite id="comline1974" />. En los rumiantes la diferencia se debe a una Hb fetal propia, porque el 2,3-DPG casi no modifica su
        afinidad; en la yegua y la cerda depende sobre todo de un 2,3-DPG más bajo en el eritrocito fetal. El detalle por especie, con sus
        fuentes, está en <Link to="/m/hematopoyesis-prenatal#hemoglobinas">Hematopoyesis prenatal</Link>.
      </Callout>
      <Callout kind="analogy" title="Para matemáticos: es una regresión logística en ln p">
        <p>
          Con <Tex>{String.raw`u = \ln p`}</Tex>, la ecuación de Hill es exactamente <Tex>{String.raw`S = \sigma\big(n\,(u - \ln P_{50})\big)`}</Tex>, con
          <Tex>{String.raw`\sigma(z) = 1/(1+e^{-z})`}</Tex>. El coeficiente <Tex>n</Tex> es la pendiente y <Tex>{String.raw`\ln P_{50}`}</Tex>, el umbral.
          Los moduladores (pH, 2,3-BPG, temperatura) solo <b>trasladan el umbral</b>: cambian <Tex>{'P_{50}'}</Tex> sin cambiar mucho <Tex>n</Tex>.
          Lo mismo separa la HbF de la HbA: un umbral más bajo (como bajar el sesgo de una neurona logística). Como la placenta cae en la
          parte empinada, esa pequeña diferencia de <Tex>{'P_{50}'}</Tex> da una gran diferencia de saturación, y ese gradiente mueve el O₂ de la madre al feto.
        </p>
        <p>
          La <b>sensibilidad</b> es la derivada <Tex>{String.raw`\frac{dS}{dp} = \frac{n}{p}\,S\,(1-S)`}</Tex>, cuyo máximo está en
          <Tex>{String.raw`p^{*} = P_{50}\left(\frac{n-1}{n+1}\right)^{1/n} \approx 0{,}75\,P_{50} \approx 20\ \text{mmHg}`}</Tex>. La zona empinada abarca
          aproximadamente 10–40 mmHg, justo el rango de la sangre venosa en reposo (~40 mmHg) y del músculo en ejercicio: ahí, una pequeña bajada de pO₂
          libera mucho O₂. En cambio, cerca de 100 mmHg (pulmón) la curva es plana: aunque la pO₂ alveolar baje un poco, la carga casi no cambia.
        </p>
        <p style={{ marginBottom: 0 }}>
          El O₂ entregado a un tejido es una <b>diferencia entre dos puntos de la curva</b>: <Tex>{String.raw`\Delta S = S(p_{\text{arterial}}) - S(p_{\text{tejido}})`}</Tex>.
          Con n ≈ 2,7 y P₅₀ ≈ 26,8 mmHg, <Tex>{String.raw`S(100) \approx 0{,}97`}</Tex> y <Tex>{String.raw`S(40) \approx 0{,}75`}</Tex>: en reposo se descarga
          ~¼ del O₂. Desplazar la curva a la derecha <i>en el tejido</i> aumenta <Tex>{String.raw`\Delta S`}</Tex> sin apenas afectar a la carga pulmonar.
        </p>
      </Callout>
      <h3>Dos modelos de la cooperatividad (muy breve)</h3>
      <div className="grid-2">
        <div className="card"><h4>Concertado (MWC, Monod-Wyman-Changeux)</h4><p>Las cuatro subunidades cambian <b>a la vez</b>: el tetrámero está entero en T o entero en R. El O₂ se une mejor a R y, al ir ocupándose sitios, desplaza el equilibrio T ⇄ R hacia R.</p></div>
        <div className="card"><h4>Secuencial (KNF, Koshland-Némethy-Filmer)</h4><p>Cada subunidad cambia <b>al unir su O₂</b> e influye en sus vecinas, así que existen tetrámeros mixtos. Surgió porque parecía poco realista que todas cambiaran a la vez.</p></div>
      </div>
      <p className="small">Los datos se ajustan mejor al modelo concertado, aunque el comportamiento real tiene rasgos de ambos. <Cite id="jakubowski-o2" /></p>

      <Sec id="moduladores" />
      <p>
        La afinidad no es fija: el entorno del eritrocito desplaza la curva. <b>A la derecha</b> (P₅₀ mayor, menos afinidad, más descarga) la llevan el
        aumento de CO₂, la acidez, el aumento de 2,3-BPG y el aumento de temperatura; <b>a la izquierda</b>, lo contrario. Todos son señales de un
        tejido que trabaja. <Cite id="statpearls-co2" also={['statpearls-bohr']} />
      </p>
      <div className="grid-2">
        <div className="card">
          <h4><T id="efecto-bohr">Efecto Bohr</T> (H⁺ y CO₂)</h4>
          <p>Los protones se unen a grupos de la Hb (en especial la His146 de la β, que forma un puente salino con el Asp94) y estabilizan el estado T. Más CO₂ o menos pH → menos afinidad → más descarga en los tejidos; en el pulmón ocurre lo contrario. <Cite id="jakubowski-o2" also={['statpearls-bohr']} /></p>
        </div>
        <div className="card">
          <h4><T id="bpg">2,3-BPG</T></h4>
          <p>Lo fabrica el propio eritrocito (vía de Luebering-Rapoport). Una molécula se aloja en la <b>cavidad central</b> de la desoxi-Hb, entre las cadenas β (Lys82, His2 y His143), y estabiliza T; al oxigenarse la cavidad se cierra y lo expulsa. Sube en la hipoxia crónica (por ejemplo, en la altitud). <Cite id="jakubowski-o2" also={['statpearls-o2']} /></p>
        </div>
        <div className="card">
          <h4>Temperatura</h4>
          <p>El calor (músculo activo, fiebre) desplaza la curva a la derecha; el frío, a la izquierda. <Cite id="statpearls-co2" /></p>
        </div>
        <div className="card">
          <h4>CO₂ y <T id="carbaminohemoglobina" /></h4>
          <p>El CO₂ viaja sobre todo como <b>bicarbonato</b> (la anhidrasa carbónica del eritrocito lo forma y la banda 3 lo intercambia por Cl⁻). Una parte se une directamente a los extremos amino de las globinas como <b>carbamato</b>, que también estabiliza T. <Cite id="statpearls-co2" also={['jakubowski-o2']} /></p>
        </div>
      </div>
      <Diagram title="Curva de disociación con todos sus moduladores" sub="Esquema propio. Mueve los deslizadores (o usa los escenarios) y compara la curva actual (roja) con la de referencia (gris discontinua). ΔS es el O₂ que se descarga entre el pulmón (100 mmHg) y el tejido.">
        <O2Modulators />
      </Diagram>
      <Callout kind="concept" title="Por qué la HbF une menos 2,3-BPG">
        En la cadena γ, la <b>His143</b> de la β está sustituida por una <b>serina</b>, sin carga positiva: el bolsillo del 2,3-BPG (cargado
        negativamente) pierde un punto de anclaje. <Cite id="ucsb-hbf" /> Con menos 2,3-BPG unido, la HbF queda más en R: tiene <b>más afinidad</b> (P₅₀
        ~19 mmHg frente a ~27 de la HbA) y puede tomar O₂ de la sangre materna en la placenta. <Cite id="statpearls-co2" /> Su consecuencia en la
        placenta es la que viste en el diagrama «Madre frente a feto» de la sección anterior; aquí puedes activar el botón «HbF» para
        moverla con los moduladores. Cuándo se fabrica cada hemoglobina está en{' '}
        <Link to="/m/hematopoyesis-prenatal#hemoglobinas">Hematopoyesis prenatal</Link>.
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente (CO₂)">
        Los apuntes del curso dicen que la hemoglobina transporta <b>~23 %</b> del CO₂, y OpenStax da <b>23–24 %</b> como carbaminohemoglobina. <Cite id="openstax-hb" /> Otros
        textos presentan la carbaminohemoglobina como una fracción pequeña del CO₂ total y destacan el bicarbonato como forma mayoritaria. <Cite id="statpearls-co2" /> La
        diferencia depende de si se mide el contenido total de CO₂ de la sangre o la parte que se intercambia entre arterias y venas. Para el examen,
        recuerda: <b>bicarbonato (mayoría) &gt; carbaminohemoglobina (~23 %, según el curso) &gt; CO₂ disuelto</b>.
      </Callout>
      <Callout kind="ampliacion" title="La hemoglobina también transporta óxido nítrico (NO)">
        Además de O₂ y CO₂, la hemoglobina participa en el transporte del <b>NO</b>, un vasodilatador. El modelo más estudiado es la
        <b> S-nitrosilación de la cisteína 93 de la cadena β</b>: el NO se carga en el estado R (en el pulmón) y se libera al pasar a T en los tejidos
        hipóxicos, donde dilata los vasos y aumenta el flujo justo donde falta O₂. <Cite id="premont-2020" /> El modelo tiene detractores y sigue en
        debate, pero explica la idea del curso de que la hemoglobina «regula el flujo sanguíneo al unirse al NO».
      </Callout>
      <Callout kind="exam" title="Resumen para el examen: hacia dónde se mueve la curva">
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Cambio</th><th>Curva</th><th>P₅₀</th><th>Afinidad</th><th>Dónde ocurre</th></tr></thead>
            <tbody>
              <tr><td>↓ pH, ↑ CO₂, ↑ 2,3-BPG, ↑ temperatura</td><td>derecha</td><td>↑</td><td>↓ (más descarga)</td><td>tejido activo, altitud (2,3-BPG)</td></tr>
              <tr><td>↑ pH, ↓ CO₂, ↓ 2,3-BPG, ↓ temperatura; HbF</td><td>izquierda</td><td>↓</td><td>↑ (más carga)</td><td>pulmón, feto</td></tr>
            </tbody>
          </table>
        </div>
      </Callout>
    </Lesson>
  )
}
