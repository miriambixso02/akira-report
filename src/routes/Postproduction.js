import Collapse from "../components/collapse"

import renderParam01 from "../assets/img/scene_param_01.png"
import renderParam02 from "../assets/img/scene_param_02.png"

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
              La postproduction è il momento successivo alla production e consiste nell’andare a organizzare e modificare alcuni parametri dei video preparati durante la produzione degli stessi. Questa fase avviene dopo il rendering dei video 3d e consiste nell’aggiustare l’aspetto del cortometraggio finale. Essa è composta in genere da montaggio; color correction...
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
                yaaas
              </p>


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
                Nel pannello di render sono state impostate le seguenti caratteristiche per assicurare il corretto funzionamento della color ramp e delle luci (bloom):
              </p>

              <div class="row images">
                <img src={renderParam01} alt="renderParam01"></img>
                <img src={renderParam02} alt="pannello curve capelli" style={{ paddingLeft: "1rem" }}></img>
              </div>
              <div class="caption">
                <p>
                  Parametri per il render.
                </p>
              </div>
            </div>
          </div>
        </Collapse>
      </div>
    </div>
  )
}