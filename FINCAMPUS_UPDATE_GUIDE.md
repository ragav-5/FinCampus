# FinCampus update package

This update builds on the uploaded React + Spring Boot + MySQL project.

## Changes included

- Leaderboard remains connected to the existing MySQL-backed `/api/leaderboard` endpoint.
- My Profile now supports editing the student's full name and college through `PUT /api/students/{studentId}/profile`.
- Settings persist notification and compact-layout preferences in browser local storage. If notifications are enabled, the browser can request permission and show a notification when a lesson or quiz is completed.
- Help & Support now saves support requests in MySQL and shows the student's submitted request history.
- Learning streaks are stored in MySQL (`student_activities`) instead of relying only on browser local storage.
- Existing lesson progress, quiz history, and investment transactions continue using the existing MySQL services.
- Added responsive and accessibility-focused CSS refinements.
- Frontend API base URL can be configured with `VITE_API_BASE_URL` for deployment.
- Backend database URL, username, password, port, and allowed frontend origins can be configured with environment variables.

## Important database note

The backend uses `spring.jpa.hibernate.ddl-auto=update`. When the updated backend starts, Hibernate should create the new `student_activities` and `support_tickets` tables automatically. Back up your `fincampus` database before running the updated project.

## Run locally

### Backend
1. Open the `backend` folder in IntelliJ.
2. Check `backend/src/main/resources/application.properties` and confirm your own MySQL URL, username, and password are correct.
3. Run `BackendApplication.java`.
4. Confirm the backend starts on `http://localhost:8080`.

### Frontend
1. Open a terminal in the `frontend` folder.
2. Run `npm install` if dependencies are not installed.
3. Run `npm run dev`.
4. Open `http://localhost:5173`.

### Production build
From the `frontend` folder:
```powershell
npm run build
```
The generated static site is placed in `frontend/dist`.

## Deployment configuration

Set `VITE_API_BASE_URL` to the public backend API base URL when building the frontend, for example:
`https://your-backend-domain.example/api`

Set these backend environment variables in your hosting provider:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `PORT` (optional; defaults to 8080)
- `CORS_ALLOWED_ORIGINS` (frontend origin, e.g. `https://your-frontend-domain.example`)

A live deployment still requires you to choose hosting providers, provision a reachable MySQL database, configure CORS for the deployed frontend domain, and add your own deployment credentials. Those steps cannot be completed from this ZIP alone.

## Verification performed in this workspace

- `App.jsx` passed a JSX/JavaScript syntax transpilation check.
- A full Vite production build and Maven test run could not be completed here because package/dependency downloads were unavailable in this environment. Please run the commands above on your development PC, where your project dependencies are available.
