## Clarity Classroom Feedback

This repo now ships both the static UI (`index.html`) and an Express backend that can persist lesson summaries, student doubts, and serve analytics snapshots that match the UI mocks.

### Install & Run

```bash
npm install
npm run start        # starts the API at http://localhost:4000
```

Use `npm run dev` for automatic restarts (Node 18+).

### API Overview

| Method | Route             | Description                               |
| ------ | ----------------- | ----------------------------------------- |
| GET    | `/health`         | Simple heartbeat                          |
| GET    | `/api/summaries`  | List existing lesson summaries            |
| POST   | `/api/summaries`  | Create a summary (topicTitle, description)|
| GET    | `/api/doubts`     | List submitted doubts                     |
| POST   | `/api/doubts`     | Submit a doubt (studentName, topic, problem) and receive a lightweight AI helper payload |
| GET    | `/api/analytics`  | Understanding stats, top topics, recent problems |

All POST routes accept JSON bodies. Responses follow `{ data: ... }` envelopes plus `message` where useful.

### Wiring up the Frontend

* Serve `index.html` statically (e.g., via `Live Server`) or host separately.
* Connect the Teacher “Submit Summary” form to `POST /api/summaries`.
* Connect the Student “Submit Doubt” form to `POST /api/doubts` and render the returned `aiSupport`.
* Fetch `/api/analytics` to keep the dashboard widgets in sync.

Because this backend is in-memory, restart the server if you want to reset the seed data. For persistence, swap the arrays in `server.js` with a database integration.***

