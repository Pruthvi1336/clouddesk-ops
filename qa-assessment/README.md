# Code0 QA Engineering Portfolio
**Candidate:** Pruthviraj Prashant Makone | Software Test Engineer Intern

**Status: test design ready; execution pending.** This portfolio evaluates Code0, not CloudDesk Ops. No confirmed defects or execution evidence are claimed.

Reference repository: https://github.com/Pruthvi1336/clouddesk-ops/tree/4cd60a3268d796ada0dd9038c250845b2d5528f5 (baseline before QA documents).

## Deliverables
- [Environment and setup](environment.md)
- [35 test cases (CSV, Excel compatible)](test-cases.csv)
- [Coverage matrix](coverage.csv)
- [Defect register](defects.csv) and [report template](defect-template.md)
- [Retest register](regression.csv)
- [Five exploration examples](reflection.md)
- [Evidence protocol](evidence/README.md)

## Execution dashboard
35 designed; 0 executed; 0 passed; 0 failed; 35 blocked pending actual extension session. Zero confirmed defects is not evidence of defect-free software.

## Method
Use a clean clone at the baseline, record extension version/provider/model, ask exact prompts, independently inspect source, repeat discrepancies twice in fresh sessions. Judge factual correctness, not wording. Record provider outages separately. Never approve edits during read-only tests. Pass = observed expected behavior; Fail = observed mismatch; Blocked = prerequisite or execution unavailable. Prioritize accuracy and cross-file workflows first. Do not claim fixes without retesting.
