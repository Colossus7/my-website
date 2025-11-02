import React from "react";
import { Canvas } from "@react-three/fiber";
import { Computer } from "./Models/Computer-optimized.jsx";
import {OrbitControls} from "@react-three/drei";

const ContactExperience = () => {
  return (
    <div className="w-full h-[360px] md:h-[440px] xl:h-[520px] overflow-hidden rounded-xl card-border relative">
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [3, 2, 6], fov: 50 }}
        className="bg-transparent"
      >
        {/* Lights */}
        <ambientLight intensity={0.5} color="#fff4e6" />
        <directionalLight
          position={[5, 5, 3]}
          intensity={2.5}
          color="#ffd9b3"
        />
        <directionalLight
        position={[5,9,1]}
        castShadow
        intensity={2.5}
        color="#ffd9b3"
        />

        <OrbitControls
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
        />

        {/* Computer model only */}
        <group scale={0.03} position={[0, -1.5, -2]} castShadow>
          <Computer />
        </group>

        <group scale={[1,1,1]}>
          <mesh receiveShadow position={[0,-1.5,0]} rotation={[-Math.PI / 2, 0,0]}>
          <planeGeometry args={[30,30]}/>
          <meshStandardMaterial color="#a46b2d" />
          </mesh>
        </group>
      </Canvas>

      {/* Subtle overlay gradient for style consistency */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-transparent" />
    </div>
  );
};

export default ContactExperience;
