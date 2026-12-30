# EM-Move v22 — resilient YouTube search

A targeted update for the existing EM-Move project. It preserves the black-and-ivory design, workouts, history, Supabase account sync, goals, favorite instructors, and YouTube integration. **No new API key or database migration is required.**

## What was wrong

The previous main class-search handler used an undefined variable (`opts`). That triggered a JavaScript exception before the request to YouTube could be sent. It could look intermittent because other controls (such as channel browsing or the built-in class library) followed different paths.

## Fixes

- Declares and uses search options correctly, so the main Find classes button reaches the existing Netlify search function.
- Keeps local library cards visible during a request or when it fails; shows a clear message and a **Retry search** button.
- Retries transient network/502-504 failures once, with a 22-second per-attempt timeout; never automatically retries daily quota or missing-key errors.
- Cancels a previous active search when a new search starts to prevent stale results overwriting the latest query.
- Caches successfully returned class results locally for up to 30 minutes (maximum 12 recent searches) to reduce repeated YouTube requests and survive brief interruptions. Retrying intentionally bypasses the cache.
- A video of 19–24 minutes can appear in the 20-minute filter rather than requiring an exact metadata duration.
- Instructor channels load through the same timeout/retry safeguards; previously saved results can be shown if loading a favorite instructor's channel fails.
- Prevents simultaneous duplicate API requests when favoriting a channel and immediately browsing it.
- Prevents a failed background favorite-instructor refresh from getting permanently stuck; uses a 10-minute cooldown before trying that channel again.
- Refreshes the service-worker cache version to reduce stale offline pages after deploying.

## Safe preview deployment

1. **Keep your exported backup** in iCloud Drive.
2. Open your existing GitHub repository and select the **`preview` branch** in the branch selector. Confirm the branch selector says `preview` before changing files.
3. Unzip this package and upload the **contents** to the root of that `preview` branch, replacing matching files and keeping `public/`, `netlify/`, and `supabase/` folders.
4. Commit the files to `preview`. Netlify can deploy it at `https://preview--em-move.netlify.app` **if branch deploys are enabled**. If that address isn't available, enable branch deploys in your existing Netlify project. Don't create a second main website.
5. Test searching for `20 minute Pilates` and `Move With Nicole`. Add a favorite instructor and tap their name to browse classes. Test retry behavior by temporarily turning off Wi-Fi and cellular data, then restoring connection and tapping Retry.
6. **Do not sign in to your real Supabase account in a preview version**, because its configuration may point to the same production database and could sync test changes into your real account.
7. Once confirmed working, merge the `preview` branch into `main` on GitHub (or upload the same files to `main`). Netlify will deploy your existing `em-move.netlify.app` production site.

**iPhone update:** Close and reopen the installed app after the production deploy. If it still shows the previous interface, open the site in Safari to compare; avoid deleting app data or reinstalling until backed up and sync confirmed.

## Verification

The app was exercised in a phone-sized browser with **simulated** Netlify API responses: regular search, instructor lookup/favorite, failed requests, retry, and cache reuse. No JavaScript page errors were observed in those tests. The live Netlify video-search endpoint independently returned YouTube results during the check. An actual iPhone Home Screen deployment was not modified or tested remotely.
