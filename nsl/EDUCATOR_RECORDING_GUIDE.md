# Uyono NSL Educator Recording Guide

## Purpose
Create a small, high-quality, educator-verified reference set for the first Uyono lessons. Recordings are source material for review and future avatar animation work; they are not automatically converted into accurate 3D signs.

## Recording setup
- Quiet, well-lit space with a plain contrasting background.
- Landscape orientation; camera at approximately chest-to-head height.
- Frame at least waist-up and keep hands, face, shoulders and signing space visible.
- Avoid filters, cuts, overlays, background music and distracting accessories.
- Use consistent camera distance and framing across takes.

## Recording sequence
1. Read the English source text.
2. Translate naturally into NSL; do not force English word order.
3. Sign the complete explanation at a natural teaching pace.
4. Pause, then record smaller teachable sections if useful.
5. Record individual academic terms separately where appropriate.
6. Submit gloss/meaning and context as metadata; spoken English is not a substitute for NSL gloss.

## Metadata per recording
lessonId, segmentId, semantic concept IDs, contributor ID, educator-provided gloss/description, context, regional/individual variation, relevant facial/non-manual markers, consent reference and review status.

## File naming
lessonId_segmentId_contributorId_takeNumber.mp4
Example: science-water-cycle-primary_water-evaporation_educator01_take01.mp4

## Consent and safeguarding
Obtain explicit written consent covering recording, storage, processing, dataset inclusion, avatar reproduction, future model-training use, licensing, contributor credit, retention and withdrawal. Explain whether future commercial use is permitted. Obtain guardian consent and follow safeguarding procedures for any child recordings.

## Review
At least one qualified NSL educator reviews each contribution. Flag variants and ambiguous academic terminology; do not silently normalise them. Never publish an unverified sign as approved avatar content.

## Storage-light workflow
Keep source videos in a restricted temporary workspace during review and processing. Do not commit raw videos to the public repository or put them in Firestore documents. Retain only approved metadata and compact motion representation where permitted by the contributor agreement. If source footage must be retained for provenance, store it with restricted access and an explicit retention decision.
