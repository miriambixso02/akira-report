import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import { Loader, OrbitControls } from "@react-three/drei"
import React, { useState } from "react"
import ReactPlayer from 'react-player'

import Collapse from "../components/collapse"
import Model from "../components/model"
import Lights from "../components/lights"
import refCapelli from "../assets/img/capelli_reference.png"
import curvePanelCapelli from "../assets/img/capelli_curve_panel.png"
import proxiesNodes from "../assets/img/proxies_nodes.png"
import proxiesVw01 from "../assets/img/proxies_vw_01.png"

export default function Production() {

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const onLoadedData = () => {
    setIsVideoLoaded(true);
  };

  // TODO: use offset, add slideshow, add scene lights, fix collapse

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
              La production è quel momento in cui, a partire dai presupposti formali e stilistici stabiliti durante la preproduzione, si vanno a generare tutti i materiali necessari per la produzione del video stesso. Per il progetto è stata composta da: modellazione degli asset e personaggi del corto; produzione dei materiali e texture da attribuire ai modelli; composizione delle scene inserendo i vari elementi nel campo della camera; preparazione degli effetti visivi (vfx); rigging dei personaggi; animazione vera e propria delle componenti in gioco.
            </p>
            <h3>Note Tecniche</h3>
            <p>
              I modelli necessari per riprodurre il video sono stati modellati a partire da zero, in quanto non &egrave; stato possibile trovare i diversi asset online.
            </p>
            <p>
              Fin da subito, si &egrave; capito che l&apos;engine di rendering più adatto per restituire uno stile anime 2d &egrave; Eevee. Per&ograve;, in alcune prove iniziali, &egrave; stato riscontrato un problema causato dalle ombre proiettate: esse risultavano seghettate, nonostante le superfici potessero essere completamente piatte. Per ridurre questo effetto sono stati alterati i parametri qualitativi delle ombre, modificando nelle shadows il cube size e il cascade size.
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
                Seguendo l&apos;outline delle reference raccolte, sono state estruse le forme geometriche di base che compongono le moto. Per&ograve;, &egrave; stato necessario ridisegnare le reference per il fronte e il retro della moto di Joker perch&eacute; le immagini online non erano abbastanza fedeli all&apos;effettiva moto presente nel video originale. Successivamente, si &egrave; passati alla modellazione dei singoli componenti attraverso anche l&apos;uso di diversi modifiers e il lavoro &egrave; stato dimezzato usando il modificatore mirror. Per stondare gli spigoli duri della mesh, sono stati eseguiti dei bevel. Inoltre, sono state aggiustate le dimensioni della scocca di metallo collegata al parabrezza della moto di Kaneda con un modificatore lattice. Per la moto di Joker, i tubi di scappamento sono stati realizzati attraverso le curve di B&eacute;ziers, il cui spessore &egrave; stato gestito modificando il bevel della curva.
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
                  {/* <Model /> */}


                </Suspense>

                <OrbitControls />
              </Canvas>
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
                <span class="bold">Testa:</span> si &egrave; ottenuta estruendo i punti a partire da una reference della testa del personaggio. In seguito, sono stati applicati i modificatori mirror e subdivision surface. Una particolarit&agrave; della faccia &egrave; il fatto che la mesh attorno alla bocca &egrave; composta principalmente da triangoli, in maniera tale che in fase di inserimento dei materiali e delle luci, non si venissero a formare delle ombre non volute.
              </p>
              <ReactPlayer
                url="https://www.youtube.com/watch?v=uptuXWNWpk0"
                playing={false}
                controls={true}
                muted={true}
                playsinline={true}
                onReady={onLoadedData}
              />
              <br />

              <p>
                <span class="bold">Capelli:</span> utilizzando le curve, si è andato a creare  delle ciocche di capelli stilizzati, ricavate a partire dal cerchio, la cui forma e spessore erano dettate da una curva chiusa.
              </p>
              <ReactPlayer
                url="https://www.youtube.com/watch?v=ethg2nYSjqg"
                playing={false}
                controls={true}
                muted={true}
                playsinline={true}
                onReady={onLoadedData}
              />

              <div class="row images">
                <img src={refCapelli} alt="reference capelli"></img>
                <img src={curvePanelCapelli} alt="pannello curve capelli" style={{ paddingLeft: "1rem" }}></img>
              </div>
              <div class="caption">
                <p>
                  Ciocche iniziali di partenza per i capelli.
                </p>
              </div>

              <p>
                <span class="bold">Vestiti:</span> a partire da dei cubi disposti secondo le reference delle immagini del film, si è applicato un subdivision surface e si è andato a scolpire i tessuti, nella sculpt mode, usando una serie di inflate e deform. Per i dettagli minori sono stati usati pennelli di incisione più piccoli. Il tutto è stato fatto utilizzando il dynamic topology.
              </p>
            </div>
          </div>

          <div class="row section">
            <div class="column column-25"> </div>

            <div class="column column-offset-10">
              <h3>Modellazione ambiente</h3>
              <p>
                Nella clip selezionata, solo alcuni frame presentano degli sfondi, mentre nel resto del video il background è nero. Per il fondale nella prima e ultima inquadratura è stata utilizzata l’immagine originale dello sfondo del video e, per ottenere un effetto di parallasse simile a quello originale, essa è stata divisa su due piani. Questa scelta ha permesso di mantenere una maggiore fedeltà con la reference e ridurre il peso di calcolo per il rendering.
                <br />
                <br />
                Per ottenere una fila di lampioni, i cespugli e il guardrail si è utilizzato il modificatore array
                (<span class="italics">Fit type: fixed count; Factor X: 1.0</span>). Per non appesantire la scena nella viewport sono state create delle proxies attraverso i geometry nodes. Infine, per quanto riguarda i cespugli, essi sono stati realizzati a partire da un parallelepipedo a cui è stato applicato un subdivide ed è stato scolpito con inflate e tagliato alle estremità, al fine di ottenere dei cespugli seamless nel momento in cui venivano ripetuti per mezzo del modificatore array.
              </p>

              <div class="row images">
                <img src={proxiesNodes} alt="Node proxies"></img>
              </div>
              <div class="row images">
                <img src={proxiesVw01} alt="Viewport proxies"></img>
              </div>
              <div class="caption">
                <p>
                  Scena con gli elementi influenzati dal modificatore array e le proxies.
                </p>
              </div>
            </div>
          </div>

          <div class="row section">
            <div class="column column-25"></div>

            <div class="column column-offset-10">
              <h3>Grease pencil</h3>
              <p>
                Nella fase di modellazione attraverso “mark freestyle edge” sono stati segnati quali spigoli avrebbero interagito con la grease pencil.
              </p>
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
                Per i materiali, al fine di mantenere uno stile anime con campiture piatte, abbiamo usato nello shader editor la color ramp con impostazione constant. Per aggiungervi delle texture o caratteristiche particolari &egrave; stato usanto il mix shader.
              </p>
            </div>
          </div>
        </Collapse>


        <Collapse
          name={"Mise-en-scène"}
        >
          <div class="row section capsule">
            <div class="column column-25">
            </div>

            <div class="column column-offset-10">
              <p>
                cosa significa compositing?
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
                effetti
              </p>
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
                yay
              </p>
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
                yay
              </p>
            </div>
          </div>
        </Collapse>

      </div>
      <div class="column"></div>
    </div >

  )
}