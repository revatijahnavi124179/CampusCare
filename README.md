# CampusCare — College Complaint Management System

A beginner-friendly full-stack Advanced Web Technology mini project. Students can submit and track campus complaints. Admin demo identity can view submissions and update status.

## Tech stack
- Frontend: React, Vite, CSS, Lucide icons
- Backend: Node.js, Express
- Database: MongoDB Atlas, Mongoose
- Deploy: Vercel (frontend), Render (backend)

## Important demo limitation
The login screen is a demo identity selector, not real authentication. Admin access is based on the email `admin@college.edu` in the UI, and the demo API has no authorization middleware. Do not use real student information or deploy this as a production system without implementing secure authentication, authorization, validation, and protections for admin endpoints.

## Run locally
Requirements: Node.js (LTS) and MongoDB Atlas account.

### 1. Set up MongoDB Atlas
1. Create a cluster in MongoDB Atlas.
2. Create a database user with a password.
3. In Network Access, allow your development IP address (for testing, Atlas's `0.0.0.0/0` allows all IPs; use cautiously).
4. Get your connection string and replace its password and database name as needed.

### 2. Start backend
```bash
cd backend
npm install
# Copy .env.example to .env and fill in MONGODB_URI
npm start
```
The API runs at `http://localhost:5000`. Health endpoint: `http://localhost:5000/api/health`.

### 3. Start frontend
Open a separate terminal:
```bash
cd frontend
npm install
# Copy .env.example to .env (default local API is also used if omitted)
npm run dev
```
Open the Vite URL (typically `http://localhost:5173`). Login with any name/email as student; use `admin@college.edu` as the email to show admin controls.

## GitHub upload
1. Create a new GitHub repository named `College-Complaint-Management`.
2. In VS Code, open the project root folder.
3. Source Control: Initialize Repository, stage changes, commit, then Publish to GitHub (or use Git commands below).

```bash
git init
git add .
git commit -m "Initial CampusCare project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/College-Complaint-Management.git
git push -u origin main
```
Never commit your `.env` file or database credentials.

## Deploy backend on Render
1. Push this repository to GitHub.
2. In Render, create a **Web Service** and connect the repository.
3. Set Root Directory to `backend`.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Add environment variables: `MONGODB_URI` (Atlas connection string), `CLIENT_URL` (your Vercel URL; after frontend deploy), and optionally `PORT` if required (Render supplies it).
7. Deploy and note the service URL, e.g. `https://your-service.onrender.com`.

## Deploy frontend on Vercel
1. Import the GitHub repository into Vercel.
2. Set Root Directory to `frontend`.
3. Framework preset: Vite.
4. Add environment variable `VITE_API_URL` with value `https://YOUR-RENDER-SERVICE.onrender.com/api` (replace with your actual Render URL).
5. Deploy.
6. Set backend Render `CLIENT_URL` to the exact Vercel URL, then redeploy backend if needed.

## API endpoints
- `GET /` — API welcome message
- `GET /api/health` — health check
- `GET /api/complaints?email=...` — student's complaints
- `GET /api/complaints?admin=true` — all complaints (demo admin)
- `POST /api/complaints` — create complaint
- `PATCH /api/complaints/:id` — update status
- `DELETE /api/complaints/:id?email=...` — delete pending student's complaint

## Project folder structure
```text
College-Complaint-Management/
├── frontend/  # React app
├── backend/   # Express API, MongoDB model and routes
├── .gitignore
└── README.md
```
