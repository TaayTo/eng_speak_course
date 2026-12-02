# English Speaking Tracker

A mobile-first study tracker for the AJ Classes spoken-English course. Students track Reading, Listening and Conversation practice, log study time, and mark class attendance. It works offline and is built to be packaged as an Android APK.

## Features

- **Today:** today's progress as one line split by material (R.M · L.M · C.P.M), a ring for each material, and per-material timers.
- **Reader:** Level 1 reading stories built into the app. Read a story, tap *I've read it once*, and repeat 10 times to finish the day.
- **Listening:** Level 1 YouTube videos play inside the app with play/pause, ±5s, repeat-last-part, speed 0.5×–2× (remembered) and auto-pause. Each day is 10 rounds: 4 Listening, 4 Imitation, 2 Shadowing.
- **Share:** finishing a day offers to share that day's picture (app/share/) and the app link on WhatsApp status.
- **Tracker:** Level → Reading / Listening / Conversation → Day 01–10 → items 01–10, the same layout as the paper tracker sheet. Levels 2–5 stay locked until the previous level is complete and its programme has been added.
- **Attendance:** monthly calendar (present / absent / studied) plus a yearly overview.
- **Guide:** a time calculator (days = 100 hrs ÷ daily time) and study tips.
- **Profile:** a progress dashboard with stats, a study-history line chart, level progress, a profile photo and a System / Light / Dark switch.
- **Locked daily time:** chosen once at setup. Changing it needs a full reset.
- **Accounts:** students sign in with Batch No. + Roll No. Each account keeps its own progress on the device, and several students can share one phone. A recovery email brings a removed account back, and progress is kept in both localStorage and IndexedDB so it survives if one is cleared.
- **Online backup (Supabase):** progress is copied to the cloud. A student can restore it on any phone or browser with their recovery email. Signing in with a Batch + Roll that already has saved progress asks for that email.
- **Offline first:** the app keeps working without internet (localStorage + IndexedDB) and syncs when back online. JSON backup and restore are still there.

## Course model

5 levels × 10 days = 50 days at 2 hrs/day = **100 hrs**.
Daily split: Reading 20 min · Listening 80 min · Conversation 20 min (1 : 4 : 1).

## Tech stack

Plain HTML, CSS and vanilla JavaScript. There are no frameworks and no build step.
A service worker and web manifest make it an installable PWA.
Capacitor is planned for the Android APK.

```
app/
  index.html     app shell
  style.css      design tokens (brand #A7F542, buttons #F7AF2F), light + dark
  config.js      Supabase URL + publishable key (edit here)
  app.js         all logic and views
  content.js     course content (Level 1 reading stories)
  sw.js          offline cache
  manifest.json  PWA manifest
  icon.svg       app icon
```

## Run locally

```bash
python -m http.server 3010 --directory app
```

Then open http://localhost:3010.

## Adding a new level

1. Add the level's content to `app/content.js`.
2. Raise `LEVELS_AVAILABLE` in `app/app.js`.

The level unlocks for students who have finished the previous level.

Supabase setup: see [SUPABASE_SETUP.md](SUPABASE_SETUP.md).
