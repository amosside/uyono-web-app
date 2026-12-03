"use client";

import { useGLTF } from "@react-three/drei";
import { useHandPose } from "./useHandPose";
import type { PoseName } from "./handPoses";
import * as THREE from "three";

interface AvatarModelProps {
  signing: boolean;
}

const MODEL_PATH = "/models/uyono-avatar.glb";

// const TEST_POSE: PoseName = "leftMiddleCurl";
// const TEST_POSE: PoseName = "leftRingCurl";
// const TEST_POSE: PoseName = "leftPinkyCurl";
const TEST_POSE: PoseName = "leftIndexCurl";

export default function AvatarModel({ signing }: AvatarModelProps) {
  const { scene } = useGLTF(MODEL_PATH);

  if (process.env.NODE_ENV === "development") {
    scene.traverse((object) => {
      if (object instanceof THREE.Bone) {
        console.log("Avatar bone:", object.name);
      }
    });
  }

  const poseName: PoseName = signing ? TEST_POSE : "neutral";

  useHandPose({
    scene,
    poseName,
  });

  return (
    <group position={[0, -0.9, 0]}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);