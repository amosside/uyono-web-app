"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { HAND_POSES, type HandPose, type PoseName } from "./handPoses";

interface UseHandPoseProps {
  scene: THREE.Object3D;
  poseName: PoseName;
}

export function useHandPose({
  scene,
  poseName,
}: UseHandPoseProps) {
  const originalRotations = useMemo(() => {
    const rotations = new Map<string, THREE.Euler>();

    scene.traverse((object) => {
      if (object instanceof THREE.Bone) {
        rotations.set(object.name, object.rotation.clone());
      }
    });

    return rotations;
  }, [scene]);

  const pose: HandPose = HAND_POSES[poseName] ?? HAND_POSES.neutral;

  useFrame((_, delta) => {
    const speed = 12;

    originalRotations.forEach((original, boneName) => {
      const bone = scene.getObjectByName(boneName);

      if (!(bone instanceof THREE.Bone)) return;

      const offset = pose.rotations[boneName];

      const targetX = original.x + (offset?.x ?? 0);
      const targetY = original.y + (offset?.y ?? 0);
      const targetZ = original.z + (offset?.z ?? 0);

      bone.rotation.x = THREE.MathUtils.damp(
        bone.rotation.x,
        targetX,
        speed,
        delta
      );

      bone.rotation.y = THREE.MathUtils.damp(
        bone.rotation.y,
        targetY,
        speed,
        delta
      );

      bone.rotation.z = THREE.MathUtils.damp(
        bone.rotation.z,
        targetZ,
        speed,
        delta
      );
    });
  });
}