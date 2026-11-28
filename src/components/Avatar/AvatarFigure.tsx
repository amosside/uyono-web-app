"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import AvatarModel from "./AvatarModel";
import {useProgress} from "@react-three/drei";

interface AvatarFigureProps {
  signing: boolean;
  className?: string;
}

function AvatarLoading() {
  const {active} = useProgress();

  if (!active) return null;

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
    <div className="rounded-xl bg-white/80 px-4 py-2 text-sm font-semibold text-teal-700 shadow">
      Preparing Uyono...
    </div>
  </div>

  );
}

export default function AvatarFigure({
  signing,
  className = "",
}: AvatarFigureProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Canvas
        camera={{
          position: [0, 0, 3.8],
          fov: 35,
        }}
        dpr={[1, 2]}
        shadows
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <ambientLight intensity={1.3} />

        <hemisphereLight
          args={["#ffffff", "#b9a4e8", 1.5]}
        />

        <directionalLight
          position={[3, 5, 4]}
          intensity={2}
          castShadow
        />

        <directionalLight
          position={[-3, 2, -2]}
          intensity={0.8}
        />

        <Suspense fallback={null}>
          <AvatarModel signing={signing} />
        </Suspense>
      </Canvas>

      <AvatarLoading/>
    </div>
  );
}