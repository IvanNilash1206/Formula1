"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

/* =========================
   F1 CAR MODEL
========================= */
function F1Car() {
  const { scene } = useGLTF("/models/f1_car.glb");

  return (
    <primitive
      object={scene}
      scale={0.5}
      position={[0, 0, 0]}
    />
  );
}

/* =========================
   MAIN SCENE
========================= */
export default function CarScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 6], fov: 45 }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.35;
        gl.setClearColor("#1a1d21"); // dark gray background
      }}
    >
      {/* =========================
          ENVIRONMENT LIGHTING
      ========================= */}
      <Environment preset="studio" intensity={1.3} />

      {/* =========================
          LIGHTING SETUP
      ========================= */}
      <ambientLight intensity={0.7} />

      {/* Key light */}
      <directionalLight
        position={[6, 8, 6]}
        intensity={1.3}
      />

      {/* Rim / edge light */}
      <directionalLight
        position={[-6, 4, -6]}
        intensity={1}
      />

      {/* =========================
          F1 CAR
      ========================= */}
      <F1Car />

      {/* =========================
          CAMERA CONTROLS
      ========================= */}
      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.7}
        zoomSpeed={0.8}
        minDistance={3}
        maxDistance={8}
      />
    </Canvas>
  );
}

/* =========================
   PRELOAD MODEL
========================= */
useGLTF.preload("/models/f1_car.glb");
