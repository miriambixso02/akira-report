import React, { useState } from "react"
import ReactPlayer from 'react-player'

export default function App() {

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const onLoadedData = () => {
    setIsVideoLoaded(true);
  };

  return (
    <>
      <div class="row main-row">
        <div class="column"></div>
        <div class="column column-67 container">

          <div class="row">
            <div class="column column-10"></div>
            <div class="column">
              <h1>Akira 3D</h1>

              <ReactPlayer
                url="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                playing={false}
                controls={true}
                muted={true}
                playsinline={true}
                onReady={onLoadedData}
              />

              <p>AKIRA 3D &egrave; una rielaborazione dell&apos;omonimo anime per il corso di Computer Animation del Politecnico di Milano, ispirato dalla nostra passione per il celebre film. Il sito documenta l&apos;intero processo, dalla concezione iniziale al rendering finale. La progettazione ha incluso la raccolta di reference, sceneggiatura, storyboard, modellazione, animazione e post-produzione.
              </p>

              <ul>
                <li>Bissoli Miriam,</li>
                <li>Giordano Angelo,</li>
                <li>Turini Davide</li>
              </ul>

            </div>
            <div class="column column-10"></div>
          </div >

        </div>
        <div class="column"></div>
      </div>

    </>
  )
}