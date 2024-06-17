import React, { useState } from "react"
import ReactPlayer from 'react-player'

import Collapse from "../components/collapse"
import Slideshow from "../components/slideshow"

import stb1 from "../assets/img/preprod/akira_storyboard-01.svg"
import stb2 from "../assets/img/preprod/akira_storyboard-02.svg"
import refCharacters from "../assets/img/preprod/ref_characters.png"
import refRender from "../assets/img/preprod/ref_render.png"
import original from "../assets/video/original_video_ref.mp4"

const ref = [refCharacters, refRender]

export default function Preproduction() {

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const onLoadedData = () => {
    setIsVideoLoaded(true);
  };

  return (
    <>
      <div class="row main-row">
        <div class="column column-75 column-offset-10 container">
          <div class="row section">
            <div class="column column-25">
              <h1><span class="bold">PREPRODUCTION</span></h1>
            </div>
          </div>
          <div class="row section capsule">
            <div class="column column-25"> </div>
            <div class="column column-offset-10">
              <p>
                La preproduzione &egrave; il momento precedente alla produzione dei materiali utili per l&apos;animazione di un film. In questa fase si &egrave; scelto l&apos;argomento del corto a partire da un prodotto multimediale già esistente, definito il soggetto delle vicende inscenate, ricercato le reference stilistiche da seguire e prodotto uno storyboard che rappresentasse le varie inquadrature.
              </p>
            </div>
          </div>

          <Collapse
            name={"Macro argomento"}
          >
            <div class="row section capsule">
              <div class="column column-25"></div>

              <div class="column column-offset-10">
                <p>
                  La prima fase del progetto rappresentava la scelta del macro-argomento: nel caso del nostro gruppo si &egrave; optato per la scena iconica di un film. La scelta in questione &egrave; stata una scena tratta dal film di animazione giapponese Akira (1988), tipicamente chiamata “Akira slide”, soprattutto per <span class="italics"><a href="https://www.youtube.com/watch?v=A9hCzjBc7Q4" target="blank">l&apos;impatto culturale</a></span> che consegu&igrave; e che divenne ben presto un fenomeno diffuso in tutto il mondo. Inoltre, essa presenta molte caratteristiche tecniche che ci interessavano, quali modellazione delle moto, effetti particellari variegati (liquidi, solidi e gas) e VFX (elettricit&agrave;).
                </p>
              </div>
            </div>

            <div class="row">
              <div class="column column-25"></div>
              <div class="column caption column-offset-10">
                <ReactPlayer
                  url={original}
                  playing={false}
                  controls={true}
                  muted={true}
                  playsinline={true}
                  onReady={onLoadedData}
                />
                <p>
                  Estratto originale dal film Akira (1988).
                </p>
              </div>
            </div>
          </Collapse>


          <Collapse
            name={"Soggetto"}
          >
            <div class="row section capsule">
              <div class="column column-25"> </div>
              <div class="column column-offset-10">
                <p>
                  In una citt&agrave; notturna, su un lungo rettilineo, sfrecciano ad una forte velocit&agrave; due motociclisti: il primo, Kaneda, &egrave; un ragazzo con un cappotto rosso, l&apos;altro, Joker, &egrave; un grosso uomo con degli strani tatuaggi. I due si sfidano, iniziando a sfrecciare uno verso l&apos;altro, quasi collidendo tra di loro. Dopo essersi superati a vicenda, l&apos;uomo perde il controllo della moto, cadendo rovinosamente; Kaneda invece, con una grande derapata, riesce a frenare.
                </p>
              </div>
            </div>
          </Collapse>


          <Collapse
            name={"Reference stilistiche"}
          >
            <div class="row section capsule">
              <div class="column column-25"> </div>
              <div class="column column-offset-10">
                <p>
                  Per la rappresentazione 3d della scena si voleva mantenere uno stile grafico molto simile all&apos;animazione 2d del film. Per ottenere ci&ograve;, &egrave; stato previsto di utilizzare le forme e proporzioni anime dei personaggi (1 a 6 testa-corpo ratio). Nel caso delle texture e dei rendering si &egrave; quindi preferito seguire la direzione stilistica sempre anime con ombre dure e nette, caratterizzate da un forte contrasto.
                </p>
                <p>Prima di iniziare la modellazione &egrave; stata eseguita una ricerca preliminare di reference:
                  <ul>
                    <li>Per i personaggi e le motociclette che sono state modellate;</li>
                    <li>Per lo stile di rendering.</li>
                  </ul>
                </p>
              </div>
            </div>

            <div class="row">
              <div class="column column-25"></div>
              <div class="column caption column-offset-10">
                <Slideshow img={ref} />
                <p>
                  Moodboard composte di reference.
                </p>
              </div>
            </div>
          </Collapse>


          <Collapse
            name={"Storyboard"}
          >
            <div class="row section capsule">
              <div class="column column-25"></div>
            </div>
            <div class="row section" id="storyboard">
              <img src={stb1} alt="storyboard-1"></img>
              <img src={stb2} alt="storyboard-2"></img>
            </div>
          </Collapse>

        </div >
        <div class="column column-10"></div>
      </div >
    </>
  )
}