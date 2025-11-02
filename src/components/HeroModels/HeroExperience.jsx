import {Canvas} from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";
import {useMediaQuery} from "react-responsive";
import {Room} from "./Room.jsx";
import HeroLights from "./HeroLights.jsx";
import Particles from "./Particles.jsx";

const HeroExperience = () => {
  const isTablet = useMediaQuery({query: "(max-width: 1024px)" });
  const isMobile = useMediaQuery({query: "(max-width: 768px)" });
  return (
    <div className="hero-3d-layout relative z-40 pointer-events-auto">
    <Canvas camera={{
      position: [0,0,12], fov:45,near:0.1,far:1000
    }}>

      <OrbitControls
      enablePan={false}
      enableZoom={!isTablet}
      enableRotate={true}
      maxDistance={20}
      minDistance={5}
      minPolarAngle={Math.PI / 5}
      maxPolarAngle={Math.PI / 2}
      />

      <HeroLights/>
      <Particles count={100}/>
      <group scale={isMobile? 0.7 : 0.9}
        position={[0,-3.5,0]}
        rotation={[0, -Math.PI / 4,0]}
      ><Room/>
      </group>

    </Canvas>
    </div>
  )
}
export default HeroExperience
