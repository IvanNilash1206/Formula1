"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Html } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { CAR_PARTS, CarPart } from "./parts";

/* =========================
   CAMERA CONTROLLER
========================= */
function CameraFocus({ target }: { target: [number, number, number] | null }) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3());

  useFrame(() => {
    if (!target) return;

    targetVec.current.set(
      target[0],
      target[1] + 1,
      target[2] + 3
    );

    camera.position.lerp(targetVec.current, 0.08);
    camera.lookAt(target[0], target[1], target[2]);
  });

  return null;
}

/* =========================
   F1 CAR + MARKERS
========================= */
function F1Car({
  onSelectPart,
}: {
  onSelectPart: (part: CarPart) => void;
}) {
  const { scene } = useGLTF("/models/f1_car.glb");

  return (
    <group scale={0.5}>
      {/* Car Model */}
      <primitive object={scene} />

      {/* Numbered Markers */}
      {CAR_PARTS.map((part) => (
        <group key={part.id} position={part.position}>
          <Html center>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectPart(part);
              }}
              className="
                w-9 h-9 rounded-full 
                bg-white text-black font-bold
                shadow-lg border border-gray-300
                hover:scale-110 transition
              "
            >
              {part.number}
            </button>
          </Html>
        </group>
      ))}
    </group>
  );
}

/* =========================
   INFO POPUP
========================= */
function InfoPopup({
  part,
  onClose,
}: {
  part: CarPart;
  onClose: () => void;
}) {
  return (
    <div className="absolute top-24 right-6 w-72 bg-zinc-900 text-white p-4 rounded-xl shadow-xl">
      <h3 className="text-lg font-semibold mb-2">
        {part.number}. {part.label}
      </h3>
      <p className="text-sm text-zinc-300 mb-4">
        {part.description}
      </p>
      <button
        onClick={onClose}
        className="text-sm text-zinc-400 hover:text-white"
      >
        Close
      </button>
    </div>
  );
}

/* =========================
   MAIN SCENE
========================= */
export default function CarScene() {
  const [selectedPart, setSelectedPart] = useState<CarPart | null>(null);

  return (
    <div className="relative w-full h-full">
      {/* Popup UI */}
      {selectedPart && (
        <InfoPopup
          part={selectedPart}
          onClose={() => setSelectedPart(null)}
        />
      )}

      <Canvas
        camera={{ position: [0, 2, 6], fov: 45 }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = 1.35;
          gl.setClearColor("#1a1d21"); // dark gray background
        }}
      >
        {/* Lighting */}
        <Environment preset="studio" intensity={1.3} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[6, 8, 6]} intensity={1.3} />
        <directionalLight position={[-6, 4, -6]} intensity={1} />

        {/* Camera Focus */}
        <CameraFocus
          target={selectedPart ? selectedPart.position : null}
        />

        {/* Car */}
        <F1Car onSelectPart={setSelectedPart} />

        {/* Controls */}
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
    </div>
  );
}

useGLTF.preload("/models/f1_car.glb");
