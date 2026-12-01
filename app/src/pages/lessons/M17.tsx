import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { HemostasisBalance, NaturalAnticoagulants } from '../../components/diagrams/HemostasisControl'
import { PlateletPlugSteps } from '../../components/diagrams/PlateletPlug'
import { CascadeExplorer, CellBasedModel, FibrinPolymerization } from '../../components/diagrams/Coagulation'
import { VitaminKCycle, GlaAnchor } from '../../components/diagrams/VitaminK'
import { FibrinolysisDiagram } from '../../components/diagrams/Fibrinolysis'
import { DrugTargets } from '../../components/diagrams/Antithrombotics'

export default function M17() {
  return (
    <Lesson
      num={17}
      objectives={[
        'Explicar la hemostasia como un sistema de control: disparador local, amplificación en cascada y frenos que la confinan a la lesión.',
        'Describir paso a paso la hemostasia primaria nombrando el receptor y el ligando de cada etapa (vWF–GPIb-IX-V, colágeno–GPVI, ADP–P2Y₁₂, TXA₂–TP, trombina–PAR, fibrinógeno–GPIIb/IIIa).',
        'Recorrer la cascada clásica y predecir qué prueba (TP o TTPa) se alarga al faltar cada factor, y por qué.',
        'Explicar el modelo celular en tres fases y argumentar por qué sustituyó a las «dos vías paralelas».',
        'Explicar la γ-carboxilación dependiente de vitamina K, el ciclo de la VKOR y la lista de factores que dependen de ella.',
        'Describir la anticoagulación natural (antitrombina, TFPI, proteína C/S, PGI₂ y NO) y la fibrinólisis con sus inhibidores.',
        'Situar cada anticoagulante y cada antiplaquetario sobre el esquema: qué molécula bloquea y con qué prueba se vigila.',
      ]}
      summary={[
        <>Tres fases: <b>primaria</b> (tapón plaquetario, segundos), <b>secundaria</b> (cascada → fibrina, minutos) y <b>fibrinólisis</b> (plasmina, horas-días). No son consecutivas: empiezan a la vez y se solapan.</>,
        <>Primaria: vasoconstricción → <b>adhesión</b> (vWF entre colágeno y <T id="gp-ib-ix-v" />; GPVI señaliza) → <b>activación</b> (gránulos α y δ, TXA₂, cambio de forma, fosfatidilserina expuesta) → <b>agregación</b> (<T id="gp-iib-iiia" /> + fibrinógeno).</>,
        <>Secundaria: la vía extrínseca (<T id="factor-tisular">FT</T> + VIIa) dispara; la intrínseca (XII→XI→IX+VIIIa) amplifica; la común (X+Va → <T id="protrombinasa" /> → trombina → fibrina → XIIIa) ejecuta. <b>TP</b> = extrínseca + común (VII, X, V, II, I); <b>TTPa</b> = intrínseca + común.</>,
        <><b>Modelo celular</b>: iniciación sobre la célula con factor tisular (trazas de trombina), amplificación sobre la plaqueta (activa V, VIII, XI y la propia plaqueta) y propagación (tenasa + protrombinasa → estallido de trombina). Explica por qué la hemofilia sangra aunque la vía del FT esté intacta.</>,
        <><b>Vitamina K</b>: la GGCX carboxila los glutamatos de II, VII, IX, X, proteína C y proteína S → <T id="dominio-gla" /> → Ca²⁺ → fosfatidilserina. La <T id="vkor" /> recicla la vitamina y la <T id="warfarina" /> bloquea ese reciclaje.</>,
        <><b>Frenos</b>: antitrombina (+ heparán sulfato), TFPI, proteína C/S con trombomodulina, PGI₂ y NO. <b>Fibrinólisis</b>: plasminógeno → plasmina (tPA, uPA), frenada por PAI-1/2, α2-antiplasmina y TAFI; su huella es el <T id="dimero-d" />.</>,
        <>Fármacos: anti-vitamina K (VKOR, INR), heparinas (vía antitrombina: HNF anti-IIa y anti-Xa con TTPa, HBPM sobre todo anti-Xa), ACOD (Xa o IIa directos), aspirina (COX-1), inhibidores de P2Y₁₂, de GPIIb/IIIa, de fosfodiesterasa y de PAR-1.</>,
      ]}
    >
      <p>
        La sangre tiene que resolver un problema de ingeniería incómodo: ser <b>líquida</b> durante toda la vida dentro de un circuito
        cerrado y, al mismo tiempo, poder volverse <b>sólida en segundos</b> —pero solo en el milímetro cuadrado donde hay una brecha—.
        La <T id="hemostasia" /> es el sistema que logra las dos cosas a la vez. Este módulo lo recorre entero: el tapón de plaquetas, la
        cascada que fabrica fibrina, los frenos que impiden que el coágulo crezca de más, el sistema que lo retira después y, al final,
        los fármacos que se usan para intervenir en cada punto.
      </p>

      {/* ═══════════════════ 1 · Visión general ═══════════════════ */}
      <Sec id="vision" />
      <p>
        Clásicamente se describen <b>tres fases</b>. Conviene fijarlas desde el principio porque toda la terminología cuelga de ellas:
      </p>
      <div className="grid-3">
        <div className="card">
          <h4>1 · Hemostasia primaria</h4>
          <p>Vasoconstricción y <b>tapón plaquetario</b>. Protagonistas: endotelio, vWF y <T id="plaqueta">plaquetas</T>. Escala de tiempo: <b>segundos</b>. Resultado: un tapón que frena la hemorragia pero es blando y se desharía con la presión.</p>
        </div>
        <div className="card">
          <h4>2 · Hemostasia secundaria</h4>
          <p>La <b>cascada de coagulación</b>: una serie de proteasas que terminan generando trombina, que convierte el fibrinógeno en <T id="fibrina" />. Escala: <b>minutos</b>. Resultado: una malla que atrapa el tapón y lo convierte en coágulo.</p>
        </div>
        <div className="card">
          <h4>3 · Fibrinólisis</h4>
          <p>La <b>plasmina</b> digiere la fibrina a medida que la pared cicatriza, y deja productos de degradación como el dímero D. Escala: <b>horas a días</b>. Resultado: el vaso vuelve a ser permeable.</p>
        </div>
      </div>
      <Callout kind="warning" title="Ojo: «primaria» y «secundaria» no significan «antes» y «después»">
        Las dos empiezan en el mismo instante. La plaqueta activada es, literalmente, el <b>suelo</b> sobre el que se monta la cascada
        (expone fosfatidilserina), y la trombina de la cascada es uno de los activadores más potentes de la plaqueta. Son dos procesos
        acoplados por realimentación, no dos pasos en serie. <Cite id="palta-2014" also={['statpearls-cascada']} />
      </Callout>

      <p>
        Lo que mantiene la sangre líquida no es la ausencia de factores procoagulantes —están todos ahí, circulando— sino que están en
        forma de <T id="zimogeno">zimógenos</T> y que hay un conjunto de frenos activos permanentemente. La hemostasia es, en el fondo,
        un <b>equilibrio dinámico</b>:
      </p>
      <Diagram title="La balanza hemostática" sub="Quita componentes de un lado o del otro y mira hacia dónde se inclina el sistema. Los pesos son ilustrativos.">
        <HemostasisBalance />
      </Diagram>

      <Callout kind="analogy" title="Un sistema de control con umbral, ganancia y frenos">
        <p>Si vinieras de la teoría de control, dibujarías este sistema con cuatro propiedades deliberadas:</p>
        <ul>
          <li><b>Entrada local y binaria</b>: el <T id="factor-tisular" /> está fuera del vaso. Mientras el endotelio esté intacto, la entrada vale 0; la lesión la pone a 1. El disparador no es una concentración global, es una <i>condición geométrica</i>.</li>
          <li><b>Ganancia enorme</b>: cada enzima activa muchas moléculas del siguiente paso. Si cada escalón tiene ganancia <Tex>g</Tex> y hay <Tex>n</Tex> escalones, la amplificación total es <Tex>{String.raw`G = \prod_{i=1}^{n} g_i`}</Tex>: unas pocas moléculas de FT terminan produciendo del orden de 10¹³ moléculas de fibrina. Esa es la razón de ser de la «cascada».</li>
          <li><b>Realimentación positiva</b>: la trombina reactiva los factores V, VIII y XI y activa las plaquetas, es decir, aumenta su propia producción. Un lazo positivo convierte un estímulo pequeño en una respuesta de todo o nada (un <i>switch</i>).</li>
          <li><b>Frenos que acotan el dominio</b>: antitrombina, TFPI y proteína C son realimentación <b>negativa</b>, y además están anclados al endotelio sano, no en el plasma a secas. El resultado es que la respuesta explota dentro de la lesión y se apaga en cuanto se sale de ella.</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          Un lazo positivo con ganancia alta y sin frenos es un sistema inestable: se coagularía todo el torrente. Por eso el tema real
          de este módulo no es «cómo se coagula» sino <b>cómo se acota la coagulación</b>.
        </p>
      </Callout>

      {/* ═══════════════════ 2 · Primaria ═══════════════════ */}
      <Sec id="primaria" />
      <p>
        La plaqueta llega a la escena como un disco liso de 2–3 µm que lleva días circulando sin pegarse a nada. En milisegundos tiene que
        reconocer que hay una brecha, frenar en medio del flujo, pegarse, avisar a las demás y unirse a ellas. Cada uno de esos verbos es
        un receptor concreto. Si quieres repasar de dónde sale la plaqueta y qué lleva dentro, está en el{' '}
        <Link to="/m/trombopoyesis#plaqueta-humana">módulo de trombopoyesis</Link>.
      </p>

      <Diagram title="Hemostasia primaria paso a paso" sub="Avanza por los cuatro pasos: fíjate en qué receptor se ilumina abajo en cada uno." tag="Interactivo">
        <PlateletPlugSteps />
      </Diagram>

      <h3 id="adhesion-detalle">Adhesión: por qué hace falta el vWF</h3>
      <p>
        En una arteriola el plasma se mueve rápido y la pared sufre una <b>cizalla</b> alta. A esas velocidades, una plaqueta no puede
        enganchar directamente el colágeno: la unión tardaría más de lo que tarda en pasar de largo. El{' '}
        <T id="vwf" /> resuelve el problema porque es un multímero muy largo que, al estirarse por el propio flujo, expone sus sitios de
        unión: queda pegado al colágeno por un extremo y captura el <T id="gp-ib-ix-v" /> de la plaqueta por el otro. Esa unión es de
        <b> cinética rápida</b> (se forma y se rompe deprisa): frena la plaqueta y la hace rodar, como una pelota con velcro. Ya frenada,
        las uniones lentas y firmes —la integrina GPIa/IIa (α₂β₁) y el <T id="gp-vi">GPVI</T>— la fijan al colágeno, y el GPVI dispara la
        señal intracelular que la activa. <Cite id="yun-2016" also={['palta-2014']} />
      </p>
      <Callout kind="key" title="Regla práctica">
        Con cizalla alta (arterias, microcirculación) manda el <b>vWF–GPIb</b>; con cizalla baja (venas) la plaqueta puede engancharse
        directamente al colágeno. Por eso el vWF importa sobre todo en el sangrado mucocutáneo de vasos pequeños.
      </Callout>

      <h3 id="activacion-detalle">Activación: de disco a erizo</h3>
      <p>La plaqueta activada hace cuatro cosas a la vez:</p>
      <ol>
        <li><b>Cambia de forma</b>: el citoesqueleto de actina se reorganiza, aparecen filopodios y la superficie aumenta mucho.</li>
        <li><b>Expone <T id="fosfatidilserina" /></b>: el fosfolípido negativo pasa a la cara externa de la membrana. Esto es lo que convierte a la plaqueta en la plataforma de la coagulación (el «PF3» de los esquemas clásicos).</li>
        <li><b>Vacía sus gránulos</b>: los <T id="granulos-densos">δ</T> sueltan ADP, ATP, Ca²⁺ y serotonina; los <T id="granulos-alfa">α</T>, vWF, fibrinógeno, factor V, fibronectina y PF4. <Cite id="palta-2014" /></li>
        <li><b>Fabrica <T id="txa2" /></b> a partir de fosfolípidos de membrana: fosfolipasa A₂ → ácido araquidónico → (COX-1) → PGH₂ → (tromboxano-sintasa) → TXA₂.</li>
      </ol>
      <p>
        ADP, TXA₂ y trombina actúan sobre receptores acoplados a proteína G de las plaquetas vecinas (<T id="p2y12">P2Y₁₂</T> y P2Y₁, TP,
        y <T id="par">PAR-1/PAR-4</T>), suben el Ca²⁺ citosólico y las activan a su vez. <Cite id="yun-2016" /> Es realimentación positiva
        local: el reclutamiento crece de forma explosiva mientras haya estímulo, y se apaga en cuanto la concentración de agonistas cae
        al alejarse de la lesión (difusión + el endotelio sano con sus PGI₂, NO y ADPasa CD39).
      </p>
      <Callout kind="concept" title="«Inside-out» y «outside-in»">
        La GPIIb/IIIa está siempre en la membrana (~80 000 copias) pero en conformación cerrada. La señal interna de activación la abre
        («de dentro afuera») y solo entonces une fibrinógeno con alta afinidad. Después, la unión del ligando manda a su vez señal hacia
        dentro («de fuera adentro»), que refuerza la secreción y provoca la retracción del coágulo. Es un receptor <b>bidireccional</b>:
        por eso bloquearlo es el antiplaquetario más potente que existe.
      </Callout>

      {/* ═══════════════════ 3 · Cascada ═══════════════════ */}
      <Sec id="cascada" />
      <p>
        El tapón plaquetario es inmediato pero frágil. Para consolidarlo hace falta fibrina, y para fabricar fibrina hace falta
        <b> trombina</b>. La cascada es la maquinaria que la produce. Casi todos sus componentes son zimógenos que circulan inactivos y
        que se activan por un corte proteolítico (se les añade una «a»: VII → VIIa). Hay dos tipos de piezas, y confundirlas es el error
        más común:
      </p>
      <div className="grid-2">
        <div className="card">
          <h4>Proteasas (enzimas)</h4>
          <p>Cortan al siguiente factor: XIIa, XIa, IXa, Xa, VIIa, IIa (trombina). Todas son <b>proteasas de serina</b>, de la misma familia que la tripsina.</p>
        </div>
        <div className="card">
          <h4>Cofactores (aceleradores)</h4>
          <p>No cortan a nadie: forman el complejo y disparan la velocidad del vecino. Son el <b>FT (III)</b>, el <b>VIIIa</b> y el <b>Va</b>. El VIIIa multiplica por ~10⁵ la actividad del IXa sobre el X. Sin cofactor, la reacción existe pero es irrelevante en tiempo real.</p>
        </div>
      </div>

      <Diagram title="Cascada de la coagulación: apaga un factor" sub="Clic en cualquier factor para simular su deficiencia (o el efecto de un fármaco) y observar qué complejo deja de montarse y qué prueba se alarga." tag="Interactivo">
        <CascadeExplorer />
      </Diagram>

      <h3 id="factores-tabla">Los factores, uno a uno</h3>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr><th>Factor</th><th>Nombre</th><th>Papel</th><th>Vía</th><th>¿Vitamina K?</th></tr>
          </thead>
          <tbody>
            <tr><td className="num">I</td><td>Fibrinógeno</td><td>Sustrato final</td><td>común</td><td>no</td></tr>
            <tr><td className="num">II</td><td>Protrombina</td><td>Zimógeno → trombina</td><td>común</td><td><b>sí</b></td></tr>
            <tr><td className="num">III</td><td>Factor tisular (tromboplastina)</td><td>Cofactor y disparador</td><td>extrínseca</td><td>no</td></tr>
            <tr><td className="num">IV</td><td>Calcio (Ca²⁺)</td><td>Puente entre los dominios Gla y la membrana</td><td>todas</td><td>no</td></tr>
            <tr><td className="num">V</td><td>Proacelerina («lábil»)</td><td>Cofactor de la protrombinasa</td><td>común</td><td>no</td></tr>
            <tr><td className="num">VII</td><td>Proconvertina</td><td>Proteasa con el FT</td><td>extrínseca</td><td><b>sí</b></td></tr>
            <tr><td className="num">VIII</td><td>Antihemofílico («lábil»)</td><td>Cofactor de la tenasa</td><td>intrínseca</td><td>no</td></tr>
            <tr><td className="num">IX</td><td>Christmas</td><td>Proteasa de la tenasa</td><td>intrínseca</td><td><b>sí</b></td></tr>
            <tr><td className="num">X</td><td>Stuart-Prower</td><td>Proteasa de la protrombinasa</td><td>común</td><td><b>sí</b></td></tr>
            <tr><td className="num">XI</td><td>Antecedente tromboplastínico</td><td>Proteasa amplificadora</td><td>intrínseca</td><td>no</td></tr>
            <tr><td className="num">XII</td><td>Hageman</td><td>Proteasa de contacto</td><td>intrínseca</td><td>no</td></tr>
            <tr><td className="num">XIII</td><td>Estabilizante de la fibrina</td><td>Transglutaminasa (entrecruza)</td><td>común</td><td>no</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        No existe el «factor VI» (era el Va, se retiró de la lista). La precalicreína y el cininógeno de alto peso molecular, de la fase
        de contacto, nunca recibieron número. Los factores V y VIII se llaman <b>lábiles</b> porque pierden actividad en la sangre
        almacenada: por eso el plasma fresco congelado se congela rápido. <Cite id="palta-2014" />
      </p>
      <Callout kind="extra" title="Dónde se fabrican">
        Casi todos los factores se sintetizan en el <b>hígado</b>; las excepciones son el factor III (factor tisular, en las células
        extravasculares), el IV (el calcio, que es un ion) y el <b>VIII</b>, que procede sobre todo del endotelio y no del hepatocito.{' '}
        <Cite id="palta-2014" /> El <b>vWF</b> lo fabrican el endotelio (cuerpos de Weibel-Palade) y el <T id="megacariocito" />.
      </Callout>
      <Callout kind="exam" title="Correlación de una línea">
        <b>Hemofilia A = déficit del factor VIII; hemofilia B = déficit del factor IX</b>. Las dos alargan el TTPa con TP normal, porque
        los dos factores están en la rama intrínseca (la tenasa).
      </Callout>

      {/* ═══════════════════ 4 · Modelo celular ═══════════════════ */}
      <Sec id="celular" />
      <p>
        La cascada clásica de dos vías paralelas es de 1964 y sigue siendo la mejor forma de entender el <b>laboratorio</b>: el TP y el
        TTPa son, literalmente, cada una de las dos ramas metidas en un tubo. Pero como descripción de lo que pasa en el cuerpo tiene
        agujeros que no se pueden tapar: <Cite id="palta-2014" also={['smith-2015']} />
      </p>
      <ul>
        <li>Quien <b>carece de factor XII</b>, de precalicreína o de cininógeno de alto peso molecular <b>no sangra</b>, aunque su TTPa sea larguísimo. Si la vía intrínseca fuera una ruta fisiológica independiente, debería sangrar.</li>
        <li>Quien carece de <b>factor XI</b> sangra poco y de forma impredecible.</li>
        <li>Al revés: quien carece de <b>VIII o IX</b> sangra mucho, aunque su «vía extrínseca» esté intacta y debería bastar para activar el X. Si de verdad fueran dos vías paralelas y redundantes, la hemofilia no existiría.</li>
      </ul>
      <p>
        La solución es dejar de pensar en vías y empezar a pensar en <b>superficies</b>. Eso es el{' '}
        <T id="modelo-celular">modelo celular</T> de Hoffman y Monroe (2001): las mismas reacciones, pero ordenadas por el lugar donde
        ocurren y en tres fases que se solapan. <Cite id="hoffman-2001" also={['palta-2014']} />
      </p>

      <Diagram title="Modelo celular: iniciación, amplificación y propagación" sub="Mira la barra de trombina: las dos primeras fases casi no producen trombina; su función es preparar la tercera." tag="Interactivo">
        <CellBasedModel />
      </Diagram>

      <Callout kind="key" title="La idea que hay que llevarse">
        El déficit de VIII o de IX no impide <b>iniciar</b> la coagulación (el FT–VIIa funciona): impide <b>propagarla</b>. Se forma
        algo de trombina, pero sin tenasa no hay estallido de trombina y el coágulo que resulta es escaso y fácil de lisar. Por eso la
        hemofilia sangra tarde y en profundidad (articulaciones, músculo), y no como un trastorno de plaquetas.
      </Callout>

      <Callout kind="analogy" title="Dos modelos del mismo circuito">
        <p>
          La cascada clásica es el <b>grafo de dependencias</b>: dice qué necesita qué. El modelo celular añade la dimensión que faltaba,
          <b> dónde se ejecuta cada paso</b> y con qué localidad. Es el salto de «este cálculo depende de aquel» a «este cálculo se hace
          en esta caché, y si los operandos no están en la misma superficie, la velocidad cae varios órdenes de magnitud».
        </p>
        <p style={{ marginBottom: 0 }}>
          Y ese factor de escala es literal: montar la protrombinasa sobre una membrana con fosfatidilserina acelera la producción de
          trombina en torno a <Tex>10^5</Tex> veces respecto a los mismos componentes sueltos en solución. La «localización» no es un
          detalle, es el mecanismo de control: lo que no está sobre la plaqueta de la lesión, prácticamente no reacciona.
        </p>
      </Callout>

      {/* ═══════════════════ 5 · Trombina y fibrina ═══════════════════ */}
      <Sec id="fibrina" />
      <p>
        Vale la pena detenerse en la <T id="trombina" />, porque no es «la enzima que hace fibrina»: es el nodo donde converge y desde el
        que se reparte todo el sistema. Haz la lista y verás que toca las tres fases:
      </p>
      <div className="grid-2">
        <div className="card"><h4>Como procoagulante</h4><p>Fibrinógeno → fibrina · activa el XIII (entrecruza) · reactiva V, VIII y XI (realimentación positiva) · activa las plaquetas por PAR-1/PAR-4.</p></div>
        <div className="card"><h4>Como anticoagulante y antifibrinolítico</h4><p>Unida a la <T id="trombomodulina" /> del endotelio sano, activa la <T id="proteina-c" /> (que destruye Va y VIIIa) y activa el <T id="tafi" />, que frena la lisis del coágulo recién hecho.</p></div>
      </div>
      <Callout kind="concept" title="La misma enzima con dos personalidades">
        Lo que decide si la trombina es procoagulante o anticoagulante no es la molécula, sino <b>dónde está</b>. En la lesión, rodeada de
        plaquetas y fibrinógeno, coagula; a un milímetro de allí, sobre endotelio intacto con trombomodulina, hace exactamente lo
        contrario. Es el mecanismo que dibuja el borde del coágulo. <Cite id="palta-2014" />
      </Callout>

      <p>
        El <T id="fibrinogeno" /> es la proteína más grande del plasma (~340 kDa, ~45 nm) y supone alrededor del 7 % de las proteínas
        plasmáticas. Tiene seis cadenas (2 Aα, 2 Bβ, 2 γ) organizadas en una región central <b>E</b> y dos regiones <b>D</b> en los
        extremos. Su conversión en fibrina es un ejemplo precioso de autoensamblaje controlado por un interruptor proteolítico:
      </p>
      <Diagram title="De fibrinógeno a red entrecruzada" sub="Cuatro pasos: tapas puestas → la trombina las quita → encaje pomo-hueco → enlaces covalentes del XIIIa." tag="Interactivo">
        <FibrinPolymerization />
      </Diagram>
      <p className="small muted">
        Los <T id="fibrinopeptidos">fibrinopéptidos A y B</T> actúan como tapas de seguridad: mientras están puestos, las moléculas se
        repelen electrostáticamente. La trombina quita primero el A (que basta para formar fibras finas) y después el B (que permite la
        agregación lateral y fibras más gruesas). <Cite id="weisel-2017" /> El <T id="factor-xiii">XIIIa</T> remata con enlaces covalentes
        γ–γ, y además fija la α2-antiplasmina a la red: el coágulo nace ya protegido de la plasmina.
      </p>
      <Callout kind="extra" title="Y luego se encoge">
        Las plaquetas atrapadas en la malla tiran de ella con su actina-miosina a través de la GPIIb/IIIa: es la <b>retracción del
        coágulo</b>, que aprieta los bordes de la herida y exprime el suero. Es también la razón de que un coágulo in vitro se separe del
        suero, y de que el <T id="suero" /> no tenga ya fibrinógeno.
      </Callout>

      {/* ═══════════════════ 6 · Vitamina K ═══════════════════ */}
      <Sec id="vitamina-k" />
      <p>
        Los factores II, VII, IX y X y las proteínas C y S salen del ribosoma incompletos. Necesitan una modificación postraduccional:
        la <b>γ-carboxilación</b> de 9–12 glutamatos de su extremo N, que los convierte en γ-carboxiglutamato (Gla). La enzima es la
        γ-glutamil-carboxilasa (GGCX) del retículo endoplásmico, y su cofactor es la <T id="vitamina-k" /> reducida, que se consume
        oxidándose a 2,3-epóxido en cada reacción. <Cite id="tie-2016" />
      </p>

      <Diagram title="Para qué sirve el dominio Gla" sub="Compara el factor carboxilado con el que no lo está: el problema no es que no funcione, es que no se queda donde debe." tag="Interactivo">
        <GlaAnchor />
      </Diagram>
      <p>
        La lógica es elegante: la doble carga negativa del Gla une Ca²⁺, y el Ca²⁺ hace de puente con la{' '}
        <T id="fosfatidilserina" /> que la plaqueta activada acaba de exponer. El factor queda así <b>anclado y concentrado</b> justo en
        la membrana de la lesión. Sin carboxilar, la proteína existe y hasta conserva su sitio catalítico, pero flota libre y la reacción
        se vuelve insignificante. Es un mecanismo de direccionamiento, no de encendido.
      </p>

      <Diagram title="El ciclo de la vitamina K y la warfarina" sub="Pulsa «con warfarina» para bloquear la VKOR." tag="Interactivo">
        <VitaminKCycle />
      </Diagram>

      <Callout kind="exam" title="Los seis dependientes de vitamina K">
        <b>II, VII, IX y X</b> (procoagulantes) más <b>proteína C y proteína S</b> (anticoagulantes). Mnemotecnia clásica: «1972» (10-9-7-2)
        y le añades C y S. Fíjate en la simetría: la vitamina K es necesaria tanto para frenar como para coagular, y por eso la warfarina
        también baja los frenos. <Cite id="tie-2016" also={['statpearls-warfarina']} />
      </Callout>
      <Callout kind="extra" title="Por qué la warfarina tarda días">
        Bloquear la VKOR no destruye los factores que ya están circulando: solo impide fabricar los nuevos. El efecto aparece a medida que
        se eliminan los antiguos, cada uno a su ritmo. El <b>VII</b> tiene la vida media más corta, por eso el TP (el INR) se mueve
        primero; la protrombina, la más larga, es la que marca cuándo el efecto es realmente completo. La proteína C también tiene vida
        media corta, así que en los primeros días la warfarina puede quitar antes el freno que el acelerador: un detalle mecanístico que
        explica por qué se solapa con heparina al principio.
      </Callout>

      {/* ═══════════════════ 7 · Pruebas ═══════════════════ */}
      <Sec id="pruebas" />
      <p>
        Las dos pruebas básicas de coagulación son, simplemente, <b>la cascada reproducida en un tubo</b>, arrancada por un extremo o por
        el otro. Entender cómo se hacen vuelve obvio qué mide cada una.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr><th style={{ width: 110 }}>Prueba</th><th>Qué se añade al plasma</th><th>Qué vía mide</th><th>Factores que la alargan</th><th>Valor aprox.</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><b>TP</b><div className="small muted">tiempo de protrombina</div></td>
              <td>Tromboplastina (factor tisular + fosfolípidos) y Ca²⁺</td>
              <td>Extrínseca + común</td>
              <td>VII · X · V · II · I</td>
              <td className="num">11–13,5 s</td>
            </tr>
            <tr>
              <td><b>TTPa</b><div className="small muted">tromboplastina parcial activada</div></td>
              <td>Activador de contacto (caolín, sílice, ácido elágico), fosfolípidos sin FT («tromboplastina parcial») y Ca²⁺</td>
              <td>Intrínseca + común</td>
              <td>XII · XI · IX · VIII · X · V · II · I</td>
              <td className="num">25–30 s (curso; 25–35 s según el laboratorio)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        «Parcial» en TTPa significa «sin factor tisular»: solo se aportan los fosfolípidos. Por eso la prueba no puede usar la vía
        extrínseca y hay que arrancarla activando el factor XII con una superficie. <Cite id="statpearls-ttpa" also={['statpearls-tp']} />
      </p>

      <Callout kind="concept" title="El tubo de citrato (tapón celeste) y por qué 9:1">
        <ol style={{ marginBottom: 0 }}>
          <li>La sangre se extrae en un <T id="tubo-citrato">tubo con citrato</T> de sodio al 3,2 %, en proporción <b>9 partes de sangre por 1 de citrato</b>. El citrato <b>quela el Ca²⁺</b> y detiene la coagulación de forma <i>reversible</i>.</li>
          <li>Se centrifuga para obtener plasma (que conserva el fibrinógeno y los factores; el <T id="suero" /> no serviría, porque ya ha consumido ambos).</li>
          <li>Se añade el reactivo correspondiente (tromboplastina completa para el TP, activador + fosfolípidos para el TTPa).</li>
          <li>Se <b>devuelve el Ca²⁺</b> y se cronometra hasta que aparece el coágulo.</li>
        </ol>
        <p style={{ margin: '8px 0 0' }}>
          La proporción importa: si el tubo se llena de menos, sobra citrato para la sangre que hay y los tiempos salen falsamente
          alargados. Y por eso las pruebas de coagulación <b>no</b> se piden en el tubo morado de <T id="edta" />, que quela el calcio de
          forma prácticamente irreversible: ese es el de la biometría hemática.
        </p>
      </Callout>

      <p>
        El <T id="inr" /> existe porque cada lote de tromboplastina tiene una sensibilidad distinta y los segundos no son comparables entre
        laboratorios. Se corrige con el <i>índice de sensibilidad internacional</i> (ISI) del reactivo:
      </p>
      <div style={{ textAlign: 'center' }}>
        <Tex block>{String.raw`\mathrm{INR} = \left(\frac{\mathrm{TP}_{\text{paciente}}}{\mathrm{TP}_{\text{normal medio}}}\right)^{\mathrm{ISI}}`}</Tex>
      </div>
      <p className="small muted">
        Es una normalización por calibración del reactivo, no una unidad nueva: con ISI = 1 el INR es simplemente el cociente de tiempos.
        Se usa para dosificar los anti-vitamina K (objetivo habitual 2–3). <Cite id="openstax-anticoag" also={['statpearls-tp']} />
      </p>

      <Callout kind="exam" title="Cómo razonar un patrón TP/TTPa">
        <ul style={{ marginBottom: 0 }}>
          <li><b>Solo el TP alargado</b> → el problema está en lo exclusivo de la vía extrínseca: el <b>factor VII</b>.</li>
          <li><b>Solo el TTPa alargado</b> → lo exclusivo de la intrínseca: <b>XII, XI, IX u VIII</b> (hemofilias) o heparina no fraccionada.</li>
          <li><b>Los dos alargados</b> → vía común (<b>X, V, II, fibrinógeno</b>), o algo que afecta a todo el sistema (hepatopatía, falta de vitamina K avanzada, consumo).</li>
          <li><b>Los dos normales pero el paciente sangra</b> → el <b>factor XIII</b> (el coágulo se forma y luego se deshace) o un problema de plaquetas o del vWF: nada de eso lo ve el TP/TTPa.</li>
        </ul>
      </Callout>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        Los apuntes del curso dan <b>TP 11–13,5 s</b> y <b>TTPa 25–30 s</b>. La literatura abierta sitúa el TTPa estándar alrededor de los{' '}
        <b>35 s</b>, con intervalos que dependen del analizador y del reactivo de cada laboratorio. <Cite id="statpearls-ttpa" /> Para el
        examen, responde con las cifras del curso; en la práctica, siempre se usa el intervalo de referencia del laboratorio que informa.
      </Callout>

      {/* ═══════════════════ 8 · Control ═══════════════════ */}
      <Sec id="control" />
      <p>
        Si la cascada tiene ganancia de 10¹³, la pregunta importante es por qué no se coagula todo el árbol vascular cada vez que te
        muerdes el labio. La respuesta son cuatro sistemas de freno, todos ellos <b>anclados al endotelio sano</b>, es decir, activos
        justo donde la coagulación debe parar:
      </p>
      <Diagram title="Los cuatro frenos naturales" sub="Elige un freno y mira qué punto del sistema bloquea." tag="Interactivo">
        <NaturalAnticoagulants />
      </Diagram>

      <div className="table-wrap" style={{ marginTop: 16 }}>
        <table className="data">
          <thead><tr><th>Freno</th><th>Origen</th><th>A quién inhibe</th><th>Detalle mecanístico</th></tr></thead>
          <tbody>
            <tr>
              <td><b><T id="antitrombina" /></b></td><td>Hígado; actúa sobre el endotelio</td><td>IIa, Xa (también IXa, XIa, XIIa)</td>
              <td><T id="serpina">Serpina</T>: trampa suicida con complejo covalente irreversible. El heparán sulfato endotelial (y la heparina) la acelera ~1 000 veces. <Cite id="palta-2014" /></td>
            </tr>
            <tr>
              <td><b><T id="tfpi" /></b></td><td>Endotelio</td><td>Xa y, a través de él, el complejo FT–VIIa</td>
              <td>Inhibidor de tipo Kunitz: el dominio K2 atrapa al Xa y el K1 bloquea al VIIa. Apaga la iniciación. <Cite id="smith-2015" /></td>
            </tr>
            <tr>
              <td><b><T id="proteina-c" /> + proteína S</b></td><td>Hígado (dependientes de vitamina K); activación en el endotelio</td><td>Cofactores Va y VIIIa</td>
              <td>Trombina + <T id="trombomodulina" /> + EPCR → proteína C activada. Es realimentación negativa pura: la trombina ordena frenar la producción de trombina.</td>
            </tr>
            <tr>
              <td><b><T id="prostaciclina" /> y NO</b></td><td>Endotelio intacto</td><td>La plaqueta (adhesión y agregación)</td>
              <td>Suben AMPc y GMPc → baja el Ca²⁺ → la GPIIb/IIIa no se abre. Antagonizan al TXA₂. <Cite id="palta-2014" /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <Callout kind="key" title="Fíjate en el patrón">
        Los tres frenos de la cascada atacan <b>niveles distintos</b> del mismo circuito: el TFPI, la entrada (iniciación); la
        antitrombina, las enzimas (IIa, Xa); la proteína C, los cofactores (Va, VIIIa). Es exactamente lo que harías al diseñar un sistema
        que no puede permitirse un fallo: frenos redundantes en serie y en puntos independientes. Y el cuarto, PGI₂/NO, actúa sobre la
        otra rama entera, la plaquetaria.
      </Callout>

      {/* ═══════════════════ 9 · Fibrinólisis ═══════════════════ */}
      <Sec id="fibrinolisis" />
      <p>
        El coágulo es una reparación provisional: en cuanto la pared se repara hay que retirarlo. De eso se encarga la{' '}
        <T id="fibrinolisis" />. La enzima efectora es la <T id="plasmina" />, que circula como plasminógeno y se activa por dos rutas:
        el <T id="tpa">tPA</T> del endotelio (fibrinólisis intravascular, la que disuelve el trombo) y el uPA o uroquinasa (sobre todo
        extravascular, más ligada a la remodelación tisular). <Cite id="chapin-2015" />
      </p>

      <Diagram title="El sistema fibrinolítico" sub="Activa y desactiva cada pieza y observa la velocidad de lisis. Los inhibidores actúan en tres niveles distintos." tag="Interactivo">
        <FibrinolysisDiagram />
      </Diagram>

      <p>
        El detalle más bonito del sistema es <b>cómo consigue ser local</b>. El plasminógeno se fija por sus dominios <i>kringle</i> a las
        lisinas que la fibrina expone, y el tPA también. Libres en el plasma apenas reaccionan entre sí; sobre la fibrina quedan juntos y
        bien orientados, y la activación se dispara. Es decir: <b>el propio sustrato es el cofactor de su destrucción</b>. Y la plasmina
        unida a la fibrina está protegida de la α2-antiplasmina, mientras que la que se escapa al plasma es neutralizada en segundos.{' '}
        <Cite id="chapin-2015" />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Pieza</th><th>Origen</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td><b>tPA</b></td><td>Endotelio (lo libera la trombina, la bradicinina, la epinefrina, la estasis)</td><td>Activa el plasminógeno; solo es eficaz sobre la fibrina</td></tr>
            <tr><td><b>uPA</b></td><td>Endotelio, monocitos, epitelio renal</td><td>Activa el plasminógeno sin necesitar fibrina; menor afinidad; extravascular</td></tr>
            <tr><td><b><T id="pai-1">PAI-1</T></b></td><td>Endotelio, plaquetas, macrófagos, hepatocitos, adipocitos</td><td>Serpina: bloquea el tPA y el uPA (vida media del tPA libre, minutos)</td></tr>
            <tr><td><b>PAI-2</b></td><td>Leucocitos y placenta</td><td>Igual que el PAI-1; sube mucho en el embarazo</td></tr>
            <tr><td><b><T id="alfa2-antiplasmina" /></b></td><td>Hígado</td><td>Neutraliza la plasmina libre 1:1; el XIIIa la fija a la fibrina</td></tr>
            <tr><td><b><T id="tafi" /></b></td><td>Hígado; la activa la trombina-trombomodulina</td><td>Carboxipeptidasa: quita las lisinas de la fibrina → el plasminógeno ya no tiene dónde pegarse</td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="concept" title="El TAFI cierra el círculo">
        La misma trombina unida a trombomodulina que activa la proteína C (anticoagulante) activa el TAFI (antifibrinolítico). Es decir:
        cuando hay mucha trombina, el sistema deja de fabricar más coágulo <i>y</i> protege el que ya hay. Coagulación y fibrinólisis no
        son dos sistemas independientes: comparten sensor. <Cite id="chapin-2015" also={['palta-2014']} />
      </Callout>
      <Callout kind="extra" title="De dónde sale el dímero D">
        Cuando la plasmina corta fibrina <b>ya entrecruzada</b> por el XIIIa, los dos dominios D de moléculas vecinas quedan unidos por el
        enlace covalente y salen juntos: ese fragmento es el <T id="dimero-d" />. Por eso indica que ha habido coagulación <i>y</i> lisis,
        y no solo degradación de fibrinógeno circulante. <Cite id="chapin-2015" />
      </Callout>

      {/* ═══════════════════ 10 · Fármacos ═══════════════════ */}
      <Sec id="farmacos" />
      <p>
        Todo lo anterior sirve para leer la farmacología sin memorizarla: cada fármaco es un <b>punto de corte</b> en el esquema que ya
        conoces. Hay dos grandes familias, y la diferencia no es de potencia sino de diana: los <b>anticoagulantes</b> atacan la cascada
        (hemostasia secundaria) y los <b>antiplaquetarios</b>, el tapón (hemostasia primaria).
      </p>

      <Diagram title="Dónde actúa cada fármaco" sub="Haz clic en una fila de la tabla: la diana se marca con una ✕ sobre el esquema y abajo aparece el mecanismo." tag="Interactivo">
        <DrugTargets />
      </Diagram>

      <Callout kind="key" title="Las tres ideas que explican casi toda la tabla">
        <ol style={{ marginBottom: 0 }}>
          <li><b>La heparina no anticoagula: cataliza.</b> Todo su efecto pasa por la antitrombina. Y la diferencia entre la HNF y la HBPM es pura geometría: para inhibir la trombina, la heparina tiene que unir a la vez la antitrombina <i>y</i> la trombina, lo que exige una cadena larga (≥ 18 sacáridos); para inhibir el Xa basta con activar la antitrombina. Cadenas cortas = solo anti-Xa. <Cite id="statpearls-hbpm" also={['statpearls-heparina']} /></li>
          <li><b>La aspirina aprovecha que la plaqueta no tiene núcleo.</b> Acetila la COX-1 de forma irreversible; como la plaqueta no puede sintetizar enzima nueva, el efecto dura toda su vida (7–10 días) y solo se recupera al renovarse el pool. En la célula endotelial, que sí tiene núcleo, la COX se repone en horas: de ahí la ventaja de la dosis baja. <Cite id="openstax-antiplaq" also={['statpearls-antiplaq']} /></li>
          <li><b>Cuanto más abajo en el esquema, más potente y menos selectivo.</b> Bloquear P2Y₁₂ quita un amplificador; bloquear la GPIIb/IIIa quita el paso final común, por el que tiene que pasar la agregación venga de donde venga. <Cite id="statpearls-antiplaq" /></li>
        </ol>
      </Callout>

      <Callout kind="exam" title="Qué prueba vigila a cada uno">
        <b>Anti-vitamina K → TP/INR</b> (el VII, de vida media corta, cae primero). <b>Heparina no fraccionada → TTPa</b> (inhibe sobre
        todo IIa y Xa, que están en la vía intrínseca y la común). <b>HBPM y fondaparinux →</b> dosis fija, y si hace falta medirlos,
        <b> actividad anti-Xa</b> (no alargan el TTPa de forma fiable). <b>ACOD y antiplaquetarios →</b> sin control de rutina.{' '}
        <Cite id="openstax-anticoag" />
      </Callout>

      <Callout kind="analogy" title="Dónde pincharías tú el sistema">
        <p style={{ marginBottom: 0 }}>
          Mira la lista de dianas como si fuera un sistema en producción que hay que ralentizar sin tirarlo: puedes <b>cortar el
          suministro</b> (anti-vitamina K: los factores salen defectuosos de fábrica), <b>subir la ganancia del freno</b> que ya existe
          (heparinas, que no añaden un inhibidor nuevo sino que aceleran la antitrombina), <b>bloquear un nodo concreto</b> (ACOD: Xa o
          IIa) o <b>cortar las señales de reclutamiento</b> (antiplaquetarios). Y la elección tiene las mismas consecuencias que en
          ingeniería: cuanto más arriba cortas, más lento es el efecto y más difícil de revertir; cuanto más abajo, más inmediato y más
          global el riesgo de hemorragia.
        </p>
      </Callout>
    </Lesson>
  )
}
