import { Lesson, Sec, Diagram, Cite } from '../../components/ui/Lesson'
import { T } from '../../components/ui/Term'
import { Callout, PdfQuote } from '../../components/ui/Callout'
import { Figure } from '../../components/ui/Figure'
import { MarrowCrossSection, SinusoidWall, SkeletonMarrowMap } from '../../components/diagrams/Marrow'
import { BoneTypesDiagram, RedYellowSlider, StromaAnatomy } from '../../components/diagrams/MarrowStructure'
import { MarrowNicheDiagram } from '../../components/diagrams/MarrowNiche'

export default function M02() {
  return (
    <Lesson
      num={2}
      objectives={[
        'Ubicar la médula ósea en los huesos (planos y largos) y listar dónde persiste la MO roja en el animal adulto.',
        'Diferenciar la MO roja de la amarilla y explicar cómo y por qué se interconvierten.',
        'Describir los dos compartimentos de la MO y qué contiene cada uno (parénquima, estroma, sinusoides, vena central).',
        'Describir la pared del sinusoide y las funciones de las células reticulares adventicias, incluida la diferencia entre ratón y perro.',
        'Explicar cómo salen las células maduras a la sangre y por qué la MO es un órgano linfoide primario.',
        'Reconocer los compartimentos en una microfotografía (Fig. 1) y en los esquemas (Figs. 2 y 3).',
        'Ampliación: relacionar las células adventicias con las células CAR/LepR+ y explicar la movilización con G-CSF (eje CXCL12/CXCR4).',
        'Ampliación: elegir entre aspirado y biopsia, conocer los sitios de punción por especie e interpretar la relación M:E.',
      ]}
      summary={[
        <>La MO está formada por <b>tejido conectivo reticular + células hematopoyéticas</b>. Se aloja entre las <b>trabéculas</b> de huesos planos (ilion, esternón) y en la <b>cavidad medular</b> de huesos largos (fémur, húmero).</>,
        <><b>MO roja</b> = hematopoyética; <b>MO amarilla</b> = adipocitos, sin hematopoyesis. La roja disminuye con la edad; ambas se interconvierten (tras una gran hemorragia, la amarilla vuelve a roja). En el adulto, la roja persiste en vértebras, esternón, escápulas, costillas, cráneo, pelvis y diáfisis de húmero y fémur.</>,
        <><b>Compartimento hematopoyético</b>: parénquima (CMHem, UFC, linajes) en un estroma de células reticulares, fibras reticulares, macrófagos y adipocitos, con sustancia fundamental de proteoglicanos y glicoproteínas multiadhesivas (fibronectina, laminina). Forma columnas entre los sinusoides.</>,
        <><b>Compartimento vascular</b>: arterias nutricias → <b>sinusoides</b> (endotelio con poros con diafragma, lámina basal discontinua) → vena central → sistema venoso. Las células maduras pasan por las <b>uniones intercelulares del endotelio</b>.</>,
        <><b>Células reticulares adventicias</b>: pericitos especiales; prolongaciones + fibras reticulares = red de sostén; actina de músculo liso (contráctiles); secretan colágeno III; cubren 2/3 del sinusoide en el ratón y 1/4 en el perro; se diferencian a adipocitos (roja → amarilla).</>,
        <><i>Ampliación</i>: las adventicias corresponden en gran parte a las <b>células CAR/LepR+</b>, principal fuente de CXCL12 y SCF; el nicho es sobre todo <b>perivascular</b>. El G-CSF baja el CXCL12 y <b>moviliza</b> CMHem a la sangre para trasplantes.</>,
        <><i>Ampliación</i>: aspirado = morfología; biopsia = arquitectura. Sitios: húmero proximal, cresta ilíaca, fémur proximal; esternón o costillas en grandes animales. M:E ≈ 1:1–2:1 en la mayoría de las especies.</>,
      ]}
    >
      <p>
        Antes de estudiar cómo se fabrican las células de la sangre, conviene conocer la «fábrica». La <T id="mo">médula ósea</T> (MO) es
        un órgano contenido dentro de algunos huesos. En la etapa posnatal es el sitio principal de la hematopoyesis y, además, un{' '}
        <T id="organo-linfoide-primario">órgano linfoide primario</T>. En este módulo veremos dónde está, de qué está hecha y cómo salen
        sus productos a la sangre.
      </p>

      <Sec id="ubicacion" />
      <PdfQuote page={189}>
        La médula ósea está constituida por tejido conectivo reticular y células hematopoyéticas. Se encuentra en los espacios existentes
        entre las trabéculas de algunos huesos planos, como el ilion y el esternón, y en la cavidad medular de ciertos huesos largos, como
        el fémur y el húmero.
      </PdfQuote>
      <p>Hay dos «envases» posibles para la MO:</p>
      <ul>
        <li><b>Huesos planos</b> (como el <b>ilion</b>, que es parte de la pelvis, y el <b>esternón</b>): la MO rellena los espacios entre las <T id="trabecula">trabéculas</T> del hueso esponjoso, como el agua dentro de una esponja.</li>
        <li><b>Huesos largos</b> (como el <b>fémur</b> y el <b>húmero</b>): la MO llena la <T id="cavidad-medular">cavidad medular</T>, el «tubo» central de la <T id="diafisis">diáfisis</T>.</li>
      </ul>
      <Diagram title="Dónde se aloja la médula ósea" sub="Esquema propio: corte de un hueso plano y de un hueso largo. Pasa el cursor sobre cada parte." tag="Esquema">
        <BoneTypesDiagram />
      </Diagram>
      <p>
        El tejido en sí es <b>tejido conectivo reticular</b> (un andamio de células y fibras reticulares) en el que viven las <b>células
        hematopoyéticas</b>. Esa división entre «andamio» y «células que trabajan» es la base de los compartimentos que veremos a continuación.
      </p>
      <Callout kind="extra" title="Dato extra: ¿por qué importa saber dónde está?">
        En veterinaria, las muestras de MO para un aspirado o una biopsia se toman de los sitios que conservan MO roja en el adulto. En
        perros y gatos, el más usado es el <b>húmero proximal</b> (tubérculo mayor); también la <b>cresta ilíaca</b> dorsal (perros
        medianos a grandes) y el <b>fémur proximal</b> (gatos y razas miniatura). En los grandes animales se usan el <b>esternón</b> o las
        <b> costillas</b> proximales <Cite id="tvmdl" also={['raskin2012', 'msd-mo']} />. Lo verás en detalle en la sección 2.11.
      </Callout>

      <Sec id="roja-amarilla" />
      <PdfQuote page={189}>
        Este órgano puede hallarse en dos estados que son estructural y funcionalmente diferentes, la MO roja, con actividad hematopoyética,
        o la MO amarilla; esta última posee gran cantidad de adipocitos y carece de capacidad hematopoyética. La proporción de MO roja
        disminuye con la edad, pero ambos tipos de MO pueden interconvertirse; por ejemplo, cuando ocurren hemorragias que generan una gran
        pérdida de sangre, parte de la MO amarilla se diferencia a roja.
      </PdfQuote>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th><T id="mo-roja" /></th><th><T id="mo-amarilla" /></th></tr></thead>
          <tbody>
            <tr><td>Función</td><td>Hematopoyética (produce sangre)</td><td>Sin capacidad hematopoyética</td></tr>
            <tr><td>Contenido dominante</td><td>Células hematopoyéticas y sinusoides llenos de sangre (de ahí el color rojo)</td><td>Gran cantidad de <T id="adipocito">adipocitos</T> (de ahí el color amarillo de la grasa)</td></tr>
            <tr><td>Con la edad</td><td>Su proporción disminuye</td><td>Su proporción aumenta</td></tr>
            <tr><td>Tras una gran hemorragia</td><td>Aumenta</td><td>Parte se diferencia a MO roja</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="MO roja ⇄ MO amarilla" sub="Esquema propio: mueve la fracción de adipocitos y observa cómo desaparece el tejido hematopoyético.">
        <RedYellowSlider />
      </Diagram>
      <Callout kind="analogy">
        Piensa en la MO como un clúster con capacidad elástica: la MO roja son nodos <b>activos</b>; la amarilla, nodos <b>apagados</b>
        (ocupados por grasa) pero <b>reservados</b>. Con la edad, la demanda baja y se apagan nodos; ante un pico de demanda (una gran
        hemorragia), se reactivan. Es un <i>autoscaling</i> lento, de días a semanas.
      </Callout>
      <p>
        <b>¿Dónde queda MO roja en el adulto?</b> Según el texto: «En los animales adultos la MO roja solo se mantiene en las{' '}
        <b>vértebras</b>, el <b>esternón</b>, las <b>escápulas</b>, las <b>costillas</b>, los <b>huesos del cráneo</b>, la <b>pelvis</b> y
        las <b>diáfisis del húmero y el fémur</b>» (pág. 189). Explóralo en el esqueleto y mueve la edad:
      </p>
      <Diagram title="Mapa de la MO roja en un cuadrúpedo" sub="Esquema propio de un perro. Rojo = MO roja; amarillo = MO amarilla. En el húmero y el fémur quedan en rojo la diáfisis (capítulo) y el extremo proximal (fuentes clínicas). Pasa el cursor sobre los huesos y mueve la edad.">
        <SkeletonMarrowMap />
      </Diagram>
      <Callout kind="exam" title="Regla mnemotécnica para el examen">
        <p>
          La MO roja del adulto persiste en el <b>esqueleto axial</b> (cráneo, vértebras, costillas, esternón), en las <b>cinturas</b>
          (escápulas, pelvis) y en la <b>parte proximal de los miembros</b> (diáfisis del húmero y del fémur). Los huesos distales de los
          miembros (radio, tibia, metapodios, falanges) quedan con MO amarilla.
        </p>
      </Callout>
      <Callout kind="warning" title="Diáfisis o extremo proximal: dos formas de decirlo">
        <p>
          El capítulo dice que en el adulto la MO roja persiste en las «diáfisis del húmero y el fémur». Las fuentes de patología clínica
          veterinaria lo formulan de otro modo: la mayor parte de la hematopoyesis del adulto ocurre en los huesos planos y en los
          <b> extremos</b> de los huesos largos, y la parte central de la cavidad medular tiende a ser grasa <Cite id="eclinpath-mo" />. Las
          muestras de la diáfisis de animales viejos suelen tener mucha grasa y pueden no representar la hematopoyesis activa{' '}
          <Cite id="raskin2012" />. Por eso se punciona el extremo <b>proximal</b> del húmero o del fémur.
        </p>
        <p style={{ marginBottom: 0 }}>
          Para el examen, usa la lista del capítulo. Para la clínica, piensa en la MO roja del húmero y del fémur adultos como
          concentrada hacia el extremo proximal. El mapa de arriba muestra las dos ideas: diáfisis y extremo proximal en rojo, extremo
          distal en amarillo.
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: cómo avanza la conversión de roja a amarilla">
        <p>
          En el neonato casi toda la MO es roja. Los estudios de resonancia magnética en <b>humanos</b> muestran que la conversión a
          amarilla avanza de <b>distal a proximal</b> (de las manos y los pies hacia el esqueleto axial). Dentro de cada hueso largo empieza
          en la diáfisis y avanza hacia las metáfisis, más rápido hacia el extremo distal, de modo que la última MO roja queda en la
          <b> metáfisis proximal</b>. La reconversión (amarilla → roja, p. ej. tras una anemia) sigue el orden inverso <Cite id="chan2016" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          En animales, la idea general se confirma con la <b>celularidad</b> de la MO, es decir, la proporción de células hematopoyéticas
          frente a grasa: en animales jóvenes supera el 75 %, y en animales viejos ronda el 50 % o menos <Cite id="eclinpath-citologia" />.
          Para cada especie doméstica no encontré un calendario detallado comparable al humano.
        </p>
      </Callout>

      <Sec id="compartimentos" />
      <PdfQuote page={189}>
        La médula ósea está dividida en dos compartimentos: un compartimento hematopoyético y un compartimento vascular.
      </PdfQuote>
      <div className="grid-2">
        <div className="card">
          <h4><T id="compartimento-hematopoyetico" /> (CH)</h4>
          <p>Donde se <b>fabrican</b> las células: parénquima hematopoyético + estroma. Forma columnas (cordones) entre los sinusoides.</p>
        </div>
        <div className="card">
          <h4><T id="compartimento-vascular" /> (CV, VC + S)</h4>
          <p>Por donde <b>circula</b> la sangre y por donde <b>salen</b> las células terminadas: sinusoides y vena central.</p>
        </div>
      </div>
      <Diagram title="Corte radial de la MO roja" sub="Reconstrucción interactiva de la Fig. 2. Activa y desactiva capas y pasa el cursor sobre cada zona.">
        <MarrowCrossSection />
      </Diagram>
      <Callout kind="analogy" title="Analogía: fábrica + red de distribución">
        <p>
          El <b>compartimento hematopoyético</b> es la planta de producción (o el entorno de <i>build</i>): ahí se compilan y prueban las
          células. El <b>compartimento vascular</b> es la «salida a producción»: el canal por donde los artefactos terminados se despliegan
          al sistema (la circulación). Fíjate en que la disposición es radial: cada cordón productor está al lado de un sinusoide, así que
          ninguna célula queda lejos de la salida.
        </p>
      </Callout>
      <Figure src="fig02.jpg" label="Figura 2" light maxH={360}
        caption={<>Esquema. Estructura de la médula ósea roja. TO: tejido óseo. CH: compartimento hematopoyético. VC+S: compartimento vascular. VC: vena central. S: sinusoides.</>}
        credit="Autora: Méd. Vet. Vanesa Ucedo (VU)" />

      <Sec id="hematopoyetico" />
      <PdfQuote page={189}>
        Está formado por un parénquima de células hematopoyéticas (las CMHem, las UFC y las células de los distintos linajes específicos)
        incluidas en un estroma formado por células reticulares (células estromales), fibras reticulares, macrófagos y adipocitos. El
        estroma forma estructuras columnares entre los sinusoides del compartimento vascular (Fig. 2). La sustancia fundamental está
        compuesta por proteoglicanos y glicoproteínas multiadhesivas (fibronectina y laminina, especialmente).
      </PdfQuote>
      <p>Desglosemos los componentes:</p>
      <ul>
        <li><b><T id="parenquima">Parénquima</T></b> (lo que hace la función): las <T id="cmhem" />, las <T id="ufc" /> y las células de cada linaje en maduración (módulos 6 a 10).</li>
        <li><b><T id="estroma">Estroma</T></b> (el soporte):
          <ul>
            <li><T id="celula-reticular">Células reticulares</T> (también llamadas células estromales): producen las fibras y el microambiente químico.</li>
            <li><T id="fibras-reticulares">Fibras reticulares</T> (<T id="colageno-iii">colágeno tipo III</T>): el andamio.</li>
            <li><T id="macrofago">Macrófagos</T>: limpieza y regulación local (por ejemplo, en el <T id="islote-eritroide">islote eritroide</T>).</li>
            <li><T id="adipocito">Adipocitos</T>.</li>
          </ul>
        </li>
        <li><b><T id="sustancia-fundamental" /></b>: proteoglicanos y glicoproteínas multiadhesivas, especialmente <T id="fibronectina">fibronectina y laminina</T>.</li>
      </ul>
      <Diagram title="Anatomía de un cordón hematopoyético" sub="Esquema propio. Selecciona cada componente para resaltarlo y leer su función.">
        <StromaAnatomy />
      </Diagram>
      <Callout kind="analogy" title="Analogía: el estroma como runtime">
        El estroma es como la infraestructura o el <i>runtime</i> sobre el que corren los procesos: no produce el resultado final, pero
        sin él no hay ejecución. Las fibras reticulares son el «sistema de archivos» donde se apoyan las células; la fibronectina y la
        laminina, los <i>bindings</i> que las mantienen en su sitio; y las señales de las células reticulares son las variables de
        entorno que deciden qué programa (linaje) ejecuta cada célula madre (módulo 3, nichos; módulo 5, citocinas).
      </Callout>
      <Callout kind="concept" title="Parénquima vs. estroma (vale para cualquier órgano)">
        Todos los órganos se describen así: el <b>parénquima</b> realiza la función propia (en el hígado, los hepatocitos; en la MO, las
        células hematopoyéticas) y el <b>estroma</b> es el tejido conectivo que lo sostiene, lo nutre y lo organiza.
      </Callout>

      <Sec id="vascular" />
      <PdfQuote page={190}>
        Las arterias nutricias que ingresan al interior de los huesos se ramifican y originan capilares de tipo sinusoide en la MO que
        drenan al sistema venoso. La pared de los sinusoides está revestida por células endoteliales que presentan poros con diafragma y
        apoyan en una lámina basal discontinua.
      </PdfQuote>
      <p>La ruta de la sangre dentro de la MO es:</p>
      <p className="center" style={{ fontWeight: 650 }}>
        <T id="arteria-nutricia">Arterias nutricias</T> → ramificación → capilares <T id="sinusoide">sinusoides</T> → <T id="vena-central">vena central</T> → sistema venoso
      </p>
      <p>La pared del sinusoide tiene tres elementos, de la luz hacia afuera:</p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Capa</th><th>Característica</th><th>Consecuencia</th></tr></thead>
          <tbody>
            <tr><td>Endotelio</td><td>Células endoteliales con <T id="poro-diafragma">poros con diafragma</T></td><td>Pared delgada y permeable</td></tr>
            <tr><td><T id="lamina-basal" /></td><td><b>Discontinua</b></td><td>No forma una barrera completa: las células pueden pasar</td></tr>
            <tr><td>Células reticulares adventicias</td><td>Cubren por fuera solo una parte de la superficie</td><td>Lo que dejan libre es superficie disponible para la salida</td></tr>
          </tbody>
        </table>
      </div>
      <Diagram title="La pared del sinusoide, ampliada" sub="Esquema propio animado. Cambia de especie para ver cómo varía la superficie libre para la salida de células.">
        <SinusoidWall />
      </Diagram>
      <Callout kind="extra" title="Dato extra: tipos de capilares">
        Hay tres tipos básicos de capilares: <b>continuos</b> (endotelio unido por uniones estrechas y lámina basal completa; los más
        comunes, p. ej. en el músculo, el pulmón o el encéfalo), <b>fenestrados</b> (con poros en el citoplasma endotelial sobre una lámina
        basal continua: glándulas endocrinas, intestino, glomérulo renal) y <b>sinusoides o discontinuos</b> (más anchos, con grandes
        huecos entre las células endoteliales y lámina basal discontinua o ausente: MO, hígado, bazo, adrenales). Los órganos que necesitan
        intercambiar células o macromoléculas con la sangre usan sinusoides <Cite id="jennings-histo" />. Fíjate en que el sinusoide de la
        MO combina rasgos: según el capítulo, su endotelio también tiene poros con diafragma.
      </Callout>

      <Sec id="adventicias" />
      <PdfQuote page={190}>
        Por fuera se encuentra un tipo especial de pericitos: las células reticulares adventicias. Las células reticulares adventicias
        poseen prolongaciones que se introducen en el compartimento hematopoyético y junto con las fibras reticulares forman una red de
        sostén. Expresan actina de músculo liso y tienen capacidad contráctil.
      </PdfQuote>
      <p>Resumen de lo que hacen las <T id="adventicia">células reticulares adventicias</T> (un tipo especial de <T id="pericito">pericito</T>):</p>
      <div className="grid-2">
        <div className="card"><h4>1 · Sostén</h4><p>Sus prolongaciones penetran el compartimento hematopoyético y, con las fibras reticulares, forman una <b>red de sostén</b>.</p></div>
        <div className="card"><h4>2 · Contracción</h4><p>Expresan <b>actina de músculo liso</b>: tienen capacidad contráctil.</p></div>
        <div className="card"><h4>3 · Secreción</h4><p>Igual que las células reticulares del compartimento hematopoyético, secretan <b>colágeno tipo III</b>, que forma las fibras reticulares.</p></div>
        <div className="card"><h4>4 · Células madre</h4><p>Como otros pericitos, son células madre: se <b>diferencian a adipocitos</b> cuando la MO roja se transforma en amarilla.</p></div>
      </div>
      <PdfQuote page={190}>
        En ratones las células reticulares adventicias cubren aproximadamente las dos terceras partes de la longitud de los sinusoides; sin
        embargo, en los perros solamente rodean la cuarta parte de la superficie sinusoidal, lo que permite una mayor superficie disponible
        en que las células sanguíneas se liberan hacia la circulación.
      </PdfQuote>
      <div className="grid-2">
        <div className="card" style={{ borderLeft: '4px solid var(--l-meg)' }}>
          <h4>Ratón</h4>
          <div style={{ height: 14, background: 'var(--bg-sunken)', borderRadius: 7, overflow: 'hidden', margin: '6px 0' }}><div style={{ width: '66.7%', height: '100%', background: '#9d6bc0' }} /></div>
          <p>Cobertura ≈ <b>2/3</b> → superficie libre ≈ <b>1/3</b></p>
        </div>
        <div className="card" style={{ borderLeft: '4px solid var(--l-ery)' }}>
          <h4>Perro</h4>
          <div style={{ height: 14, background: 'var(--bg-sunken)', borderRadius: 7, overflow: 'hidden', margin: '6px 0' }}><div style={{ width: '25%', height: '100%', background: '#9d6bc0' }} /></div>
          <p>Cobertura ≈ <b>1/4</b> → superficie libre ≈ <b>3/4</b> (más del doble que en el ratón)</p>
        </div>
      </div>
      <Callout kind="analogy">
        La cobertura adventicia funciona como una máscara sobre el «ancho de banda» de salida: si la superficie libre es <i>1 − c</i>,
        el perro (<i>c</i> = 0,25) tiene 0,75 frente a 0,33 del ratón, unas 2,25 veces más superficie por la que pueden salir las células.
        Además, como son contráctiles, podrían regular dinámicamente esa «apertura».
      </Callout>
      <Callout kind="ampliacion" title="De dónde salen estas cifras">
        <p>
          Las cifras vienen de un estudio de microscopía electrónica de MO canina (Deldar y col., 1989, citado en la bibliografía del
          capítulo). En el perro, la capa adventicia cubría en promedio solo el <b>23 %</b> de la pared del sinusoide (≈ 1/4), frente a
          un <b>~65 %</b> descrito en animales de laboratorio (≈ 2/3; el capítulo lo atribuye al ratón). Además, más del <b>38 %</b> de los
          sinusoides caninos no tenía ninguna célula adventicia, y esos sinusoides «desnudos» tenían más aberturas en su pared, la
          mayoría ocupadas por células en tránsito. Los autores proponen que en el perro la liberación de células a la sangre es
          relativamente rápida <Cite id="deldar1989" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          La cobertura varía mucho de un sinusoide a otro: 1/4 y 2/3 son promedios, no valores fijos.
        </p>
      </Callout>
      <Callout kind="ampliacion" title="Las células reticulares adventicias con nombres modernos">
        <p>
          La investigación actual estudia estas células con marcadores moleculares, y por eso aparecen con otros nombres:
        </p>
        <ul>
          <li>En la <b>MO humana</b>, las <b>células reticulares adventicias</b> son células delgadas apoyadas sobre la cara externa de los
            sinusoides. Se identifican por el marcador <b>CD146</b> y expresan genes típicos de pericitos. Son las <b>células madre
            esqueléticas</b> de la MO: al trasplantarlas forman hueso y reconstruyen un microambiente que sostiene la hematopoyesis{' '}
            <Cite id="bianco2011" also={['sacchetti2007']} />.</li>
          <li>En el <b>ratón</b>, la población equivalente se llama <T id="celula-car">células CAR</T> (por <i>CXCL12-abundant reticular</i>) o
            células <b>LepR+</b> (por el receptor de leptina). Ambas definiciones se superponen ampliamente. Son células reticulares de
            prolongaciones largas, sobre todo perisinusoidales, y son la principal fuente de <T id="cxcl12" /> y de <T id="scf" />, dos
            señales clave del nicho <Cite id="omatsu2023" also={['zhou2014']} />.</li>
          <li>Las células LepR+ originan la mayoría de los <b>adipocitos</b> y del hueso que se forma en la MO adulta <Cite id="zhou2014" />. Es
            la versión moderna de lo que dice el capítulo: las adventicias se diferencian a adipocitos cuando la MO roja se vuelve amarilla.</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          <b>Con cautela</b>: no es una equivalencia exacta uno a uno. Las CAR/LepR+ son un grupo heterogéneo (con subtipos más
          adipogénicos o más osteogénicos), los marcadores de humano y ratón no coinciden del todo, y en el perro y otras especies
          domésticas casi no se han caracterizado <Cite id="omatsu2023" />. Lo razonable es decir que las «adventicias» del capítulo
          corresponden <b>en gran parte</b> a estas células.
        </p>
      </Callout>

      <Sec id="migracion" />
      <PdfQuote page={190}>
        Las células hematopoyéticas maduras pasan a través de las uniones intercelulares del endotelio desde el compartimento
        hematopoyético hacia al torrente sanguíneo (Fig. 3).
      </PdfQuote>
      <p>
        Es decir, las células <b>no</b> atraviesan el citoplasma de la célula endotelial: se escurren <b>entre</b> dos células endoteliales,
        deformándose. Cada linaje lo hace a su manera (lo verás en detalle en cada módulo):
      </p>
      <ul>
        <li><b>Eritrocitos</b>: maduran en el <T id="islote-eritroide">islote eritroide</T> cerca del sinusoide y salen como reticulocitos (módulo 6).</li>
        <li><b>Granulocitos</b>: maduran en grupos y migran hacia el sinusoide (módulo 7; recuadro 4 de la Fig. 3).</li>
        <li><b>Plaquetas</b>: el <T id="megacariocito">megacariocito</T> se ubica junto al endotelio y proyecta prolongaciones a la luz del sinusoide, que se fragmentan en plaquetas (módulo 10; flecha de la Fig. 3).</li>
      </ul>
      <Figure
        src="fig03.jpg"
        label="Figura 3"
        light
        caption={<>Esquema. Distribución de línea eritroide, granulopoyética y megacariocítica. Migración celular del compartimento hematopoyético al compartimento vascular. 1: compartimento vascular; 2: compartimento hematopoyético; 3: islote eritroide; 4: granulopoyesis; 5: megacariocito; 6: tejido óseo; flecha: plaquetas.</>}
        credit="Autor: Sergio Rafael Herrera Sampóns (SRHS), adaptado de Ortiz-Hidalgo y col."
        hotspots={[
          { key: '1', x: 45, y: 56, text: <><b>Compartimento vascular</b>: la luz del sinusoide, con eritrocitos y plaquetas. El borde amarillo es el endotelio.</> },
          { key: '2', x: 22, y: 36, text: <><b>Compartimento hematopoyético</b>: el tejido que rodea al sinusoide, donde maduran las células.</> },
          { key: '3', x: 20, y: 76, text: <><b>Islote eritroide</b> (ampliado): macrófago central violeta con prolongaciones, rodeado de precursores eritroides. Las flechas indican la expulsión de los núcleos (módulo 6).</> },
          { key: '4', x: 82, y: 63, text: <><b>Granulopoyesis</b> (ampliada): granulocitos que maduran y se dirigen hacia el sinusoide, atravesando el endotelio (abajo).</> },
          { key: '5', x: 46, y: 33, text: <><b>Megacariocito</b>: célula gigante con núcleo multilobulado, adosada al sinusoide (módulo 10).</> },
          { key: '6', x: 40, y: 10, text: <><b>Tejido óseo</b> (trabécula), con osteocitos en su interior. Las células azules alineadas debajo representan el endostio y las células asociadas.</> },
          { key: '→', x: 36, y: 53, text: <><b>Flecha: plaquetas</b> liberadas en la luz del sinusoide por el megacariocito.</> },
        ]}
      />

      <Sec id="nicho" />
      <p>
        El capítulo describe el estroma y, en la fase medular (módulo 3), menciona que las CMHem forman <T id="nicho">nichos</T> cerca del
        endostio o de los vasos. En los últimos veinte años, sobre todo con ratones modificados genéticamente, se ha podido identificar qué
        células forman ese nicho y qué señales usan. Esta sección resume esa visión moderna, apoyada sobre todo en estudios en
        <b> ratón</b>.
      </p>
      <Diagram title="El nicho de la MO y la movilización de las CMHem" sub="Esquema propio. Pasa el cursor sobre cada componente y cambia el estado (basal, G-CSF, antagonista de CXCR4)." tag="Ampliación">
        <MarrowNicheDiagram />
      </Diagram>
      <h3 id="nicho-perivascular">Perivascular, más que endostal</h3>
      <ul>
        <li><b>El nicho clásico «endostal»</b> (junto a los osteoblastos del endostio) fue el primero que se propuso. Hoy se considera que los
          osteoblastos maduros <b>no</b> regulan directamente a las CMHem, aunque sí sostienen a algunos progenitores linfoides{' '}
          <Cite id="pinho2019" also={['omatsu2023']} />.</li>
        <li><b>El nicho perivascular</b>: el SCF que necesitan las CMHem lo aportan sobre todo las células perivasculares y endoteliales, no los
          osteoblastos <Cite id="ding2012" />. Con imágenes tridimensionales de la MO completa del ratón, ~85 % de las CMHem estaban a menos de
          10 µm de un <b>sinusoide</b> y casi todas tocaban células LepR+/CXCL12 alto <Cite id="acar2015" />.</li>
        <li><b>Sinusoides frente a arteriolas</b>: otro grupo propuso que las CMHem más <b>quiescentes</b> se asocian a pequeñas
          <b> arteriolas</b>, rodeadas de pericitos NG2+ y más abundantes cerca del endostio <Cite id="kunisaki2013" />. La discrepancia sigue
          abierta, así que la dicotomía «endostio frente a vasos» del capítulo puede reinterpretarse hoy como «arteriolas (cerca del
          hueso) frente a sinusoides».</li>
      </ul>
      <h3 id="nicho-otros">Otros vecinos que también regulan</h3>
      <div className="grid-3">
        <div className="card"><h4>Megacariocitos</h4><p>Una parte de las CMHem se adosa a megacariocitos, que secretan CXCL4 y TGF-β1: señales que las mantienen en reposo <Cite id="pinho2019" />.</p></div>
        <div className="card"><h4>Macrófagos</h4><p>Favorecen la <b>retención</b> de las CMHem actuando sobre el estroma, que produce el CXCL12 <Cite id="pinho2019" />.</p></div>
        <div className="card"><h4>Nervios simpáticos</h4><p>Su señal adrenérgica baja el CXCL12 con un ritmo circadiano: las CMHem circulantes oscilan durante el día <Cite id="mendezferrer2008" />.</p></div>
      </div>
      <h3 id="movilizacion">Movilización: el eje CXCL12/CXCR4 y el G-CSF</h3>
      <p>
        Las CMHem tienen el receptor <b>CXCR4</b>, que «lee» el <T id="cxcl12" /> del nicho. Mientras el CXCL12 sea alto, se quedan. El{' '}
        <T id="g-csf">G-CSF</T> administrado como fármaco <b>reduce el CXCL12</b> de la MO y aplana ese gradiente, de modo que las CMHem pasan a
        la sangre <Cite id="pinho2019" />. En ratones, esta salida depende de la inervación simpática <Cite id="katayama2006" />. Los
        antagonistas de CXCR4 (como el plerixafor) bloquean directamente el receptor y se combinan con el G-CSF <Cite id="bonig2013" />.
      </p>
      <Callout kind="concept" title="¿Por qué importa en trasplantes?">
        <p>
          Para un trasplante de células madre se necesitan muchas CMHem. En lugar de aspirar MO repetidamente, se las <T id="movilizacion">moviliza</T>
          a la sangre y se recolectan por <b>aféresis</b> (una máquina separa las células mononucleares y devuelve el resto de la sangre){' '}
          <Cite id="bonig2013" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          <b>Ejemplo veterinario</b>: en perros con linfoma T se movilizaron CMHem con ciclofosfamida + G-CSF humano recombinante y se
          recolectaron por aféresis más de 2 millones de células CD34+ por kg en los 15 perros; 13 de ellos recuperaron la hematopoyesis
          tras la irradiación corporal total <Cite id="warry2014" />.
        </p>
      </Callout>
      <Callout kind="analogy">
        El CXCL12 funciona como un campo de potencial: la CMHem, con su receptor CXCR4, sigue el gradiente y se queda en el «pozo» del
        nicho. El G-CSF baja la profundidad del pozo; el antagonista de CXCR4 hace que la célula deje de «ver» el campo. En los dos casos,
        el flujo sanguíneo se la lleva.
      </Callout>

      <Sec id="organo-linfoide" />
      <PdfQuote page={188}>
        Además, la MO es un órgano linfoide primario ya que es el lugar de maduración y selección de linfocitos B en la mayoría de los mamíferos.
      </PdfQuote>
      <p>
        La MO cumple entonces <b>dos papeles</b>: es el órgano <b>hematopoyético</b> principal después del nacimiento y es un <b>órgano
        linfoide primario</b>, donde los linfocitos B maduran y se seleccionan (en la mayoría de los mamíferos; en rumiantes y cerdos
        participan las placas de Peyer, y en las aves, la bolsa de Fabricio; módulo 9).
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Órganos linfoides primarios</th><th>Órganos linfoides secundarios</th></tr></thead>
          <tbody>
            <tr><td>Función</td><td>Producción, maduración y <b>selección</b> de linfocitos</td><td>Encuentro con antígenos y respuesta inmune (proliferación)</td></tr>
            <tr><td>Ejemplos</td><td><b>MO</b>, <T id="timo">timo</T>, <T id="bolsa-fabricio">bolsa de Fabricio</T> (aves)</td><td>Linfonodos, bazo, tejido linfoide asociado a mucosas</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">La columna de órganos secundarios es contexto añadido; el capítulo los menciona en el apartado de linfopoyesis (módulo 9).</p>

      <Sec id="micrografia" />
      <p>
        Con el modelo mental armado, ahora mira una MO real. En un corte teñido con HE se ve un mar de núcleos violetas (el CH) interrumpido
        por espacios con eritrocitos (los sinusoides), todo encerrado por hueso rosado.
      </p>
      <Figure
        src="fig01.jpg"
        label="Figura 1"
        maxH={480}
        caption={<>Microfotografía. Médula ósea roja y hueso. CH: compartimento hematopoyético; CV: compartimento vascular; TO: trabécula ósea; asteriscos: sinusoides. Archivo de la Cátedra de Histología. FCV-UNLP. 40X. HE.</>}
        hotspots={[
          { key: 'CH', x: 52, y: 25, text: <><b>Compartimento hematopoyético</b>: densidad de núcleos violetas (basófilos) de células en distintos estadios.</> },
          { key: 'CV', x: 82, y: 33, text: <><b>Compartimento vascular</b>: zonas con eritrocitos (rosados, sin núcleo) dentro de sinusoides.</> },
          { key: '*', x: 44, y: 42, text: <><b>Asterisco = sinusoide</b>: luz vascular de pared fina, con eritrocitos.</> },
          { key: 'TO', x: 46, y: 84, text: <><b>Trabécula ósea</b>: matriz ósea rosa (acidófila) con lagunas de osteocitos.</> },
          { key: '↑', x: 69, y: 64, text: <><b>Flecha</b>: el pie de figura no la explica. Señala una célula grande sobre la superficie del hueso (endostio), compatible con un osteoclasto o un megacariocito; no puede afirmarse con seguridad.</> },
        ]}
      />
      <Callout kind="exam" title="Cómo reconocer la MO en un preparado">
        <ol style={{ margin: 0 }}>
          <li>Busca <b>hueso</b> (rosa, homogéneo, con lagunas): la MO está entre las trabéculas o dentro de la cavidad.</li>
          <li>Si hay <b>muchas células pequeñas con núcleos violetas</b> → MO roja (CH). Si hay <b>grandes vacíos redondos</b> (adipocitos, cuya grasa se disolvió al procesar) → MO amarilla o mixta.</li>
          <li>Los <b>sinusoides</b> son espacios de pared muy fina llenos de eritrocitos.</li>
          <li>Las <b>células gigantes</b> junto a los sinusoides suelen ser megacariocitos.</li>
        </ol>
      </Callout>

      <Sec id="diagnostico" />
      <p>
        Todo lo anterior tiene una aplicación clínica directa: cuando la sangre periférica no explica un problema, el veterinario mira la
        «fábrica». Esta sección no está en el capítulo; resume fuentes de patología clínica veterinaria.
      </p>
      <h3 id="cuando">¿Cuándo se examina la MO?</h3>
      <p>
        Las indicaciones típicas son citopenias persistentes o sin explicación (anemia <b>no regenerativa</b>, neutropenia,
        trombocitopenia, pancitopenia), células anormales en sangre, gammapatía monoclonal y la estadificación de neoplasias como el
        linfoma o el mastocitoma <Cite id="msd-mo" also={['tvmdl']} />. Siempre se interpreta junto con un hemograma del mismo día:
        la MO solo tiene sentido comparada con lo que está saliendo a la sangre <Cite id="tvmdl" />.
      </p>
      <h3 id="aspirado-biopsia">Aspirado frente a biopsia</h3>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th></th><th>Aspirado (citología)</th><th>Biopsia con trocar (histología)</th></tr></thead>
          <tbody>
            <tr><td>Qué se obtiene</td><td>Partículas de MO aspiradas con jeringa y extendidas en portaobjetos</td><td>Un cilindro intacto de hueso y MO (aguja tipo Jamshidi), fijado en formol</td></tr>
            <tr><td>Fortalezas</td><td>Barato, rápido (resultados en minutos), excelente <b>morfología celular</b>: permite contar y clasificar células</td><td>Conserva la <b>arquitectura</b>: celularidad real, infiltrados focales, necrosis, <b>mielofibrosis</b>, metástasis</td></tr>
            <tr><td>Limitaciones</td><td>Puede no detectar lesiones focales o fibrosis; la dilución con sangre simula hipocelularidad</td><td>Requiere fijación y descalcificación: tarda días</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">
        Lo ideal es hacer ambas, preferiblemente en sitios distintos <Cite id="raskin2012" also={['tvmdl']} />. Si el aspirado sale «seco» pese a
        una buena técnica, hace falta la biopsia, por ejemplo para buscar mielofibrosis <Cite id="eclinpath-citologia" />.
      </p>
      <h3 id="sitios">Sitios de punción por especie</h3>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Especie o situación</th><th>Sitios habituales</th><th>Observaciones</th></tr></thead>
          <tbody>
            <tr><td>Perro y gato adultos</td><td><b>Húmero proximal</b> (tubérculo mayor)</td><td>El más usado, también en animales obesos o musculosos; evitarlo en menores de ~6 meses por la placa de crecimiento</td></tr>
            <tr><td>Perros medianos a grandes, delgados</td><td><b>Cresta ilíaca</b> dorsal</td><td>Fácil acceso</td></tr>
            <tr><td>Gatos y razas miniatura</td><td><b>Fémur proximal</b> (fosa trocantérica)</td><td>Menos accesible; los cilindros de biopsia femorales se pierden con facilidad</td></tr>
            <tr><td>Grandes animales (caballo, rumiantes)</td><td><b>Esternón</b> (esternebras) o <b>costillas</b> proximales</td><td>En general, también se citan la cresta tibial y la unión costocondral de las costillas</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">Fuentes: <Cite id="raskin2012" also={['tvmdl', 'msd-mo']} />.</p>
      <h3 id="me">La relación mieloide:eritroide (M:E)</h3>
      <p>
        La <T id="relacion-me">relación M:E</T> compara el número de células de la línea mieloide (granulocitos y monocitos en todas sus
        etapas) con el de precursores eritroides nucleados. Se estima a simple vista o contando 200 a 500 células. En la mayoría de las
        especies ronda <b>1:1 a 2:1</b> <Cite id="eclinpath-citologia" />. Intervalos de referencia orientativos:
      </p>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Especie</th><th>Perro</th><th>Gato</th><th>Vaca</th><th>Caballo</th><th>Cerdo</th><th>Oveja</th><th>Cabra</th></tr></thead>
          <tbody>
            <tr><td>M:E</td><td>0,75–2,5</td><td>0,6–3,9</td><td>0,3–1,8</td><td>0,5–1,5</td><td>1,2–2,2</td><td>0,77–1,7</td><td>0,7–1,0</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">
        Tabla del <i>MSD Veterinary Manual</i>, adaptada de textos de referencia de patología clínica <Cite id="msd-tabla" />. Otra
        revisión da 0,9–1,8 para el perro y 1,2–2,2 para el gato <Cite id="raskin2012" />. Los intervalos varían entre laboratorios, y en
        perros sanos la M:E también cambia según el sitio de punción (cresta ilíaca o húmero) y entre citología e histología{' '}
        <Cite id="gal2018" />.
      </p>
      <Callout kind="concept" title="Cómo se interpreta la M:E (es un cociente, no un recuento)">
        <p>
          Una M:E alta puede significar <b>más mieloides</b> (hiperplasia mieloide) o <b>menos eritroides</b> (hipoplasia eritroide), y una
          baja, lo contrario. El cociente no distingue entre ambos casos: hay que mirarlo junto con la celularidad y el hemograma. Por
          ejemplo, M:E alta + neutrofilia persistente sin anemia → hiperplasia mieloide; M:E alta + anemia no regenerativa → hipoplasia
          eritroide. Y una M:E de 1:1 en un animal anémico puede ser anormal, porque se esperaría una respuesta eritroide (M:E baja){' '}
          <Cite id="eclinpath-citologia" />.
        </p>
        <p style={{ marginBottom: 0 }}>
          En términos matemáticos: M:E = <i>m</i>/<i>e</i>, y un mismo cambio de M:E es compatible con infinitas combinaciones de
          cambios en <i>m</i> y en <i>e</i>. Es un sistema subdeterminado: necesitas más ecuaciones (celularidad, hemograma) para resolverlo.
        </p>
      </Callout>
      <Callout kind="extra" title="Dato extra: otras cosas que se evalúan">
        Además de la M:E, el patólogo clínico evalúa la <b>celularidad</b> (en animales jóvenes, más del 75 % de células hematopoyéticas;
        en los viejos, 50 % o menos), los <b>megacariocitos</b> (unos 2–3 por partícula si el recuento de plaquetas es normal) y las
        <b> reservas de hierro</b> en los macrófagos (tinción de azul de Prusia). Ojo: en el <b>gato</b> normalmente no se ve hierro teñible
        en la MO, así que su ausencia no indica deficiencia <Cite id="eclinpath-citologia" />.
      </Callout>
    </Lesson>
  )
}
