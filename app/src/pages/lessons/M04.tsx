import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { Tex } from '../../components/ui/Tex'
import { LineageTree, BitVector } from '../../components/diagrams/LineageTree'
import { ColonyDish, FirstSplit, LymphoidRoutes, QuiescenceCensus } from '../../components/diagrams/Postnatal'
import { TreeVsLandscape } from '../../components/diagrams/ModernHierarchy'
import { LINEAGE_NODES, reachableLeaves } from '../../content/lineage'

const POT_ROWS = ['cmhem', 'cmp', 'gemm', 'pl', 'mege', 'gm', 'ufcg', 'cmlt', 'cmhe', 'ufce', 'ufcmeg', 'ufcm', 'cmlb']

export default function M04() {
  return (
    <Lesson
      num={4}
      objectives={[
        'Explicar por qué las CMHem son escasas y por qué muchas están en G0.',
        'Describir la primera bifurcación (CML/PL y UFC-GEMM) y qué capacidad se pierde en ese paso.',
        'Recorrer el árbol de linajes completo desde la CMHem hasta cada célula madura, con sus siglas y sinónimos.',
        'Contar el recorrido de los linfocitos T y B, incluidas las diferencias entre especies (rumiantes, aves).',
        'Asignar a cada progenitor su potencialidad (pluri-, multi-, bi- o unipotente).',
      ]}
      summary={[
        <>Las <b>CMHem</b> son pocas frente a las demás células nucleadas de la MO, y muchas están en <b>G0</b>. Son las únicas que se <b>autorrenuevan</b>.</>,
        <>Al dividirse producen nuevas CMHem y células que se diferencian a dos linajes: <b>CML/PL</b> (linfoide) y <b>UFC-GEMM/PM</b> (mieloide). Ambas son multipotentes y <b>no se autorrenuevan</b>.</>,
        <><b>Rama linfoide</b>: CML → CMLT (sangre → timo → pro-T → pre-T → linfocito T; también NK) y CMLB (MO en la mayoría; placas de Peyer en rumiantes; bolsa de Fabricio en aves) → linfocito B → célula plasmática.</>,
        <><b>Rama mieloide</b>: UFC-GEMM → <b>UFC-MegE</b> (megacariocítico + eritroide) y <b>UFC-GM</b> → UFC granulocítica (3 colonias: basófilos, eosinófilos, neutrófilos) y UFC monocítica (unipotente → monoblastos).</>,
        <>La potencialidad disminuye a cada paso: es el número de tipos de célula madura que todavía son alcanzables desde esa célula.</>,
      ]}
    >
      <p>
        Este módulo es el <b>mapa</b> de toda la hematopoyesis posnatal. Los módulos 6 a 10 hacen «zoom» en cada rama. Si te pierdes
        en las siglas, vuelve aquí: el árbol interactivo de la sección 4.3 resume todo el capítulo. Recuerda que cada sigla subrayada
        muestra su definición al pasar el cursor.
      </p>

      <Sec id="quiescencia" />
      <PdfQuote page={193}>
        La cantidad de CMHem dentro de la médula ósea es baja, en relación con los otros tipos celulares nucleados que allí se encuentran,
        y muchas de ellas se mantienen en la etapa G0 del ciclo celular, sin realizar mitosis.
      </PdfQuote>
      <p>Esta frase contiene dos ideas:</p>
      <ol>
        <li><b>Escasez</b>: la gran mayoría de las células nucleadas de la médula son precursores ya comprometidos (granulocíticos, eritroides, etc.). Las <T id="cmhem" /> son una minoría muy pequeña.</li>
        <li><b>Reposo</b>: muchas de ellas están en <T id="g0" />, la fase de reposo fuera del ciclo de división: están vivas y «a la espera», pero no se dividen.</li>
      </ol>
      <Diagram title="Censo de la médula ósea y fase G0" sub="Esquema propio. Cada punto es una célula nucleada; los anillos dorados son CMHem. A la derecha, el ciclo celular con el desvío hacia G0.">
        <QuiescenceCensus />
      </Diagram>
      <Callout kind="concept" title="¿Por qué tener pocas células madre y casi siempre en reposo?">
        <p>
          Toda la producción de sangre durante la vida del animal depende de este pequeño grupo. Si se dividieran sin parar, acumularían
          mutaciones (cada replicación del ADN puede introducir errores) y podrían «agotarse». La estrategia es dejar el trabajo pesado
          (las muchísimas divisiones que fabrican células) a los progenitores y precursores, que son descartables, y proteger a la célula
          madre.
        </p>
      </Callout>
      <Callout kind="analogy">
        Es como la <b>imagen maestra</b> (golden image) de un sistema o la rama <code>main</code> protegida de un repositorio: se
        toca poco y solo cuando hace falta. El trabajo diario lo hacen copias derivadas (los progenitores), que se pueden
        descartar. Mantener la CMHem en G0 equivale a guardarla en <i>cold storage</i>: barata de mantener y a salvo de corrupción.
      </Callout>
      <Callout kind="extra">
        <p>
          <b>Frecuencia:</b> del orden de 1 CMHem por cada 10⁴–10⁵ células de la médula: ≈ 1/10 000–15 000 en las estimaciones clásicas y ≈ 1/100 000 si se cuentan
          solo las de largo plazo <Cite id="nih-hsc" />. Son datos de ratón y humanos: no se ha encontrado una cifra equivalente medida en especies domésticas.
        </p>
        <p>
          <b>Ritmo de división:</b> en ratón, las CMHem más «durmientes» se dividirían aproximadamente <b>cada 145 días</b> (unas cinco veces en toda la vida) y las
          más activas, cada ≈ 36 días <Cite id="wilson-2008" />. En humanos, el ritmo estimado de forma indirecta es de una división cada <b>≈ 40 semanas</b>
          <Cite id="catlin-2011" />, y las revisiones dan un intervalo de entre 3 meses y 3 años <Cite id="laurenti" />. Como comparación, ese trabajo cita estudios de trasplante en
          <b> gatos</b> con una división cada ≈ 8 semanas <Cite id="catlin-2011" />. «Semanas o meses» es, por tanto, una buena regla.
        </p>
        <p>
          <b>Respuesta a la demanda:</b> ante el estrés (infecciones, pérdidas de sangre, fármacos que destruyen células en división), las CMHem durmientes salen de G0,
          se dividen y, cuando se recupera el equilibrio, <b>vuelven al reposo</b> <Cite id="wilson-2008" />.
        </p>
      </Callout>
      <Callout kind="ampliacion" title="Por qué la quiescencia protege el «stock» de células madre">
        <p>
          La intuición del recuadro «Concepto» tiene respaldo experimental. En ratones, obligar a las CMHem a salir de la quiescencia (con estímulos que imitan una
          infección o una pérdida crónica de sangre) les causa <b>daño en el ADN</b>. Si además los ratones tienen un defecto genético de reparación (como en la anemia de
          Fanconi), ese daño basta para provocar una <b>insuficiencia medular</b> <Cite id="walter-2015" />. Un modelo citado en la bibliografía estima que unas pocas
          divisiones en la vida adulta (≈ 4) bastan para que una CMHem pierda de forma irreversible su capacidad de autorrenovación <Cite id="laurenti" />.
          Las revisiones resumen la quiescencia como un mecanismo que protege frente al <b>agotamiento</b> y al <b>daño celular</b> <Cite id="nakamura-ishizu" />.
        </p>
        <p>
          Dicho como en una cuenta de ahorro: cada división de una CMHem «gasta» parte de un presupuesto limitado (errores de replicación, acortamiento de los
          telómeros, estrés oxidativo). Mantenerla en G0 y dejar que los progenitores hagan las divisiones de amplificación es la forma de que el presupuesto dure
          toda la vida del animal.
        </p>
      </Callout>

      <Sec id="dos-ramas" />
      <PdfQuote page={193}>
        Las CMHem al dividirse pueden generar nuevas células madre (con capacidad de autorrenovación) y también formar células que se
        diferencian a dos linajes: células madre linfoides o progenitoras linfoides (CML o PL) y UFC-GEMM (unidad formadora de colonias
        granulocítica, eritroide, monocítica, megacariocítica) (Fig. 4). Estas dos poblaciones celulares son pluripotentes, pero no tienen
        capacidad para autorrenovarse.
      </PdfQuote>
      <Diagram title="La primera bifurcación" sub="Esquema propio. Una hija repone el reservorio de CMHem (autorrenovación) y la otra se compromete con la rama mieloide o con la linfoide.">
        <FirstSplit />
      </Diagram>
      <div className="grid-2">
        <div className="card" style={{ borderLeft: '4px solid var(--l-lymph)' }}>
          <h4><T id="cml">CML</T> / <T id="pl">PL</T> — rama linfoide</h4>
          <p>Célula madre linfoide o progenitora linfoide. Origina los linfocitos (T, B y NK).</p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid var(--l-gran)' }}>
          <h4><T id="ufc-gemm">UFC-GEMM</T> / <T id="pm">PM</T> — rama mieloide</h4>
          <p>Las letras significan <b>G</b>ranulocítica, <b>E</b>ritroide, <b>M</b>onocítica, <b>M</b>egacariocítica: los cuatro destinos mieloides.</p>
        </div>
      </div>
      <Callout kind="key">
        Lo que se pierde en la primera bifurcación es la <b><T id="autorrenovacion" /></b>. A partir de aquí ninguna célula puede
        «reponerse a sí misma»: cada población existe solo mientras la célula anterior siga produciéndola. Eso hace del sistema un
        flujo continuo y explica por qué una lesión de las CMHem afecta a <i>todos</i> los linajes.
      </Callout>
      <Callout kind="warning" title="Ojo con «pluripotentes»">
        El texto llama <i>pluripotentes</i> a la CML y a la UFC-GEMM. En sentido estricto son <b>multipotentes</b>: cada una solo
        produce las células de <i>su</i> rama (linfoide o mieloide). Pluripotente, sin matices, solo es la CMHem.
      </Callout>

      <Sec id="arbol" />
      <p>
        Este es el diagrama central del capítulo, una reconstrucción interactiva de la Fig. 4 que incorpora las células madre CMLT y CMLB
        de la Fig. 11 y la UFC-Meg de la trombopoyesis. <b>Haz clic en cualquier célula</b>: se resaltará su camino desde la CMHem,
        se mostrará su descendencia y aparecerá un panel con su potencialidad y los factores que actúan sobre ella.
      </p>
      <Diagram title="Árbol de linajes hematopoyéticos" sub="De arriba abajo, la diferenciación avanza; a la izquierda, la rama mieloide, y a la derecha, la linfoide. Colores por linaje.">
        <LineageTree />
      </Diagram>
      <Callout kind="analogy" title="Analogía: el árbol como jerarquía de clases o DAG">
        <p>
          Lee el árbol como una <b>jerarquía de herencia</b>: <code>CMHem</code> es la clase base abstracta; <code>UFC-GEMM</code> y
          <code> CML</code> son subclases que fijan la primera decisión; las células maduras son clases concretas, finales (no se pueden
          «extender»). Cada paso hacia abajo <b>especializa</b> y <b>restringe</b>: nunca se vuelve hacia arriba.
        </p>
        <p>
          Diferenciarse es recorrer el grafo de la raíz a una hoja. Cada célula intermedia es un estado; las citocinas (módulo 5) son las
          entradas que influyen en qué arista se toma. Sería un DAG (y no un árbol estricto) si existieran caminos alternativos hacia un
          mismo destino; el capítulo, como la mayoría de los textos clásicos, lo presenta como un árbol. La investigación actual sugiere que
          la realidad se parece más a un DAG, o incluso a un continuo: lo verás en la sección 4.7.
        </p>
      </Callout>
      <p>Compáralo con el esquema original del capítulo (pasa el cursor por los números):</p>
      <Figure
        src="fig04.jpg"
        label="Figura 4"
        wide
        caption={<>Esquema. Origen y diferenciación de cada linaje a partir de la CMHem (linaje mieloide a la izquierda, linaje linfoide a la derecha). CMHem: célula madre hematopoyética; CMP: célula madre pluripotencial; UFC-ML: unidad formadora de colonias mielolinfoides; PM: progenitora mieloide; PL: progenitora linfoide; UFC-MegE: unidad formadora de colonias megacariocítica-eritroide; CMHem-E: célula madre hematopoyética eritroide; UFC-E: unidad formadora de colonia eritroide.</>}
        credit="Autora: VU"
        hotspots={[
          { key: '1', x: 56, y: 6, text: <><b>CMHem</b>: las flechas curvas entre las tres células representan la autorrenovación.</> },
          { key: '2', x: 60, y: 24, text: <><b>CMP o UFC-ML</b>: primer descendiente, todavía mielolinfoide.</> },
          { key: '3', x: 36, y: 36, text: <><b>PM o UFC-GEMM</b>: progenitor de toda la rama mieloide.</> },
          { key: '4', x: 17, y: 52, text: <><b>UFC-GM</b>: de ella salen basófilo, eosinófilo, neutrófilo (en banda y segmentado) y monocito.</> },
          { key: '5', x: 55, y: 50, text: <><b>UFC-MegE</b>: se bifurca en el linaje eritroide (CMHem-E → UFC-E → eritrocito) y en el megacariocito.</> },
          { key: '6', x: 46, y: 56, text: <><b>CMHem-E</b> y, a su izquierda, <b>UFC-E</b> → eritrocito.</> },
          { key: '7', x: 60, y: 80, text: <><b>Megacariocito</b>: célula gigante y multilobulada; dibujada mucho más grande que el resto, como en la realidad.</> },
          { key: '8', x: 82, y: 44, text: <><b>PL o UFC-L</b>: progenitora linfoide → célula plasmática, linfocito T y natural killer.</> },
        ]}
      />
      <Callout kind="exam" title="Mnemotecnia de siglas">
        <ul style={{ margin: 0 }}>
          <li><b>UFC-</b> + letras de los destinos: GEMM (Granulocítica, Eritroide, Monocítica, Megacariocítica), GM (Granulo-Mono), MegE (Megacario-Eritroide), E, M, Meg.</li>
          <li><b>CM</b> = célula madre; <b>L</b> = linfoide; T o B = el linfocito destino → CML, CMLT, CMLB.</li>
          <li><b>P</b> = progenitora: PM (mieloide), PL (linfoide).</li>
          <li>Cada célula suele tener dos nombres: PM = UFC-GEMM; PL = CML = UFC-L; CMP = UFC-ML.</li>
        </ul>
      </Callout>

      <Sec id="rama-linfoide" />
      <PdfQuote page={193}>
        Las células madre linfoides (CML) proliferan y originan células madre unipotentes específicas de línea CMLT y CMLB. Las CMLT
        circulan por la sangre desde la médula ósea hasta el timo, donde se diferencian a células pro-T, luego pre-T (que no se distinguen
        morfológicamente) por último maduran y se convierten en linfocitos T. Las CMLB permanecen en la médula ósea en la mayoría de los
        animales domésticos (en rumiantes se trasladan a las placas de Peyer) mientras que en las aves se dirigen hacia un órgano exclusivo
        de este grupo de animales denominado bolsa de Fabricio, donde tiene lugar la maduración de los linfocitos B. Estos linfocitos B se
        pueden diferenciar a células plasmáticas productoras de anticuerpos.
      </PdfQuote>
      <p>Desglosado paso a paso:</p>
      <ul>
        <li><b>CML</b> prolifera → <T id="cmlt" /> y <T id="cmlb" /> (el texto las llama unipotentes, específicas de línea).</li>
        <li><b>Línea T</b>: la CMLT sale de la MO, viaja por la <b>sangre</b> hasta el <T id="timo" /> → <b><T id="pro-pre">pro-T</T></b> → <b><T id="pro-pre">pre-T</T></b> (no se distinguen al microscopio) → <b><T id="linfocito-t" /></b>.</li>
        <li><b>Línea B</b>: el lugar de maduración depende de la especie:
          <ul>
            <li>Mayoría de los domésticos: la CMLB <b>permanece en la MO</b>.</li>
            <li>Rumiantes: se traslada a las <T id="placas-peyer" /> (intestino).</li>
            <li>Aves: va a la <T id="bolsa-fabricio" />, un órgano exclusivo de las aves.</li>
          </ul>
        </li>
        <li>El <T id="linfocito-b" /> puede diferenciarse a <T id="celula-plasmatica" />, productora de anticuerpos.</li>
      </ul>
      <Diagram title="Rutas de maduración linfoide según la especie" sub="Esquema propio. Cambia de especie: la ruta T no cambia, la ruta B sí.">
        <LymphoidRoutes />
      </Diagram>
      <Callout kind="extra" title="La «B» de linfocito B">
        La letra B viene de <i>bursa</i>. En 1956, Glick y Chang vieron que los pollos a los que se extirpaba la bolsa (bursa) de Fabricio apenas producían anticuerpos,
        y la bolsa resultó ser el órgano donde se forman los linfocitos B de las aves. Por una feliz coincidencia, en inglés la B también sirve para <i>bone marrow</i>,
        que es donde se forman en la mayoría de los mamíferos <Cite id="ribatti-2006" />. La T viene de <i>timo</i>. En ovinos y bovinos, el órgano primario de los
        linfocitos B es la <b>placa de Peyer ileal</b>: una franja de 1–2 m al final del intestino delgado que involuciona hacia la adolescencia. Las placas de Peyer
        del yeyuno, en cambio, son órganos linfoides secundarios durante toda la vida <Cite id="yasuda-2006" />.
      </Callout>
      <Callout kind="warning" title="Ojo: ¿la CMLT es unipotente?">
        En esta página (193) se dice que CMLT y CMLB son unipotentes. Sin embargo, en la linfopoyesis (pág. 201) y en la Fig. 11 la CMLT
        origina dos tipos celulares: el <b>linfocito T</b> y el <b>NK</b> (que se diferencia en la MO). Por eso en el árbol aparece como
        bipotente. El módulo 9 lo desarrolla.
      </Callout>

      <Sec id="rama-mieloide" />
      <PdfQuote page={194}>
        Las UFC-GEMM se caracterizan por su capacidad para originar colonias de todas las células mieloides. De estas células derivan dos
        tipos de células madre, las células madre megacariocítica-eritroide (UFC-MegE) y células madre granulocítica-monocítica (UFC-GM).
        La UFC-MegE da origen a los linajes megacariocítico y eritroide (Fig. 4). Por otro lado, la UFC-GM origina UFC de granulocítica y
        UFC monocítica. Las UFC de granulocitos, forman tres colonias diferentes que dan origen a los mieloblastos basófilos, eosinófilos y
        neutrófilos; la UFC monocítica es unipotente y origina a los monoblastos (precursores de los monocitos).
      </PdfQuote>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Progenitor</th><th>Origina</th><th>Siguiente módulo</th></tr></thead>
          <tbody>
            <tr><td><T id="ufc-gemm" /></td><td>UFC-MegE + UFC-GM (colonias de <i>todas</i> las mieloides)</td><td>—</td></tr>
            <tr><td><T id="ufc-mege" /></td><td>Linaje megacariocítico (→ plaquetas) + linaje eritroide (→ eritrocitos)</td><td>10 y 6</td></tr>
            <tr><td><T id="ufc-gm" /></td><td>UFC granulocítica + UFC monocítica</td><td>7 y 8</td></tr>
            <tr><td><T id="ufc-g">UFC de granulocitos</T></td><td>3 colonias → mieloblastos <b>basófilos</b>, <b>eosinófilos</b> y <b>neutrófilos</b></td><td>7</td></tr>
            <tr><td><T id="ufc-m">UFC monocítica</T></td><td>Unipotente → <b>monoblastos</b> (precursores de los monocitos)</td><td>8</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="«Forman tres colonias diferentes»" sub="Esquema propio. Qué significa que una UFC «forma colonias»: en cultivo, cada progenitor da un clon de células iguales.">
        <ColonyDish />
      </Diagram>
      <Callout kind="concept" title="Monocitos y granulocitos: parientes cercanos">
        El monocito es un <b>agranulocito</b>, pero comparte progenitor (UFC-GM) con los granulocitos. Del mismo modo, las plaquetas y
        los eritrocitos, que no se parecen en nada, son «hermanos» (UFC-MegE). El árbol agrupa por <b>origen</b>, no por aspecto.
      </Callout>

      <Sec id="potencias" />
      <p>
        La <T id="potencialidad" /> de una célula es cuántos tipos celulares distintos puede llegar a producir. Con el árbol podemos
        definirla con precisión: es el tamaño del conjunto de hojas (células maduras) alcanzables desde ese nodo.
      </p>
      <Tex block>{String.raw`\text{pot}(v) = |L(v)|,\qquad L(v) = \{\,h \in \text{hojas} : v \leadsto h\,\}, \qquad H(v) = \log_2 |L(v)| \text{ bits}`}</Tex>
      <p>
        <Tex>{'H(v)'}</Tex> mide cuánta «decisión» queda pendiente: la CMHem tiene log₂9 ≈ 3,2 bits de incertidumbre sobre su destino; una
        célula unipotente, 0 bits. Diferenciarse es ir resolviendo bits.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Célula</th><th>Sinónimos</th><th>Potencialidad</th><th>¿Autorrenueva?</th><th>Vector de destinos (9 células maduras)</th></tr></thead>
          <tbody>
            {POT_ROWS.map((id) => {
              const n = LINEAGE_NODES.find((x) => x.id === id)!
              const L = reachableLeaves(id)
              return (
                <tr key={id}>
                  <td><b>{n.glossId ? <T id={n.glossId}>{n.label}</T> : n.label}</b></td>
                  <td className="small">{n.aka?.join(', ') ?? '—'}</td>
                  <td>{n.potency}</td>
                  <td>{n.selfRenew ? <b style={{ color: 'var(--ok)' }}>Sí</b> : 'No'}</td>
                  <td><BitVector set={new Set(L)} /></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Orden de los bits: basófilo, eosinófilo, neutrófilo, monocito, eritrocito, plaquetas, linfocito T, NK, célula plasmática (pasa el
        cursor sobre cada casilla). La potencialidad «formal» del texto (pluri-, multi-, bi-, unipotente) no siempre coincide con el recuento:
        la UFC-G se describe como formadora de tres colonias (tripotente), la CMLT produce T y NK, etc.
      </p>
      <Callout kind="analogy">
        Cada nodo es una <b>máscara de bits</b> y el hijo siempre es un subconjunto del padre: <code>L(hijo) ⊆ L(padre)</code>, de modo
        que <code>L(padre) = L(hijo₁) | L(hijo₂)</code>. La diferenciación aplica un <code>AND</code> con una máscara cada vez más
        estrecha, hasta dejar un único bit encendido.
      </Callout>

      <Sec id="modelo-moderno" />
      <p>
        El árbol de la Fig. 4 es el <b>modelo clásico</b>, el que se enseña en todos los cursos introductorios y el que debes saber para el examen. Pero es un modelo y,
        como todos, simplifica. Desde 2005, y sobre todo desde 2015 con la secuenciación de ARN de <b>células individuales</b> (<i>single-cell RNA-seq</i>) y el
        <b> seguimiento de linajes</b> con «códigos de barras» genéticos, la imagen ha cambiado bastante <Cite id="laurenti" also={['martin-rufino']} />. Casi todo lo que sigue
        procede de <b>ratón y humanos</b>; en las especies domésticas apenas hay datos, pero no hay motivos para suponer que sean muy distintas.
      </p>
      <Diagram id="arbol-vs-paisaje" title="Árbol discreto frente a paisaje continuo" sub="Esquema propio. Activa las casillas para ver la vía megacariocítica directa y el efecto de definir poblaciones con «cajas» de marcadores." tag="Ampliación"
        foot={<>Basado en las revisiones <Cite id="laurenti" also={['martin-rufino', 'brown-ceredig']} /> y en los trabajos <Cite id="velten-2017" also={['notta-2016', 'sanjuan-pla', 'rodriguez-fraticelli']} />.</>}>
        <TreeVsLandscape />
      </Diagram>

      <h3 id="cinco-cambios">Cinco cambios respecto del árbol clásico</h3>
      <ol>
        <li>
          <b>La «CMHem» no es una sola población.</b> Se distinguen las <b><T id="lt-hsc">LT-HSC</T></b> (de largo plazo: repueblan la médula de por vida y en trasplantes sucesivos),
          las <b>ST-HSC</b> (de corto plazo) y varios tipos de <b><T id="mpp">MPP</T></b> (progenitores multipotentes sin autorrenovación duradera), cada uno con sus marcadores
          <Cite id="laurenti" />. La «CMP o UFC-ML» de la Fig. 4 correspondería aproximadamente a las MPP. Las equivalencias están en la sección 1.8 del
          <Link to="/m/celulas-madre">módulo 1</Link>.
        </li>
        <li>
          <b>La primera bifurcación no es tan limpia.</b> El capítulo (y el modelo clásico) separa primero lo linfoide de lo mieloide. Pero en ratón se han descrito
          progenitores que conservan el potencial <b>linfoide y granulocítico-monocítico</b> y ya han perdido el <b>megacariocítico-eritroide</b> (LMPP)
          <Cite id="adolfsson-2005" />. Es decir, lo primero que se «separa» sería la rama megacariocítico-eritroide.
        </li>
        <li>
          <b>Hay una vía megacariocítica casi directa.</b> En ratón existen HSC <b>sesgadas hacia las plaquetas</b> (marcadas por el factor de von Willebrand) que ocupan
          la cúspide de la jerarquía y dependen de la TPO <Cite id="sanjuan-pla" />. Al seguir clones en animales sin trasplantar, una parte de los megacariocitos surge
          de forma independiente de los demás linajes, directamente desde las HSC <Cite id="rodriguez-fraticelli" />. En la médula humana adulta, el destino
          megacariocítico-eritroide también sale directamente de células multipotentes, y los progenitores «oligopotentes» intermedios (como la CMP) son escasos.
          Esto da una jerarquía de <b>dos niveles</b>: multipotentes y unipotentes <Cite id="notta-2016" />.
        </li>
        <li>
          <b>Las poblaciones «puras» son mezclas.</b> Al secuenciar una a una las células de la población llamada CMP en ratón, se vio que la mayoría ya estaban
          <b> orientadas</b> hacia un destino concreto <Cite id="paul-2015" />. En humanos, las células de un solo linaje parecen emerger directamente de un
          <b> continuo</b> de células madre y progenitores poco diferenciados, sin pasar por pasos bi- o tripotentes bien definidos <Cite id="velten-2017" />.
        </li>
        <li>
          <b>Potencial no es destino.</b> El árbol clásico se construyó sobre todo con trasplantes y cultivos, que muestran lo que una célula <i>puede</i> hacer cuando se la
          fuerza. Al seguir clones en el animal intacto, la producción diaria la sostienen sobre todo los <b>MPP</b>, mientras que las LT-HSC contribuyen poco (salvo,
          quizá, a los megacariocitos) y se reservan para el estrés y el trasplante <Cite id="rodriguez-fraticelli" also={['laurenti']} />. Los autores advierten que estos
          resultados aún se discuten <Cite id="laurenti" />.
        </li>
      </ol>

      <Callout kind="analogy" title="Analogía: clasificación discreta frente a espacio latente continuo">
        <p>
          El árbol clásico trata la diferenciación como un <b>árbol de decisión</b>: cada célula cae en una hoja (clase) y la frontera entre clases es nítida. La secuenciación
          de células individuales se parece más a proyectar miles de células en un <b>espacio latente</b> (como un UMAP o una PCA de su expresión génica). Ahí no
          aparecen cúmulos separados, sino una <b>variedad continua con ramas</b>: cada célula tiene una posición, y su «tipo» es más bien una <b>probabilidad</b>
          sobre los destinos posibles, <Tex>{String.raw`\mathbf{p}(c) = (p_{\text{Eri}}, p_{\text{Meg}}, p_{\text{Gra}}, \dots)`}</Tex>, que se va concentrando a medida que
          la célula avanza.
        </p>
        <p>
          Los nombres HSC, CMP o GMP serían entonces regiones delimitadas por umbrales sobre unos pocos marcadores (las <i>gates</i> de la citometría). Esas cajas no
          coinciden con la estructura del continuo, igual que discretizar una variable continua en intervalos es útil pero arbitrario. En lugar de la entropía
          <Tex>{String.raw`\log_2|L(v)|`}</Tex> de la sección 4.6, la medida natural sería la entropía de Shannon de <Tex>{String.raw`\mathbf{p}(c)`}</Tex>, que disminuye de forma <b>gradual</b>.
        </p>
      </Callout>
      <Callout kind="concept" title="El paisaje de Waddington">
        En 1957, C. H. Waddington propuso su <T id="paisaje-waddington">paisaje epigenético</T>: imaginar la diferenciación como una <b>bola que rueda cuesta abajo</b> por un paisaje con valles que se ramifican: cada valle
        final es un destino celular, y las crestas entre valles son las barreras que impiden volver atrás o cambiar de camino <Cite id="brown-ceredig" />. El modelo continuo
        de la hematopoyesis es una versión cuantitativa de esa imagen. En términos de un matemático, es un <b>sistema dinámico con varios atractores</b>: la bola parte de
        una zona alta y poco definida (la HSC) y cae, de forma más o menos estocástica, en una de las cuencas (eritrocito, megacariocito, granulocito…).
      </Callout>
      <Callout kind="exam" title="¿Entonces el árbol del capítulo está mal?">
        No. Es una <b>buena aproximación de primer orden</b>, la que usan los textos de histología y la que te preguntarán en el examen. Describe bien qué potencialidades
        existen y en qué orden general se pierden. Lo que las técnicas modernas matizan es <i>cómo</i> se recorre: de forma gradual y no en saltos, con poblaciones
        heterogéneas y con algún atajo (megacariocitos). Usa el árbol para estudiar y recuerda que es un modelo.
      </Callout>
    </Lesson>
  )
}
