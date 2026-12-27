# Arya Sanjay Nigavekar — Personal Portfolio

A minimalist dual-tone (**Warm Cream `#F5F2EB` & Charcoal `#1A1A1A`**) personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Editorial Dual-Tone Aesthetic:** Clean Warm Cream & Charcoal palette with Poppins, Manrope, and monospace display typography.
- **Signature Opening & Motion:** Split-shutter opening transition, custom scroll-reactive cursor (`DOWN ↓` / `UP ↑` / `VIEW` / `OPEN`), scroll progress bar, kinetic crossed marquee ribbons, and mouse-reactive parallax portrait with animated orbit rings.
- **Sticky Scroll-Synced Navbar:** Active navigation highlighting synced reliably via `requestAnimationFrame`, `AN.` monogram mark, and mobile drawer.
- **Selected Work (List & Grid):** Filterable projects (`All`, `Web`, `IoT`, `AI`) featuring **Issue-Pilot** (live demo), **LifeFlow Dashboard**, **E-Tongue** (3-image gallery modal), and **Hammer Time**.
- **Interactive Journey Deck:** Auto-transitioning 3D chapter deck covering **Recursa Technologies LLP**, **B.Tech CSE**, and **WordCamp Kolhapur / WordPress Campus Connect**, with Play/Pause controls and manual navigation.
- **Recursa Technologies Showcase & Contact Form:** Dedicated venture showcase plus validated contact form with automatic email delivery via FormSubmit (`aryanigavekar@gmail.com`), honeypot spam protection, copy-email button, optional `VITE_CONTACT_ENDPOINT` override, and `mailto:` draft fallback.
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

### Vercel
1. Import this repository in [Vercel](https://vercel.com/new).
2. Preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
3. *(Optional)* Set `VITE_CONTACT_ENDPOINT` (e.g., Formspree URL) for direct form submissions.

### Netlify
1. Import this repository in [Netlify](https://app.netlify.com/).
2. Build command: `npm run build` · Publish directory: `dist` (`public/_redirects` is preconfigured).
3. *(Optional)* Set `VITE_CONTACT_ENDPOINT` under **Site configuration → Environment variables**.

## Contact

- **Email:** aryanigavekar@gmail.com
- **GitHub:** [github.com/Arya2005-ni](https://github.com/Arya2005-ni)
- **LinkedIn:** [linkedin.com/in/aryanigavakar](https://www.linkedin.com/in/aryanigavakar/)
- **Company:** [recursa.in](https://www.recursa.in/)
