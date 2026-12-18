# Kritika Rai — Full Stack Developer Portfolio

Creative, responsive portfolio for Kritika Rai, built with React + Vite and a Node.js + Express backend.

## Included
- Creative gradient UI, responsive layout, animated hero and project cards
- About, skills, featured projects, and contact sections
- CivicLens featured with its live deployment link
- LinkedIn and GitHub profile links
- Contact form connected to an Express REST API
- No resume/CV section
- **No MongoDB or any database required**

## Requirements
- Node.js 18+
- npm

## Run locally

### 1. Start backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` (default values work for local development).
```bash
npm run dev
```
Backend: http://localhost:5000
Health check: http://localhost:5000/api/health

### 2. Start frontend in a second terminal
```bash
cd client
npm install
```
Copy `.env.example` to `.env` (default URL works locally).
```bash
npm run dev
```
Open the Vite URL, normally http://localhost:5173.

## Personal details to update
Open `client/src/config.js`:
- Replace `ADD_YOUR_EMAIL_HERE` with your actual public email.
- LinkedIn and GitHub are already set to the profile URLs supplied.
- CivicLens live deployment is already set.
- CivicLens source link currently opens your GitHub repositories page because a specific repository URL has not been supplied. Replace it with the exact repository URL when available.

## Contact form behavior
The form sends data to `POST /api/contact`. The Express backend validates and receives it, then prints it in the backend terminal/server logs. Since there is no database and no email service configured, messages are **not permanently saved and are not emailed**. This keeps the project database-free.

## Deploy
- Frontend: Vercel, Root Directory `client`.
- Backend: Render, Root Directory `server`, Build Command `npm install`, Start Command `npm start`.
- Set `VITE_API_URL` on Vercel to `https://YOUR-BACKEND.onrender.com/api`.
- Set `CLIENT_ORIGIN` on Render to your deployed frontend origin, e.g. `https://YOUR-SITE.vercel.app`.
- Set `NODE_ENV=production` on Render.
