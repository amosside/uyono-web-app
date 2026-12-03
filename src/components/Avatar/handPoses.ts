
export type BoneRotation = {
  x?: number;
  y?: number;
  z?: number;
};

export type HandPose = {
  name: string;
  description: string;
  rotations: Record<string, BoneRotation>;
};

function curlFinger(bones: string[]) {
  return Object.fromEntries(
    bones.map((boneName) => [boneName, { x: 0.6 }])
  );
}

export const HAND_POSES = {
  neutral: {
    name: "Neutral",
    description: "Original resting hand position",
    rotations: {},
  },

  leftIndexCurl: {
    name: "Left index curl",
    description: "Curl the left index finger",
    rotations: curlFinger([
      "LeftHandIndex1",
      "LeftHandIndex2",
      "LeftHandIndex3",
    ]),
  },

  leftMiddleCurl: {
    name: "Left middle curl",
    description: "Curl the left middle finger",
    rotations: curlFinger([
      "LeftHandMiddle1",
      "LeftHandMiddle2",
      "LeftHandMiddle3",
    ]),
  },

  leftRingCurl: {
    name: "Left ring curl",
    description: "Curl the left ring finger",
    rotations: curlFinger([
      "LeftHandRing1",
      "LeftHandRing2",
      "LeftHandRing3",
    ]),
  },

  leftPinkyCurl: {
    name: "Left pinky curl",
    description: "Curl the left pinky finger",
    rotations: curlFinger([
      "LeftHandPinky1",
      "LeftHandPinky2",
      "LeftHandPinky3",
    ]),
  },
} satisfies Record<string, HandPose>;

export type PoseName = keyof typeof HAND_POSES;