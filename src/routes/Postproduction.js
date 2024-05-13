import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"


import Lights from "../components/lights"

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
      </div>
    </div>
  )
}