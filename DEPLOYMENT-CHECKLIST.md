# Deployment checklist

- [ ] Atlas cluster created, DB user created, IP/network access configured
- [ ] `.env` created in backend from `.env.example` with connection URI
- [ ] Backend runs locally and `/api/health` responds
- [ ] Frontend runs locally and API works
- [ ] GitHub repository created and project pushed (no `.env` uploaded)
- [ ] Render service deployed with `backend` root, `npm install`, `npm start`
- [ ] Render environment variable `MONGODB_URI` set
- [ ] Vercel project deployed with `frontend` root
- [ ] Vercel environment variable `VITE_API_URL` points to Render `/api`
- [ ] Render `CLIENT_URL` updated to the Vercel site URL
- [ ] Tested student submit/view/delete pending complaint and admin status changes

> The included login is only a demo identity switch. Add real authentication and API authorization before using this system with sensitive information.
