# CloudDesk Ops
A MERN incident register for small IT teams. Prioritize service disruptions, track status transitions and monitor configurable-by-code resolution targets. This is a prototype, not a production monitoring service.

## Features
- Incident creation, editing, deletion, search and status filtering
- Priority-ordered queue, active/critical/overdue/resolved metrics
- Resolution targets: critical 30 min, high 2h, medium 8h, low 24h
- Status transition history, persistent MongoDB records, validation and API errors

## Architecture
React + Vite → HTTP JSON → Express → Mongoose → MongoDB. `server/domain.js` contains pure validation and target logic; `server/index.js` contains persistence and HTTP handlers; `client/src` contains the UI. No external monitoring is performed.

## Setup (Windows PowerShell)
Install Node.js (22 LTS recommended), Git and MongoDB locally or create an Atlas cluster. Open this directory in VS Code. In terminal 1:
```powershell
cd server
npm install
Copy-Item .env.example .env
```
Edit .env and replace MONGODB_URI with your actual connection string (Atlas users must allow their current IP and URL-encode special password characters). Never commit .env.
```powershell
npm test
npm run dev
```
In terminal 2, from the project root:
```powershell
cd client
npm install
npm run dev
```
Open http://localhost:5173. If using a different frontend origin, update CLIENT_ORIGIN in server/.env. For a different API address, set VITE_API_URL in client/.env.local. npm run build in client creates a production bundle.

## API
| Method | Path | Result |
|---|---|---|
| GET | /api/health | DB connectivity |
| GET | /api/incidents | Up to 500 recent records |
| POST | /api/incidents | Create (201) |
| PUT | /api/incidents/:id | Replace editable fields (200) |
| DELETE | /api/incidents/:id | Delete (204) |
Invalid fields/IDs return 400; missing records return 404.

## Testing and demonstration
Run npm test in server. Nine pure-domain tests passed in the preparation environment. Database/API/browser integration is not yet verified; local Atlas authentication failed. No live demo is currently supplied.

## AI development experience
The initial scaffold was prepared with ChatGPT assistance. Required Code0 usage has not yet been performed or verified. See docs/code0-log.md for proposed activities and record actual results before claiming completion.

## Known limitations
Single shared workspace, no authentication or authorization; do not expose the API publicly with real data. No automated alerting, pagination, concurrent edit protection or immutable audit trail. Targets are illustrative and recalculate when priority changes. Reopening retains the original creation time. UI shows a rounded countdown. Automated tests cover pure logic, not the full application. Dependencies and production build require local verification.
