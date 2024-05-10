import { Canvas } from "@react-three/fiber"
import { Loader, OrbitControls } from "@react-three/drei"


import Footer from "../components/footer"
import Header from "../components/header"
import Lights from "../components/lights"

export default function Postproduction() {

  return (
    <>
      <Canvas
        class="canvas"
        shadows
      >

        <Lights />
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>

        <OrbitControls />

      </Canvas>
      {/*  <Header></Header>

      <div class="row main-row">
        <div class="column"></div>
        <div class="column column-67 container">


          <div>
            grhhh
          </div>

        </div>
        <div class="column"></div>
      </div >

      <Footer></Footer> */}
    </>
  )
}