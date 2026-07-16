# Course Enrollment System — React Frontend

A React (Vite) frontend for the Malla Reddy University Course Enrollment
System, built to talk to the Spring Boot + MySQL backend from the earlier
project. Same formal navy/oxblood/gold theme, same API contract — just
built as React components with routing and state instead of plain JS.

## 1. Prerequisites

- Node.js 18+ and npm
- The Spring Boot backend already running on `http://localhost:8080`
  (see the backend project's own README for DB setup)

## 2. Install dependencies

```bash
cd course-enrollment-react
npm install
```

## 3. Run in development

```bash
npm run dev
```

Open **http://localhost:5173**. The dev server proxies every `/api/...`
request to `http://localhost:8080` (configured in `vite.config.js`), so
the browser only ever talks to `localhost:5173` — no CORS setup needed
as long as the Spring Boot app is running on port 8080.

```
React app (localhost:5173) --fetch("/api/...")--> Vite proxy --> Spring Boot (localhost:8080)
```

## 4. Connecting to the backend for production

You have two options once you're ready to ship this for real, not just
`npm run dev`:

### Option A — build it into the Spring Boot app (recommended)

```bash
npm run build
```

This creates a `dist/` folder. Copy everything inside `dist/` into the
Spring Boot project's `src/main/resources/static/` folder (replacing
what's there). Now `mvn spring-boot:run` serves the React app and the
API from the same origin (`localhost:8080`) — same idea as the plain
HTML frontend, just built from React.

### Option B — deploy the React app separately

If you host the React build somewhere else (Netlify, Vercel, another
server), open `src/api.js` and change:

```js
const API_BASE = "/api";
```

to the full backend URL, e.g.:

```js
const API_BASE = "https://your-backend-domain.com/api";
```

Then make sure `AppConfig.java` in the backend allows that origin in
its CORS config (it currently allows `*`, which is fine for a college
project demo but should be tightened to your real frontend URL for
production).

## 5. Project structure

```
course-enrollment-react/
├── package.json
├── vite.config.js          # dev proxy to the Spring Boot backend
├── index.html               # Vite entry point
└── src/
    ├── main.jsx              # React root + router
    ├── App.jsx                # routes + login state
    ├── api.js                 # fetch() wrapper + localStorage session
    ├── components/
    │   └── Masthead.jsx        # shared header with crest logo
    ├── pages/
    │   ├── Login.jsx            # login / signup tabs
    │   └── Dashboard.jsx        # subject browsing, enrollment, credits ledger
    └── styles/index.css        # formal university theme
```

## 6. How auth/session works

There's no JWT/session token here — same as the plain JS version, login
just stores the student record (returned by `/api/auth/login`) in
`localStorage` and `App.jsx` reads it on load to decide whether to show
the dashboard or the login screen. Good enough for a college project
demo; flag it if your evaluators expect real token-based auth.
