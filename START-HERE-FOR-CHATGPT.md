# 👋 Paste this into ChatGPT to get it up to speed

Copy everything between the lines below and paste it as your first message to
ChatGPT. Then ask it whatever you need.

------------------------------------------------------------------------
I'm continuing work on a website called "Alpha Projects" — a South African
company that does mechanical, electrical, plumbing, welding, construction,
moving, aluminium/glass and vibracrete work. Their slogan is "Serve With
Excellence".

The site is already built. Tech stack:
- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion (animations)
- TypeScript
- It runs on port 3100 (`npm run dev`), open http://localhost:3100

Key facts about the codebase:
- ALL editable content (text, services, phone numbers, colours) lives in ONE
  file: `lib/site.config.ts`. I edit that for content changes.
- Page sections are React components in `app/components/` (HeroSection,
  AboutSection, ServicesSection, GallerySection, WhyUsSection, ContactSection,
  Footer, Navbar, WhatsAppButton, AlphaLogo).
- The home page is `app/page.tsx`. There's also a Terms page at
  `app/terms/page.tsx`.
- Global styles, colours and button classes are in `app/globals.css`. The
  colour palette is defined in `tailwind.config.ts` (brand green `#84c440`,
  dark navy `#0c1a26`).
- The contact form and "Get a Quote" buttons open WhatsApp with a pre-filled
  message. It ALSO saves the lead to Supabase if Supabase is configured.
- There is a built-in ADMIN PANEL at `/admin` (login) and `/admin/dashboard`
  (Quote Requests inbox + Before/After gallery uploader). It uses Supabase and
  is null-safe — the public site works fine even if Supabase isn't connected.
  All Supabase helpers are in `lib/supabase.ts`; the admin allowlist is in
  `lib/admin.ts`. Setup steps are in `SETUP-ADMIN-AND-GO-LIVE.md` and the SQL is
  in `supabase-setup.sql`.
- The site is fully responsive (mobile, tablet, desktop).

Things still to do: add real photos to `public/images/`, turn the real logo on
(`logoSrc` in site.config.ts), add the real Facebook URL, and deploy to Vercel.

Please help me with the following: [describe what you want here]
------------------------------------------------------------------------

## Tips for working with ChatGPT on this

- When you want to change wording, tell ChatGPT "edit `lib/site.config.ts`" and
  paste the part you want changed.
- When something looks wrong, copy the error from the VS Code terminal and paste
  it to ChatGPT.
- Always run `npm install` once before the first `npm run dev`.
