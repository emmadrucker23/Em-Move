# EM-Move v20 — cleaner Home screen

This update removes the inaccurate "WEEK 02" session counter from the Home screen. It keeps all EM-Move v18 functionality, class ratings, live YouTube search, Netlify functions, Supabase sync, and the current local workout history key. No backend credentials are placed in the project.

## Install to the same Netlify site

1. In your existing GitHub EM-Move repository, upload/replace the contents of this ZIP at the **repository root** (`public/`, `netlify/`, `supabase/`, `netlify.toml`, `package.json`, `README.md`). Do not upload the ZIP itself as a single GitHub file.
2. Commit to `main`; Netlify's connected project should deploy automatically. Verify the latest production deploy is Live.
3. In your iPhone's **Safari**, type `https://em-move.netlify.app/` directly into the address bar (not via a link inside Chrome or another app). Tap Share, then Add to Home Screen. Enable **Open as Web App** and Add.
4. Launch the **new** icon directly from the iPhone Home Screen. It should open without Safari/Chrome address bars or tabs.
5. Before deleting an older Home Screen icon, confirm your existing workouts are backed up (More → Data & backup → Export backup) and, if using cloud sync, uploaded to your account. Different Home Screen installations can have separate local storage.

## What was corrected

- Removed the misleading session-based "WEEK 02" display from the Home workout card without changing weekly workout calculations or goals.
- Updated the service-worker cache version to encourage the latest Home screen to load after deploying.


- Explicit Apple iOS standalone display tags and Home Screen name.
- Apple touch icon for the Home Screen.
- Absolute Web App Manifest start URL, scope, and stable app ID.
- Service-worker cache update to avoid serving an old page after deploying.
- Existing workouts, ratings, class search, favorite instructors, and Supabase sync remain unchanged.

**Note:** An installed web app is still web technology, not an App Store native app. Links to external sites (e.g., a YouTube video that blocks embedding) may open the browser by design. If tapping the Home Screen icon itself still opens Safari/Chrome, verify the iOS **Open as Web App** switch was on when the icon was created.
