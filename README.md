# EM-Move v18 — ratings + optional cloud sync

This is an update for the **existing** `em-move.netlify.app` project. It preserves the black-and-ivory interface, real YouTube class search, favorites, daily time picker, home workouts, and local workout history. **Keep the existing Netlify project and same website address.** Do not upload only the `public` folder if you want the Netlify functions.

## New in this release

- **Rate a class after logging it**: choose 1–5 stars or skip. You can later change a rating in **Check-ins → Training history**.
- Recommendations consider class ratings, similar instructors and workout types, as well as your available time, home equipment, and favorite instructors. This is an on-device preference algorithm, **not a new AI model**.
- **Optional account sync** under **More → Account & sync**: create an account, sign in on your phone and Mac, and automatically save workouts, check-ins, goals, ratings, and favorites to your own Supabase database. Local saving remains available without an account.
- Sync merges workout logs by ID and newer ratings/check-ins to help avoid losing progress when switching devices. A revision check retries concurrent changes. **Always export a backup before the first connection**, and avoid editing on two devices at exactly the same time.

## 1. Back up your current app

On your current EM-Move website go to **More → Data & backup → Export backup**. Keep that JSON file. The app deliberately retains the existing localStorage key `minute-mat-v1` so upgrading the same website on the same device should preserve your history.

## 2. Deploy with GitHub

In your existing private GitHub repository, replace/upload the contents of this ZIP at the repository's **root**:

- `public/`
- `netlify/`
- `netlify.toml`
- `package.json`
- `README.md`
- `supabase/setup.sql` (for database setup)

Commit to `main`. Your existing Netlify site should automatically deploy a new production build. The current `YOUTUBE_API_KEY` variable stays in Netlify; don't copy it into GitHub. If auto-deploy is disabled, check the Netlify repository connection and build settings (`npm run build`, publish `public`, functions `netlify/functions`).

**Note:** Netlify manual static ZIP upload doesn't run a build or install functions; deploy from the already-connected GitHub repository to keep YouTube search and the new account-config function.

## 3. Optional: enable private account sync (Supabase)

**Ratings work without this step.** Sync won't be available until configured. For secure cross-device syncing:

1. Open [Supabase](https://supabase.com/dashboard), create a personal project. This is a separate service from Google Cloud and Netlify.
2. In Supabase's **SQL Editor**, run the complete SQL in [`supabase/setup.sql`](supabase/setup.sql). It creates `em_move_user_state` and enables row-level security (RLS), so only the signed-in account can read/write its own records.
3. Under Supabase **Authentication → Providers**, enable Email sign-in. Email confirmation is recommended. Under **Authentication → URL Configuration**, set **Site URL** to `https://em-move.netlify.app` and add `https://em-move.netlify.app/**` to allowed redirect URLs.
4. In Supabase project **Settings → API Keys**, copy the **Project URL** and **Publishable key** (`sb_publishable_...`; some projects may still show a legacy `anon` key). **Never use the secret/service_role key in a browser or the client config.**
5. In your existing Netlify project's **Keys and secrets**, add TWO environment variables available to Functions in Production:
   - `SUPABASE_URL`: your `https://<project-ref>.supabase.co` project URL
   - `SUPABASE_PUBLISHABLE_KEY`: your Supabase publishable key (or legacy anon public key)

   They are public browser configuration, unlike your secret YouTube API key. The Netlify function `app-config.mjs` returns only those public values to the app. Never put a Supabase service-role key here.
6. Commit/deploy to `main` (or redeploy) after adding the two values. Check `https://em-move.netlify.app/.netlify/functions/app-config` returns `{"configured":true,...}`. A `false` response means a setting is missing.
7. Open the site **on your iPhone** → **More → Account & sync** → create an account (confirm email if asked). Choose **Sync now** and verify “Synced to your account.” Then **sign in using the same account on your Mac** and sync. Both devices may keep a separate local copy but will share an account-scoped cloud snapshot. Don’t create separate accounts.

### Privacy and safety notes

- The cloud data is private through Supabase Auth and database row-level security; check RLS before storing real data.
- The locally cached data stays on the device even after signing out. Don't use the same browser profile for different users unless you clear its local data after backing it up.
- Cloud sync is **not end-to-end encrypted**; the service provider can technically access database data. Avoid entering sensitive medical details.
- Cloud sync is optional and may require future maintenance and provider-plan monitoring. Export backups periodically. A quick app reinstall can delete locally stored data.
- Ratings are only requested after you **log a completed YouTube class**; they are not a guarantee about workout safety or physical outcomes.

## Test the release

- Open Classes, search `20-minute Pilates`, and confirm real YouTube results display as cards.
- Log a class and confirm the **How was that class?** rating screen appears. Rate it, return to Classes, and check the rating appears on the same card.
- In Check-ins → Training history, click **Edit rating** to change it.
- Reopen the app to confirm rating persistence.
- If sync configured, sign in on one device, log a workout, then sign in on another device and check that it appears there. If not, read the status message under **Account & sync** and verify the Supabase SQL and settings.
Supabase cloud syncing configured.
