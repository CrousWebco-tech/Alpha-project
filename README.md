# Alpha Projects — Website

Marketing website for **Alpha Projects** (South Africa) — *"Serve With Excellence"*.
Mechanical, Electrical, Plumbing, Construction & more.

Built with **Next.js 14 + Tailwind CSS + Framer Motion**. Fully responsive
(mobile, tablet, laptop/desktop).

---

## 🚀 Quick start (read this first)

You need **Node.js 18 or newer** installed. Get it from https://nodejs.org (LTS version).

Open this folder in **VS Code**, then open the terminal (`Terminal → New Terminal`) and run:

```bash
npm install      # installs everything (only needed once)
npm run dev      # starts the website
```

Then open **http://localhost:3100** in your browser. The site reloads
automatically every time you save a file.

To stop the server: click the terminal and press `Ctrl + C`.

> Note: this project runs on port **3100** (not the usual 3000), so it won't
> clash with other projects.

---

## ✏️ The ONE file you edit for content

Almost everything — business name, phone numbers, services, wording, colours —
lives in a single file:

```
lib/site.config.ts
```

Open it, change the text between the quotes, save, and the whole site updates.
You do **not** need to touch the design code for normal content changes.

Examples of what's in there:
- `brand` — name, tagline, years of experience
- `hero` — the big headline and intro text
- `services` — the 7 service cards (title, description, bullet list)
- `gallery` — the before/after project pairs
- `whyUs` — the "Why Choose Us" cards
- `contact` — phone, WhatsApp, email, area
- `social` — Facebook link

---

## 🖼️ Adding the real photos

Right now the site shows tidy placeholders. To use real photos, drop image
files into the **`public/images/`** folder with these exact names:

| File name        | What it's for                                   |
|------------------|-------------------------------------------------|
| `logo.png`       | The Alpha Projects logo (the green "A")          |
| `hero.jpg`       | Big background photo on the home hero (optional) |
| `before-1.jpg`   | "Before" photo, project 1 (bathroom)             |
| `after-1.jpg`    | "After" photo, project 1                          |
| `before-2.jpg`   | "Before" photo, project 2 (shower)               |
| `after-2.jpg`    | "After" photo, project 2                          |
| `og-image.jpg`   | Preview image when the link is shared (1200×630) |

**After adding `logo.png`**, open `lib/site.config.ts`, find `logoSrc: ''` and
change it to `logoSrc: '/images/logo.png'` to show the real logo in the header.

(If a photo is missing, the site still works — it just shows a placeholder.)

---

## 📞 Contact form

The contact form and all the "Get a Quote" buttons open **WhatsApp** with the
message pre-filled, sending to the number in `lib/site.config.ts`
(`contact.whatsapp`). No email server or database is needed — it just works.

WhatsApp number format: South African number without the leading 0, with `27`
in front. e.g. `071 350 8589` → `27713508589`.

---

## 📁 Project structure

```
alpha-projects-website/
├── app/
│   ├── layout.tsx          # wraps every page (navbar + footer + fonts)
│   ├── page.tsx            # the home page (lists the sections in order)
│   ├── globals.css         # colours, fonts, button styles
│   ├── terms/page.tsx      # the Terms & Conditions page
│   └── components/         # each section of the site
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── ServicesSection.tsx
│       ├── GallerySection.tsx       # before/after
│       ├── WhyUsSection.tsx
│       ├── ContactSection.tsx
│       ├── Footer.tsx
│       ├── WhatsAppButton.tsx        # floating green button
│       └── AlphaLogo.tsx
├── lib/
│   └── site.config.ts      # ⭐ EDIT THIS for content
├── public/
│   └── images/             # put photos here
├── tailwind.config.ts      # colour palette + theme
└── package.json
```

---

## 🎨 Brand colours (already set up)

| Name              | Colour     | Used for                          |
|-------------------|------------|-----------------------------------|
| `alpha-green`     | `#84c440`  | accents, buttons, highlights      |
| `alpha-navy`      | `#0c1a26`  | page background                   |
| `alpha-navy-light`| `#13283a`  | cards / panels                    |
| `alpha-white`     | `#f4f8fb`  | main text                         |
| `alpha-steel`     | `#9fb3c0`  | secondary / muted text            |

To change a colour everywhere, edit `tailwind.config.ts`.

---

## 📱 Responsive (mobile / tablet / laptop)

The layout adapts automatically using Tailwind breakpoints:
- **Phone** — single column, hamburger menu.
- **Tablet** — 2-column grids.
- **Laptop/Desktop** — full multi-column layout with the nav bar.

To test, open the site in your browser, right-click → *Inspect*, then toggle the
device toolbar (the little phone/tablet icon) and pick a device.

---

## 🔐 Admin panel (owner login)

There's a built-in admin panel at **`/admin`** — the owner logs in to see
contact-form leads (**Quote Requests**) and upload **Before/After** projects
that appear on the live site. It's dormant until you connect a free Supabase
account.

👉 Full step-by-step setup is in **`SETUP-ADMIN-AND-GO-LIVE.md`**.

## ☁️ Going live (deploy)

Easiest option is **Vercel** (free) — full instructions, including the admin
panel and Supabase, are in **`SETUP-ADMIN-AND-GO-LIVE.md`**. Short version:
1. Push this folder to a GitHub repo.
2. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**.
3. Add the environment variables (see the setup guide), pick the repo, **Deploy**.

(Vercel auto-detects Next.js. The dev port doesn't matter in production.)

---

## ✅ What's done / what's left

**Done:** full responsive site — hero, about, 7 services, before/after gallery,
why-us, contact (WhatsApp form), footer, and a Terms & Conditions page. All
content wired from `site.config.ts`.

**To finish:**
- [ ] Add real photos to `public/images/` (see table above)
- [ ] Add `logo.png` and switch `logoSrc` on
- [ ] Put the real Facebook page URL in `site.config.ts` → `social.facebook`
- [ ] Deploy to Vercel

---

Built by **Crous WebCo**.
