# Job Tracker

Students and job seekers apply to many companies and lose track of statuses and deadlines. Job Tracker keeps them in one place.

## Features
- Add, edit and delete applications
- Track status: Applied, Assessment, Interview, Offer, Rejected
- Deadlines and notes
- Search by company or role, filter by status, count per status
- Validation on client and server, readable error messages

## Technologies
MongoDB, Mongoose, Express 5, React 18, Vite, Node.js (18+), node:test

## Architecture
React (client) -> /api (Vite proxy) -> routes -> controllers -> Mongoose model -> MongoDB

## API
| Method | Path | Purpose |
|---|---|---|
| GET | /api/applications?search=&status= | List |
| GET | /api/applications/stats | Count per status |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
Needs Node.js 18+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env    # set MONGODB_URI
    npm run dev

In a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Testing
`npm test` in `server` checks validation, malformed input, invalid ids and unknown routes. It does not need a database.

Manual database checklist (tick after you run it):
- [ ] Create, then refresh: the record is still there
- [ ] Edit and delete
- [ ] Search, filter and counts
- [ ] Stop the API: the page shows an error

## Known limitations
- No login: everyone sees the same data
- No pagination
- Automated tests do not cover database reads and writes or the React UI

## Screenshots
TODO: add screenshots of the list, the form and a validation error.

## AI development experience (Code0)
TODO: fill in from your own Code0 sessions.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| 1. | | | |
| 2. | | | |
| 3. | | | |
