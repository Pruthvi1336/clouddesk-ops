# Opportunity backlog
Scoring: impact (1–5) × feasibility (1–5); estimates, not measured evidence. Impact considers frequency and cost of error; feasibility considers dependencies and engineering effort. Ties favor trust and foundational dependencies. All are candidate enhancements; check existing product overlap.

| Rank | Opportunity | Developer problem / proposed outcome | Impact | Feasibility | Score |
|---|---|---|---:|---:|---:|
| 1 | Evidence-backed answers | Unverified AI claims → claim-linked source snippets and evidence status | 5 | 4 | 20 |
| 2 | Context freshness indicator | Saved edits may invalidate earlier answers → visible revision and refresh | 5 | 4 | 20 |
| 3 | Guided onboarding | New developers do not know where to start → role-specific exploration checklist | 4 | 4 | 16 |
| 4 | Change impact preview | Hidden dependencies cause missed changes → candidate affected symbols and tests | 5 | 3 | 15 |
| 5 | Context scope selector | Wrong repository or branch causes confusion → explicit scope | 4 | 4 | 16 |
| 6 | Answer comparison | Repeated answers differ → compare factual claims and sources | 3 | 4 | 12 |
| 7 | Test discovery | Developers miss relevant tests → source-linked test suggestions | 4 | 3 | 12 |
| 8 | Index health diagnostics | Unclear indexing failures waste time → progress, excluded files, recovery | 4 | 3 | 12 |
| 9 | Dependency filters | Dense graphs overwhelm → filter by edge type and depth | 3 | 4 | 12 |
| 10 | Shareable investigation notes | Knowledge disappears in chat → export redacted evidence and decisions | 3 | 4 | 12 |
| 11 | Sensitive path controls | Private source or secrets may enter context → exclusions and review | 5 | 2 | 10 |
| 12 | Large-repo scoped indexing | Full indexing may be slow → incremental module-first exploration | 4 | 2 | 8 |

Selection: evidence-backed answers incorporates freshness and scope as enabling controls; onboarding offers broad adoption value; impact preview is selected despite lower feasibility because of high consequence of missed dependencies. Rank is strategic order, not strict numeric sort. Validate via interviews and baseline task studies; re-score with engineering estimates.
