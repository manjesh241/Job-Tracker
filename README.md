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

![Application list](screenshots/list.png)
![Deadline sorting](screenshots/sort.png)
![Validation error](screenshots/form-error.png)
![Code0 plan](screenshots/code0.png)

## AI development experience (Code0)

I used Code0 (with OpenRouter, Auto free model) inside VS Code. I used it to understand the code and to plan and make a feature change. I read its plan before approving it and tested its changes myself.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| 1. Understanding the create flow | Traced a new application from the form to MongoDB across the client and server files | Read each file myself. It left out the client-side check in the form and `express.json()`, and described the error handler as doing validation when the Mongoose schema does it | Clear picture of the request flow |
| 2. Deadline sorting (plan) | Wrote a plan to sort by deadline and add a dropdown | Spotted that the plan assumed MongoDB puts empty deadlines last; it puts them first. I asked for a fix and it changed to an aggregation with a "no deadline" flag | Applications without a deadline appear last |
| 3. Deadline sorting (build and testing) | Made the server and React changes on a separate branch | In the browser I found the "Newest" option had been marked `disabled`, so users couldn't switch back. I removed that and retested with and without deadlines and with filters | Sorting works both ways |
