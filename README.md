# MeetupVerse

**Scan. Connect. Play. Discover.** A mobile-first, gamified networking platform for technology meetups.

## What is included

- React + Vite attendee application
- Express REST API and Socket.IO real-time server
- Signup/login, attendee profiles, event join, AI-assisted match suggestions, pair challenges, handshake verification, hints, submissions, leaderboard, proof review, and admin event controls
- Persistent JSON data store for a single-server deployment (data is saved under `DATA_DIR`)
- Render deployment blueprint for the API and Vercel-ready static frontend

> Persistence note: the original project used an in-memory Map store despite describing MongoDB in its README. This version persists data to a JSON file. It is suitable for local development and a single Render instance with a persistent disk. It is not a horizontally-scalable multi-instance database. For a larger production rollout, migrate the store to MongoDB and use a shared Socket.IO adapter.

## Run locally

Requirements: Node.js 20+ and npm.

### 1. Start the API

```bash
cd server
cp .env.example .env
```

Set a private `JWT_SECRET` and `SEED_ADMIN_PASSWORD` in `server/.env`, then:

```bash
npm install
npm run dev
```

API health check: <http://localhost:5000/api/health>

### 2. Start the frontend

In another terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open <http://localhost:5173>.

The Vite development server proxies `/api` and `/socket.io` to the local API. Set `VITE_USE_MOCKS=false` for API-backed mode.

## Demo accounts

The seeded local demo accounts are:

- Admin: `admin@meetupverse.io` / the value of `SEED_ADMIN_PASSWORD` (defaults to `admin1234` only for local demo use)
- Attendee: `jamie.parker@techverse.io` / `password123`

Change the admin password before exposing the app publicly. Seeded demo accounts are for testing only; remove or change them before a public event.

## Deploy online

### API on Render

1. Push this repository to a Git provider.
2. In Render, create a Blueprint from the repository and select `render.yaml`.
3. Set `SEED_ADMIN_PASSWORD` to a strong unique password.
4. After the frontend is deployed, set `CLIENT_URL` to the exact frontend origin (for example `https://your-app.vercel.app`).
5. Wait for the API health check at `/api/health` to pass.

The blueprint provisions a persistent disk mounted at `/var/data`. Keep one API instance when using the JSON store; do not scale horizontally.

### Frontend on Vercel

1. Import the same repository into Vercel.
2. Set the project Root Directory to `client`.
3. Set Build Command to `npm run build` and Output Directory to `dist`.
4. Add these build environment variables:
   - `VITE_API_URL` = your Render API URL plus `/api` (for example `https://meetupverse-api.onrender.com/api`)
   - `VITE_SOCKET_URL` = your Render API origin (for example `https://meetupverse-api.onrender.com`)
   - `VITE_USE_MOCKS` = `false`
5. Deploy, then update the Render `CLIENT_URL` environment variable with the Vercel origin.

Redeploy the frontend after changing Vercel build environment variables.

## Environment variables

### API

| Variable | Purpose |
|---|---|
| `PORT` | API port; Render supplies this automatically |
| `NODE_ENV` | Set to `production` when deployed |
| `JWT_SECRET` | Private signing secret; required in production |
| `CLIENT_URL` | Allowed frontend origin(s), comma-separated |
| `DATA_DIR` | Directory for persistent JSON data |
| `SEED_ADMIN_PASSWORD` | Initial seeded admin password |
| `GEMINI_API_KEY` | Optional Gemini key; heuristic matching works without it |

### Frontend

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | API base URL including `/api` |
| `VITE_SOCKET_URL` | API origin used by Socket.IO |
| `VITE_USE_MOCKS` | Keep `false` for the real API |

## Important production checklist

- Replace/remove seeded demo users and event data.
- Use a unique strong `JWT_SECRET` and admin password; never commit `.env` files.
- Configure exact CORS origin(s), HTTPS, backups, and monitoring.
- The JSON store is single-instance only. Use MongoDB with indexes/unique constraints and a shared Socket.IO adapter before running multiple API instances or handling significant production traffic.
- Add rate limiting, email verification/password reset, privacy/consent controls, and a secure image upload provider before a public launch.

## Project structure

```text
client/   React + Vite application
server/   Express + Socket.IO API
render.yaml   Render API deployment blueprint
```
