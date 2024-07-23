import React, { useState } from "react"
import ReactPlayer from 'react-player'
import { useTranslation, Trans } from 'react-i18next';

import thumbnail from "../assets/img/postprod/thumbnail/Akira_3D_Thumbnail.png"

/* const lngs = {
  en: { nativeName: 'English' },
  it: { nativeName: 'Italiano' }
}; */

export default function App() {

  const { t, i18n } = useTranslation();

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const onLoadedData = () => {
    setIsVideoLoaded(true);
  };

  return (
    <>
      <div class="row main-row">

        <div class="column column-60 column-offset-20 container">

          <div class="column " id="akira-title">

            <ReactPlayer
              url={"https://www.youtube.com/watch?v=YcK93qNTGB8"}
              playing={true}
              controls={true}
              muted={false}
              volume={0.7}
              playsinline={true}
              onReady={onLoadedData}
              light={thumbnail}
              width={"76vw"}
              height={"41.08vw"}
            />

            <div class="section">

              {/* <div>
                {Object.keys(lngs).map((lng) => (
                  <button key={lng} style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }} type="submit" onClick={() => i18n.changeLanguage(lng)}>
                    {lngs[lng].nativeName}
                  </button>
                ))}
              </div> */}

              <p>
                <Trans i18nKey="description.intro">
                </Trans>
              </p>

              <ul>
                <li>Bissoli Miriam,</li>
                <li>Giordano Angelo,</li>
                <li>Turini Davide</li>
              </ul>
            </div>
          </div>

        </div >

      </div>

    </>
  )
}