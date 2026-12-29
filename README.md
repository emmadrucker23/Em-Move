# EM-Move Version 21 — instructor favorites fix

Use this update for the **existing** `em-move.netlify.app` project. This is a full GitHub/Netlify project, **not** a static Netlify Drop upload. It keeps your existing YouTube API key and optional Supabase syncing. It keeps the previous local-storage key `minute-mat-v1` and database schema.

## What was fixed

Previously, typing an instructor name and pressing Add merely saved the text; it did not find their actual YouTube channel or provide their classes. Favorite suggestions were mostly limited to the short built-in class library. Version 21 addresses both issues:

- **Find an instructor:** Classes → Find a YouTube instructor → type the instructor's name → Find → choose the correct YouTube channel with **Favorite channel**. This uses the existing server-side YouTube API, not an invented list.
- **Browse a favorite:** Tap the saved instructor's name to display that channel's home-friendly videos directly in EM-Move.
- **Favorite a class creator:** Use the star on a newly discovered video to save that creator's channel.
- **Recommended classes:** The app prioritizes favorited instructors, and caches a limited number of their channel's workouts locally for daily suggestions. It refreshes up to two channels per day on a given device to limit YouTube API quota usage; you can always browse any saved instructor manually.
- **Legacy favorites:** Previously saved text-only favorite names are kept. Tap one to find and connect the correct channel once.
- **Phone app updates:** The app CSS/JS cache query versions and service worker cache were incremented to help iPhone Home Screen installations receive the changes.

## Deploy to the existing app

1. **First back up your workouts:** Open current EM-Move → More → Data & backup → Export backup. Ensure you are syncing to your Supabase account if you've enabled it.
2. Download and unzip this ZIP.
3. Open the existing private GitHub repository `emmadrucker23/Em-Move`.
4. Upload/replace the ZIP contents **at the repository root** (folders `public/`, `netlify/`, `supabase/` plus `netlify.toml`, `package.json`, `README.md`). Commit to `main`.
5. In Netlify → existing **em-move** project → Deploys, confirm the GitHub commit shows **Live**. Do not create a new site or upload the ZIP in Netlify Drop.
6. Open `https://em-move.netlify.app/` in Safari and test Classes. If your Home Screen version is still old, close/reopen it and check Safari first. Do **not** delete the old installed app until your workout history is backed up and your account is synced.

## Required services

- Existing `YOUTUBE_API_KEY` in Netlify Functions environment is used for channel lookup and videos. No new key needed.
- Supabase `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, account login, workouts, ratings, and backups are otherwise unchanged.
- YouTube search requests consume YouTube Data API quota; frequent searches or channel refreshes may reach the project's daily limit.
- YouTube videos that disallow embedding may require watching on YouTube; EM-Move normally plays embeddable videos inside the app.

## Tests performed

- Browser interaction tests (simulated YouTube responses) for instructor lookup, channel selection, in-app channel browsing, recommendations, save/reopen, and removal.
- Server function tests (simulated YouTube API responses) for channel discovery, channel-specific videos, and regular workout search.
- Live YouTube API could not be exercised without access to your private key; test with your already configured Netlify site after deployment.
