"use client";

import { useEffect } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";


interface AvatarModelProps {
  signing: boolean;
}

const MODEL_PATH = "/models/uyono-avatar.glb";

export default function AvatarModel({ signing }: AvatarModelProps) {
  const { scene, animations } = useGLTF(MODEL_PATH);

  const { actions, names } = useAnimations(animations, scene);

  useEffect(() => {
    if (!names.length) return;

    const findAnimation = (keywords: string[]) =>
      names.find((name) =>
        keywords.some((keyword) =>
          name.toLowerCase().includes(keyword)
        )
      );

    const idleName = findAnimation(["idle", "rest"]);
    const signingName = findAnimation(["signing", "sign"]);

    const activeName = signing
      ? signingName ?? idleName
      : idleName ?? signingName;

    if (!activeName) return;

    const activeAction = actions[activeName];

    if (!activeAction) return;

    activeAction.reset().fadeIn(0.25).play();

    return () => {
      activeAction.fadeOut(0.2);
    };
  }, [signing, actions, names]);

  return (
    <group position={[0, -0.9, 0]}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);