# Alpha Projects — Admin Panel & Going Live (FREE)

This guide covers **everything** needed to:
1. Send the project to a developer to carry on.
2. Turn on the **admin panel** (owner login → see quote requests, manage the
   Before/After gallery).
3. Put the site **live for free** with Supabase + Vercel (or Netlify).

It's written so a developer using **VS Code + ChatGPT** can follow it start to
finish. Where a step is "ChatGPT can do this", a ready-to-paste prompt is given.

> ⏱️ Total time: about **30–45 minutes**, all on free plans.

---

## PART 0 — How to send this project to your mate

The project is already zipped (no `node_modules`, so it's tiny). Pick any one:

- **WhatsApp:** attach `alpha-projects-website.zip` as a **Document** (not a
  photo). Easiest on **WhatsApp Desktop / Web** — drag the zip into the chat.
- **Email / Google Drive:** upload the zip, share the link.
- **GitHub (best for ongoing work):** see PART 4. Once it's on GitHub your mate
  just runs `git clone` and you both share the same code.

When he gets it: unzip → open the folder in VS Code → `npm install` →
`npm run dev` → open http://localhost:3100.

---

## What's already built (no setup needed)

✅ Full responsive marketing site (mobile / tablet / laptop)
✅ Contact form that opens WhatsApp with the message pre-filled
✅ A complete **admin panel** in the code at `/admin`, already styled to match
   the site. It's **dormant** until you connect Supabase (below). Until then the
   public site works perfectly and the login politely says it's "not set up yet".

The admin panel can already:
- 📥 Show every contact-form submission as a **Quote Requests inbox**
- 🖼️ Upload **Before/After projects** that appear on the live site instantly
- 🔒 Only let approved email addresses log in

---

## PART 1 — Set up Supabase (free database + login + photo storage)

Supabase is the free service that stores the leads, the photos, and the login.

### 1.1 Create the project
1. Go to **https://supabase.com** → **Start your project** → sign in with GitHub.
2. **New project**. Give it a name (e.g. `alpha-projects`), set a database
   password (save it somewhere), pick the closest region, click **Create**.
3. Wait ~2 minutes for it to finish setting up.

### 1.2 Create the tables (copy-paste, no coding)
1. In Supabase, open **SQL Editor** (left sidebar) → **New query**.
2. Open the file **`supabase-setup.sql`** from this project, copy ALL of it,
   paste it into the editor, and click **Run**.
3. You should see "Success". This created the `quote_requests` and `projects`
   tables, the security rules, and the image storage bucket.

### 1.3 Create the owner's login
1. Go to **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter the owner's email (e.g. `sharmendesousa@gmail.com`) and a password.
3. **Tick "Auto Confirm User"** (important) → **Create user**.
   This email + password is what the owner uses to log in at `/admin`.

### 1.4 Copy your keys
1. Go to **Project Settings** (gear icon) → **API**.
2. Copy two things:
   - **Project URL** (looks like `https://abcdxyz.supabase.co`)
   - **anon public** key (a long string under "Project API keys")

> ⚠️ Only ever use the **anon public** key in this project. **Never** use or
> paste the `service_role` key anywhere in the website code — it's a master key.

---

## PART 2 — Connect it locally (test on your laptop first)

1. In the project folder, make a copy of `.env.example` and name it
   **`.env.local`**. (In the VS Code terminal: `cp .env.example .env.local`)
2. Open `.env.local` and fill in:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   NEXT_PUBLIC_ADMIN_EMAILS=sharmendesousa@gmail.com
   ```
3. Stop the dev server (Ctrl+C) and start it again: `npm run dev`.
4. Test it:
   - Go to **http://localhost:3100/admin**, log in with the email/password from
     step 1.3 → you should land on the dashboard.
   - On the main site, fill in the contact form and hit send → the lead should
     appear in the dashboard's **Quote Requests** tab.
   - In the dashboard's **Before / After** tab, add a project with two photos →
     it should appear in the "Our Work" section of the live site.

> 🔐 `.env.local` is already in `.gitignore`, so your keys are NOT shared when
> you send the project or push to GitHub. Keep it that way.

---

## PART 3 — Put it live on Vercel (free, recommended for Next.js)

Vercel is made by the same team as Next.js, so it's the smoothest option.

### 3.1 Put the code on GitHub first
(If you'd rather not use GitHub, skip to **PART 5** for drag-and-drop Netlify.)
1. Create a free account at **https://github.com**.
2. Make a **New repository** (e.g. `alpha-projects-website`), keep it Private.
3. In the project folder, in the VS Code terminal:
   ```bash
   git init
   git add .
   git commit -m "Alpha Projects website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/alpha-projects-website.git
   git push -u origin main
   ```

### 3.2 Deploy
1. Go to **https://vercel.com** → sign in with GitHub.
2. **Add New → Project** → pick the `alpha-projects-website` repo → **Import**.
3. Before clicking Deploy, open **Environment Variables** and add the same three
   from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_ADMIN_EMAILS`
4. Click **Deploy**. After ~1 minute you get a live URL like
   `https://alpha-projects-website.vercel.app`.

### 3.3 Custom domain (optional)
In Vercel → your project → **Settings → Domains**, add a domain like
`alphaprojects.co.za` and follow the DNS instructions. (Buying the domain costs
money, but Vercel hosting stays free.)

> Every time you `git push`, Vercel automatically rebuilds and updates the live
> site. No manual re-deploys.

---

## PART 4 — Updating the site after it's live

- **Change wording/services/colours:** edit `lib/site.config.ts`, save, commit,
  push. Vercel redeploys automatically.
- **Owner adds projects / reads leads:** they just log into `/admin` on the live
  site — no developer needed.

---

## PART 5 — Alternative: deploy on Netlify

Netlify also has a free tier and works with Next.js.
1. Go to **https://netlify.com** → sign in with GitHub.
2. **Add new site → Import an existing project** → pick the GitHub repo.
3. Build command: `npm run build`. Publish directory: `.next`.
   (Netlify usually auto-detects Next.js and installs its Next plugin.)
4. **Site settings → Environment variables** → add the same three variables as
   in PART 2.
5. Deploy.

> No GitHub? Netlify also lets you **drag-and-drop** a built folder, but the
> GitHub route is far easier for ongoing updates, so it's recommended.

---

## PART 6 — 🔒 Security: do this, never do that

- ✅ Keep keys ONLY in `.env.local` (local) and the host's Environment Variables
  (Vercel/Netlify). The code reads them from there.
- ✅ Only the **anon public** key goes in this project.
- ❌ **Never** put the Supabase **service_role** key in the website.
- ❌ **Never** commit `.env.local` to GitHub. (It's already gitignored — leave it.)
- ✅ If a key is ever accidentally shared/committed, rotate it in Supabase →
  Settings → API → "Reset" / "Roll" the key, and update it in Vercel/Netlify.
- The database is protected by **Row Level Security** (set up by the SQL file):
  the public can submit the form and see published projects, but only a
  logged-in admin email can read leads or manage the gallery.

---

## PART 7 — Helpful prompts for ChatGPT

Paste any of these into ChatGPT (after the project context from
`START-HERE-FOR-CHATGPT.md`):

- *"In this Next.js project, add a new tab to `app/admin/dashboard/page.tsx`
  that lets the owner edit the business phone, WhatsApp number and email. Save
  the values to a Supabase table called `site_content` (single row) and read
  them in `lib/site.config.ts` / the components so the public site updates.
  Keep everything null-safe like the existing Supabase helpers in
  `lib/supabase.ts`."*

- *"Add email notifications so that when a `quote_requests` row is inserted, the
  owner gets an email. Use a Supabase Database Webhook or a free Resend account.
  Walk me through it step by step."*

- *"Add a simple star-rating testimonials section with an admin approval step,
  following the same pattern as the `projects` table and RLS policies in
  `supabase-setup.sql`."*

- *"Help me connect a custom domain `alphaprojects.co.za` to my Vercel project."*

### Tips
- When something breaks, copy the red error from the VS Code terminal (or the
  browser console) and paste it to ChatGPT.
- Tell ChatGPT to **keep the Supabase calls null-safe** (the site must still
  build and run if Supabase isn't configured) — that's how this project is built.

---

## PART 8 — Troubleshooting

| Problem | Fix |
|---------|-----|
| `/admin` says "Login is not set up yet" | `.env.local` (or host env vars) missing the Supabase URL/key. Add them and restart `npm run dev`. |
| "This email is not authorised" | The login email isn't in `NEXT_PUBLIC_ADMIN_EMAILS`. Add it (comma-separated), restart. |
| Can log in but no leads show | Make sure you ran `supabase-setup.sql`, and that the contact form was submitted *after* Supabase was connected. |
| Photo upload fails | Re-run `supabase-setup.sql` (it creates the `public` storage bucket + rules). |
| Live site doesn't update after a change | Did you `git push`? Check the deploy log in Vercel/Netlify. |
| Build fails on the host | Make sure all three env vars are set in the host's settings, then redeploy. |

---

Built by **Crous WebCo**. Questions? Keep this file with the project.
