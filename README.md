# Harsha R J – Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Edit content
Everything (name, links, skills, projects, achievements) lives in `src/data/content.js`.
Profile photo: put it in `public/` and set `image: "/profile.jpg"`.

## Deploy on Vercel
1. Push to GitHub: `git init && git add . && git commit -m "portfolio" && git remote add origin <repo-url> && git push -u origin main`
2. vercel.com → Add New Project → import the repo (Framework: Vite, build `npm run build`, output `dist` – auto-detected) → Deploy.
