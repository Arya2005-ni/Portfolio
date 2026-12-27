# Arya Sanjay Nigavekar — Personal Portfolio

A minimalist dual-tone (**Warm Cream `#F5F2EB` & Charcoal `#1A1A1A`**) personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Editorial Dual-Tone Aesthetic:** Clean Warm Cream & Charcoal palette with Poppins, Manrope, and monospace display typography.
- **Signature Opening & Motion:** Split-shutter opening transition, custom scroll-reactive cursor (`DOWN ↓` / `UP ↑` / `VIEW` / `OPEN`), scroll progress bar, kinetic crossed marquee ribbons, and mouse-reactive parallax portrait with animated orbit rings.
- **Sticky Scroll-Synced Navbar:** Active navigation highlighting synced reliably via `requestAnimationFrame`, `AN.` monogram mark, and mobile drawer.
- **Selected Work (List & Grid):** Filterable projects (`All`, `Web`, `IoT`, `AI`) featuring **Issue-Pilot** (live demo), **LifeFlow Dashboard**, **E-Tongue** (3-image gallery modal), and **Hammer Time**.
- **Interactive Journey Deck:** Auto-transitioning 3D chapter deck covering **Recursa Technologies LLP**, **B.Tech CSE**, and **WordCamp Kolhapur / WordPress Campus Connect**, with Play/Pause controls and manual navigation.
- **Recursa Technologies Showcase & Contact Form:** Dedicated venture showcase plus validated contact form sending emails securely via a **Resend** serverless endpoint (`api/contact.ts`), honeypot spam protection, copy-email button, and `mailto:` draft fallback.
- **Centrally Editable Data:** Update personal info, links, skills, projects, and timeline entries in `src/data/portfolio.ts`.

## Tech Stack

- **React 18** & **TypeScript**
- **Vite 6**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** & **React Icons**

## Run Locally

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run typecheck
npm run build
```

## Deployment

### Vercel (Recommended — includes `/api/contact` for Resend)
1. Import this repository in [Vercel](https://vercel.com/new).
2. Preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
3. Add these environment variables under **Project Settings → Environment Variables**:
   - `RESEND_API_KEY` — your API key from [resend.com/api-keys](https://resend.com/api-keys)
   - `CONTACT_TO_EMAIL` — `aryanigavekar@gmail.com` *(optional default)*
   - `RESEND_FROM_EMAIL` — `Portfolio Contact <onboarding@resend.dev>` *(optional default; update after verifying a custom domain)*
4. Click **Deploy** (note: `onboarding@resend.dev` can deliver test emails to your own Resend account email address until you verify a custom domain).

### Netlify
1. Import this repository in [Netlify](https://app.netlify.com/).
2. Build command: `npm run build` · Publish directory: `dist` (`public/_redirects` is preconfigured).
3. *(Optional)* Set `VITE_CONTACT_ENDPOINT` under **Site configuration → Environment variables**.

## Contact

- **Email:** aryanigavekar@gmail.com
- **GitHub:** [github.com/Arya2005-ni](https://github.com/Arya2005-ni)
- **LinkedIn:** [linkedin.com/in/aryanigavakar](https://www.linkedin.com/in/aryanigavakar/)
- **Company:** [recursa.in](https://www.recursa.in/)
