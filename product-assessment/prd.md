# PRD — Code0 Evidence-backed Answers
Version 1.0 | Proposed MVP | Owner: Product Management Intern | Status: discovery hypothesis

## Problem and objectives
AI explanations can sound authoritative even when based on incomplete or stale context. Developers need to inspect supporting code quickly without mistaking a citation for proof. Objective: reduce verification time and unsupported factual claims accepted by users, while preserving read-only exploration. Non-goals: formal correctness proof, autonomous edits, full language coverage, security certification.

## Personas and stories
- Junior developer: as a newcomer, I want source-linked explanations so I can learn the real implementation.
- Maintainer: as a reviewer, I want revision and freshness indicators so I do not rely on outdated answers.
- Tech lead: as a team owner, I want unsupported claims labeled and feedback available so I can identify trust issues.

## Journey
```mermaid
flowchart TD
 A[Select repository and ask question] --> B[Retrieve scoped source spans]
 B --> C[Generate claims with evidence metadata]
 C --> D{Evidence available?}
 D -->|Yes| E[Show source-linked claim]
 D -->|No| F[Show inference or unsupported label]
 E --> G[Open source in editor]
 F --> H[Refine question or scope]
 G --> I{File changed?}
 I -->|Yes| J[Warn and offer refresh]
 I -->|No| K[Continue or report mismatch]
 J --> B
 H --> B
```

## Functional requirements
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR1 | Display repository, branch/revision and retrieval time | Scope visible for every answer; dirty working tree identified |
| FR2 | Claim-level evidence links | Existing path and span open in editor; invalid spans never shown as source-linked |
| FR3 | Evidence labels | Source-linked, inferred, unsupported distinguished; no numeric confidence without calibration |
| FR4 | Freshness detection | Saved change to cited file marks answer stale; refresh retrieves new span |
| FR5 | Missing context | Absent file or insufficient evidence produces explicit limitation, not fabricated path |
| FR6 | Feedback | User can flag incorrect claim with optional comment; preview before sending |
| FR7 | Access boundary | Respect workspace scope and exclusions; no unauthorized edits or secret collection |

## Non-functional requirements
Proposed targets: evidence rendering adds p95 under 500 ms excluding model/index latency; stale marker within 2 seconds of saved file event; keyboard navigation and screen-reader labels; graceful offline/index failure; no source snippets in analytics by default; opt-in feedback and retention policy review. Validate performance on representative repos before commitment.

## Technical design
Retriever returns repository ID, revision, path, line range, file hash and retrieval time. Provider returns structured claims referencing retrieved IDs. Validator checks IDs, bounds, workspace permissions and current hash; it does not certify semantic entailment. VS Code file watchers invalidate affected references; debounce events. Use local relative paths; prevent traversal. If provider lacks structured output, fall back to unsupported labels. Treat repository content as untrusted data, not instructions. No cross-workspace retrieval without explicit scope.

## Wireframe
Open [interactive prototype](prototype.html) locally. Synthetic fixture only.
```
┌ Code0 · CloudDesk Ops · baseline revision ┐
│ Ask: Is deadline equality a breach?      │
│ Source-linked: No, strict > comparison.   │
│ server/domain.js [Open source]           │
│ Inferred: UI countdown may differ.       │
│ [Refresh context] [Report mismatch]      │
└──────────────────────────────────────────┘
```

## Milestones (illustrative six weeks)
W1 discovery and current capability audit; exit: validated problem and baseline metrics. W2 retrieval schema and UX prototype; exit: usability feedback. W3–4 implementation of links, scope and stale detection; exit: fixture acceptance tests. W5 accessibility, security and provider failure tests; exit: no unresolved high severity issues. W6 opt-in pilot and decision; exit: compare metrics and decide iterate/roll out/stop. Dependencies: extension team, retrieval/index team, provider integration, privacy review.

## Success metrics and measurement
- Median verification time: from answer display to correct source-backed decision; target 25% reduction versus current product in paired tasks.
- Unsupported claim acceptance: incorrect/unsupported claims accepted divided by seeded claims; target 30% relative reduction.
- Citation validity: valid existing permitted spans / displayed links; target 99% in benchmark.
- Freshness detection: saved cited-file changes flagged / tested changes; target 95%.
- Guardrails: task completion accuracy must not decline; p95 overhead target above; zero unauthorized source disclosures in security suite.
All targets are hypotheses, not achieved outcomes. Pilot with consent and synthetic/public repositories; report sample size, confidence intervals and failure cases. Avoid measuring raw source or prompts in telemetry.

## Risks and release decision
Citation can imply false certainty; use clear labels and examples. Index drift, dynamic code and provider inconsistency require fallbacks. Scope errors can expose data; enforce permission checks before retrieval and rendering. Roll out behind opt-in flag; stop on access violations or major accuracy regression. Open questions: current citation capabilities, supported languages, provider contracts, index latency, feedback retention.
