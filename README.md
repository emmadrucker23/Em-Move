# EM-Move · In-app YouTube class discovery (Version 17)

This is the full-stack version of EM-Move. It retains the existing design, local workout data key (`minute-mat-v1`), daily workout picker, back & posture workouts, check-ins, and favorite instructors.

## What's new

- **Find classes** searches inside EM-Move. Results appear as video cards with thumbnails, titles, instructors, approximate durations, popularity, and favorite controls.
- **Watch class** opens a YouTube player in EM-Move. If YouTube doesn't allow a specific video to embed, **Open on YouTube** in the player is the fallback.
- Favorite instructors are boosted in recommendations and search ranking.
- Results favor at-home workouts compatible with a mat, 5–20 lb dumbbells, resistance bands, or bodyweight.
- Search gracefully falls back to the built-in library when the live search service isn't configured, the quota is exhausted, or the device is offline.

## IMPORTANT: Live search needs a Netlify Function and a YouTube API key

The previous drag-and-drop upload was a *static website*. Live search needs the server-side `netlify/functions/search-classes.mjs` included here. **Dragging just the `public/` folder or the static ZIP to the existing site's manual Deploys drop area won't deploy the function.** Netlify's manual deploys don't run a build command; instead use a repository-connected build or the Netlify CLI with `--functions`.

### Option A: Connect a GitHub repository to your existing Netlify site (recommended)

1. Export a workout backup from **EM-Move → More → Data & backup** as a precaution.
2. Create a private GitHub repository for EM-Move. Unzip the **full project** and upload the *contents* of its root: `public/`, `netlify/`, `netlify.toml`, `package.json`, and `README.md`.
3. On Netlify, open the **existing** `em-move` site. In its deployment/build settings, link the new GitHub repository for continuous deployment. Confirm the production URL stays `https://em-move.netlify.app`.
4. With the `[build]` configuration in `netlify.toml`, Netlify publishes `public/` and deploys the function in `netlify/functions/`.
5. In [Google Cloud Console](https://console.cloud.google.com/apis/library/youtube.googleapis.com), enable **YouTube Data API v3** for a project and create an API key under [Credentials](https://console.cloud.google.com/apis/credentials). Limit the key to the YouTube Data API. **Don't put it into the website code.**
6. In your existing Netlify site's **Project configuration → Environment variables**, add `YOUTUBE_API_KEY` as a secret, with scope including **Functions**. Then redeploy the site.
7. Test `https://em-move.netlify.app/.netlify/functions/search-classes?q=20%20minute%20pilates`. It should return JSON containing a `videos` array (not `not_configured` or a 404).
8. Open EM-Move's **Classes** tab, type `20 minute Pilates no jumping`, and press **Find classes**. Newly discovered video cards should appear inside the app.

### Option B: Netlify CLI (for an existing static site)

Install Node.js and use Terminal from this unzipped project folder:

```bash
npx netlify-cli login
npx netlify-cli link
npx netlify-cli deploy --prod --dir=public --functions=netlify/functions
```

When prompted by `netlify link`, select the **existing em-move** project, not a new site. Set `YOUTUBE_API_KEY` in the Netlify dashboard as above and redeploy. See [Netlify's CLI documentation](https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/).

### How this works

- The browser calls `/.netlify/functions/search-classes?q=...` on **your own Netlify site**. The server securely queries the YouTube Data API. No API key is written into the website files.
- It retrieves real YouTube video metadata and filters/ranks results by workout relevance, duration, equipment, and popularity. The app boosts favorite instructors when displaying them. The search is not yet an OpenAI-powered recommendation engine (no OpenAI API key required).
- YouTube's official quota and Netlify usage limits apply. External APIs may have costs or restrictions depending on project configuration; monitor usage. The API is on a publicly accessible endpoint, so restrict who accesses the app before opening it to lots of users.
- Workout history and favorites still live locally on each phone or laptop. This release does **not** add cloud syncing. Your saved data should remain on the same domain + browser installation, but back it up before changing deployments.

## Files

- `public/` — mobile/desktop web app (HTML, CSS, JS, manifest, icons, service worker)
- `netlify/functions/search-classes.mjs` — YouTube search service
- `netlify.toml` — publish and functions configuration
- `package.json` — minimal build command

If live search isn't configured, the Classes tab still searches the built-in library **inside the app**; it won't open an external YouTube search page.
YouTube search configuration updated.
