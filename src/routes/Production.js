import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import { Loader, OrbitControls } from "@react-three/drei"
import React, { useState } from "react"
import ReactPlayer from 'react-player'
import Zoom from 'react-medium-image-zoom'

import "react-medium-image-zoom/dist/styles.css";

import Collapse from "../components/collapse"
import KanedaMoto from "../components/motoKaneda"
import JokerMoto from "../components/motoJoker"
import Lights from "../components/lights"
import Slideshow from "../components/slideshow"

import refCapelli from "../assets/img/prod/capelli/capelli_reference.png"
import curvePanelCapelli from "../assets/img/prod/capelli/capelli_curve_panel.png"
import proxiesNodes from "../assets/img/prod/proxies/proxies_nodes.png"
import proxiesVw01 from "../assets/img/prod/proxies/proxies_vw_01.png"
import proxiesVw02 from "../assets/img/prod/proxies/proxies_vw_02.png"
import proxiesVw03 from "../assets/img/prod/proxies/proxies_vw_03.png"
import allDisplay from "../assets/video/all_display.mp4"
import jokerLight from "../assets/img/prod/original_joker_wronglight.png"
import streetMaterial from "../assets/img/prod/materiali/material_strada.png"
import wheelMaterial from "../assets/img/prod/materiali/material_ruota.png"
import motoMaterial from "../assets/img/prod/materiali/material_scocca_kaneda.png"
import vetroMaterial from "../assets/img/prod/materiali/material_vetro.png"
import motoJokerMaterial from "../assets/img/prod/materiali/jokermoto.png"
import kanedaFront from "../assets/img/prod/characters/kaneda/bg2.png"
import kanedaBack from "../assets/img/prod/characters/kaneda/bg4.png"
import kanedaSide from "../assets/img/prod/characters/kaneda/bg6.png"
import jokerFront from "../assets/img/prod/characters/joker/bg1.png"
import jokerBack from "../assets/img/prod/characters/joker/bg3.png"
import jokerSide from "../assets/img/prod/characters/joker/bg5.png"
import kanedaGiacca from "../assets/img/prod/viewport/kaneda_giacca.png"
import normali from "../assets/img/prod/viewport/normali.png"
import head01 from "../assets/img/prod/head/head01.png"
import head02 from "../assets/img/prod/head/head02.png"
import head03 from "../assets/img/prod/head/head03.png"
import head04 from "../assets/img/prod/head/head04.png"
import head05 from "../assets/img/prod/head/head05.png"
import head06 from "../assets/img/prod/head/head06.png"
import inverseK from "../assets/img/prod/viewport/manubrio_ik.png"
import schema_lacci from "../assets/img/prod/altro/schema_lacci.jpg"
import lacci from "../assets/img/prod/altro/lacci.png"
import rigJoker from "../assets/img/prod/altro/rig_joker.png"
import caduta from "../assets/video/joker_caduto.mp4"
import scintilla01 from "../assets/img/prod/vfx/scintilla01.png"
import scintilla02 from "../assets/img/prod/vfx/scintilla02.png"
import scintilla03 from "../assets/img/prod/vfx/scintilla03.png"
import scintilla04 from "../assets/img/prod/vfx/scintilla04.png"
import sassolini01 from "../assets/img/prod/vfx/sassolini01.png"
import sassolini02 from "../assets/img/prod/vfx/sassolini02.png"
import fumo01 from "../assets/img/prod/vfx/fumo01.png"
import timeline from "../assets/img/prod/timeline/timeline_s14.png"
import grease03 from "../assets/img/prod/grease/gp1.png"
import grease04 from "../assets/img/prod/grease/gp2.png"
import grease05 from "../assets/img/prod/grease/gp3.png"
import cloth01 from "../assets/img/prod/cloth/c1.png"
import cloth02 from "../assets/img/prod/cloth/c2.png"


const head = [head01, head02, head03, head04, head05, head06]
const proxies = [proxiesVw01, proxiesVw02, proxiesVw03]
const kanedaPose = [kanedaFront, kanedaBack, kanedaSide]
const jokerPose = [jokerSide, jokerBack, jokerFront]
const scintilla = [scintilla01, scintilla02]
const particelle = [scintilla03, scintilla04]
const sassolini = [sassolini01, sassolini02]
const grease = [grease03, grease04, grease05]
const cloth = [cloth01, cloth02]


export default function Production() {

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [motoShown, setMotoShown] = useState(0);
  const onLoadedData = () => {
    setIsVideoLoaded(true);
  };
  const toggleMoto = () => {
    setMotoShown(motoShown === 0 ? 1 : 0)
  }

  // TODO: add slideshow
  // TODO: add scene lights

  return (

    <div class="row main-row">
      <div class="column column-75 container column-offset-10">
        <div class="row section">
          <div class="column column-25">
            <h1><span class="bold">PRODUCTION</span></h1>
          </div>
        </div>
        <div class="row section capsule">
          <div class="column column-25"> </div>
          <div class="column column-offset-10">
            <p>
              La production &egrave; quel momento in cui, a partire dai presupposti formali e stilistici stabiliti durante la preproduzione, si generano tutti i materiali necessari per la produzione del video stesso. Per il progetto, questa fase ha compreso: modellazione degli asset e dei personaggi del corto; produzione dei materiali e delle texture da attribuire ai modelli; composizione delle scene inserendo i vari elementi nel campo della camera; preparazione degli effetti visivi (VFX); rigging dei personaggi; animazione vera e propria delle componenti in gioco.
            </p>
            <h3>Note Tecniche</h3>
            <p>
              I modelli necessari per riprodurre il video sono stati modellati a partire da zero, in quanto non &egrave; stato possibile trovare i diversi asset online.
            </p>
            <p>
              Fin da subito, si &egrave; capito che l&apos;engine di rendering nativo di Blender (evitando di scaricare altri eventuali motori di rendering) pi&ugrave; adatto per restituire uno stile anime 2d &egrave; Eevee. Per&ograve;, in alcune prove iniziali, &egrave; stato riscontrato un problema causato dalle ombre proiettate: esse risultavano seghettate, nonostante le superfici potessero essere completamente piatte. Per ridurre questo effetto sono stati alterati i parametri qualitativi delle ombre, modificando nelle shadows il cube size e il cascade size.
            </p>
            <blockquote>
              <p><em><span class="bold">Sources:</span>
                <br /><a href="https://community.gamedev.tv/t/eevees-shadows/213112/4" target="blank">Eevee's shadows - community post</a>
                <br /><a href="https://www.youtube.com/watch?v=K6Oom8gFch4" target="blank">Fix Eevee Shadow quality Blender - video</a>
              </em></p>
            </blockquote>
          </div>
        </div>


        <Collapse
          name={"Modellazione"}
        >
          <div class="row section capsule">
            <div class="column column-25"></div>
            <div class="column column-offset-10">
              <p>
                &Egrave; stata privilegiata la modellazione a poligoni rispetto allo sculpting, sia per le moto che per i personaggi, per mantenere un look stilizzato tipico dell&apos;animazione a celle.
              </p>
            </div>
          </div>

          <div class="row section">
            <div class="column column-25">
            </div>

            <div class="column column-offset-10">
              <h3>Modellazione moto</h3>
              <p>
                Seguendo l&apos;outline delle reference raccolte, sono state estruse le forme geometriche di base che compongono le moto. Per&ograve;, &egrave; stato necessario ridisegnare le reference per il fronte e il retro della moto di Joker perch&eacute; le immagini online non erano abbastanza fedeli all&apos;effettiva moto presente nel video originale. Successivamente, si &egrave; passati alla modellazione dei singoli componenti attraverso anche l&apos;uso di diversi modifiers e il lavoro &egrave; stato dimezzato usando il modificatore <span class="italics">mirror</span>. Per stondare gli spigoli duri della mesh, sono stati eseguiti dei bevel. Inoltre, sono state aggiustate le dimensioni della scocca di metallo collegata al parabrezza della moto di Kaneda con un modificatore lattice. Per la moto di Joker, i tubi di scappamento sono stati realizzati attraverso le curve di B&eacute;ziers, il cui spessore &egrave; stato gestito modificando il bevel della curva.
              </p>
            </div>
          </div>

          {/* TODO: add images to explain moto modelling */}

          <div class="row section">
            <div class="column column-25">
            </div>

            <div class="column column-offset-10">
              <Canvas class="canvas">
                <Lights />
                <Suspense fallback={<Loader />}>
                  {motoShown === 0 ? <KanedaMoto /> : <JokerMoto />}
                </Suspense>
                <OrbitControls
                  autoRotate={true}
                  maxDistance={5}
                  minDistance={1}
                />
              </Canvas>

            </div>

          </div>
          <div class="row section">
            <div class="column column-25"></div>
            <div class="column column-offset-10">
              <button onClick={toggleMoto}>Switch Moto</button>
            </div>
          </div>

          <div class="row section">
            <div class="column column-25">
            </div>

            <div class="column column-offset-10">
              <h3>Modellazione personaggi</h3>
              <p>
                <span class="bold">Corpi dei personaggi:</span> &egrave; stato creato un manichino di partenza in t-pose seguendo il metodo proposto in classe, in cui, usando delle reference per la visione dall&apos;alto, di fronte e laterale, si andava a modificare un cubo suddiviso in tante facce per ricostruire la forma seguendo il perimetro della figura. Le mani e i piedi sono stati realizzati in un file separato, mantenendo, per&ograve;, lo stesso numero di edges per collegarli al corpo principale e unirli con join (CTRL+J). A partire dal manichino standard sono state modificate le proporzioni per ottenere le dimensioni corrette dei personaggi.
              </p>

              <p>
                <span class="bold">Testa:</span> si &egrave; ottenuta estruendo i punti a partire da una reference della testa del personaggio. In seguito, sono stati applicati i modificatori <span class="italics">mirror</span> e <span class="italics">subdivision surface</span>. Una particolarit&agrave; della faccia &egrave; il fatto che la mesh attorno alla bocca &egrave; composta principalmente da triangoli, in maniera tale che in fase di inserimento dei materiali e delle luci, non si venissero a formare delle ombre non volute.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=uptuXWNWpk0" target="blank">How to Make Anime FACE in Blender Explained! + Custom Shadows</a>
                </em></p>
              </blockquote>
              <Slideshow img={head} />
              <div class="caption">
                <p>
                  Fasi di lavorazione della faccia di Kaneda.
                </p>
              </div>
              <p>
                <span class="bold">Capelli:</span> utilizzando le curve, si &egrave; andato a creare delle ciocche di capelli stilizzati, ricavate a partire dal cerchio, la cui forma e spessore erano dettate da una curva chiusa.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=ethg2nYSjqg" target="blank">How to create FAST Stylized Hair/Fur in Blender 4.0 post</a>
                </em></p>
              </blockquote>
              <div class="row images">
                <Zoom>
                  <img src={refCapelli} alt="reference capelli"></img>
                </Zoom>
                <Zoom>
                  <img src={curvePanelCapelli} alt="pannello curve capelli" style={{ paddingLeft: "1rem" }}></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Ciocche iniziali di partenza per i capelli.
                </p>
              </div>

              <p>
                <span class="bold">Vestiti:</span> a partire da alcuni cubi disposti secondo le reference delle immagini del film, si &egrave; applicato un <span class="italics">subdivision surface</span> e si &egrave; andato a scolpire i tessuti, nella sculpt mode, usando una serie di inflate e deform. Per i dettagli minori sono stati usati pennelli di incisione pi&ugrave; piccoli. Il tutto &egrave; stato fatto utilizzando il <span class="italics">dynamic topology</span>.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={kanedaGiacca} alt="Giacca di Kaneda"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Giacca di Kaneda.
                </p>
              </div>


              <span class="bold">Regolazione delle normali:</span> usando l&apos;add-on Abnormal (versione 1.1.2) si “sferizzano” le normali per ottenere uno shading pi&ugrave; soft.
              <blockquote>
                <p><em><span class="bold">Source:</span>
                  <br /><a href="https://github.com/bnpr/Abnormal" target="blank">Abnormal add-on</a>
                </em></p>
              </blockquote>
              <div class="row images">
                <Zoom>
                  <img src={normali} alt="normali"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Viewport con normali e Abnormal add-on attivi.
                </p>
              </div>
            </div>
          </div>

          <div class="row section">
            <div class="column column-25"> </div>

            <div class="column column-offset-10">
              <h3>Modellazione ambiente</h3>
              <p>
                Nella clip selezionata, solo alcuni frame presentano degli sfondi, mentre nel resto del video il background &egrave; nero. Per il fondale nella prima e ultima inquadratura &egrave; stata utilizzata l&apos;immagine originale dello sfondo del video e, per ottenere un effetto di parallasse simile a quello originale, essa &egrave; stata divisa su due piani. Questa scelta ha permesso di mantenere una maggiore fedelt&agrave; con la reference e ridurre il peso di calcolo per il rendering.
                <br />
                <br />
                Per ottenere una fila di lampioni, i cespugli e il guardrail si &egrave; utilizzato il modificatore <span class="italics">array</span>
                (<span class="italics">Fit type: fixed count; Factor X: 1.0</span>). Per non appesantire la scena nella viewport sono state create delle <span class="italics">proxies</span> attraverso i geometry nodes. Infine, per quanto riguarda i cespugli, essi sono stati realizzati a partire da un parallelepipedo a cui &egrave; stato applicato un <span class="italics">subdivide</span> ed &egrave; stato scolpito con inflate e tagliato alle estremit&agrave;, al fine di ottenere dei cespugli seamless nel momento in cui venivano ripetuti per mezzo del modificatore array.
              </p>

              <div class="row images">
                <Zoom>
                  <img src={proxiesNodes} alt="Node proxies"></img>
                </Zoom>
              </div>

              <Slideshow img={proxies} />

              <div class="caption">
                <p>
                  Scena con gli elementi influenzati dal modificatore <span class="italics">array</span> e le <span class="italics">proxies</span>.
                </p>
              </div>
            </div>
          </div>

          <div class="row section">
            <div class="column column-25"></div>
            <div class="column column-offset-10">
              <h3>Grease pencil</h3>
              <p>
                Nella fase di modellazione attraverso “mark freestyle edge” sono stati segnati quali spigoli avrebbero interagito con la grease pencil. Per andare a rifinire i dettagli che non erano realizzabili attraverso gli edges gi&agrave; esistenti, sono stati disegnati i tratti e interpolati per seguire i movimenti dei modelli.
              </p>
              <blockquote>
                <p><em><span class="bold">Sources:</span>
                  <br /><a href="https://www.youtube.com/watch?v=BzTN2yTgTj0" target="blank">My Blender 2D/3D Process with Grease Pencil</a>
                  <br /><a href="https://www.youtube.com/watch?v=xPS3AYe4WJs" target="blank">Experimenting with Blender's Grease Pencil Interpolation</a>
                </em></p>
              </blockquote>
              <Slideshow img={grease} />
              <div class="caption">
                <p>
                  Parametri della grease pencil.
                </p>
              </div>
            </div>
          </div>
        </Collapse>


        <Collapse
          name={"Materiali"}
        >
          <div class="row section capsule">
            <div class="column column-25">  </div>

            <div class="column column-offset-10">
              <p>
                Al fine di mantenere uno stile anime con campiture piatte, sono state usate, in generale, nello shader editor delle color ramp con impostazione constant che gestivano i colori e le ombre. Per aggiungervi delle texture o caratteristiche particolari (es. pattern procedurali) &egrave; stato usato il mix shader.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={motoMaterial} alt="materiale moto"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Materiale della moto di Kaneda.
                </p>
              </div>

              <p>
                <span class="bold"> Vetro:</span> parabrezza e occhiali da motocicletta sono stati realizzati ponendo il blend mode del materiale come Alpha Blend e modificando i parametri del BSDF (<span class="italics">Subsurface IOR: 1.4; Specular: 0.5; Roughness: 0.31; Transmission: 1.00; Alpha: 0,484</span>).
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://blender.stackexchange.com/questions/81851/does-transparency-work-in-eevee " target="blank">Transparency in Eevee</a>
                  <br /><a href="https://www.youtube.com/watch?v=g3PR4uzbXjs" target="blank">How to make a parallax shader</a>
                </em></p>
              </blockquote>
              <div class="row images">
                <Zoom>
                  <img src={vetroMaterial} alt="materiale moto"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Materiale del vetro della moto di Kaneda.
                </p>
              </div>
              <p>
                <span class="bold">Schermi:</span> i materiali dei contachilometri sono stati ottenuti andando ad applicarvi un video texture, precedentemente animato in After Effects. Inoltre, &egrave; stato aggiunto un emission per creare l&apos;effetto di illuminazione dato dai led delle scritte. Questo metodo, oltre ad essere stato utilizzato per il display delle moto, &egrave; stato usato anche per il cerchione anteriore della moto di Kaneda, che in una scena si illuminava ruotando su s&eacute; stesso.
              </p>
              <ReactPlayer
                url={allDisplay}
                playing={true}
                controls={false}
                muted={true}
                playsinline={true}
                loop={true}
                onReady={onLoadedData}
              />
              <div class="caption">
                <p>
                  Texture animate dei display delle moto, con corrispettive mappe emission.
                </p>
              </div>

              <p>
                <span class="bold">Ruota:</span> utilizzando la brick texture come bump e modificandone i parametri si &egrave; ottenuto un materiale che presentava le linee verticali delle scanalature della ruota.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={wheelMaterial} alt="materiale strada"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Materiale della ruota.
                </p>
              </div>

              <p>
                <span class="bold">Fanali:</span> per entrambe le moto si &egrave; creato un materiale con emission per  i fari anteriori e posteriori.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={motoJokerMaterial} alt="moto Joker"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Moto di Joker con i materiali corretti.
                </p>
              </div>
              <p>
                <span class="bold">Strada:</span> il materiale utilizzato &egrave; stato ottenuto attraverso il mix shader di un video texture realizzato su After Effects e di linee di azione che si generano in base alle sorgenti di luce.
              </p>

              <div class="row images">
                <Zoom>
                  <img src={streetMaterial} alt="materiale strada"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Materiale della strada.
                </p>
              </div>


            </div>
          </div>

          <div class="row">
            <div class="column column-25"></div>
            <div class="column caption column-offset-10">
              <Slideshow img={kanedaPose} />
              <p>
                Kaneda in T-pose.
              </p>
            </div>
          </div>
          <div class="row">
            <div class="column column-25"></div>
            <div class="column caption column-offset-10">
              <Slideshow img={jokerPose} />
              <p>
                Joker in T-pose.
              </p>
            </div>
          </div>
        </Collapse>


        <Collapse
          name={"Mise-en-scéne"}
        >
          <div class="row section capsule">
            <div class="column column-25">
            </div>

            <div class="column column-offset-10">
              <p>
                Le scene sono state composte posizionando i personaggi nell&apos;ambiente creato e impostando tutte le luci necessarie ad illuminare le scene in maniera pi&ugrave; simile possibile al video originale. In alcuni shot del video originale sono presenti delle incoerenze a livello di posizionamento delle luci. Per rimanere fedeli alla reference, si &egrave; optato di modificare di scena in scena le luci che la illuminavano e in alcuni casi di adattare i materiali degli oggetti.
              </p>
              <div class="row images">
                <img src={jokerLight} alt="jokerLight"></img>
              </div>
              <div class="caption">
                <p>
                  Esempio di errori tecnici presenti negli shot originali
                </p>
              </div>
              <p>
                Inoltre, durante la composizione delle scene, si &egrave; notato che mantenendo disattivata la spunta delle soft shadow si veniva a creare un errore con le luci messe in scena. Per ovviare a ci&ograve;, si &egrave; previsto di renderizzare con le soft shadow attive le inquadrature a campo largo e con le hard shadow le inquadrature ravvicinate, ottenendo quindi contorni con ombre nette.
              </p>
            </div>
          </div>
        </Collapse>


        <Collapse
          name={"VFX"}
        >
          <div class="row section capsule">
            <div class="column column-25">
            </div>

            <div class="column column-offset-10">
              <p>
                <span class="bold">Scintille ruote:</span> l&apos;elettricit&agrave; generata dalle ruote della moto di Kaneda &egrave; stata creata a partire da un segmento di curva suddiviso, a cui &egrave; stato applicato un displacement per ogni direzione e uno skin modifier per lo spessore. Attribuendo ai vertici estremi la dipendenza da un oggetto empty, &egrave; stato possibile simulare un movimento casuale della scintilla grazie all&apos;applicazione di un noise al movimento dell&apos;empty stesso. Inoltre, si &egrave; andato a modificare la posizione del materiale nel tempo per poter utilizzare le stesse mesh per scintille che compaiono in momenti diversi.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=7_loDcu7N8o" target="blank">How to make lightning strike and ground collapse tutorial</a>
                </em></p>
              </blockquote>
              <Slideshow img={scintilla} />
              <div class="caption">
                <p>
                  Scintille scena 7.
                </p>
              </div>
              <p>
                Infine, per aggiungere le scintille pi&ugrave; piccole, sono state usate delle particelle il cui emitter era dato dagli oggetti scintilla precedentemente creati. A seconda dell&apos;effetto che si voleva ottenere, ad esse &egrave; stata assegnata una velocit&agrave; iniziale nella direzione del movimento della scintilla.
              </p>
              <Slideshow img={particelle} />
              <div class="caption">
                <p>
                  Effetto partiicellare scena 15.
                </p>
              </div>
              <p>
                <span class="bold">Polvere:</span> per la scena scena 15 &egrave; stata creata una simulazione di fluidi gassosi a cui &egrave; poi stata attribuita una mesh. Questo &egrave; stato fatto per poter avere sia la casualit&agrave; di un fluido, che si pu&ograve; ottenere attraverso una simulazione, che l&apos;aspetto 2d, ottenuto assegnandogli un materiale apposito. Tuttavia, per avere un maggiore controllo sull&apos;output finale, si &egrave; applicato al fumo in sequenza prima un lattice, poi displacement con custom texture e infine un displacement della texture con noise. Gli emitter del fumo sono stati imparentati alle ruote e al piede di Kaneda.
                <br />
                Nello shot 13 e 14, per&ograve;, si &egrave; creato il fumo tramite sculpt mode, per ridurre il calcolo dato dalla simulazione del gas e per avere un risultato più dettagliato e fedele alla reference.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=j0r-pG8uulY " target="blank">Blender tire smoke effect tutorial</a>
                  <br /><a href="https://www.youtube.com/watch?v=4QMuXQH_5ZA" target="blank">Volume to Mesh Modifier w/ Mantaflow (2.91)</a>
                </em></p>
              </blockquote>
              <p>
                <div class="row images">
                  <Zoom>
                    <img src={fumo01} alt="fumo"></img>
                  </Zoom>
                </div>
                <div class="caption">
                  <p>
                    Prima simulazione di gas per la polvere.
                  </p>
                </div>
                <span class="bold">Sassolini:</span> in alcuni shot delle moto, ci sono dei sassolini che vengono sbalzati via dal passaggio dei veicoli. Questi sono stati realizzati attraverso degli effetti particellari a partire da una collection di sassolini. I sassi pi&ugrave; grossi sono, invece, delle mesh modellate di diversa forma.
              </p>
              <Slideshow img={sassolini} />
              <div class="caption">
                <p>
                  Sassolini ottenuti con effetto particellare.
                </p>
              </div>
            </div>
          </div>
        </Collapse>


        <Collapse
          name={"Rigging"}
        >
          <div class="row section capsule">
            <div class="column column-25"> </div>
            <div class="column column-offset-10">
              <p>
                Per le moto si &egrave; seguito il seguente tutorial e l&apos;obiettivo del rig era quello di poter sterzare il manubrio per la scena di caduta di Joker e lo slittamento di Kaneda.</p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=t9lcvW_yZYQ" target="blank">How To Rig Motorcycle in Blender 2.9 - Blender 3D</a>
                </em></p>
              </blockquote>

              <p>
                Il rig dei personaggi &egrave; stato ottenuto grazie all&apos;add-on di Blender Rigify. Attraverso il <span class="italic">metarig</span> e il weight paint, i bones sono stati imparentati al corpo dei personaggi. Inoltre, &egrave; stato modificato il peso del weight paint del <span class="italic">metarig</span> perch&eacute;, avendo una mesh molto complessa, l&apos;auto weight non era in grado di garantire il corretto movimento delle parti.</p>

              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=f2pTkW-1JkE" target="blank">Character Rigging - Blender 2.80 Fundamentals
                  </a>
                  <br /><a href="https://www.youtube.com/watch?v=4fICQmBEt4Y" target="blank">Blender 2.82: Weight Painting In 5 Minutes </a>
                </em></p>
              </blockquote>
              <div class="row images">
                <Zoom>
                  <img src={rigJoker} alt="shape key lacci"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Joker e moto con il corrispettivo rig.
                </p>
              </div>
              <p>
                Per le braccia e le gambe dei personaggi, sono stati creati bones aggiuntivi per poter animare gli arti con la cinematica inversa. Un esempio importante &egrave; rappresentato dalle mani dei personaggi, le quali sono posizionate sul manubrio delle loro moto. Inoltre, per mantenerle ancorate ad esso, &egrave; stato aggiunto un constraint <span class="italics">child of</span> relativo al manubrio.
              </p>

              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=0bFrZn8xlLw" target="blank">Blender 2.82 : Inverse Kinematics In 60 Seconds! (Arm Rig) </a>
                  <br /><a href="https://www.youtube.com/watch?v=Pt3-mHBCoQk" target="blank">Blender 2.8 Inverse Kinematics In 2 Minutes!</a>
                </em></p>
              </blockquote>

              <div class="row images">
                <Zoom>
                  <img src={inverseK} alt="cinematica inversa"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Constraint applicato per mantenere la posizione delle mani sul manubrio.
                </p>
              </div>

              <p>
                Per l&apos;animazione della faccia, invece di applicare il rig, si &egrave; deciso di optare per l&apos;uso di <span class="italics">shape keys</span>, poich&eacute; le espressioni facciali dei personaggi sono poche e spesso statiche.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={schema_lacci} alt="shape key lacci"></img>
                </Zoom>
                <Zoom>
                  <img src={lacci} alt="shape key lacci"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Schema di posizionamento delle <span class="italics">shape key</span> dei lacci.
                </p>
              </div>
            </div>
          </div>
        </Collapse>


        <Collapse
          name={"Animazione"}
        >
          <div class="row section capsule">
            <div class="column column-25"></div>

            <div class="column column-offset-10">
              <p>
                Per l&apos;animazione della scena si &egrave; deciso di far muovere il background piuttosto che i personaggi: nella prima inquadratura sono i lampioni e i cespugli a scorrere, invece della moto. Inoltre, il senso del movimento per tutte le scene &egrave; simulato attraverso l&apos;uso della texture della strada e delle linee di velocit&agrave;, stratagemma tipicamente presente nei prodotti anime.
              </p>
              <p>
                In generale, prima sono state posizionate le camere per le diverse scene: tutte le inquadrature sono statiche, tranne la terza, che ha un tilt verso l&apos;alto, e la quattordicesima, in cui la camera segue il movimento della caduta di Joker. Nella dodicesima, invece, &egrave; presente uno zoom-in.
              </p>
              <p>
                Dopodich&eacute;, sono stati posizionati i personaggi nella posa corretta, sono state aggiunte le <span class="italics">shape key</span> delle facce e successivamente aggiunti gli effetti necessari per le singole scene. Il rig dei personaggi &egrave; stato imparentato al rig della moto corrispondente in maniera tale da seguirne il movimento ed essere influenzato dalla vibrazione del motore della moto. Per ottenere la vibrazione, si &egrave; applicato al rig della moto un modificatore noise sul movimento lungo l&apos;asse z.
              </p>
              <p>
                Per l&apos;animazione dei capelli di Kaneda mossi dal vento, sono state inizialmente create delle reference di movimento con i wiggle bones. Poi con queste posizioni sono stati generati quattro frame, ai quali applicando il modificatore cycle, si ripetevano per tutta la timeline.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=gTdRGZA4TXA" target="blank">Blender 2.82 : Hair Rigging, Physics, & Animation</a>
                </em></p>
              </blockquote>
              <p>
                Il movimento della giacca e dei guanti di Kaneda si &egrave; ottenuto grazie all&apos;uso di un modificatore displacement dipendente da un oggetto empty. Quest&apos;ultimo, attraverso il constraint follow path, si muove con un moto ellittico attorno agli assi x e y della giacca, formando un loop. I guanti delle scene 6 e 12, invece, sono stati mossi attraverso la simulazione del cloth con pinpoint sulle dita e le parti della mano che dovevano rimanere fisse. Essi collidono con le braccia e sono animati grazie all&apos;aggiunta del vento.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=m61PlfM0hjE" target="blank">Satisfying wave displacement(tutorial) blender 2.92  </a>
                </em></p>
              </blockquote>


              <Slideshow img={cloth} />

              <div class="caption">
                <p>
                  Parametri per la simulazione del cloth.
                </p>
              </div>
              <p>
                Le scene 9 e 10 presentavano una soggettiva prima dal punto di vista di Joker e poi dal punto di vista di Kaneda. In esse, si potevano vedere le moto dell&apos;avversario che in lontananza si avvicinavano sempre di pi&ugrave;. La luce del fanale delle moto, per&ograve;, non si &egrave; ottenuta dalla moto stessa, ma &egrave; stato necessario aggiungere una luce spotlight di supporto che si proiettava sulla strada. In seguito, &egrave; stato animato il movimento di questa luce e, attraverso il constraint <span class="italics">child of</span>, la moto &egrave; stata collegata al movimento della spotlight. Inoltre, per mantenere la coerenza delle posizioni del video originale, la strada &egrave; stata leggermente inclinata e applicato il constraint floor alla moto in movimento.
              </p>
              <p>
                Per la scena 14, dato il movimento complesso della caduta, si &egrave; prima realizzato il blocking della moto. Successivamente, si &egrave; affinato il movimento ruotando i singoli bone del rig della moto quando necessario. Attraverso il constraint <span class="italics">child of</span>, il corpo di Joker &egrave; stato collegato al movimento della moto, permettendo di regolarne l&apos;influenza per gestire lo stacco dalla moto. Successivamente, si &egrave; proceduto con il blocking di Joker e il successivo raffinamento dei movimenti. Per ottenere un risultato ottimale, sono stati creati molti keyframe, i quali sono stati poi puliti rimuovendo quelli non necessari e modificando l&apos;interpolazione (<span class="italics">quadratic easing</span>) di quelli rimasti.
              </p>
            </div>

          </div><div class="row">
            <div class="column column-25"></div>
            <div class="column caption column-offset-10">
              <ReactPlayer
                url={caduta}
                playing={true}
                controls={false}
                muted={true}
                playsinline={true}
                onReady={onLoadedData}
                loop={true}
              />
              <p>
                Alcune fasi di realizzazione della caduta di Joker.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={timeline} alt="timeline scena 14"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Timeline scena 14.
                </p>
              </div>
            </div>
          </div>
        </Collapse>

      </div >
      <div class="column"></div>
    </div >

  )
}