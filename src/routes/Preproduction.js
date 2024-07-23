import React, { useState } from "react"
import ReactPlayer from 'react-player'
import { useTranslation, Trans } from 'react-i18next';

import Collapse from "../components/collapse"
import Slideshow from "../components/slideshow"

import stb1 from "../assets/img/preprod/akira_storyboard-01.svg"
import stb2 from "../assets/img/preprod/akira_storyboard-02.svg"
import refCharacters from "../assets/img/preprod/ref_characters.png"
import refRender from "../assets/img/preprod/ref_render.png"
import original from "../assets/video/original_video_ref.mp4"

const ref = [refCharacters, refRender]

export default function Preproduction() {

  const { t, i18n } = useTranslation();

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
                <Trans i18nKey="description.preprod">
                </Trans>
              </p>
            </div>
          </div>

          <Collapse
            name={<Trans i18nKey="description.macroArgTitle">
            </Trans>}
          >
            <div class="row section capsule">
              <div class="column column-25"></div>

              <div class="column column-offset-10">
                <p>
                  <Trans
                    i18nKey="description.macroArg"
                    components={{
                      italics: <span className="italics" />,
                      link: <a href="https://www.youtube.com/watch?v=A9hCzjBc7Q4" target="blank" />
                      // TODO: LINK DOESN'T WORK
                    }}
                  />
                  {/* La prima fase del progetto rappresentava la scelta del macro-argomento: nel caso del nostro gruppo si &egrave; optato per la scena iconica di un film. La scelta in questione &egrave; stata una scena tratta dal film di animazione giapponese Akira (1988), tipicamente chiamata “Akira slide”, soprattutto per <span class="italics"><a href="https://www.youtube.com/watch?v=A9hCzjBc7Q4" target="blank">l&apos;impatto culturale</a></span> che consegu&igrave; e che divenne ben presto un fenomeno diffuso in tutto il mondo. Inoltre, essa presenta molte caratteristiche tecniche che ci interessavano, quali modellazione delle moto, effetti particellari variegati (liquidi, solidi e gas) e VFX (elettricit&agrave;). */}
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
                  <Trans i18nKey="description.preDid1">
                  </Trans>
                </p>
              </div>
            </div>
          </Collapse>


          <Collapse
            name={<Trans i18nKey="description.subjTitle">
            </Trans>}
          >
            <div class="row section capsule">
              <div class="column column-25"> </div>
              <div class="column column-offset-10">
                <p>
                  <Trans i18nKey="description.subject">
                  </Trans>
                </p>
              </div>
            </div>
          </Collapse>


          <Collapse
            name={<Trans i18nKey="description.referenceTitle">
            </Trans>}
          >
            <div class="row section capsule">
              <div class="column column-25"> </div>
              <div class="column column-offset-10">
                <p>
                  <Trans i18nKey="description.reference1">
                  </Trans>
                </p>
                <p>
                  <Trans
                    i18nKey="description.reference2"
                    components={{ list: <ul></ul>, elementList: <li></li> }}
                  />
                </p>
              </div>
            </div>

            <div class="row">
              <div class="column column-25"></div>
              <div class="column caption column-offset-10">
                <Slideshow img={ref} />
                <p>
                  <Trans i18nKey="description.preDid2">
                  </Trans>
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