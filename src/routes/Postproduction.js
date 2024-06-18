import Zoom from 'react-medium-image-zoom'
import Slideshow from '../components/slideshow'

import Collapse from '../components/collapse'

import compositing from "../assets/img/postprod/compositing/compositing.png"
import renderParam from "../assets/img/postprod/scene_param/renderParam.png"
import premiere from "../assets/img/postprod/thumbnail/premiere.png"
import intro from "../assets/img/postprod/thumbnail/ae_timeline.png"

export default function Postproduction() {

  return (
    <div class="row main-row">
      <div class="column column-75 column-offset-10 container">
        <div class="row section">
          <div class="column column-25">
            <h1><span class="bold">POSTPRODUCTION</span></h1>
          </div>
        </div>
        <div class="row section capsule">
          <div class="column column-25"> </div>
          <div class="column column-offset-10">
            <p>
              La postproduzione &egrave; il momento successivo alla production e consiste nell&apos;organizzazione e modifica di alcuni parametri dei video preparati durante la produzione. In questa fase viene aggiunta anche la componente audio.
            </p>
          </div>
        </div>

        <Collapse
          name={"Compositing"}
        >
          <div class="row section capsule">
            <div class="column column-25"></div>
            <div class="column column-offset-10">
              <p>
                Usando l&apos;area di lavoro di Blender per il compositing, si &egrave; fatto il set up di due nodi input per i layerview. Quello inferiore definiva la quasi totalit&agrave; della scena; quello superiore era adibito alla visualizzazione della grease pencil, del vetro della moto e degli occhiali di Kaneda, oltre che del bloom. Questo passaggio intermedio &egrave; servito per evitare che la grease pencil venisse nascosta dal materiale del vetro nel render finale.
              </p>
              <blockquote>
                <p><em><span class="bold">Tutorial:</span>
                  <br /><a href="https://www.youtube.com/watch?v=dZ36etj39Ko" target="blank">Blender - Render Separate Grease Pencil / Ink Layer Pass</a>
                </em></p>
              </blockquote>
              <div class="row images">
                <Zoom>
                  <img src={compositing} alt="compositing"></img>
                </Zoom>
              </div>
              <div class="caption">
                <p>
                  Pannello di compositing per la scena 15.
                </p>
              </div>
            </div>
          </div>
        </Collapse>

        <Collapse
          name={"Render"}
        >
          <div class="row section capsule">
            <div class="column column-25"></div>
            <div class="column column-offset-10">
              <p>
                Nel pannello di render sono state impostate le seguenti caratteristiche per assicurare il corretto funzionamento della color ramp e delle luci (<span class="italics">bloom</span>):
              </p>

              <div class="row images">
                <Zoom>
                  <img src={renderParam} alt="Render param01"></img>
                </Zoom>
              </div>
              <p>
                Parametri del pannello di rendering.
              </p>
              <p>
                Inoltre, per le scene particolarmente ravvicinate, come i primi piani e i mezzi busti, sono stati modificati i parametri per emulare al meglio la scena originale. Un esempio &egrave; dato dalle scene delle motociclette frontali, in cui il bloom &egrave; stato ridotto (<span class="italics">radius e threshold</span>) per rispondere alle esigenze dei singoli shot.
              </p>
              <p>
                Il metraggio &egrave; a 24 fps e con aspect ratio 1.85:1 che riprende i parametri originali. I render, a seconda se dovevano fare compositing o meno, richiedevano tra i 20 secondi e i 2 minuti.
              </p>
            </div>
          </div>
        </Collapse>

        <Collapse
          name={"Montaggio"}
        >
          <div class="row section capsule">
            <div class="column column-25"></div>
            <div class="column column-offset-10">

              <p> Dopo il rendering dei singoli frame come png, le clip sono state importate e unite in un progetto Premiere Pro, nel quale sono state montate nel corretto ordine dettato dal video reference. Da quest&apos;ultimo &egrave; stata estrapolata la traccia audio, che abbiamo inserito con gli appositi tagli. Inoltre sono state conferite alcune piccole modifiche lumetriche e di color grading alle clip, per rendere la scena ancora più fedele, come ad esempio delle maschere per rendere alcune zone più scure, o correzioni, tramite l&apos;HSL secondario, di alcuni colori specifici. All&apos;inizio del video &egrave; stata inserita una piccola animazione per il titolo, i crediti e un breve paragrafo che &egrave; utile a dare contesto alla scena.</p>

              <blockquote>
                <p><em><span class="bold">Sound sources:</span>
                  <br /><a href="https://www.youtube.com/watch?v=CAjtimRClYU" target="blank">Geinoh Yamashirogumi - Kaneda (Akira - Original Motion Picture Soundtrack)
                  </a>
                  <br /><a href="https://www.youtube.com/watch?v=9tBHsSD0GAk&t=253s" target="blank">Akira - Biker Gang Fight Scene [4K]
                  </a>
                </em></p>
              </blockquote>

              <div class="row images">
                <Zoom>
                  <img src={premiere} alt="Timeline premiere"></img>
                </Zoom>
              </div>
              <p>
                Timeline di Premiere Pro per il montaggio video e audio.
              </p>
              <div class="row images">
                <Zoom>
                  <img src={intro} alt="Screen Ae intro"></img>
                </Zoom>
              </div>
              <p>
                Timeline di After Effects per la composrizione dell'intro.
              </p>
            </div>
          </div>
        </Collapse>
      </div>
    </div>
  )
}