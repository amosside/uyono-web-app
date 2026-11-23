export type AvatarAnimation = "idle" | "signing" | "speaking";

export interface NSLMotionStep {
  id: string;
  semanticUnitId: string;
  animation: string;
  duration: number;
  description?: string;
}

export interface NSLMotionSequence {
  id: string;
  lessonId: string;
  approved: boolean;
  educatorId: string;
  steps: NSLMotionStep[];
}

export interface AvatarMotionState {
  animation: AvatarAnimation;
  sequence?: NSLMotionSequence;
  currentStep: number;
  slow: boolean;
}