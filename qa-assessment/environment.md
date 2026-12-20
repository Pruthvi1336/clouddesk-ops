# Environment and setup
Previously observed: Windows laptop, VS Code and CodeZero extension installed. Exact current OS build, VS Code version, extension version, provider/model, organisation, authentication and indexing status: pending verification.

Use a fresh clone (no database credentials needed):
```powershell
git clone https://github.com/Pruthvi1336/clouddesk-ops.git Code0-QA-Fixture
cd Code0-QA-Fixture
git checkout 4cd60a3268d796ada0dd9038c250845b2d5528f5
code .
code --version
code --list-extensions --show-versions | Select-String frigga.code0
git rev-parse HEAD
```
Record Windows version using winver. Open Code0, authenticate, select provider, add checkout to graph and wait for indexing. Capture redacted screenshots. Features vary by installed version; mark unsupported or inaccessible workflows Blocked with reason. Official reference: https://marketplace.visualstudio.com/items?itemName=frigga.code0
