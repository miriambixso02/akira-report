import Collapse from "../components/collapse"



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
                {/* <img src={renderParam01} alt="renderParam01"></img>
                <img src={renderParam02} alt="pannello curve capelli" style={{ paddingLeft: "1rem" }}></img> */}
              </div>
              <div class="caption">
                <p>
                  Parametri per il render.
                </p>
              </div>
              <p>
                Inoltre, per le scene particolarmente ravvicinate, come i primi piani e i mezzi busti, sono stati modificati i parametri per emulare al meglio la scena originale. Un esempio &egrave; dato dalle scene delle motociclette frontali, in cui il bloom &egrave; stato ridotto (<span class="italics">radius e threshold</span>) per rispondere alle esigenze dei singoli shot.
              </p>
            </div>
          </div>
        </Collapse>
      </div>
    </div>
  )
}