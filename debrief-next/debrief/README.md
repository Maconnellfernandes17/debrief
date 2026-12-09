# Debrief

A personal voice-based sports coaching app (football, badminton, volleyball, gym) as **one Next.js application**:
the screens, the API and the database access all live in this one project and deploy as one thing.

- **Hosting:** Vercel
- **Database:** Neon (Postgres)
- **AI coach:** Anthropic API (optional, add the key whenever you like)
- **Sign-in:** email and password, stored in your own database

## Deploy in four steps

1. **GitHub.** Create an empty repository, then in this folder:
   ```bash
   git init && git add . && git commit -m "Debrief"
   git branch -M main
   git remote add origin https://github.com/<you>/debrief.git
   git push -u origin main
   ```
2. **Neon.** Create a project at neon.tech. In *Connection details* turn on **Pooled connection** and copy the string that starts with `postgres://`.
3. **Vercel.** *Add New → Project*, import the GitHub repository, and add these environment variables before deploying:

   | Name | Value |
   |---|---|
   | `DATABASE_URL` | the Neon connection string |
   | `AUTH_SECRET` | a long random string (`openssl rand -base64 32`) |
   | `INVITE_CODE` | optional. If set, people need this code to create an account |
   | `ANTHROPIC_API_KEY` | optional. Add it later to switch the AI features on |

4. **Deploy.** Open the Vercel address, choose *Create account*, and you're in. The database tables are created automatically on first use.

### Adding the Anthropic key later
Vercel → your project → *Settings → Environment Variables* → add `ANTHROPIC_API_KEY` → *Deployments → Redeploy*.
Until then the app works fully without AI: the coach's questions, drills, reports, scouting, video review and photo-to-athlete are hidden or use built-in questions.
`AI_DAILY_LIMIT` (default 150 requests per person per day) caps your bill.

### Moving your data from the Claude version
In the Claude version open *Settings → Download backup*. In this app open *Settings → Restore backup* and choose that file.

### Install on your phone
Open the site in Safari (iPhone) or Chrome (Android) → *Share / menu → Add to Home Screen*. After the first online visit the app also opens without a connection, and logs made offline sync when you reconnect.

## Run it on your computer
```bash
npm install
cp .env.example .env.local      # set DATABASE_URL=pglite://.pglite and AUTH_SECRET=anything-long-enough
npm run dev                     # http://localhost:3000
```
`pglite://` runs a Postgres inside the app, so you don't need Neon for local work.

## How it fits together
```
src/app/login            sign-in and create-account page
src/app/app/route.ts     serves the Debrief screens (needs a signed-in session)
src/app/api/auth/*       register, login, logout, me, delete account
src/app/api/items/*      your sessions, notes, rewards, profiles (one row each, private per user)
src/app/api/board        leaderboard: names and session counts, only for profiles you opt in
src/app/api/ai/*         the AI coach, calling Anthropic from the server so the key never reaches the browser
src/lib                  database (Neon), sessions, request helpers
public/legacy            the Debrief screens (debrief.js, debrief.css), the browser runtime (shim.js), 3D library
public/sw.js             lets the app open offline
```

## Good to know
- The screens are the original single-page app, moved across unchanged and wired to this backend. They can be converted into React components one screen at a time.
- Voice input and read-aloud use the browser's own speech features (Chrome and Safari). Voice input needs a connection.
- Passwords are hashed (bcrypt). After 8 wrong attempts an account locks for 15 minutes.
- Deleting your account (Settings) removes every row you own.
