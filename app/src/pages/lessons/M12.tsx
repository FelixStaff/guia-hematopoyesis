import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { FlowGating, ReceptorPathways, TFLineageMap, ToggleSwitch, TFS } from '../../components/diagrams/GeneRegulation'

const LINEAGE_OF: Record<string, string> = {
  runx1: 'Emergencia de las HSC', gata2: 'HSC y progenitores tempranos', gata1: 'Eritroide, megacariocítico (eosinófilo, mastocito)',
  fog1: 'Eritroide y megacariocítico', klf1: 'Eritroide tardío (β-globina)', pu1: 'Mieloide y linfoide', cebpa: 'Granulocítico (paso CMP → GMP)',
  cebpe: 'Granulocito terminal', ikaros: 'Linfoide (LMPP → CLP)', e2a: 'Linfocito B', ebf1: 'Linfocito B', pax5: 'Compromiso B',
  notch1: 'Linfocito T (timo)', gata3: 'Linfocito T temprano', tcf1: 'Linfocito T temprano',
}

export default function M12() {
  return (
    <Lesson
      num={12}
      objectives={[
        'Explicar por qué la decisión de linaje es, en última instancia, transcripcional, y distinguir el papel instructivo del permisivo de las citocinas.',
        'Asociar cada factor de transcripción maestro (GATA2, RUNX1, GATA1, FOG1, KLF1, PU.1, C/EBPα, C/EBPε, Ikaros, E2A, EBF1, Pax5, Notch1, GATA3, TCF-1) con su linaje y con lo que ocurre en el ratón knockout.',
        'Describir el antagonismo PU.1–GATA1 como un interruptor biestable y razonar con su retrato de fase (atractores, nulclinas, histéresis).',
        'Clasificar los receptores hematopoyéticos (tipo I con JAK-STAT, tirosina cinasa, acoplados a proteína G, Notch) y recorrer receptor → vía → efecto.',
        'Escribir el inmunofenotipo de la célula troncal humana (CD34⁺ CD38⁻ CD90⁺ CD45RA⁻ CD49f⁺) y compararlo con el del ratón (LSK, SLAM).',
      ]}
      summary={[
        <>La identidad de una célula es el <b>conjunto de genes encendidos</b>; lo deciden redes de <b>factores de transcripción</b>. Las citocinas llegan a esas redes a través de receptores y vías de señalización: unas veces solo permiten sobrevivir a células ya decididas (<b>permisivas</b>) y otras inclinan la decisión (<b>instructivas</b>: M-CSF y G-CSF en ratón).</>,
        <><b>GATA2</b> y <b>RUNX1</b>: HSC; <b>GATA1 + FOG1</b> y <b>KLF1</b>: eritroide y megacariocítico; <b>PU.1</b> y <b>C/EBPα</b> (<b>C/EBPε</b> al final): mieloide; <b>Ikaros, E2A, EBF1, Pax5</b>: B; <b>Notch1, GATA3, TCF-1</b>: T. El knockout de cada uno elimina «su» linaje (datos de ratón).</>,
        <><b>PU.1 y GATA1</b> se reprimen mutuamente y se autoactivan: es un <b>interruptor biestable</b> (como un flip-flop) con un estado intermedio «cebado». Bajar la autoactivación o inclinar con un estímulo hace caer a la célula en un atractor; la represión mutua le da <b>memoria</b> (histéresis).</>,
        <>Receptores: <b>tipo I</b> sin cinasa propia que usan <b>JAK → STAT</b> (EPO-R y c-Mpl con JAK2; G-CSF-R; IL-7R con γc y JAK3); <b>tirosina cinasa</b> (c-Kit/SCF, Flt3/Flt3L); <b>CXCR4</b> acoplado a proteína G (retención en el nicho); <b>Notch</b> por contacto (timo). SOCS/CIS apagan la señal JAK-STAT.</>,
        <>Célula troncal humana: <b>Lin⁻ CD34⁺ CD38⁻ CD90⁺ CD45RA⁻ (CD49f⁺)</b>; progenitoras: CD34⁺ CD38⁺. Ratón: <b>Lin⁻ Sca-1⁺ c-Kit⁺ (LSK) CD150⁺ CD48⁻</b>, y la HSC es CD34 baja. La citometría clasifica cada célula, un vector de fluorescencias, con umbrales sucesivos.</>,
      ]}
    >
      <p>
        El capítulo del libro y el <Link to="/m/regulacion">módulo de citocinas</Link> explican la hematopoyesis desde fuera: señales solubles que
        llegan a los progenitores. Este módulo, propio del programa de Medicina, baja un nivel: qué ocurre <b>dentro</b> de la célula cuando
        «decide» su linaje, qué proteínas leen esas señales y cómo se reconoce en el laboratorio a una <T id="celula-troncal">célula troncal</T> humana.
        Casi todo lo que se sabe de los factores de transcripción viene de <b>ratones knockout</b>; donde hay datos humanos, se indica.
      </p>

      <Sec id="por-que" />
      <p>
        Todas las células del cuerpo tienen el mismo genoma. Un eritroblasto y un neutrófilo son distintos porque tienen <b>encendidos genes
        distintos</b>: globinas y enzimas del hemo en uno; mieloperoxidasa y receptores de quimiocinas en el otro. Quien decide qué genes se
        encienden son los <T id="factor-transcripcion">factores de transcripción</T>: proteínas que se unen a secuencias concretas del ADN
        y activan o reprimen genes. Por eso, aunque las citocinas sean el desencadenante visible, la decisión de linaje es, en última
        instancia, <b>transcripcional</b>. <Cite id="orkin-zon-2008" />
      </p>
      <div className="grid-2">
        <div className="card" style={{ borderLeft: '4px solid var(--info)' }}>
          <h4>Programa intrínseco</h4>
          <p>Red de factores de transcripción y de la cromatina de la propia célula. Tiene <b>memoria</b>: una vez que un programa se instala, se mantiene aunque cambie el ambiente.</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid var(--warn)' }}>
          <h4>Ambiente</h4>
          <p>Citocinas, contacto con el nicho y quimiocinas. Llegan a la red a través de <T id="receptor">receptores</T> y vías de señalización que terminan modificando factores de transcripción.</p>
        </div>
      </div>
      <h3>¿Las citocinas deciden o solo dejan sobrevivir?</h3>
      <p>Durante décadas se discutieron dos modelos:</p>
      <ul>
        <li>
          <b>Permisivo o selectivo</b>: la célula elige su linaje por fluctuaciones internas (al azar) y la citocina solo permite que
          <i> sobrevivan y proliferen</i> las que ya eligieron el linaje adecuado. Ejemplo: al introducir receptores de EPO o de M-CSF en
          progenitores, no cambió su linaje. <Cite id="metcalf-2008" /> La EPO actúa así sobre las CFU-E: es sobre todo un
          factor de supervivencia (<Link to="/m/regulacion">módulo de citocinas</Link>).
        </li>
        <li>
          <b>Instructivo</b>: la señal <i>cambia</i> la decisión. Al introducir la cadena β del receptor de IL-2 en progenitores linfoides,
          estos empezaron a expresar el receptor del GM-CSF y a producir granulocitos y macrófagos. <Cite id="metcalf-2008" /> Siguiendo
          células individuales de ratón con imagen continua, el <b>M-CSF y el G-CSF</b> instruyen el destino de los progenitores
          <Cite id="rieger-2009" />, y el M-CSF induce directamente <b>PU.1</b> en HSC aisladas y las inclina hacia el destino mieloide sin
          favorecer su supervivencia. <Cite id="mossadegh-2013" />
        </li>
      </ul>
      <Callout kind="key">
        Las dos cosas ocurren. La red de factores de transcripción define <b>qué destinos son posibles</b> y con qué probabilidad; las
        citocinas a veces solo filtran (permisivas) y a veces inclinan la balanza (instructivas). El simulador de la sección 3 muestra que un
        mismo modelo admite ambas lecturas: el ruido elige cuando el estímulo es nulo, y el estímulo elige cuando es fuerte.
      </Callout>
      <Callout kind="analogy" title="Analogía: estado interno frente a eventos de entrada">
        Piensa en la célula como una <b>máquina de estados</b>. Los factores de transcripción activos son el <i>estado</i>; las citocinas son
        <i> eventos</i> de entrada. Una citocina permisiva es una <b>condición de guarda</b>: no elige la transición, solo impide que el proceso
        muera si no se cumple. Una citocina instructiva es un evento que <b>dispara una transición concreta</b>. Y como el estado tiene memoria,
        la misma entrada puede producir respuestas distintas en células con estados distintos (lo que en programación sería una función
        con estado, no una función pura).
      </Callout>

      <Sec id="factores" />
      <p>
        Un <b>factor de transcripción maestro</b> cumple tres condiciones: (1) es necesario para su linaje (el knockout lo elimina), (2) activa
        los genes característicos de ese linaje y (3) <b>reprime los programas alternativos</b>, a menudo reprimiendo a otros factores maestros.
        Muchos además se <b>autoactivan</b>, lo que estabiliza la decisión. <Cite id="orkin-zon-2008" also={['crispino-2017']} /> No actúan solos,
        sino en combinaciones: es un código combinatorio.
      </p>
      <Diagram title="Factores de transcripción maestros sobre la jerarquía" sub="Elige un factor: se colorean las células en las que es necesario y aparece qué le pasa al ratón knockout. Jerarquía simplificada (nomenclatura inglesa).">
        <TFLineageMap />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Factor</th><th>Linaje</th><th>Ratón knockout (ciencia básica)</th><th>Fuente</th></tr></thead>
          <tbody>
            {TFS.map((t) => (
              <tr key={t.id}>
                <td><b>{t.name}</b></td>
                <td>{LINEAGE_OF[t.id]}</td>
                <td className="small">{t.ko}</td>
                <td><Cite id={t.cite} also={t.also} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">
        «E10,5» = día embrionario 10,5 del ratón (la gestación dura ~19–20 días). Muchos knockouts son letales en el embrión, de modo que el
        papel en el adulto se estudia con deleciones condicionales.
      </p>
      <Callout kind="concept" title="Cómo leer la tabla: el knockout como «prueba de necesidad»">
        <p>
          Eliminar un gen y ver qué falta es la versión genética de quitar una pieza de una máquina. Si sin GATA1 no hay eritrocitos, GATA1 es
          <b> necesario</b> para la eritropoyesis. Fíjate en tres patrones:
        </p>
        <ul style={{ marginBottom: 0 }}>
          <li><b>Factores tempranos</b> (RUNX1, GATA2): su falta elimina <i>todos</i> los linajes definitivos, porque actúan en la célula troncal.</li>
          <li><b>Factores de rama</b> (PU.1): eliminan varios linajes a la vez (B, T, monocitos y granulocitos), pero no los eritroides: delatan qué linajes comparten un progenitor.</li>
          <li><b>Factores terminales</b> (KLF1, C/EBPε): las células se forman, pero no terminan de madurar o no funcionan.</li>
        </ul>
      </Callout>
      <Callout kind="analogy" title="Analogía: un knockout es una prueba de ablación">
        En aprendizaje automático, un estudio de ablación quita un componente del modelo y mide cuánto empeora. El knockout es lo mismo con un
        gen. Y como en una red neuronal, la ablación dice que una pieza es <i>necesaria</i>, pero no que sea <i>suficiente</i>: para eso hace
        falta el experimento inverso, expresarla a la fuerza (lo verás en el recuadro siguiente).
      </Callout>
      <Callout kind="warning" title="Ojo: «una vez elegido el linaje, no hay vuelta atrás»">
        <p>
          Los apuntes del curso lo presentan así, y como regla para el examen es correcta: en condiciones normales, una célula comprometida no
          vuelve a ser troncal ni cambia de linaje. Pero esa irreversibilidad <b>se mantiene activamente</b>, no es una imposibilidad física:
        </p>
        <ul style={{ marginBottom: 0 }}>
          <li>Las pro-B de ratón sin <b>Pax5</b> producen <i>in vitro</i> casi todos los linajes salvo B: EBF1 y Pax5 funcionan como un «doble cerrojo». <Cite id="boller-2014" also={['orkin-zon-2008']} /></li>
          <li>Si se fuerza la expresión de <b>C/EBPα</b> en linfocitos B ya diferenciados, se convierten en <b>macrófagos</b> (reprimen Pax5 y cooperan con PU.1). <Cite id="xie-2004" /></li>
          <li>Sin <b>Notch1</b>, los progenitores que llegan al timo se hacen linfocitos B. <Cite id="hosokawa-2021" /></li>
        </ul>
      </Callout>

      <Sec id="interruptor" />
      <p>
        El caso mejor estudiado de decisión binaria es la elección entre la rama <b>eritro-megacariocítica</b> (GATA1) y la rama
        <b> granulocítico-monocítica</b> (PU.1). Cuatro hechos experimentales definen el circuito:
      </p>
      <ol>
        <li><b>Se antagonizan.</b> Las proteínas GATA1 y PU.1 se unen físicamente y bloquean mutuamente su acción. <Cite id="orkin-zon-2008" also={['rosenbauer-2005']} /></li>
        <li><b>GATA reprime el gen de PU.1.</b> GATA1 (y en menor grado GATA2) reprime la transcripción de <i>SPI1</i>; en los progenitores tempranos, con GATA2, PU.1 queda en un nivel intermedio. <Cite id="chou-2009" /></li>
        <li><b>Se autoactivan.</b> Los genes de PU.1, GATA1 y GATA2 se regulan a sí mismos. <Cite id="chou-2009" also={['crispino-2017']} /></li>
        <li><b>Desplazar la balanza cambia el destino.</b> En el pez cebra, sin GATA1 los progenitores se hacen mieloides; sin PU.1, eritroides. <Cite id="orkin-zon-2008" /></li>
      </ol>
      <p>
        Huang y colaboradores convirtieron ese circuito en dos ecuaciones diferenciales, con <Tex>x</Tex> = PU.1 e <Tex>y</Tex> = GATA1: <Cite id="huang-2007" />
      </p>
      <Tex block>{String.raw`\begin{aligned}
\frac{dx}{dt} &= a\,\frac{x^n}{\theta^n + x^n} \;+\; b\,\frac{\theta^n}{\theta^n + y^n} \;-\; k\,x \;+\; s_P\\[4pt]
\frac{dy}{dt} &= \underbrace{a\,\frac{y^n}{\theta^n + y^n}}_{\text{autoactivación}} \;+\; \underbrace{b\,\frac{\theta^n}{\theta^n + x^n}}_{\text{represión por el otro}} \;-\; \underbrace{k\,y}_{\text{degradación}} \;+\; \underbrace{s_G}_{\text{señal externa}}
\end{aligned}`}</Tex>
      <p>
        Las funciones de Hill con <Tex>n = 4</Tex> son interruptores suaves: valen ~0 por debajo del umbral <Tex>\theta</Tex> y ~1 por encima.
        Los términos <Tex>{'s_P'}</Tex> y <Tex>{'s_G'}</Tex> (añadidos aquí) representan señales externas que favorecen a uno u otro factor,
        como una citocina instructiva.
      </p>
      <Diagram title="Simulador del interruptor PU.1–GATA1" sub="Retrato de fase: cada punto del plano es una célula con cierta cantidad de PU.1 y de GATA1; las flechas indican hacia dónde se mueve. Lanza progenitores o haz clic en el plano." tag="Simulación">
        <ToggleSwitch />
      </Diagram>
      <Callout kind="exam" title="Experimentos sugeridos">
        <ol style={{ margin: 0 }}>
          <li><b>Progenitor cebado</b> (a = 1, b = 1): hay <b>tres</b> atractores. Con poco ruido, las células se quedan en el centro, con PU.1 y GATA1 a la vez: es el estado «cebado» de coexpresión que describe el modelo. <Cite id="huang-2007" /></li>
          <li><b>Decisión</b>: baja la autoactivación a 0,6. El atractor central desaparece (pasa a ser un punto de silla) y el ruido reparte las células ~50/50 entre los dos destinos. Es una <b>bifurcación</b>: un cambio continuo de un parámetro produce un cambio cualitativo.</li>
          <li><b>Estímulo</b>: con a = 0,6, sube sG a 0,25 y lanza otra vez: casi todas van a GATA1 (instrucción). Pon sP en lugar de sG: casi todas van a PU.1.</li>
          <li><b>Memoria</b>: con sG = 0,25, el atractor de PU.1 desaparece. Vuelve sG a 0 y haz clic cerca del atractor de GATA1: la célula se queda allí aunque el estímulo ya no esté (histéresis).</li>
          <li><b>Sin represión mutua</b> (b = 0,3, a = 0): un solo atractor; no hay decisión posible. La represión cruzada es la que crea la biestabilidad.</li>
        </ol>
      </Callout>
      <Callout kind="analogy" title="Analogía: un flip-flop SR hecho de genes">
        <p>
          Un <b>biestable SR</b> (latch) son dos puertas NOR conectadas en cruz: la salida de cada una inhibe a la otra. Es exactamente la
          topología de PU.1 y GATA1. Tiene dos estados estables (Q = 0, Q = 1), unas entradas Set/Reset (aquí <Tex>{'s_G'}</Tex> y <Tex>{'s_P'}</Tex>)
          y, sobre todo, <b>memoria</b>: tras quitar la entrada, el estado persiste. En 2000 se construyó un interruptor así, con dos represores
          mutuos, en <i>E. coli</i>, y funcionó como una unidad de memoria celular. <Cite id="gardner-2000" />
        </p>
        <p style={{ marginBottom: 0 }}>
          En lenguaje de sistemas dinámicos, cada destino es un <b>atractor</b> y la frontera entre las dos cuencas (la variedad estable del
          punto de silla) es el «umbral» de la decisión. Si el modelo tuviera un potencial <Tex>V</Tex> con <Tex>{String.raw`\dot{\mathbf{x}} = -\nabla V`}</Tex>,
          las cuencas serían los valles del <T id="paisaje-waddington">paisaje de Waddington</T> del <Link to="/m/hematopoyesis-posnatal">módulo de
          hematopoyesis posnatal</Link> (sección «Más allá del árbol»). Este sistema no es exactamente un gradiente, pero la imagen de la bola que cae en un valle
          es una buena aproximación. <Cite id="brown-ceredig" />
        </p>
      </Callout>
      <Callout kind="warning" title="Ojo: un modelo didáctico, no la última palabra">
        Siguiendo con imagen en vivo a células individuales de ratón con PU.1 y GATA1 fluorescentes, Hoppe y colaboradores vieron que las
        dinámicas de ambas proteínas <b>no son compatibles</b> con que un cambio aleatorio de su cociente sea lo que <i>inicia</i> la decisión.
        <Cite id="hoppe-2016" /> El interruptor sigue siendo útil para entender la <b>consolidación</b> y la memoria de la decisión, pero el
        primer empujón puede venir de antes (de otros factores o de señales externas).
      </Callout>

      <Sec id="receptores" />
      <p>
        «Cada célula progenitora cuenta con receptores específicos», dicen los apuntes del curso: una célula solo responde a las citocinas
        para las que tiene receptor. Los receptores hematopoyéticos pertenecen a cuatro familias:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Familia</th><th>Ejemplos (CD)</th><th>Cómo transmite la señal</th><th>Fuente</th></tr></thead>
          <tbody>
            <tr><td><b>Receptor de citocinas de tipo I</b></td><td>EPO-R; c-Mpl (CD110, receptor de TPO); G-CSF-R (CD114); IL-3R, GM-CSF-R (cadena β común); IL-7R + γc</td><td>Sin actividad cinasa propia: usa <b>JAK</b> asociadas → fosforilan el receptor → <b>STAT</b> → núcleo</td><td><Cite id="morris-2018" /></td></tr>
            <tr><td><b>Receptor tirosina cinasa</b> (clase III)</td><td>c-Kit (CD117, ligando SCF); Flt3 (CD135, ligando Flt3L); c-Fms (receptor de M-CSF)</td><td>Dominio cinasa propio; <b>autofosforilación</b> → PI3K/AKT y RAS–MAPK</td><td><Cite id="lennartsson-2012" also={['metcalf-2008']} /></td></tr>
            <tr><td><b>Acoplado a proteína G</b> (7 TM)</td><td>CXCR4 (CD184, ligando CXCL12)</td><td>Proteína G heterotrimérica (Gαi): adhesión, migración, retención</td><td><Cite id="sugiyama-2006" /></td></tr>
            <tr><td><b>Notch</b></td><td>Notch1 (ligando DLL4)</td><td>Contacto célula–célula; proteólisis libera NICD, que actúa como factor de transcripción</td><td><Cite id="hosokawa-2021" /></td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="Receptor → vía → efecto" sub="Elige un receptor y avanza paso a paso. Las cuatro familias se dibujan con su arquitectura propia." tag="Interactivo">
        <ReceptorPathways />
      </Diagram>
      <h3>JAK-STAT, el cableado de las citocinas hematopoyéticas</h3>
      <p>
        Más de 50 citocinas usan la vía <T id="jak-stat">JAK-STAT</T>. <Cite id="morris-2018" /> El receptor de EPO, el de TPO y el de G-CSF son
        <b> homodímeros</b>; EPO-R y c-Mpl usan <b>JAK2</b> y, en el caso de la EPO, <b>STAT5</b>; el G-CSF-R puede unir varias JAK y su
        señal pasa sobre todo por <b>STAT3</b>. La IL-7 usa un heterodímero con la <b>cadena γ común</b> (γc), asociada a <b>JAK3</b>. Los
        frenos son las proteínas <b>SOCS/CIS</b>, que la propia vía induce (realimentación negativa) y que llevan el receptor a degradación o
        inhiben a la JAK, y la fosfatasa <b>SHP1</b>, que desfosforila a las JAK. <Cite id="morris-2018" also={['haase-2013']} />
      </p>
      <Callout kind="analogy" title="Analogía: una cola de mensajes con control de flujo">
        El receptor es un <i>endpoint</i>; la JAK, el servicio que valida la petición y «firma» (fosforila) el mensaje; la STAT, el mensaje que
        viaja al núcleo (el consumidor) y ejecuta la acción. SOCS es el <b>control de flujo</b>: cuanto más mensajes, más SOCS, y menos
        mensajes nuevos. Por eso una señal de citocina es un pulso que se apaga solo, aunque la citocina siga presente.
      </Callout>
      <Callout kind="key" title="Cerrar el círculo: los factores de transcripción deciden qué receptores hay">
        <p style={{ marginBottom: 0 }}>
          La relación entre ambiente y genoma es <b>bidireccional</b>. C/EBPα activa el gen del <b>receptor del G-CSF</b>: sin C/EBPα, los
          progenitores no responden al G-CSF. <Cite id="zhang-1997" /> Ikaros es necesario para expresar <b>Flt3</b>, y la señal del
          <b> IL-7R</b> es necesaria para expresar bien <b>EBF1</b>. <Cite id="boller-2014" /> Es decir, el estado interno decide a qué
          señales puede responder la célula, y esas señales refuerzan el estado. Es un bucle de realimentación positiva que estabiliza el
          linaje.
        </p>
      </Callout>
      <Callout kind="extra" title="Sinergia: por qué los factores «tempranos» solos hacen poco">
        Las células troncales y los progenitores tempranos necesitan <b>varias citocinas a la vez</b> para proliferar. La sinergia más fuerte
        aparece cuando se combina un ligando de receptor <b>tirosina cinasa</b> (SCF, Flt3L) con uno de receptor <b>sin actividad cinasa</b>
        (IL-3, IL-6, TPO…). <Cite id="metcalf-2008" /> La clasificación del curso en factores tempranos y tardíos está en el <Link to="/m/regulacion">módulo
        de citocinas</Link>.
      </Callout>

      <Sec id="hsc-humana" />
      <p>
        La célula troncal no se reconoce al microscopio: se define por su función (repoblar a largo plazo) y se aísla por su
        <b> <T id="inmunofenotipo" /></b>, la combinación de proteínas de superficie (antígenos CD) que lleva. Lo básico ya lo viste en{' '}
        <Link to="/m/celulas-madre#poblaciones">Células madre: poblaciones</Link>: el punto de partida es el <b><T id="cd34">CD34</T></b> (1–3 % de
        las células de la MO) y la fracción CD34⁺ CD38⁻ concentra la actividad troncal. <Cite id="darena-1996" also={['bhatia-1997']} /> Lo
        nuevo aquí: el CD34 baja al 0,1–0,4 % en el cordón umbilical y al 0,01–0,1 % en la sangre periférica <Cite id="darena-1996" />, y la
        población troncal se afina con CD90, CD45RA y CD49f:
        <Cite id="majeti-2007" also={['notta-2011']} />
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Población</th><th>Humano (primero)</th><th>Ratón</th></tr></thead>
          <tbody>
            <tr><td><b>LT-HSC</b> (célula troncal de largo plazo)</td><td className="mono small">Lin⁻ CD34⁺ CD38⁻ CD90⁺ CD45RA⁻ CD49f⁺</td><td className="mono small">Lin⁻ Sca-1⁺ c-Kit⁺ (LSK) CD150⁺ CD48⁻; CD34 bajo o negativo</td></tr>
            <tr><td><b>MPP</b> (multipotente)</td><td className="mono small">Lin⁻ CD34⁺ CD38⁻ CD90⁻ CD45RA⁻</td><td className="mono small">LSK CD150⁻ CD48⁻ (CD244⁺)</td></tr>
            <tr><td><b>MLP / LMPP</b> (linfoide-mieloide)</td><td className="mono small">Lin⁻ CD34⁺ CD38⁻ CD90⁻ CD45RA⁺</td><td className="mono small">LSK Flt3 (CD135) alto</td></tr>
            <tr><td><b>CMP</b> (≈ UFC-GEMM)</td><td className="mono small">Lin⁻ CD34⁺ CD38⁺ CD123 bajo CD45RA⁻</td><td className="mono small">Lin⁻ Sca-1⁻ c-Kit⁺ CD34⁺ CD16/32 bajo</td></tr>
            <tr><td><b>GMP</b> (≈ UFC-GM)</td><td className="mono small">Lin⁻ CD34⁺ CD38⁺ CD123⁺ CD45RA⁺</td><td className="mono small">Lin⁻ Sca-1⁻ c-Kit⁺ CD34⁺ CD16/32 alto</td></tr>
            <tr><td><b>MEP</b> (≈ UFC-MegE)</td><td className="mono small">Lin⁻ CD34⁺ CD38⁺ CD123⁻ CD45RA⁻</td><td className="mono small">Lin⁻ Sca-1⁻ c-Kit⁺ CD34⁻ CD16/32⁻</td></tr>
            <tr><td><b>CLP</b> (≈ CML)</td><td className="small">Hay poblaciones análogas, con marcadores distintos y más discutidos</td><td className="mono small">Lin⁻ IL-7Rα⁺ Sca-1 bajo c-Kit bajo</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Fuentes: HSC y MPP humanas <Cite id="majeti-2007" also={['notta-2011', 'laurenti']} />; CMP, GMP y MEP humanos <Cite id="manz-2002" /> y de ratón
        <Cite id="akashi-2000" />; SLAM de ratón <Cite id="kiel-2005" />; LMPP de ratón <Cite id="adolfsson-2005" />; CLP de ratón <Cite id="kondo-1997" />;
        CD34 en el ratón <Cite id="osawa" />. «Lin⁻» = sin marcadores de células maduras (CD3, CD19, CD14, glucoforina A…). Los paneles varían entre laboratorios.
      </p>
      <div className="grid-2">
        <div className="card">
          <h4>Qué es cada marcador</h4>
          <p className="small" style={{ margin: 0 }}>
            <b>CD34</b>: sialomucina de superficie (adhesión). <b>CD38</b>: ectoenzima que aparece al comprometerse. <b>CD90</b>: Thy-1.
            <b> CD45RA</b>: isoforma de la fosfatasa CD45. <b>CD49f</b>: integrina α6. <b>CD117</b>: c-Kit, receptor del SCF. <b>CD133</b>:
            prominina-1, en las células CD34 brillantes troncales y progenitoras <Cite id="yin-1997" />. <b>CD135</b>: Flt3. <b>CD150</b>: SLAM.
          </p>
        </div>
        <div className="card">
          <h4>Los apuntes del curso</h4>
          <p className="small" style={{ margin: 0 }}>
            Troncales: <b>CD34⁺ CD90⁺ CD117⁺ CD133⁺</b> (CD38⁻); progenitoras: <b>CD34⁺ CD38⁺</b>. Coincide con la literatura: CD38 separa lo
            troncal de lo comprometido. La tabla de las tres poblaciones (troncales, progenitoras y precursoras) está en el <Link to="/m/celulas-madre">módulo
            de células madre</Link>.
          </p>
        </div>
      </div>
      <Callout kind="warning" title="Ojo: el ratón no es un humano pequeño">
        <ul style={{ margin: 0 }}>
          <li><b>CD34</b>: marca a las HSC humanas, pero las HSC más primitivas del ratón adulto son CD34 bajas o negativas. <Cite id="osawa" /></li>
          <li><b>Sca-1</b> no tiene equivalente humano y los marcadores SLAM (CD150/CD48) no funcionan igual en humanos. <Cite id="laurenti" /></li>
          <li>La HSC humana se prueba en <b>ratones inmunodeficientes</b> (xenotrasplante), y en ese ensayo, en sangre de cordón, hay ~1 célula repobladora por cada 617 CD34⁺ CD38⁻. <Cite id="bhatia-1997" also={['doulatov-2012']} /></li>
        </ul>
      </Callout>
      <h3>La citometría de flujo como clasificación en alta dimensión</h3>
      <p>
        En el <T id="citometria-flujo">citómetro</T>, las células pasan de una en una frente a uno o varios láseres. Cada anticuerpo lleva un
        fluorocromo distinto, así que cada célula sale convertida en un <b>vector</b> <Tex>{String.raw`\mathbf{v} \in \mathbb{R}^d`}</Tex>: una
        coordenada por marcador (más el tamaño y la complejidad, FSC y SSC). Definir una población es elegir una región de ese espacio.
      </p>
      <Diagram title="Compuertas sucesivas: de la médula a la célula troncal" sub="Cada gráfica muestra dos coordenadas del vector; la compuerta (rectángulo) se queda con una parte y la siguiente gráfica solo muestra esas células. Compara el panel humano con el de ratón.">
        <FlowGating />
      </Diagram>
      <Callout kind="analogy" title="Analogía: un árbol de decisión con cortes paralelos a los ejes">
        <p>
          Cada compuerta es un predicado del tipo <Tex>{String.raw`v_{\text{CD38}} < u`}</Tex>. Aplicar compuertas en serie es recorrer un
          <b> árbol de decisión</b>, y la población final es una intersección de semiespacios: un <b>hiperrectángulo</b> en <Tex>{String.raw`\mathbb{R}^d`}</Tex>.
        </p>
        <Tex block>{String.raw`\text{HSC}_{\text{humana}} = \{\mathbf{v} : v_{\text{Lin}} < u_1,\ v_{\text{CD34}} > u_2,\ v_{\text{CD38}} < u_3,\ v_{\text{CD90}} > u_4,\ v_{\text{CD45RA}} < u_5,\ v_{\text{CD49f}} > u_6\}`}</Tex>
        <p style={{ marginBottom: 0 }}>
          El problema es el mismo que al discretizar una variable continua: las poblaciones reales no tienen forma de caja, y una caja mezcla
          células con destinos distintos. Por eso hoy se combinan las compuertas con métodos no supervisados (agrupamiento, UMAP) sobre muchos
          marcadores, y siempre se confirma la identidad con un <b>ensayo funcional</b>: el marcador es una hipótesis; el trasplante, la prueba.
        </p>
      </Callout>
    </Lesson>
  )
}
