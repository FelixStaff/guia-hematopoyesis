import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { EnterocyteIron, HepcidinControl, IronBalance, IrpSwitch, TransferrinCycle } from '../../components/diagrams/IronMetabolism'
import { B12Journey, NuclearAsynchrony, OneCarbonCycle } from '../../components/diagrams/OneCarbon'

export default function M14() {
  return (
    <Lesson
      num={14}
      objectives={[
        'Explicar por qué el hierro alterna entre Fe²⁺ y Fe³⁺ y en qué paso de su recorrido está en cada forma.',
        'Hacer el balance de hierro de un adulto: cuánto hay, dónde está, cuánto entra, cuánto se recicla y por qué no hay excreción regulada.',
        'Describir la absorción duodenal (Dcytb, DMT1, hemo, ferritina, ferroportina, hefestina) y el ciclo de la transferrina y el TfR1.',
        'Explicar la hepcidina como un controlador por realimentación: sus sensores (reservas, saturación, eritropoyesis, hipoxia, inflamación) y su efector (la ferroportina).',
        'Predecir qué pasa con la ferritina, la ferroportina, la ALAS2 y el TfR1 cuando cambia el hierro celular (sistema IRP/IRE).',
        'Seguir la vitamina B12 desde el alimento hasta la célula (haptocorrina → factor intrínseco → cubam → transcobalamina) y nombrar sus dos reacciones en el humano.',
        'Recorrer el ciclo del folato hasta el dTMP y explicar la trampa del metilfolato y por qué la falta de B12 o folato frena la eritropoyesis.',
      ]}
      summary={[
        <><b>Fe²⁺</b> (ferroso) es la forma que cruza membranas y que usa la célula (el hemo); <b>Fe³⁺</b> (férrico) es la forma de transporte (transferrina) y de depósito (ferritina, hemosiderina). Cada vez que el hierro cruza una membrana se reduce, y cuando viaja o se guarda, se oxida.</>,
        <>Adulto: <b>~3–5 g</b> de hierro (≈ 3,8 g en el varón, ≈ 2,3 g en la mujer), <b>dos tercios en la hemoglobina</b>. Se absorben y se pierden <b>1–2 mg/día</b>; los macrófagos reciclan <b>20–25 mg/día</b>. No hay excreción regulada: se controla la entrada.</>,
        <>Absorción en <b>duodeno y yeyuno proximal</b>: Dcytb (Fe³⁺ → Fe²⁺) → DMT1 → ferritina o <b>ferroportina</b> → hefestina (Fe²⁺ → Fe³⁺) → <b>transferrina</b> (2 Fe³⁺). El hemo entra entero y la hemo oxigenasa libera el Fe²⁺.</>,
        <>Captación: transferrina → <b>TfR1</b> → endosoma ácido → <b>STEAP3</b> (ferrirreductasa) → DMT1 → mitocondria (mitoferrina) → ferroquelatasa → hemo. Transferrina y receptor se reciclan.</>,
        <><b>Hepcidina</b> (hígado) degrada la ferroportina: más hepcidina = menos hierro en plasma. Sube con las reservas y la saturación (BMP6–SMAD, HFE, TfR2, HJV) y con la IL-6; baja con la eritropoyesis (eritroferrona) y la hipoxia.</>,
        <><b>IRP/IRE</b>: con poco hierro, las IRP se unen a los IRE; en el <b>5′</b> (ferritina, ALAS2, ferroportina) bloquean la traducción y en el <b>3′</b> (TfR1) estabilizan el ARNm. Resultado: captar más, guardar y exportar menos.</>,
        <><b>B12</b>: haptocorrina (estómago) → <b>factor intrínseco</b> (células parietales; se une en el duodeno) → <b>cubam</b> del íleon terminal → <b>transcobalamina</b> → células; depósito hepático para años. Cofactor de la metionina sintasa y de la metilmalonil-CoA mutasa.</>,
        <><b>Folato</b>: poliglutamatos → monoglutamatos, absorción en el yeyuno proximal, circula como <b>5-metil-THF</b>. 5-MTHF → (metionina sintasa + B12) → THF → 5,10-metileno-THF → <b>timidilato sintasa</b> (dUMP → dTMP) → DHF → DHFR → THF. Sin B12, el folato queda atrapado como 5-metil-THF.</>,
        <>La eritropoyesis (~2 millones de eritrocitos por segundo) necesita replicar ADN sin parar. Si falta dTMP, el núcleo madura tarde mientras la Hb se sintetiza con normalidad (<b>asincronía núcleo-citoplasma</b>): megaloblastos que mueren en la médula.</>,
      ]}
      intro={
        <p style={{ marginTop: 14 }}>
          Este módulo trata los «insumos» de la fábrica de eritrocitos: el <b>hierro</b>, que necesita la hemoglobina, y la <b>vitamina B12</b>{' '}
          y el <b>ácido fólico</b>, que necesita el ADN de unas células que se dividen sin parar. Son temas de bioquímica y fisiología;
          el uso del hierro dentro del hemo se ve en el módulo <Link to="/m/hemoglobina">Hemoglobina</Link>.
        </p>
      }
    >
      {/* ───────────────────────── 1. Fe²⁺ / Fe³⁺ ───────────────────────── */}
      <Sec id="fe2-fe3" />
      <p>
        El hierro es útil precisamente porque cambia con facilidad de estado de oxidación: puede ceder o aceptar un electrón
        (<Tex>{String.raw`\text{Fe}^{2+} \rightleftharpoons \text{Fe}^{3+} + e^-`}</Tex>). Esa misma propiedad lo hace peligroso: el Fe²⁺
        libre reacciona con el peróxido de hidrógeno (reacción de Fenton) y genera radicales hidroxilo que dañan lípidos, proteínas y ADN.
        Por eso el organismo casi nunca deja el hierro «suelto»: siempre va unido a una proteína.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Propiedad</th><th>Fe²⁺ (ferroso)</th><th>Fe³⁺ (férrico)</th></tr></thead>
          <tbody>
            <tr><td>Papel según el curso</td><td><b>Forma funcional</b> y la que <b>cruza membranas</b></td><td>Forma de <b>transporte</b> y de <b>almacén</b></td></tr>
            <tr><td>Solubilidad a pH neutro</td><td>Relativamente soluble</td><td>Casi insoluble (precipita como hidróxido): necesita una proteína que lo lleve</td></tr>
            <tr><td>Transportadores de membrana</td><td><T id="dmt1" /> (entrada) y <T id="ferroportina" /> (salida)</td><td>Ninguno: antes de cruzar hay que reducirlo</td></tr>
            <tr><td>Dónde está</td><td>Hemo de la <T id="hemoglobina" /> (une O₂), citosol (en tránsito), mitocondria</td><td><T id="transferrina" /> (plasma), <T id="ferritina" /> y <T id="hemosiderina" /> (depósito), alimentos vegetales</td></tr>
            <tr><td>Enzimas que lo producen</td><td>Reductasas: <T id="dcytb">Dcytb</T> (duodeno), <T id="steap3" /> (endosoma)</td><td>Ferroxidasas: <T id="hefestina" /> (enterocito), <T id="ceruloplasmina" /> (plasma), cadena H de la ferritina</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="key" title="La regla que ordena todo el módulo">
        <b>Cada vez que el hierro cruza una membrana, se reduce a Fe²⁺; cuando viaja por la sangre o se guarda, se oxida a Fe³⁺.</b> Con esta
        regla puedes reconstruir el orden de las enzimas: reductasa → transportador → (citosol) → exportador → oxidasa → transferrina.
      </Callout>
      <Callout kind="analogy" title="Analogía: formato de trabajo y formato de almacenamiento">
        Es como serializar datos. El Fe³⁺ es el formato «serializado»: estable, apto para enviarlo por la red (transferrina) o guardarlo
        en disco (ferritina). El Fe²⁺ es el objeto «en memoria»: el único que se puede pasar a través de una interfaz (la membrana) y
        usar dentro del programa (el hemo). Cada interfaz tiene su <code>deserialize()</code> (una reductasa) y su <code>serialize()</code>{' '}
        (una ferroxidasa).
      </Callout>
      <h3>Las cinco proteínas que pide el curso</h3>
      <div className="grid-2">
        <div className="card"><h4><T id="hepcidina">Hepcidina</T></h4><p>Hormona peptídica del <b>hígado</b>, el regulador principal del hierro. Se une a la ferroportina y provoca su degradación: <b>frena la salida</b> de hierro a la sangre. <Cite id="camaschella-2020" /></p></div>
        <div className="card"><h4><T id="ferroportina">Ferroportina</T></h4><p>Único <b>exportador</b> de hierro conocido: saca Fe²⁺ de enterocitos, macrófagos y hepatocitos hacia la sangre. Es el «receptor» de la hepcidina. <Cite id="anderson-frazer-2017" also={['coffey-ganz-2018']} /></p></div>
        <div className="card"><h4><T id="transferrina">Transferrina</T></h4><p>Proteína plasmática que <b>transporta Fe³⁺</b> (dos átomos por molécula) desde el intestino y los macrófagos hacia los tejidos, sobre todo la médula ósea. <Cite id="muckenthaler-2017" /></p></div>
        <div className="card"><h4><T id="ferritina">Ferritina</T></h4><p>Principal proteína de <b>almacén</b>: guarda Fe³⁺ <b>soluble</b> en una cáscara de 24 cadenas (H y L), hasta ~4500 átomos. Abunda en hígado, bazo y MO. <Cite id="camaschella-2020" /></p></div>
        <div className="card"><h4><T id="hemosiderina">Hemosiderina</T></h4><p>Depósito <b>secundario e insoluble</b> de Fe³⁺, formado por ferritina degradada en los lisosomas; predomina cuando sobra hierro en los tejidos. <Cite id="anderson-frazer-2017" /></p></div>
        <div className="card"><h4>Y dos más que aparecen siempre</h4><p><T id="tfr1">TfR1</T> (receptor que capta la transferrina) y la <b>ferrirreductasa</b> (<T id="dcytb">Dcytb</T> en el duodeno, <T id="steap3" /> en el endosoma), que pasa el Fe³⁺ a Fe²⁺.</p></div>
      </div>

      {/* ───────────────────────── 2. Balance ───────────────────────── */}
      <Sec id="balance" />
      <p>
        Un adulto tiene entre <b>3 y 5 g</b> de hierro <Cite id="anderson-frazer-2017" />: unos <b>3,8 g</b> en el varón y <b>2,3 g</b> en la mujer,
        de los que <b>dos tercios</b> están en la hemoglobina <Cite id="lpi-iron" />. El resto se reparte entre los depósitos (ferritina y
        hemosiderina del hígado, de 300 mg a 1 g en condiciones fisiológicas <Cite id="muckenthaler-2017" />, y de los macrófagos), la
        mioglobina del músculo y las enzimas (citocromos, proteínas con centros Fe–S…). En el plasma, unido a la transferrina, solo hay
        <b> 3–4 mg</b> <Cite id="camaschella-2020" />.
      </p>
      <p>
        Lo llamativo son los flujos. Cada día se absorben solo <b>1–2 mg</b>, que compensan una pérdida igual, mientras que los macrófagos
        reciclan <b>20–25 mg</b> del hierro de los eritrocitos viejos <Cite id="camaschella-2020" also={['muckenthaler-2017']} />. Casi todo el
        hierro que usa la médula cada día es <b>reciclado</b>, no nuevo.
      </p>
      <Diagram title="El hierro del organismo: compartimentos y flujos diarios" sub="Haz clic en un compartimento para leer su papel. «Dónde está» muestra el reparto de los gramos; «Flujos», el tráfico diario (humano adulto)." tag="Interactivo">
        <IronBalance />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un balance de masas (una ODE de un compartimento)">
        <p>Si <Tex>{'F'}</Tex> es el hierro corporal total,</p>
        <Tex block>{String.raw`\frac{dF}{dt} = \underbrace{A(t)}_{\text{absorción, regulada}} - \underbrace{L}_{\text{pérdidas, no reguladas}} \approx 0`}</Tex>
        <p style={{ marginBottom: 0 }}>
          El reciclaje (<Tex>{String.raw`\approx 20\text{–}25\ \text{mg/día}`}</Tex>) no aparece en la ecuación: es un flujo <i>interno</i>, de un
          compartimento a otro, y no cambia <Tex>{'F'}</Tex>. Como <Tex>{'L'}</Tex> no se puede ajustar (no hay una vía de excreción regulada
          <Cite id="lpi-iron" />), el único término de control es <Tex>{'A'}</Tex>: el sistema regula la <b>entrada</b>. Esa es la función de la
          hepcidina (sección 5).
        </p>
      </Callout>
      <Callout kind="concept" title="Comprobación con aritmética">
        Si hay ~2,5 g de hierro en la hemoglobina y un eritrocito vive ~120 días, cada día se renueva ~1/120 de la masa eritrocitaria:
        <Tex>{String.raw`\;2500\ \text{mg} / 120\ \text{d} \approx 21\ \text{mg/d}`}</Tex>. Es justo el hierro que reciclan los macrófagos y el
        que contiene la hemoglobina de los ~200 000 millones de eritrocitos que se fabrican al día <Cite id="muckenthaler-2017" />. Y el plasma,
        con 3–4 mg, debe recambiarse <Tex>{String.raw`\approx 25/3{,}5 \approx 7`}</Tex> veces al día.
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Para el hierro total verás «3–4 g», «3–5 g» o «~4 g»: la diferencia es sobre todo el <b>sexo</b> y el tamaño de los depósitos
        (la mujer en edad fértil tiene muchos menos). Para un examen, «3–4 g, dos tercios en la hemoglobina» es la respuesta habitual.
        Los porcentajes de mioglobina y enzimas del diagrama son redondeados y orientativos.
      </Callout>

      {/* ───────────────────────── 3. Absorción ───────────────────────── */}
      <Sec id="absorcion" />
      <p>
        El hierro se absorbe en el <b>duodeno y la parte proximal del yeyuno</b>, en los enterocitos maduros de las vellosidades
        <Cite id="anderson-frazer-2017" />. Hay dos vías de entrada, que confluyen en un mismo «depósito» citosólico de Fe²⁺:
      </p>
      <ul>
        <li><b>Hierro no hemo</b> (vegetales, la mayor parte del hierro de la dieta): llega como Fe³⁺. La <T id="dcytb">Dcytb</T> del borde en cepillo lo reduce a Fe²⁺ y el <T id="dmt1" /> lo introduce acoplado a un H⁺ <Cite id="camaschella-2020" also={['anderson-frazer-2017']} />.</li>
        <li><b>Hierro hemo</b> (carne): aunque es solo el 10–15 % del hierro de la dieta, se absorbe mucho mejor <Cite id="lpi-iron" />. Entra como hemo entero y, dentro de la célula, la <T id="hemo-oxigenasa" /> libera el Fe²⁺ <Cite id="anderson-frazer-2017" />.</li>
      </ul>
      <p>
        Desde ahí, el Fe²⁺ tiene dos destinos: quedarse guardado en la <b>ferritina del enterocito</b> (y perderse cuando la célula se
        descama) o salir por la <T id="ferroportina" /> basolateral. Al salir, la <T id="hefestina" />, una ferroxidasa con cobre, lo oxida a Fe³⁺
        para que lo cargue la transferrina <Cite id="anderson-frazer-2017" also={['camaschella-2020']} />.
      </p>
      <Diagram title="El enterocito duodenal: el hierro paso a paso" sub="Avanza por los pasos y mira el color del ion: naranja = Fe³⁺, verde = Fe²⁺. Activa «Hepcidina alta» para ver qué pasa cuando el hígado cierra la salida." tag="Interactivo">
        <EnterocyteIron />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Paso</th><th>Proteína</th><th>Dónde</th><th>Estado del hierro</th></tr></thead>
          <tbody>
            <tr><td>Reducción</td><td>Dcytb (ferrirreductasa)</td><td>Membrana apical</td><td>Fe³⁺ → Fe²⁺</td></tr>
            <tr><td>Entrada</td><td>DMT1 (con H⁺)</td><td>Membrana apical</td><td>Fe²⁺</td></tr>
            <tr><td>Entrada del hemo</td><td>Transportador aún discutido; hemo oxigenasa dentro</td><td>Apical / citosol</td><td>Fe²⁺ (en el hemo y al liberarse)</td></tr>
            <tr><td>Depósito local</td><td>Ferritina (cadena H ferroxidasa)</td><td>Citosol</td><td>Fe²⁺ → Fe³⁺</td></tr>
            <tr><td>Salida</td><td>Ferroportina</td><td>Membrana basolateral</td><td>Fe²⁺</td></tr>
            <tr><td>Oxidación</td><td>Hefestina (Cu); ceruloplasmina en otros tejidos</td><td>Basolateral / plasma</td><td>Fe²⁺ → Fe³⁺</td></tr>
            <tr><td>Transporte</td><td>Transferrina</td><td>Plasma</td><td>2 Fe³⁺ por molécula</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="warning" title="Ojo: el «HCP1» no es (sobre todo) un transportador de hemo">
        Muchos esquemas dibujan el hemo entrando por la «proteína transportadora de hemo 1» (HCP1). Esa proteína se describió así en 2005,
        pero hoy se sabe que es el <b>transportador de folato acoplado a protones (PCFT)</b>: su afinidad por el hemo es muy baja y otros
        laboratorios no confirmaron que lo transporte <Cite id="visentin-2014" />. El mecanismo de entrada del hemo sigue sin aclararse
        <Cite id="camaschella-2020" also={['muckenthaler-2017']} />. Curiosamente, el PCFT es justamente el que absorbe el <b>folato</b> (sección 7).
      </Callout>
      <Callout kind="extra" title="Dato extra: por qué el ácido y la vitamina C ayudan">
        El Fe³⁺ precipita a pH neutro; el ácido gástrico lo mantiene soluble hasta el duodeno, y el ascorbato (vitamina C) lo reduce a
        Fe²⁺, el sustrato del DMT1. Además, la hipoxia del enterocito estabiliza el factor <T id="hif">HIF-2α</T>, que aumenta la absorción
        intestinal de hierro: el mismo sensor de O₂ que controla la EPO (<Link to="/m/regulacion#epo-molecular">Regulación</Link>) ajusta la entrada de hierro <Cite id="haase-2013" />.
      </Callout>

      {/* ───────────────────────── 4. Transporte y almacenamiento ───────────────────────── */}
      <Sec id="transporte" />
      <h3>Transferrina y saturación</h3>
      <p>
        La <T id="transferrina" /> tiene dos sitios de alta afinidad para el Fe(III) <Cite id="muckenthaler-2017" />. En una persona sana solo
        ~<b>30 %</b> de esos sitios están ocupados <Cite id="anderson-frazer-2017" also={['muckenthaler-2017']} />: esa fracción es la
        <b> saturación de la transferrina</b>, y el resto es capacidad libre que amortigua las subidas de hierro. Cuando la saturación cae por
        debajo de ~16 %, la producción de eritrocitos se resiente: no llega suficiente hierro a la médula <Cite id="anderson-frazer-2017" />.
      </p>
      <h3>El ciclo del receptor de transferrina (TfR1)</h3>
      <p>
        Los <T id="eritroblasto">eritroblastos</T> están cubiertos de <T id="tfr1">TfR1</T>. El hierro entra por <b>endocitosis</b> del complejo
        transferrina–receptor; en el endosoma ácido se libera, la <T id="steap3" /> (la «ferrirreductasa» del curso) lo reduce y el DMT1 lo
        pasa al citosol <Cite id="muckenthaler-2017" />. Ni la transferrina ni el receptor se gastan: vuelven a la superficie y se reutilizan.
      </p>
      <Diagram title="Ciclo endocítico de la transferrina y el TfR1" sub="Pulsa «Reproducir» o recorre los seis pasos. Fíjate en que el pH decide cuándo se suelta el hierro y cuándo se suelta la transferrina." tag="Interactivo">
        <TransferrinCycle />
      </Diagram>
      <p>
        En el eritroblasto, el destino principal es la <T id="mitocondria" />: la <b>mitoferrina 1</b> es su principal importador de hierro
        <Cite id="muckenthaler-2017" />, y allí la ferroquelatasa inserta el Fe²⁺ en la protoporfirina IX para formar el hemo (ver
        <Link to="/m/hemoglobina"> Hemoglobina: síntesis del hemo</Link>).
      </p>
      <h3>Ferritina y hemosiderina</h3>
      <p>
        La <T id="ferritina" /> es una cáscara hueca de <b>24 cadenas</b> de dos tipos: las <b>H</b> (pesadas), con actividad <b>ferroxidasa</b>
        (oxidan el Fe²⁺ que entra), y las <b>L</b> (ligeras), que favorecen la formación del núcleo mineral. Puede guardar hasta ~4500 átomos de
        hierro <Cite id="camaschella-2020" />. Cuando sobra hierro, parte de la ferritina se degrada en los lisosomas y forma la{' '}
        <T id="hemosiderina" />, un depósito insoluble <Cite id="anderson-frazer-2017" />.
      </p>
      <h3>El reciclaje: los macrófagos</h3>
      <p>
        Los <T id="macrofago">macrófagos</T> del <b>bazo</b>, del <b>hígado</b> (<T id="celula-kupffer">células de Kupffer</T>) y de la médula
        fagocitan los eritrocitos al final de su vida, degradan la hemoglobina, liberan el hierro del hemo con la{' '}
        <T id="hemo-oxigenasa" /> y lo devuelven al plasma por su propia ferroportina; la <T id="ceruloplasmina" /> lo oxida y la transferrina lo
        recoge <Cite id="muckenthaler-2017" also={['anderson-frazer-2017']} />. Son <b>20–25 mg/día</b>: el macrófago es la fuente principal de
        hierro de la eritropoyesis, por eso la hepcidina, al cerrar su ferroportina, puede bajar el hierro plasmático en horas.
      </p>

      {/* ───────────────────────── 5. Hepcidina ───────────────────────── */}
      <Sec id="hepcidina" />
      <p>
        La <T id="hepcidina" /> es una hormona peptídica pequeña que fabrica el hepatocito. Su diana es una sola: la{' '}
        <T id="ferroportina" />, que actúa como su receptor <Cite id="anderson-frazer-2017" />. Al unirse, la ferroportina se internaliza y se
        degrada en los enterocitos y los macrófagos <Cite id="camaschella-2020" />. Consecuencias inmediatas:
      </p>
      <ul>
        <li><b>Enterocito</b>: el hierro absorbido no puede salir, queda en la ferritina y se pierde al descamarse la célula → <b>baja la absorción</b>.</li>
        <li><b>Macrófago</b>: el hierro reciclado queda retenido → <b>baja el hierro plasmático</b> (y la saturación de la transferrina).</li>
        <li><b>Hepatocito</b>: se retiene el hierro de depósito.</li>
      </ul>
      <p>Más hepcidina = menos hierro en la sangre; menos hepcidina = más hierro. Lo interesante son las señales que la regulan:</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Señal</th><th>Sensor / vía en el hígado</th><th>Hepcidina</th><th>Sentido fisiológico</th></tr></thead>
          <tbody>
            <tr className="row-stim"><td>Reservas de hierro altas</td><td>El endotelio sinusoidal produce <b>BMP6</b> (y BMP2) → receptor BMP con el correceptor <b>hemojuvelina (HJV)</b> → <b>SMAD</b></td><td>↑</td><td>No absorber más si ya sobra</td></tr>
            <tr className="row-stim"><td>Saturación de transferrina alta</td><td>La holotransferrina desplaza a la <b>HFE</b> del TfR1 y se une al <b>TfR2</b> del hepatocito</td><td>↑</td><td>Sensor «rápido» del hierro circulante</td></tr>
            <tr className="row-stim"><td>Inflamación</td><td><b>IL-6</b> → JAK2 → <b>STAT3</b></td><td>↑</td><td>Retirar hierro del plasma (se cree que lo niega a los microorganismos)</td></tr>
            <tr className="row-inhib"><td>Eritropoyesis acelerada</td><td>Los eritroblastos estimulados por la <T id="epo" /> secretan <T id="eritroferrona" /> (ERFE)</td><td>↓</td><td>La médula «pide» hierro</td></tr>
            <tr className="row-inhib"><td>Hipoxia</td><td>Sobre todo indirecta: hipoxia → EPO → ERFE (in vitro también otras vías)</td><td>↓</td><td>Preparar el hierro para fabricar más eritrocitos</td></tr>
            <tr className="row-inhib"><td>Freno constitutivo</td><td>Proteasa <b>matriptasa 2</b> (TMPRSS6), que corta la HJV</td><td>↓</td><td>Evita que la hepcidina suba de forma inapropiada</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Vías y sensores: <Cite id="camaschella-2020" also={['muckenthaler-2017']} />; eritroferrona <Cite id="coffey-ganz-2018" />; hipoxia <Cite id="haase-2013" also={['camaschella-2020']} />.
      </p>
      <Diagram title="La hepcidina como controlador por realimentación" sub="Mueve los sensores o carga un escenario. El hepatocito suma las señales (+ y −), fija la hepcidina, esta degrada la ferroportina y eso cambia la entrada de hierro al plasma, que vuelve a los sensores." tag="Modelo">
        <HepcidinControl />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un lazo de control con varios sensores">
        <p>
          Planta: el hierro plasmático. Actuador: la <b>ferroportina</b> (la válvula de entrada al plasma). Señal de control: la{' '}
          <b>hepcidina</b>, que cierra la válvula. Controlador: el <b>hepatocito</b>, que combina varias entradas, más o menos como
        </p>
        <Tex block>{String.raw`\log H \;\approx\; a\,[\text{reservas}] + b\,[\text{sat. Tf}] + c\,[\text{IL-6}] - d\,[\text{ERFE}] + \text{cte.}`}</Tex>
        <p style={{ marginBottom: 0 }}>
          Las dos primeras son una <T id="realimentacion-negativa" /> clásica: más hierro → más hepcidina → menos hierro. La eritroferrona es
          una señal de <b>demanda</b> (feed-forward): avisa de que el consumo va a subir antes de que bajen las reservas. La IL-6 es una
          <b> perturbación externa</b> que cambia la consigna. Cuando dos entradas chocan (eritropoyesis intensa e inflamación a la vez),
          gana la más fuerte.
        </p>
      </Callout>
      <Callout kind="exam" title="Para el examen">
        «La hepcidina frena la salida de hierro a la sangre porque bloquea y degrada la ferroportina.» Si te piden el efecto de un
        estímulo, piensa en su sentido fisiológico: si el cuerpo <i>necesita</i> hierro (eritropoyesis, hipoxia, ferropenia), la hepcidina
        <b> baja</b>; si <i>sobra</i> o hay inflamación, <b>sube</b>.
      </Callout>

      {/* ───────────────────────── 6. IRP / IRE ───────────────────────── */}
      <Sec id="irp" />
      <p>
        La hepcidina regula el hierro del <b>organismo</b>. Cada <b>célula</b> tiene además su propio termostato, que actúa sobre la
        traducción de los ARNm. Los <b>IRE</b> (elementos de respuesta al hierro) son pequeñas horquillas en las regiones no traducidas de
        ciertos ARNm; las <b>IRP</b> (IRP1 e IRP2) se unen a ellas cuando falta hierro <Cite id="muckenthaler-2017" also={['camaschella-2020']} />.
        El efecto depende de <b>dónde</b> esté el IRE:
      </p>
      <ul>
        <li><b>IRE en el extremo 5′</b> (ferritina H y L, ferroportina, <b>ALAS2</b>, aconitasa mitocondrial, HIF-2α): la IRP unida impide que el ribosoma empiece a traducir → <b>menos proteína</b>.</li>
        <li><b>IRE en el extremo 3′</b> (<b>TfR1</b>, con varios IRE; también DMT1): la IRP unida protege el ARNm de una endonucleasa → ARNm estable → <b>más proteína</b>.</li>
      </ul>
      <Diagram title="El interruptor IRP/IRE" sub="Cambia el hierro celular y observa los cuatro ARNm. El extremo 5′ está a la izquierda; las horquillas son los IRE." tag="Interactivo">
        <IrpSwitch />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>ARNm</th><th>IRE</th><th>Hierro bajo (IRP unida)</th><th>Hierro alto (IRP libre)</th><th>Lógica</th></tr></thead>
          <tbody>
            <tr><td>Ferritina (H y L)</td><td>5′</td><td>Traducción bloqueada → menos ferritina</td><td>Se traduce → más ferritina</td><td>No guardar lo que falta</td></tr>
            <tr><td>Ferroportina</td><td>5′</td><td>Menos ferroportina</td><td>Más ferroportina</td><td>No exportar lo que falta</td></tr>
            <tr><td>ALAS2 (1.ª enzima del hemo eritroide)</td><td>5′</td><td>Menos ALAS2</td><td>Más ALAS2</td><td>No fabricar protoporfirina sin hierro que insertar</td></tr>
            <tr><td>TfR1</td><td>3′ (varios)</td><td>ARNm estable → más receptor</td><td>ARNm cortado → menos receptor</td><td>Captar más cuando falta</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        ¿Cómo «sabe» la IRP cuánto hierro hay? La <b>IRP1</b> tiene un centro hierro-azufre [4Fe–4S]: con hierro suficiente lo conserva, funciona
        como <b>aconitasa citosólica</b> y no se une a los IRE; sin hierro pierde el centro y se une al ARNm. La <b>IRP2</b> no tiene ese centro:
        con hierro suficiente, la proteína FBXL5 la marca para su degradación en el proteasoma <Cite id="muckenthaler-2017" />. Son dos
        sensores con mecanismos distintos para la misma variable.
      </p>
      <Callout kind="analogy" title="Analogía: una regla condicional sobre la traducción">
        <pre style={{ margin: 0, fontSize: '.82rem', whiteSpace: 'pre-wrap' }}>{`const irpUnida = hierroCelular < umbral   // IRP1 sin [4Fe-4S], IRP2 estable

for (const arnm of [ferritina, ferroportina, ALAS2, TfR1]) {
  if (!irpUnida) { normal(arnm); continue }
  if (arnm.ire === "5'") arnm.traduccion = BLOQUEADA      // el ribosoma no entra
  if (arnm.ire === "3'") arnm.vidaMedia  = LARGA          // la endonucleasa no corta
}
// Una misma variable booleana, dos efectos opuestos según la posición del IRE.`}</pre>
      </Callout>
      <Callout kind="extra" title="Dato extra: la excepción que confirma la regla">
        Con poco hierro, la ferroportina «con IRE» se reprime. Pero el enterocito duodenal y los precursores eritroides tienen también una
        <b> isoforma de ferroportina sin IRE en 5′</b>: así el intestino puede seguir exportando hierro a la sangre aunque esté pobre en hierro,
        que es justo cuando el organismo lo necesita <Cite id="camaschella-2020" />. Por la misma lógica, el IRE en 5′ de la ALAS2 acopla la
        síntesis del anillo de porfirina a la disponibilidad de hierro.
      </Callout>

      {/* ───────────────────────── 7. B12 y folato ───────────────────────── */}
      <Sec id="b12-folato" />
      <p>
        El hierro hace falta para la <b>hemoglobina</b>; la <T id="vitamina-b12" /> y el <T id="folato" /> hacen falta para el <b>ADN</b>. Ambas son
        vitaminas hidrosolubles con rutas de absorción muy distintas.
      </p>
      <h3>Vitamina B12 (cobalamina)</h3>
      <p>
        Solo la sintetizan bacterias y arqueas; el ser humano la obtiene de alimentos de origen animal (carne, pescado, huevos, lácteos)
        <Cite id="lpi-b12" also={['mucha-2024']} />. Como es una molécula grande y escasa en la dieta (se necesitan unos 2,4 µg/día en el adulto
        <Cite id="lpi-b12" />), el organismo la absorbe con un sistema de <b>tres proteínas transportadoras sucesivas</b>, cada una con su
        receptor:
      </p>
      <ol>
        <li><b>Estómago</b>: el ácido y las enzimas gástricas liberan la B12 de las proteínas; se une a la <T id="haptocorrina" /> (proteína R) de la saliva y el jugo gástrico <Cite id="lpi-b12" also={['quadros-2010']} />.</li>
        <li><b>Duodeno</b>: las proteasas pancreáticas (tripsina, quimotripsina, elastasa) degradan la haptocorrina y la B12 pasa al <T id="factor-intrinseco" />, secretado por las <b>células parietales</b> (oxínticas) del estómago <Cite id="mucha-2024" also={['quadros-2010']} />.</li>
        <li><b>Íleon terminal</b>: el complejo FI–B12 se une al receptor <T id="cubam" /> (cubilina + amnionless), con Ca²⁺, y entra por endocitosis <Cite id="mucha-2024" also={['quadros-2010', 'lpi-b12']} />.</li>
        <li><b>Sangre</b>: la B12 sale del enterocito unida a la <T id="transcobalamina" /> (TC, la antigua «transcobalamina II»), que la reparte a todas las células. Aunque ~80 % de la B12 plasmática va unida a haptocorrina, <b>solo la unida a TC</b> entra en las células <Cite id="quadros-2010" also={['mucha-2024']} />.</li>
        <li><b>Depósito</b>: el hígado guarda 1–1,5 mg <Cite id="quadros-2010" />; el total corporal supera los 2,5 mg <Cite id="lpi-b12" />. Como el recambio diario es mínimo, las reservas duran <b>años</b> (de 3 a 5, según el Manual MSD) <Cite id="msd-b12" />.</li>
      </ol>
      <Diagram title="El viaje de la B12: tres escoltas y un relevo" sub="Cada color de anillo es una proteína transportadora distinta. Pulsa los pasos o «Reproducir»." tag="Interactivo">
        <B12Journey />
      </Diagram>
      <Callout kind="analogy" title="Analogía: encapsulamiento por capas">
        La B12 viaja como un paquete de red que cambia de cabecera en cada salto: <code>[haptocorrina]</code> en el estómago,{' '}
        <code>[FI]</code> en el intestino y <code>[TC]</code> en la sangre. Cada receptor solo «lee» una cabecera: el cubam reconoce el FI, no
        la B12 sola, y las células reconocen la TC. Si falta una capa (por ejemplo, el factor intrínseco), el paquete no se entrega aunque la
        dieta tenga B12 de sobra.
      </Callout>
      <Callout kind="concept" title="Correlación de una línea (la menciona el curso)">
        En la <b>anemia perniciosa</b>, una autoinmunidad contra las células parietales o el factor intrínseco impide la absorción de B12 en el
        íleon, aunque la dieta sea normal.
      </Callout>
      <h3>Las dos reacciones de la B12 en el ser humano</h3>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Enzima</th><th>Forma de la B12</th><th>Dónde</th><th>Reacción</th><th>Por qué importa aquí</th></tr></thead>
          <tbody>
            <tr><td><T id="metionina-sintasa" /></td><td>Metilcobalamina</td><td>Citosol</td><td>5-metil-THF + homocisteína → <b>THF</b> + metionina</td><td>Regenera el THF: une la B12 con el folato y el ADN</td></tr>
            <tr><td>Metilmalonil-CoA mutasa</td><td>Adenosilcobalamina</td><td>Mitocondria</td><td>L-metilmalonil-CoA → succinil-CoA</td><td>Metabolismo de ácidos grasos de cadena impar y algunos aminoácidos; el ácido metilmalónico solo se acumula si falta B12, no folato</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">Cofactores y enzimas: <Cite id="quadros-2010" also={['mucha-2024', 'lpi-b12']} />.</p>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        «Las reservas de B12 duran años» es la frase de los textos (3–5 años) <Cite id="msd-b12" />. Una revisión que calcula la vida media
        de la cobalamina corporal (~12 meses) estima que los depósitos se agotarían en 6–12 meses si la absorción cesara del todo
        <Cite id="quadros-2010" />: la diferencia depende de las reservas de partida y de que se siga reabsorbiendo la B12 de la bilis. Los
        apuntes del curso dicen que se almacena en el <b>hígado y la médula ósea</b>; el depósito principal es el hígado.
      </Callout>
      <h3>Ácido fólico (folato, vitamina B9)</h3>
      <ul>
        <li><b>En los alimentos</b> (verduras de hoja, legumbres, hígado) el folato está sobre todo como <b>poliglutamatos</b> (varios residuos de glutamato) <Cite id="lpi-folate" />.</li>
        <li><b>Digestión</b>: la glutamato carboxipeptidasa II (folato hidrolasa) del borde en cepillo del yeyuno los corta a <b>monoglutamatos</b> <Cite id="visentin-2014" />.</li>
        <li><b>Absorción</b>: en el <b>duodeno y el yeyuno proximal</b>, por el transportador <b>PCFT</b>, que funciona mejor en el microambiente ácido de la superficie (óptimo ~pH 5,5) <Cite id="visentin-2014" />.</li>
        <li><b>En sangre</b> circula sobre todo como <b>5-metiltetrahidrofolato (5-MTHF)</b>; el ácido fólico sintético (que no tiene actividad hasta reducirse) se convierte en él en las células intestinales <Cite id="lpi-folate" />.</li>
        <li><b>Dentro de la célula</b> vuelve a recibir glutamatos (poliglutamación): así queda retenido y es mejor sustrato de sus enzimas <Cite id="ducker-2017" />. Las reservas de folato son mucho menores que las de B12.</li>
      </ul>

      {/* ───────────────────────── 8. Un carbono ───────────────────────── */}
      <Sec id="un-carbono" />
      <p>
        El <T id="thf" /> (tetrahidrofolato) es un «portador de un carbono»: acepta un fragmento de un átomo de carbono en distintos estados de
        oxidación y lo cede para fabricar bases del ADN <Cite id="ducker-2017" also={['nyu-thf']} />. El ciclo que importa para la
        eritropoyesis es el del <b>timidilato</b>:
      </p>
      <ol>
        <li><b>THF → 5,10-metileno-THF</b>: la serina hidroximetiltransferasa (SHMT) toma un carbono de la serina (que pasa a glicina).</li>
        <li><b>5,10-metileno-THF → DHF</b>: la <T id="timidilato-sintasa" /> transfiere ese carbono al <b>dUMP</b> y forma <b>dTMP</b> (la timina del ADN). Es la única enzima del folato que oxida el propio THF a DHF <Cite id="ducker-2017" />.</li>
        <li><b>DHF → THF</b>: la <T id="dhfr" /> (dihidrofolato reductasa) lo reduce con NADPH y cierra el ciclo.</li>
        <li>En paralelo, el <b>10-formil-THF</b> aporta los carbonos 2 y 8 del anillo de las <b>purinas</b> (A y G) <Cite id="nyu-thf" also={['ducker-2017']} />.</li>
      </ol>
      <p>
        Y aquí entra la B12. El folato llega a la célula como <b>5-metil-THF</b>, y la única forma de convertirlo en THF es la{' '}
        <T id="metionina-sintasa" />, que necesita B12 <Cite id="ducker-2017" />. Además, la reacción que forma 5-metil-THF (la MTHFR) es{' '}
        <b>irreversible</b> <Cite id="nyu-thf" />. Si falta B12, todo el folato que entra y todo el que pasa por la MTHFR queda acumulado como
        5-metil-THF: la <T id="trampa-metilfolato" /> <Cite id="nyu-thf" also={['lpi-b12']} />. Hay folato, pero en una forma que no sirve para
        el timidilato.
      </p>
      <Diagram title="Ciclo del folato y trampa del metilfolato" sub="Simulación de los compartimentos de folato de una célula. Cambia a «B12 ausente» o baja el folato disponible y mira la síntesis de dTMP (abajo a la derecha)." tag="Simulación">
        <OneCarbonCycle />
      </Diagram>
      <Callout kind="analogy" title="Analogía: una cadena de Markov con un estado absorbente">
        Piensa en una molécula de folato que salta entre formas (THF, metileno-THF, DHF, 5-metil-THF…). Con B12, todos los estados se comunican y
        la cadena tiene una distribución estacionaria: siempre hay una fracción en 5,10-metileno-THF alimentando la timidilato sintasa. Sin
        B12 se borra la única arista de salida del 5-metil-THF (y la MTHFR solo entra): ese nodo se vuelve un <b>estado absorbente</b> y, con el
        tiempo, toda la probabilidad termina en él. Por eso la falta de B12 «imita» la falta de folato aunque el folato total sea normal.
      </Callout>
      <Callout kind="exam" title="La cadena del curso, leída con la bioquímica">
        «5-MTHF → THF → purinas/pirimidinas/timidina → ADN». El primer paso (5-MTHF → THF) es <b>el paso de la B12</b> (metionina sintasa);
        el último eslabón crítico es la <b>timidilato sintasa</b> (dUMP → dTMP).
      </Callout>

      {/* ───────────────────────── 9. ADN ───────────────────────── */}
      <Sec id="adn" />
      <p>
        La médula fabrica unos <b>200 000 millones de eritrocitos al día</b> <Cite id="muckenthaler-2017" />, es decir, más de 2 millones por
        segundo. Cada proeritroblasto se divide varias veces (3–5 divisiones; módulo de <Link to="/m/eritropoyesis">Eritropoyesis</Link>) en
        pocos días, y en cada división debe <b>copiar todo su genoma</b>. Pocas células del cuerpo consumen tanto dTMP y purinas por unidad de
        tiempo: por eso los eritroblastos dependen tanto del folato y de la B12 <Cite id="koury-ponka-2004" />.
      </p>
      <p>
        Si falta cualquiera de las dos vitaminas, la síntesis de timidilato y purinas se frena y el ADN se replica despacio, pero la síntesis de
        hemoglobina (ARN, ribosomas, hierro, hemo) sigue a su ritmo. Resultado: un citoplasma que madura con normalidad y un núcleo que va
        retrasado, la <b>asincronía núcleo-citoplasma</b>.
      </p>
      <Diagram title="Asincronía núcleo-citoplasma" sub="Mueve el deslizador: la hemoglobina (el color del citoplasma) avanza igual en las dos células, pero el núcleo del megaloblasto no se condensa." tag="Interactivo">
        <NuclearAsynchrony />
      </Diagram>
      <Callout kind="concept" title="Correlación (la incluye el curso): anemia megaloblástica">
        <p>
          Cuando falta B12 o folato, los precursores eritroides se vuelven <T id="megaloblasto">megaloblastos</T>: células grandes con el
          <b> núcleo inmaduro</b> (cromatina laxa) y un <b>citoplasma que sí madura</b>. Muchos no llegan a terminar: la falta de síntesis de
          ADN activa la <T id="apoptosis" /> de los eritroblastos dentro de la médula, la <T id="eritropoyesis-ineficaz" /> («destrucción
          intramedular» en los apuntes) <Cite id="koury-ponka-2004" />. La médula está llena de precursores, pero salen pocos eritrocitos, y los
          que salen son grandes (macrocíticos).
        </p>
        <p style={{ marginBottom: 0 }}>
          Lo mismo afecta a todas las células que se dividen rápido (otros linajes de la médula, epitelio intestinal); la eritroide es la que
          más se nota porque es la que más produce.
        </p>
      </Callout>
      <Callout kind="key" title="Hierro frente a B12/folato: dos cuellos de botella distintos">
        <div className="grid-2" style={{ marginTop: 6 }}>
          <div><b>Falta hierro</b> → falla la <b>hemoglobina</b> (el citoplasma). Las células siguen dividiéndose y salen <b>pequeñas y pálidas</b>.</div>
          <div><b>Falta B12 o folato</b> → falla el <b>ADN</b> (el núcleo). Se dividen menos y salen <b>grandes</b>, con mucha destrucción en la médula.</div>
        </div>
      </Callout>
    </Lesson>
  )
}
