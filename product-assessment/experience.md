# Product experience and discovery
## Context
Code0 is described in the assessment as an AI-native engineering workspace for developers and coding agents. The chosen fixture has React UI, Express API, MongoDB persistence and pure domain functions. A developer needs to understand entry points, trace a request, check deadline semantics and avoid inventing authentication.

## Desk-based journey
1. Open a clean baseline checkout in VS Code and authenticate Code0.
2. Ask for architecture and entry points; compare client/index.html, client/src/main.jsx and server/index.js.
3. Trace incident creation across UI, API, validation and persistence.
4. Ask whether an incident is breached exactly at deadline; inspect strict greater-than in domain.js.
5. Ask about JWT middleware; inspect actual source to establish absence.
6. Change a target in a disposable checkout, save, ask again, then restore.

## Research hypotheses
Unfamiliar repositories create orientation cost, cross-file navigation overhead, uncertainty about generated claims, and stale-context risk. These are reasoned hypotheses, not interview findings. The fixture provides concrete examples: save() crosses layers; breach semantics depend on a single operator; authentication is absent. Large repositories may amplify these costs but this fixture cannot establish scale behavior.

## Validation plan
Recruit 5–8 developers across junior, senior and reviewer roles. Ask them to complete identical orientation and trace tasks with current Code0, then prototype in counterbalanced order. Observe completion time, incorrect claims accepted, verification clicks, friction and confidence. Interview participants about their last real onboarding experience. Obtain consent; avoid collecting source content or secrets. Compare against current feature inventory, not assumed missing features.

## What works / friction
Actual Code0 strengths and friction remain unverified. Record prompt, response, version, provider, timestamp, source comparison and screenshot in reflection.md before submission as completed exploration.
