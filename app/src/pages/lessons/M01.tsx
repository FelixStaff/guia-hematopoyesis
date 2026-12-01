import { displayNumOf } from '../../content/modules'
import { Link } from 'react-router-dom'
import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Tex } from '../../components/ui/Tex'
import { CellIcon } from '../../components/diagrams/CellGlyph'
import { AsymmetricDivision, ColonyAssay, PotencyExplorer, PotencyFunnel } from '../../components/diagrams/StemCells'
import { MarrowPopulations } from '../../components/diagrams/MarrowPopulations'
import { CELLS } from '../../content/cells'

function OverviewBranches() {
  const mye = [
    ['eritrocito', 'Eritrocitos'], ['plaqueta', 'Plaquetas'], ['monocito', 'Monocitos'], ['macrofago', 'Células dendríticas'], ['neutrofilo', 'Granulocitos'], ['basofilo', 'Mastocitos'],
  ] as const
  const box = (color: string) => ({ border: `2px solid ${color}`, borderRadius: 12, padding: '10px 12px', background: 'var(--bg-elev)' })
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ ...box('var(--l-stem)'), textAlign: 'center', minWidth: 260 }}>
          <CellIcon spec={{ cyto: 0.2, cytoColor: '#e9c46a', nucleus: { shape: 'round', r: 0.62, density: 0.35 } }} size={54} />
          <div style={{ fontWeight: 800 }}>CMHem</div>
          <div className="small muted">célula madre hematopoyética pluripotente · reside en la MO</div>
        </div>
      </div>
      <div className="center muted" style={{ fontSize: '1.4rem', lineHeight: 1 }}>↙&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↘</div>
      <div className="grid-2">
        <div style={box('var(--l-gran)')}>
          <div style={{ fontWeight: 800 }}>Células madre <span style={{ color: 'var(--l-gran)' }}>mieloides</span></div>
          <div className="small muted" style={{ marginBottom: 8 }}>originan:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {mye.map(([id, name]) => (
              <div key={name} style={{ textAlign: 'center', width: 84 }}>
                <CellIcon spec={CELLS[id].spec} size={46} seed={3} />
                <div style={{ fontSize: '.74rem', lineHeight: 1.2 }}>{name}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={box('var(--l-lymph)')}>
          <div style={{ fontWeight: 800 }}>Células madre <span style={{ color: 'var(--l-lymph)' }}>linfoides</span></div>
          <div className="small muted" style={{ marginBottom: 8 }}>originan:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {([['linfocito-b', 'Linfocitos B'], ['linfocito-t', 'Linfocitos T'], ['nk', 'NK']] as const).map(([id, name]) => (
              <div key={name} style={{ textAlign: 'center', width: 84 }}>
                <CellIcon spec={CELLS[id].spec} size={46} seed={3} />
                <div style={{ fontSize: '.74rem', lineHeight: 1.2 }}>{name}</div>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 8, marginBottom: 0 }}>El texto de la introducción dice simplemente «linfocitos»; B, T y NK se detallan en los módulos 4 y 9.</p>
        </div>
      </div>
      <p className="small muted" style={{ margin: 0 }}>Iconos de dendrítica y mastocito: representaciones aproximadas (el capítulo no los describe morfológicamente).</p>
    </div>
  )
}

const SIGLAS: [string, string, string, string][] = [
  ['CM', 'Célula madre', '—', 'Prefijo: CMHem, CML, CMLT, CMLB, CMHem-E'],
  ['Hem', 'Hematopoyética', '—', 'CMHem = célula madre hematopoyética'],
  ['UFC', 'Unidad formadora de colonias', 'CFU', 'Progenitor comprometido que forma una colonia (clon)'],
  ['-G / -E / -M / -Meg / -L', 'Granulocítica / Eritroide / Monocítica / Megacariocítica / Linfoide', '—', 'Sufijos que dicen qué hay en la colonia'],
  ['UFC-GEMM = PM', 'UFC Granulocítica-Eritroide-Monocítica-Megacariocítica = progenitora mieloide', 'CFU-GEMM, CMP*', 'Todas las líneas mieloides'],
  ['UFC-MegE', 'UFC megacariocítica-eritroide', 'MEP', 'Bipotente: plaquetas + eritrocitos'],
  ['UFC-GM', 'UFC granulocítica-monocítica', 'GMP', 'Bipotente: granulocitos + monocitos'],
  ['PL = UFC-L = CML', 'Progenitora linfoide = célula madre linfoide', 'CLP', 'Origina CMLT y CMLB'],
  ['CMP (texto) ', 'Célula madre pluripotente (= CMHem)', 'HSC', 'Así la usa el texto de la pág. 188'],
  ['CMP o UFC-ML (Fig. 4)', 'Primer descendiente de la CMHem, antes de la bifurcación', 'MPP', 'Así aparece en la Fig. 4'],
]

export default function M01() {
  return (
    <Lesson
      num={1}
      objectives={[
        'Definir hematopoyesis, distinguir sus etapas prenatal y posnatal, y explicar por qué la médula ósea es también un órgano linfoide primario.',
        'Enumerar qué células origina la línea mieloide y cuáles la línea linfoide.',
        'Explicar qué es la CMHem, por qué es escasa, y qué son la autorrenovación y la división asimétrica.',
        'Describir la restricción progresiva de la potencialidad (pluri → multi → bi → unipotente) y modelarla como un conjunto de destinos alcanzables.',
        'Definir qué es una UFC, por qué se llama así y cómo se leen sus siglas.',
        'Distinguir las tres poblaciones de la médula ósea (troncales, progenitoras y precursoras) por su frecuencia, sus propiedades y sus marcadores CD.',
      ]}
      summary={[
        <><b>Hematopoyesis</b> = formación de los elementos formes de la sangre; tiene una etapa <b>prenatal</b> y otra <b>posnatal</b> (esta, sobre todo en la <b>MO</b>). En el ser humano la MO se coloniza hacia la semana 11–12 posconcepción y es dominante después de la semana 20 (apuntes del curso: desde el 5.º mes); desde entonces es hematopoyética toda la vida; en los mamíferos domésticos, desde ≈ la mitad de la etapa fetal.</>,
        <>La <b>CMHem</b> reside en la MO; de ella salen las células madre <b>mieloides</b> (eritrocitos, plaquetas, monocitos, células dendríticas, granulocitos, mastocitos) y <b>linfoides</b> (linfocitos). La MO es además <b>órgano linfoide primario</b>: allí maduran y se seleccionan los linfocitos B en la mayoría de los mamíferos.</>,
        <>La CMHem es <b>escasa</b> y prolifera poco. Al dividirse, una hija sigue siendo CMHem (<b>autorrenovación</b>) y la otra se diferencia.</>,
        <>En las divisiones sucesivas la potencialidad <b>se restringe</b> hasta llegar a un único linaje. La primera diferenciación genera la CMP <b>linfoide</b> (→ células madre de linfocitos B y T) o la CMP <b>mieloide</b> (→ UFC).</>,
        <>Las <b>UFC</b> tienen una proliferación elevada, forman colonias de clones de una línea concreta (UFC-E → eritroide, UFC-Meg → megacariocítica) y en general son <b>uni o bipotentes</b>.</>,
        <>Tres poblaciones en la MO (apuntes del curso): <b>troncales</b> 0,01–0,1 % (CD34⁺ CD90⁺ CD117⁺ CD133⁺, CD38⁻; quiescentes y autorrenovables), <b>progenitoras</b> ≈ 0,5 % (CD34⁺ CD38⁺; comprometidas) y <b>precursoras</b> ≈ 90 % (reconocibles al microscopio; mieloides CD33⁺, eritroides CD71⁺). En humanos, las CD34⁺ son el 1–3 % de las células de la MO.</>,
      ]}
    >
      <Sec id="introduccion" />
      <PdfQuote page={188}>
        La hematopoyesis es la formación de los elementos formes de la sangre. Tiene dos etapas: una prenatal y una postnatal. Durante la etapa
        posnatal, la hematopoyesis ocurre principalmente en la médula ósea e involucra distintas poblaciones celulares y variados procesos de
        comunicación y adhesión celular.
      </PdfQuote>
      <p>Desglosemos esta primera frase, que define todo el capítulo:</p>
      <ul>
        <li><T id="hematopoyesis" />: <i>hemato</i> (sangre) + <i>poyesis</i> (formación). Lo que se forma son los <T id="elementos-formes" />: eritrocitos, leucocitos y plaquetas.</li>
        <li><b>Dos etapas</b>: <b>prenatal</b> (antes de nacer; pasa por varios órganos: saco vitelino, hígado, bazo y médula, <Link to="/m/hematopoyesis-prenatal">módulo {displayNumOf(3)}</Link>) y <b>posnatal</b> (después del nacimiento, <Link to="/m/hematopoyesis-posnatal">módulo {displayNumOf(4)}</Link>).</li>
        <li>Posnatal = <b>principalmente en la médula ósea</b> (<T id="mo">MO</T>).</li>
        <li>«Distintas poblaciones celulares»: no solo las células que se forman, sino también las que las sostienen y regulan (estroma, macrófagos, endotelio; <Link to="/m/medula-osea">módulo {displayNumOf(2)}</Link>).</li>
        <li>«Comunicación y adhesión celular»: las células se envían señales (citocinas, <Link to="/m/regulacion">módulo {displayNumOf(5)}</Link>) y se adhieren a la matriz y a otras células del nicho.</li>
      </ul>
      <PdfQuote page={188}>
        La médula ósea (MO) es un órgano contenido dentro de algunos huesos. En la mayoría de los mamíferos domésticos en la médula ósea ocurre la
        hematopoyesis desde aproximadamente la mitad de la etapa fetal y durante el resto de la vida, ya que es el sitio de residencia de células
        madre hematopoyéticas pluripotentes (CmHem). A partir de estas células se diferencian células madre mieloides (que dan origen a los
        eritrocitos, plaquetas, monocitos, células dendríticas, granulocitos y mastocitos) y células madre linfoides que originan a los linfocitos.
        Además, la MO es un órgano linfoide primario ya que es el lugar de maduración y selección de linfocitos B en la mayoría de los mamíferos.
      </PdfQuote>
      <Diagram title="Las dos grandes ramas que salen de la CMHem" sub="Lo que dice la introducción del capítulo, en un esquema." tag="Esquema">
        <OverviewBranches />
      </Diagram>
      <ul>
        <li>
          <b>¿Desde cuándo?</b> En el <b>ser humano</b>, la médula ósea se coloniza hacia la <b>semana 11–12</b> posconcepción y pasa a ser el
          sitio <b>dominante después de la semana 20</b>, cuando el hígado fetal cede el relevo (apuntes del curso: «desde el 5.º mes»; detalle
          en la <Link to="/m/hematopoyesis-prenatal#calendario-humano">hematopoyesis prenatal</Link>) <Cite id="giancotti-2019" />. Desde entonces la MO es hematopoyética
          durante toda la vida (en el niño, en casi todos los huesos; en el adulto, sobre todo en el esqueleto axial: <Link to="/m/hematopoyesis-posnatal">módulo {displayNumOf(4)}</Link>).
        </li>
        <li><b>¿Por qué allí?</b> Porque la MO es el <b>sitio de residencia</b> de las <T id="cmhem">CMHem</T> (el PDF escribe «CmHem»; en esta guía usamos CMHem).</li>
        <li><b>Línea mieloide</b>: eritrocitos, plaquetas, monocitos, <T id="celula-dendritica">células dendríticas</T>, granulocitos y <T id="mastocito">mastocitos</T>.</li>
        <li><b>Línea linfoide</b>: los <T id="linfocito">linfocitos</T>.</li>
        <li><b>Doble función de la MO</b>: además de hematopoyética, es un <T id="organo-linfoide-primario" /> porque allí <b>maduran y se seleccionan los linfocitos B</b>. En el ser humano los linfocitos B maduran en la médula ósea y los T, en el timo. <Cite id="openstax-18-2" /></li>
      </ul>
      <Callout kind="veterinaria">
        El capítulo original es de histología veterinaria: en la mayoría de los mamíferos domésticos la MO es hematopoyética desde ≈ <b>la mitad
        de la etapa fetal</b> y durante el resto de la vida. Los linfocitos B maduran en la MO en la mayoría de los mamíferos, pero no en todos:
        las excepciones (los rumiantes, que usan la placa de Peyer ileal, y las aves, con la bolsa de Fabricio) están en el <Link to="/m/linfopoyesis">módulo {displayNumOf(9)}</Link>.
      </Callout>
      <Callout kind="concept" title="Órgano linfoide primario vs. secundario">
        <b>Primarios</b> (o centrales): donde los linfocitos se <b>generan, maduran y se seleccionan</b>: médula ósea, timo (linfocitos T) y, en las aves, la bolsa de Fabricio.
        <b> Secundarios</b> (o periféricos): donde los linfocitos ya maduros <b>encuentran antígenos</b> y proliferan: linfonodos, bazo, placas de Peyer y otros tejidos linfoides asociados a mucosas.
      </Callout>
      <Callout kind="warning" title="Ojo: «mieloide» tiene dos significados">
        «Mieloide» viene de <i>myelós</i> = médula. En sentido amplio significa «de la médula ósea»; en hematopoyesis se usa en sentido restringido: la <b>línea no linfoide</b>
        (eritrocitos, plaquetas, granulocitos, monocitos…). Los linfocitos B también nacen en la médula, pero <b>no</b> son «mieloides».
      </Callout>

      <Sec id="cmhem" />
      <PdfQuote page={188}>
        Todas las células sanguíneas se originan a partir de una célula madre pluripotente (CMP), la CMHem, que realiza mitosis en las que una de
        las células hijas se mantiene como CMHem (capacidad de autorenovación) y la otra comienza a diferenciarse a uno de los distintos linajes de
        las células sanguíneas. Existen muy pocas CMHem en la médula ósea y su índice de proliferación es bajo.
      </PdfQuote>
      <p>
        En los apuntes del curso (y en México en general) se llaman <b><T id="celula-troncal">células troncales</T></b> hematopoyéticas; en
        inglés, <i>hematopoietic stem cells</i> (HSC). CMHem, célula troncal y HSC son la misma célula. Las propiedades que definen a la <T id="cmhem" />:
      </p>
      <div className="grid-3">
        <div className="card"><h4>Es el origen de todo</h4><p><b>Todas</b> las células sanguíneas derivan de ella: es la raíz del árbol de linajes.</p></div>
        <div className="card"><h4>Se autorrenueva</h4><p>En cada mitosis, una hija sigue siendo CMHem y la otra empieza a diferenciarse.</p></div>
        <div className="card"><h4>Es escasa y lenta</h4><p>Hay <b>muy pocas</b> en la MO y su <b>índice de proliferación es bajo</b>; muchas están en reposo (<T id="g0" />, módulo {displayNumOf(4)}).</p></div>
      </div>
      <Callout kind="warning" title="Ojo: la sigla «CMP» es ambigua">
        <ul style={{ margin: 0 }}>
          <li>En el <b>texto</b> (pág. 188), <b>CMP = «célula madre pluripotente»</b>, es decir, <b>la propia CMHem</b>.</li>
          <li>En la <b>Fig. 4</b> (pág. 194), «<b>CMP o UFC-ML</b>» es el <b>primer descendiente</b> de la CMHem, la célula de la que salen las ramas mieloide (PM) y linfoide (PL). Su pie la llama «célula madre pluripotencial».</li>
          <li>En la bibliografía en inglés, <b>CMP</b> significa además «<i>common myeloid progenitor</i>», que equivale a la <b>UFC-GEMM</b>.</li>
        </ul>
        <p style={{ marginTop: 8 }}>En esta guía: <b>CMHem</b> = la célula madre; «CMP linfoide / mieloide» = los progenitores de cada rama; <b>CMP o UFC-ML</b> solo cuando hablemos de la Fig. 4. Ante la duda en un examen, escribe el nombre completo.</p>
      </Callout>
      <Callout kind="extra" title="Dato extra: ¿cuántas hay en el ser humano?">
        <p>
          <b>Humano.</b> El marcador de partida es el <T id="cd34">CD34</T>: se expresa en el <b>1–3 %</b> de las células de la médula ósea
          humana <Cite id="darena-1996" />, y solo el <b>1–10 %</b> de esas CD34⁺ carece de CD38, la fracción que concentra a las células
          troncales <Cite id="bhatia-1997" />. Eso da ≈ 0,01–0,3 % de las células de la MO, del mismo orden que el 0,01–0,1 % de los apuntes
          del curso. Las células troncales <b>funcionales</b> son todavía menos: los modelos estiman entre <b>11 000 y 22 000</b> por
          individuo, un número que parece conservarse entre especies de mamíferos <Cite id="dingli-2007" also={['catlin-2011']} />.
        </p>
        <p>
          <b>Ratón y humano (estimaciones clásicas).</b> 1 de cada 10 000–15 000 células de la médula, y ≈ 1 de cada 100 000 si se cuentan solo
          las de largo plazo <Cite id="nih-hsc" />; el orden de magnitud, 10⁻⁴–10⁻⁵, es el que conviene recordar.
        </p>
        <p>
          No se distinguen al microscopio: parecen leucocitos mononucleares corrientes <Cite id="nih-hsc" />. Se reconocen por dos vías: por su <b>función</b>, es decir,
          por su capacidad de repoblar a largo plazo la médula de un receptor irradiado (sección «Cómo se demuestra…»), y por las <b>proteínas de superficie</b> que se detectan con
          anticuerpos (<T id="citometria-flujo">citometría de flujo</T>). Ojo con el CD34: en humanos marca a las células troncales y a los progenitores, pero solo
          una pequeña fracción de las CD34⁺ es troncal verdadera <Cite id="stemcell-ensayos" />. En el ratón adulto, en cambio, las células madre más primitivas son
          <b> CD34 bajas o negativas</b> <Cite id="osawa" />. El inmunofenotipo completo está en la última sección y en el módulo <Link to="/m/regulacion-genetica">Regulación genética</Link>.
        </p>
      </Callout>

      <Sec id="autorrenovacion" />
      <p>
        La <T id="autorrenovacion" /> resuelve un problema de diseño: ¿cómo producir células sin parar durante toda la vida sin gastar la fuente? La respuesta
        es la <b>división asimétrica</b>: de cada mitosis de la CMHem sale una CMHem nueva (que reemplaza a la madre) y una célula que se diferencia. La
        reserva de células madre queda constante mientras la producción continúa.
      </p>
      <Diagram title="División asimétrica: por qué la reserva no se agota" sub="Compara los tres modos. Los progenitores se dividen unas pocas veces (amplificación) antes de madurar.">
        <AsymmetricDivision />
      </Diagram>
      <Callout kind="ampliacion" title="La asimetría puede ser de la población, no de cada división">
        El capítulo (como casi todos los textos introductorios) explica la autorrenovación con divisiones asimétricas: una hija madre y una hija que se diferencia.
        Las revisiones actuales distinguen tres tipos de división: <b>simétrica autorrenovadora</b> (dos células madre), <b>simétrica diferenciadora</b> (dos progenitores)
        y <b>asimétrica</b>. Lo que se mantiene constante es el <b>balance de la población</b>, no necesariamente cada división por separado. Además, las divisiones casi
        nunca se observan en directo: se deducen después mediante ensayos funcionales <Cite id="wilkinson" />. En el lenguaje del diagrama, la reserva se mantiene si,
        en promedio, por cada división que da dos células madre hay otra que da dos progenitores.
      </Callout>
      <Callout kind="analogy" title="Analogía: fork() con un proceso padre persistente">
        <p>
          La división asimétrica es como un servidor que, por cada petición, hace <code>fork()</code>: el proceso padre (la CMHem) sigue escuchando y el hijo
          (la célula que se diferencia) atiende la petición y termina. Como recurrencia, con <Tex>S_g</Tex> células madre y <Tex>D_g</Tex> células diferenciadas en la generación <Tex>g</Tex>:
        </p>
        <Tex block>{String.raw`S_{g+1} = S_g \qquad D_{g+1} = \underbrace{S_g}_{\text{nuevas}} + \underbrace{2\,D_g^{\text{(en amplificación)}}}_{\text{se dividen}}`}</Tex>
        <p>
          Sin autorrenovación, <Tex>{'S_{g+1} = 0'}</Tex>: el sistema se agota tras una sola ronda. Con división simétrica autorrenovadora, <Tex>{'S_{g+1} = 2S_g'}</Tex>: crece la reserva, pero no se produce sangre.
          Es un <i>trade-off</i> entre mantener el stock y producir.
        </p>
      </Callout>
      <Callout kind="key">
        ¿Por qué la CMHem prolifera poco si la médula produce tanto? Porque la <b>amplificación</b> la hacen las células que vienen después (UFC y precursores), que sí se dividen
        mucho. La célula madre se reserva y protege su ADN; los «obreros» se multiplican. Una sola división de la CMHem puede acabar dando miles de células maduras.
      </Callout>

      <Sec id="potencialidad" />
      <PdfQuote page={188}>
        Cuando se dividen, una de las células hijas comienza a diferenciarse y durante las proliferaciones sucesivas la potencialidad de las células se
        restringe progresivamente; al final de la serie de restricciones las células son capaces de originar un linaje único de células sanguíneas. La
        primera diferenciación genera la CMP linfoide o la CMP mieloide. Posteriormente la CMP linfoide origina a las células madre de linfocitos B y a
        las células madre de linfocitos T. En el caso de la CMP mieloide, su diferenciación origina células madre denominadas unidades formadoras de
        colonias (UFC).
      </PdfQuote>
      <p>
        La <T id="potencialidad" /> es el <b>número de tipos de células distintas que una célula puede llegar a producir</b>. A lo largo de la diferenciación esta
        potencialidad <b>solo puede bajar</b>: cada decisión cierra caminos.
      </p>
      <Diagram title="Embudo de potencialidad" sub="Cuanto más abajo, menos destinos posibles y más especialización." tag="Esquema">
        <PotencyFunnel />
      </Diagram>
      <p>Siguiendo el texto, la secuencia de decisiones es:</p>
      <ol>
        <li><b>Primera diferenciación</b>: la CMHem genera una <b>CMP linfoide</b> o una <b>CMP mieloide</b>.</li>
        <li><b>Rama linfoide</b>: la CMP linfoide origina las <b>células madre de linfocitos B</b> (<T id="cmlb" />) y las <b>células madre de linfocitos T</b> (<T id="cmlt" />).</li>
        <li><b>Rama mieloide</b>: la CMP mieloide origina las <b>unidades formadoras de colonias</b> (<T id="ufc">UFC</T>).</li>
        <li><b>Final</b>: células capaces de originar <b>un único linaje</b>.</li>
      </ol>
      <p>
        Modela cada célula por el <b>conjunto de destinos que todavía puede alcanzar</b>. Recorre el árbol con el explorador: el vector de bits muestra qué tipos maduros
        siguen siendo posibles y la entropía mide cuánta incertidumbre queda sobre el destino final.
      </p>
      <Diagram title="Potencialidad como conjunto de destinos (bitmask)" sub="Elige en cada paso a qué progenitor diferenciarse. Basado en el texto y en la Fig. 4.">
        <PotencyExplorer />
      </Diagram>
      <Callout kind="analogy" title="Analogía: la diferenciación es un recorrido por un árbol de decisión">
        <p>
          Sea <Tex>{String.raw`\mathcal{F}`}</Tex> el conjunto de tipos maduros y <Tex>{String.raw`F(c) \subseteq \mathcal{F}`}</Tex> los destinos alcanzables desde la célula <Tex>c</Tex>.
          La restricción progresiva dice que, si <Tex>c'</Tex> es hija diferenciada de <Tex>c</Tex>:
        </p>
        <Tex block>{String.raw`F(c') \subsetneq F(c), \qquad H(c) = \log_2 |F(c)| \ \text{ decrece estrictamente}`}</Tex>
        <p>
          La CMHem parte de <Tex>{String.raw`\log_2 11 \approx 3{,}46`}</Tex> bits (con los 11 tipos del explorador); una célula unipotente tiene <Tex>{String.raw`\log_2 1 = 0`}</Tex> bits: su destino ya está decidido.
          Cada decisión «gasta» información, como un árbol de decisión que va partiendo el espacio de clases. También puede verse como una <b>jerarquía de clases</b> donde
          solo se puede bajar (especializar) y nunca subir, o como un <b>DAG sin ciclos</b>: en condiciones normales no se «des-diferencia».
        </p>
      </Callout>
      <Callout kind="warning" title="Ojo con la terminología de potencialidad">
        El capítulo usa «pluripotente» o «pluripotencial» de forma amplia: llama así a la CMHem, a la CMP de la Fig. 4 y también a la UFC-GEMM y a la CML (pág. 193 y 195).
        Con rigor, solo la CMHem es pluripotente <i>dentro</i> del sistema hematopoyético; la UFC-GEMM y la CML son <b>multipotentes</b> (varios linajes de una sola rama). Además,
        en biología del desarrollo «pluripotente» se reserva para células capaces de formar cualquier tejido del embrión, y a la CMHem se la llama a veces «multipotente». Conoce las dos convenciones.
      </Callout>
      <Callout kind="warning" title="Ojo: «una vez elegido el linaje, no hay vuelta atrás»">
        Así lo resumen los apuntes del curso, y es la respuesta esperada en el examen: en condiciones normales, una célula comprometida no
        vuelve a ser troncal ni cambia de linaje. Pero la irreversibilidad <b>se mantiene activamente</b> con factores de transcripción que reprimen
        los programas alternativos. Si se elimina uno de esos «cerrojos» (Pax5 en las pro-B de ratón) o se fuerza la expresión de otro factor (C/EBPα en un
        linfocito B), la célula cambia de destino <Cite id="boller-2014" also={['xie-2004']} />. El mecanismo, y por qué la decisión tiene «memoria», está en el
        módulo <Link to="/m/regulacion-genetica">Regulación genética</Link>. Además, el modelo moderno describe la restricción como un proceso
        gradual, no como saltos (<Link to="/m/hematopoyesis-posnatal">módulo {displayNumOf(4)}</Link>).
      </Callout>

      <Sec id="ufc" />
      <PdfQuote page={188}>
        Las UFC poseen índices de proliferación elevados y forman colonias con clones celulares que dan origen a líneas específicas (por ejemplo, las
        UFC-E forman el linaje eritroide, las UFC-Meg el linaje megacariocítico). Las UFC son, por lo general, uni o bipotentes.
      </PdfQuote>
      <p>Las <T id="ufc">unidades formadoras de colonias</T> se diferencian de la CMHem en casi todo:</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>CMHem</th><th>UFC</th></tr></thead>
          <tbody>
            <tr><td>Cantidad</td><td>Muy pocas</td><td>Más numerosas</td></tr>
            <tr><td>Proliferación</td><td>Baja (muchas en G0)</td><td><b>Elevada</b></td></tr>
            <tr><td>Autorrenovación</td><td>Sí</td><td>No (se «consumen» al diferenciarse)</td></tr>
            <tr><td>Potencialidad</td><td>Pluripotente (todos los linajes)</td><td>Por lo general <b>uni o bipotentes</b> (la UFC-GEMM es la excepción multipotente)</td></tr>
            <tr><td>Ejemplos</td><td>—</td><td><T id="ufc-e" /> (eritroide), <T id="ufc-meg" /> (megacariocítica), <T id="ufc-gm" />, <T id="ufc-mege" />…</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        ¿Por qué «formadora de colonias»? Porque se definieron <b>experimentalmente</b>: si se siembra una célula de médula ósea en un medio de cultivo semisólido, con
        las citocinas adecuadas, prolifera y forma una pequeña colonia. Todas las células de la colonia son un <T id="clon" />, descendientes de esa única célula. Según los tipos celulares que
        contenga la colonia, se deduce qué podía producir la célula original.
      </p>
      <Diagram title="Ensayo de colonias: el origen del nombre «UFC»" sub="Cada progenitor sembrado produce una colonia con los tipos celulares de su potencialidad." tag="Dato extra"
        foot={<>En el laboratorio se siembra a baja densidad en un medio semisólido (habitualmente con <b>metilcelulosa</b>) con citocinas, y las colonias se cuentan e identifican a las 1–2 semanas <Cite id="stemcell-ensayos" />. El medio semisólido impide que las células de una colonia se mezclen con las de otra, de modo que cada colonia queda como un clon separado.</>}>
        <ColonyAssay />
      </Diagram>
      <Callout kind="extra" title="Dato extra: historia">
        <p>
          En 1961, J. Till y E. McCulloch inyectaron células de médula ósea en ratones irradiados con una dosis letal y, a los 10–11 días, observaron <b>nódulos en el bazo</b>.
          El número de nódulos era proporcional al número de células inyectadas, lo que sugería que cada nódulo nacía de <b>una sola célula</b>. Las llamaron «unidades formadoras
          de colonias del bazo» (<b><T id="cfu-s">CFU-S</T></b>, de <i>spleen</i>) <Cite id="forsberg-cfus" />. La prueba directa de que cada colonia es un clon llegó en <b>1963</b>: las células del
          donante, irradiadas, llevaban roturas cromosómicas únicas, y todas las células de una colonia compartían la misma marca <Cite id="becker-1963" also={['forsberg-cfus']} />.
          Ese mismo año se vio que las colonias contenían nuevas CFU-S (autorrenovación).
        </p>
        <p>
          Matiz moderno: las colonias tempranas (día 8) proceden sobre todo de progenitores megacariocítico-eritroides, y las tardías (días 11–14), de células madre y
          progenitores multipotentes. Por eso hoy se considera que el CFU-S mide sobre todo <b>progenitores</b> y no demuestra por sí solo la autorrenovación a largo plazo
          <Cite id="forsberg-cfus" />. Los cultivos en medio semisólido que dieron nombre a la UFC-E, la UFC-GM, etc., llegaron a mediados de los años sesenta.
        </p>
      </Callout>
      <Callout kind="analogy">
        Un ensayo de colonias es un <b>test de caja negra</b>: no podemos «leer el código» de la célula (no se distingue al microscopio), así que la ejecutamos
        (la cultivamos) y observamos qué salidas produce. La potencialidad se infiere del conjunto de salidas observadas.
      </Callout>

      <Sec id="poblaciones" />
      <p>
        Los apuntes del curso dividen las células de la médula ósea en tres poblaciones. Es la misma jerarquía de las secciones anteriores
        (célula troncal → UFC → precursores), vista ahora por su <b>abundancia</b> y por los <b>marcadores CD</b> con los que se identifican
        en la citometría de flujo:
      </p>
      <Diagram title="Las tres poblaciones de la médula ósea" sub="Escala logarítmica: cada línea vertical multiplica por 10. La población más importante para la renovación es la más escasa." tag="Esquema">
        <MarrowPopulations />
      </Diagram>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Población</th><th>Apuntes del curso</th><th>Literatura (humano)</th></tr></thead>
          <tbody>
            <tr><td><b>Troncales</b></td><td>0,01–0,1 %; CD34⁺ CD90⁺ CD117⁺ CD133⁺; quiescentes, autorrenovables</td><td>CD34⁺ CD38⁻ ≈ 1–10 % de las CD34⁺ <Cite id="bhatia-1997" />; HSC = Lin⁻ CD34⁺ CD38⁻ CD90⁺ CD45RA⁻ CD49f⁺ <Cite id="notta-2011" />; CD133 en las CD34 brillantes <Cite id="yin-1997" /></td></tr>
            <tr><td><b>Progenitoras</b></td><td>≈ 0,5 %; CD34⁺ CD38⁺; no autorrenovables, ya tienen linaje</td><td>Todas las CD34⁺ (troncales + progenitoras) suman el 1–3 % de las células de la MO <Cite id="darena-1996" />; CMP, GMP y MEP son CD34⁺ CD38⁺ <Cite id="manz-2002" /></td></tr>
            <tr><td><b>Precursoras</b></td><td>≈ 90 %; reconocibles al microscopio; mieloides ≈ 60 % (CD33⁺), eritroides ≈ 25 % (CD71⁺), linfoides ≈ 15 %; todas CD45⁺ salvo los eritroides maduros</td><td>Son la mayoría de las células nucleadas de la MO; la proporción mieloide : eritroide se estudia en el <Link to="/m/medula-osea">módulo {displayNumOf(2)}</Link></td></tr>
          </tbody>
        </table>
      </div>
      <Callout kind="warning" title="Ojo: cifras que varían según la fuente">
        <p>
          Los porcentajes de los apuntes son <b>órdenes de magnitud</b> y dependen de cómo se defina cada población. Si «troncal» significa
          «CD34⁺ CD38⁻», la literatura da ≈ 0,01–0,3 % de la MO, compatible con el 0,01–0,1 % del curso; si significa «célula que repuebla a largo
          plazo», son muchas menos (miles en todo el cuerpo). Para el examen, usa las cifras del curso y recuerda la idea: <b>muy pocas troncales,
          algo más de progenitoras y casi todo precursoras</b>.
        </p>
        <p style={{ marginBottom: 0 }}>
          Marcadores del curso, traducidos: <b>CD117</b> = c-Kit, el receptor del SCF; <b>CD133</b> = prominina-1; <b>CD33</b> = marcador mieloide;
          <b> CD71</b> = receptor de la transferrina 1 (los eritroblastos captan hierro); <b>CD45</b> = antígeno leucocitario común, que los
          eritroides pierden al madurar.
        </p>
      </Callout>

      <Sec id="demostrar" />
      <p>
        Una célula madre no se reconoce por su aspecto. Se define por lo que <b>hace</b>: (1) produce todos los linajes y (2) mantiene esa capacidad indefinidamente
        (autorrenovación). Las dos propiedades se demuestran con experimentos, y cada ensayo pone a prueba una parte distinta de la definición.
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Ensayo</th><th>Qué se hace</th><th>Qué demuestra</th><th>Qué no demuestra</th></tr></thead>
          <tbody>
            <tr>
              <td><b>Colonias <i>in vitro</i></b> (UFC/CFU)</td>
              <td>Se siembran células en metilcelulosa con citocinas y, a las 1–2 semanas, se cuentan las colonias y se identifican sus tipos celulares <Cite id="stemcell-ensayos" />.</td>
              <td>La <b>potencialidad</b> de cada progenitor (qué linajes produce) y su frecuencia.</td>
              <td>La autorrenovación: las colonias se agotan. Además, con estas condiciones de cultivo es difícil detectar los linajes linfoides.</td>
            </tr>
            <tr>
              <td><b>CFU-S</b> (colonias en el bazo)</td>
              <td>Se inyectan células en un ratón irradiado y se cuentan los nódulos del bazo a los 8–14 días <Cite id="forsberg-cfus" />.</td>
              <td>Multipotencia <i>in vivo</i> y clonalidad.</td>
              <td>La repoblación a largo plazo: las colonias desaparecen antes <Cite id="forsberg-cfus" />.</td>
            </tr>
            <tr>
              <td><b>Repoblación a largo plazo</b> (el «patrón oro»)</td>
              <td>Se trasplantan células marcadas a un ratón irradiado y se sigue su descendencia en la sangre durante meses <Cite id="nih-hsc" also={['stemcell-ensayos']} />.</td>
              <td>Producción de <b>todos los linajes</b> durante más de 16 semanas.</td>
              <td>Por sí solo, que la célula sea de largo plazo: hace falta el ensayo siguiente.</td>
            </tr>
            <tr>
              <td><b>Trasplante secundario</b></td>
              <td>La médula del primer receptor se trasplanta a un segundo ratón irradiado <Cite id="laurenti" />.</td>
              <td><b>Autorrenovación</b>: la célula original ha generado nuevas células madre funcionales.</td>
              <td>Lo que la célula hace <i>sin</i> trasplante (en el animal intacto), que puede ser distinto.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Por convenio, una <b><T id="lt-hsc">LT-HSC</T></b> (célula madre de largo plazo) es la que repuebla todos los linajes durante más de 16 semanas en el primer receptor y vuelve a
        hacerlo en un trasplante secundario. Las que solo repueblan de forma transitoria se llaman ST-HSC o MPP (de corto plazo o progenitores multipotentes) <Cite id="laurenti" />.
        La prueba más exigente es el trasplante de <b>una sola célula</b>: en ratón, una única célula CD34 baja o negativa bastó para reconstituir toda la sangre a largo plazo
        en aproximadamente uno de cada cinco receptores <Cite id="osawa" />. En humanos se usan ratones inmunodeficientes como receptores (xenotrasplante) <Cite id="stemcell-ensayos" also={['notta-2011']} />.
      </p>
      <Callout kind="analogy" title="Analogía: dilución límite = estimar un parámetro de Poisson">
        <p>
          Para saber qué fracción <Tex>f</Tex> de las células trasplantadas son células madre, se inyectan dosis decrecientes <Tex>N</Tex> a grupos de ratones y se anota qué
          fracción de ratones <b>no</b> queda repoblada. Si las células madre se reparten al azar, el número que recibe cada ratón sigue una Poisson de media <Tex>fN</Tex>:
        </p>
        <Tex block>{String.raw`P(\text{ratón sin repoblar}) = P(K=0) = e^{-fN} \quad\Rightarrow\quad \ln P_0 = -f\,N`}</Tex>
        <p>
          Representando <Tex>{String.raw`\ln P_0`}</Tex> frente a <Tex>N</Tex> se obtiene una recta cuya pendiente es <Tex>-f</Tex>. Es el mismo método con el que se calcula la
          frecuencia de células madre en la práctica (estadística de Poisson) <Cite id="stemcell-ensayos" />. Las colonias de Till y McCulloch, proporcionales a la dosis, fueron
          la primera versión de esta idea.
        </p>
      </Callout>
      <Callout kind="analogy" title="Analogía: niveles de prueba de software">
        El ensayo de colonias es un <b>test unitario</b> (rápido, aislado, mide una función concreta). El CFU-S es un <b>test de integración</b> en un entorno real, pero corto.
        La repoblación a largo plazo con trasplante secundario es el <b>test de extremo a extremo</b> en producción: caro y lento, pero el único que demuestra la propiedad
        que define a una célula madre.
      </Callout>
      <p>
        En humanos, el trasplante de células troncales (de médula ósea, de sangre periférica «movilizada» o de cordón umbilical) es la terapia
        regenerativa más extendida, y por eso importa tanto saber aislarlas. <Cite id="doulatov-2012" />
      </p>
      <Callout kind="veterinaria" title="En veterinaria: el trasplante autólogo en perros">
        El trasplante de células madre no es solo un experimento de laboratorio. En perros con linfoma de alto grado se practica el <b>trasplante autólogo</b>. Primero se
        «movilizan» las células madre de la médula a la sangre con G-CSF durante 5 días y se recogen por aféresis. Después de una terapia que destruye la médula
        (mieloablación), se reinfunden al propio perro: con ≥ 2 × 10⁶ células <b>CD34⁺</b> por kg se asegura que la médula se repueble. En una serie de 10 perros
        se curaron 4 <Cite id="gareau-2021" />. Es el mismo principio que el ratón irradiado de Till y McCulloch, aplicado a un paciente.
      </Callout>

      <Sec id="nomenclatura" />
      <p>
        Las siglas son la principal barrera del capítulo. Casi todas se construyen con dos piezas: un <b>tipo</b> (CM = célula madre, UFC = unidad formadora de colonias, P = progenitora) y un
        <b> sufijo de linaje</b> (G, E, M, Meg, L, Hem). Esta tabla reúne todas, con sus sinónimos y su equivalente en inglés, que encontrarás en la bibliografía:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Sigla</th><th>Significado</th><th>Inglés</th><th>Nota</th></tr></thead>
          <tbody>
            {SIGLAS.map(([s, m, e, n]) => <tr key={s}><td className="mono"><b>{s}</b></td><td>{m}</td><td className="mono">{e}</td><td>{n}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p className="small muted">* En inglés, CMP = <i>common myeloid progenitor</i> (equivale a la UFC-GEMM), no a la célula madre pluripotente. HSC = <i>hematopoietic stem cell</i>; MPP = <i>multipotent progenitor</i>; MEP, GMP, CLP = progenitores megacariocítico-eritroide, granulocítico-monocítico y linfoide común.</p>
      <Callout kind="exam" title="Truco para el examen">
        Lee la sigla de izquierda a derecha y traduce cada letra: <b>UFC-GEMM</b> = «unidad que forma colonias con <b>G</b>ranulocitos, <b>E</b>ritrocitos, <b>M</b>onocitos y <b>M</b>egacariocitos».
        Cuantas más letras tiene el sufijo, más potente (y más inmadura) es la célula. Pasa el ratón sobre cualquier sigla subrayada de esta guía para ver su definición.
      </Callout>
      <Sec id="equivalencias" />
      <p>
        La bibliografía actual (en inglés) usa otra nomenclatura, y no es una simple traducción. Las siglas del capítulo (<b>UFC-…</b>) nacieron de los <b>ensayos de colonias</b>:
        definen a una célula por <i>lo que produce</i> en un cultivo. Las siglas modernas (<b>HSC, MPP, CMP, GMP, MEP, CLP</b>) definen <b>poblaciones aisladas por sus proteínas de
        superficie</b> con citometría de flujo, que después se comprueban con ensayos funcionales <Cite id="akashi-2000" also={['laurenti']} />. Por eso la equivalencia es aproximada:
        una población definida por marcadores es una mezcla de células con potencialidades algo distintas (lo verás en el <Link to="/m/hematopoyesis-posnatal">módulo {displayNumOf(4)}</Link>, sección «Más allá del árbol»).
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Capítulo (español)</th><th>Inglés moderno</th><th>Humanos: marcadores</th><th>Ratón: marcadores</th></tr></thead>
          <tbody>
            <tr><td><b>CMHem</b> (de largo plazo)</td><td className="mono">LT-HSC</td><td className="mono small">Lin⁻ CD34⁺ CD38⁻ CD45RA⁻ CD90⁺ CD49f⁺</td><td className="mono small">Lin⁻ Sca-1⁺ c-Kit⁺ («LSK») CD34⁻ CD150⁺ CD48⁻</td></tr>
            <tr><td>CMHem de corto plazo / «CMP o UFC-ML» de la Fig. 4</td><td className="mono">ST-HSC, MPP</td><td className="mono small">Lin⁻ CD34⁺ CD38⁻ CD45RA⁻; pierden CD90 y CD49f</td><td className="mono small">LSK CD150⁻ CD48⁻ (ST-HSC/MPP1); otros MPP, CD48⁺</td></tr>
            <tr><td><b>UFC-GEMM</b> = PM</td><td className="mono">CFU-GEMM ≈ CMP</td><td className="mono small">Lin⁻ CD34⁺ CD38⁺ CD123 bajo/+ CD45RA⁻</td><td className="mono small">Lin⁻ Sca-1⁻ c-Kit⁺ CD34⁺ CD16/32 bajo</td></tr>
            <tr><td><b>UFC-MegE</b></td><td className="mono">MEP</td><td className="mono small">Lin⁻ CD34⁺ CD38⁺ CD123⁻ CD45RA⁻</td><td className="mono small">Lin⁻ Sca-1⁻ c-Kit⁺ CD34⁻ CD16/32⁻</td></tr>
            <tr><td><b>UFC-GM</b></td><td className="mono">CFU-GM ≈ GMP</td><td className="mono small">Lin⁻ CD34⁺ CD38⁺ CD123⁺ CD45RA⁺</td><td className="mono small">Lin⁻ Sca-1⁻ c-Kit⁺ CD34⁺ CD16/32 alto</td></tr>
            <tr><td><b>CML</b> = PL = UFC-L</td><td className="mono">CLP</td><td className="muted small">Hay poblaciones análogas, con marcadores distintos y más discutidos</td><td className="mono small">Lin⁻ IL-7Rα⁺ Sca-1 bajo, c-Kit bajo</td></tr>
            <tr><td>UFC-E, UFC-Meg, UFC-G, UFC-M</td><td className="mono">CFU-E (y BFU-E), CFU-Mk, CFU-G, CFU-M</td><td colSpan={2} className="small">Definiciones <b>funcionales</b> (tipo de colonia en metilcelulosa) <Cite id="stemcell-ensayos" /></td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Fuentes de los marcadores: LT-HSC, ST-HSC y MPP de ratón y humanos <Cite id="laurenti" also={['notta-2011', 'osawa']} />; CMP, GMP y MEP de ratón <Cite id="akashi-2000" /> y humanos <Cite id="manz-2002" />;
        CLP de ratón <Cite id="kondo-1997" />. «Lin⁻» significa «sin marcadores de linaje maduro». Los paneles varían algo entre laboratorios y cepas. La citometría
        de flujo y la comparación detallada humano–ratón (LSK, código SLAM) están en el módulo <Link to="/m/regulacion-genetica">Regulación genética</Link>.
      </p>
      <Callout kind="veterinaria">
        La mayoría de estos anticuerpos no reconocen las proteínas de perro, gato o caballo, así que estos fenotipos <b>no se pueden trasladar</b>
        directamente a las especies domésticas. En la clínica veterinaria se usa sobre todo el CD34 canino <Cite id="gareau-2021" />.
      </Callout>
      <Callout kind="warning" title="Ojo: CMP no es CMP">
        En el capítulo, <b>CMP</b> = «célula madre pluripotente» (la CMHem o el primer descendiente de la Fig. 4). En inglés, <b>CMP</b> = <i>common myeloid progenitor</i>, que
        equivale aproximadamente a la <b>UFC-GEMM</b>. Si lees un artículo en inglés, traduce siempre CMP por «UFC-GEMM» y nunca por «CMHem».
      </Callout>
      <p>
        Con estas piezas ya puedes leer el árbol completo de linajes del <Link to="/m/hematopoyesis-posnatal">módulo {displayNumOf(4)}</Link>. Antes, el <Link to="/m/medula-osea">módulo {displayNumOf(2)}</Link> describe
        el órgano donde todo esto ocurre.
      </p>
    </Lesson>
  )
}
