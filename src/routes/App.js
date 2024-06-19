import React, { useState } from "react"
import ReactPlayer from 'react-player'

import thumbnail from "../assets/img/postprod/thumbnail/Akira_3D_Thumbnail.png"
import akira3d from "../assets/video/AKIRA3D.mp4"

export default function App() {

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
              <p>AKIRA 3D &egrave; una rielaborazione dell&apos;omonimo anime per il corso di Computer Animation del Politecnico di Milano, ispirato dalla nostra passione per il celebre film. Il sito documenta l&apos;intero processo, dalla concezione iniziale al rendering finale. La progettazione ha incluso la raccolta di reference, sceneggiatura, storyboard, modellazione, animazione e post-produzione.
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