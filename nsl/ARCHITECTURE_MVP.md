# Uyono NSL-to-Avatar Pipeline — MVP Architecture

## Deadline and scope
Target: working proof-of-concept by 19 November 2026 EOD. This is not a complete NSL motion-generation model.

## Core principle
Gemini does not invent signs or generate skeletal motion. It analyses/simplifies academic text and returns structured semantic units. The app resolves those units against educator-approved NSL entries. The avatar renderer plays approved clips or compact motion data.

## Data flow
1. Teacher submits text or voice.
2. Voice is transcribed separately; audio is not supported by the on-device Gemini Nano path.
3. Firebase AI Logic processes text using PREFER_ON_DEVICE with cloud fallback and returns schema-constrained JSON.
4. Validate semantic IDs against the local/Firestore sign dictionary.
5. Attach educator-approved NSL sequences to each segment.
6. Avatar renderer resolves animation references to reusable clips or JSON keyframes.
7. Child watches the signed segment and completes visual comprehension activities.

## Storage
- Version-controlled JSON: lesson pack, sign dictionary, schemas and approved mappings.
- Firestore: lesson records, contribution metadata, review status, learner progress and feedback.
- Restricted temporary workspace: source educator recordings during review/processing.
- One reusable GLB rigged avatar; optionally a small set of reusable animation clips.
- Do not store raw videos in Firestore documents or commit them to the public repository.
- If persistent storage must be strictly JSON/text, store keyframes as JSON or reference clips embedded in the application bundle. A 3D avatar still requires a rigged model asset.

## Gemini responsibilities
- Simplify academic text for learner age/level.
- Extract concepts and relationships.
- Segment lessons.
- Generate comprehension questions.
- Return known semantic IDs only.
- Mark unknown concepts as needs_educator_review.
- Never claim a sign is verified unless the dictionary entry is approved.

## Hybrid inference requirement
Use Firebase AI Logic Web SDK v12.5.0+ and InferenceMode.PREFER_ON_DEVICE. On-device web inference requires Chrome Desktop 139+ and supports single-turn text and structured JSON output. Unsupported inputs/features may fall back to cloud. Capture result.response.inferenceSource for demo evidence. Verify actual on-device use on the demo device; PREFER_ON_DEVICE does not guarantee every request runs locally.

## Suggested source layout
src/
  lib/ai/lessonModel.ts
  lib/ai/lessonSchema.ts
  lib/nsl/nslDictionary.ts
  lib/nsl/resolveSequence.ts
  components/avatar/NSLAvatar.tsx
  components/avatar/AvatarStage.tsx
  data/nsl/signs.json
  data/lessons/primary-science.json
  data/lessons/primary-mathematics.json

Adapt to the existing project structure; do not duplicate Firebase initialization.

## MVP acceptance checks
- Teacher submits one text lesson.
- Firebase AI Logic is called at runtime using PREFER_ON_DEVICE.
- UI records ON_DEVICE or IN_CLOUD inference source.
- AI returns valid structured JSON.
- Unknown concepts are flagged, not hallucinated as approved signs.
- At least 10 educator-verified sign entries resolve to valid avatar clips/keyframes.
- At least one complete lesson segment plays from start to finish.
- Raw source videos are not in the public repository.
- App Check is enabled; secrets and debug tokens are not committed.
