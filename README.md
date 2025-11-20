# Cloud Ask

Simple full-stack Q&A board where people can post questions, answer them, and mark them resolved. The repo contains a Vite + React frontend (`frontend/`) and an Express API (`backend/`). Everything is deployable to a single Vercel project using the included `vercel.json`.

## Prerequisites

- Node.js 18+
- npm (comes with Node)
- A MongoDB Atlas URL (set later in `.env`)

## Local development

```bash
npm install
 cp backend/env.example backend/.env   # fill in MONGODB_URI / MONGODB_DB
npm run dev
```

`npm run dev` runs both the API (port `4000`) and the Vite dev server (port `5173`) with an HTTP proxy so calls to `/api/*` hit the Express app.

### Backend (`backend/`)

- `src/config/db.js`: handles Mongo connection and falls back to an in-memory store when `MONGODB_URI` is missing.
- `src/models/Question.js`: Mongoose schema with embedded answers.
- `src/services/questionService.js`: routes requests to Mongo or the in-memory store.
- `src/routes/questionRoutes.js`: REST routes
  - `GET /api/questions`
  - `POST /api/questions`
  - `POST /api/questions/:id/answers`
  - `POST /api/questions/:id/resolve`
- `src/server.js`: local dev entrypoint.
- `index.js`: Vercel serverless handler.

Set `MONGODB_URI` (and optionally override `MONGODB_DB`, default `cloud-ask`) in `backend/.env` or the Vercel dashboard. The API refuses to start without a working MongoDB connection so every question/answer always persists to the `questions` collection inside that database.

### Frontend (`frontend/`)

- Built with Vite + React 19.
- `VITE_API_URL` env var is optional; defaults to `/api`.
- Components live in `src/components/` and use the REST endpoints above.

## Deployment on Vercel

The provided `vercel.json` config builds both apps:

- `backend/index.js` -> `@vercel/node`
- `frontend/package.json` -> `@vercel/static-build`

Routes in `vercel.json` proxy `/api/*` to the Express handler and serve the built React app for everything else. Set environment variables in the Vercel dashboard (at least `MONGODB_URI` and optionally `CLIENT_URL`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run backend + frontend together |
| `npm run dev:backend` | API only (nodemon) |
| `npm run dev:frontend` | Vite dev server |
| `npm run build` | Build frontend for production |
| `npm run start` | Run Express API (useful for production testing) |

## Next steps

- Add authentication if you want to restrict who can post/resolve.
- Hook up MongoDB Atlas and optionally create indexes for faster lookups.
- Extend the UI with filters or a detail page per question.

