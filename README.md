# Om Kamboj — Developer Portfolio

Source code for my personal portfolio: an editorial, single-page site that presents who I am, what I build, and the three products I have shipped and deployed.

**Live sections:** Hero · About · Services · Technical Skills · Selected Work (case studies for Vibetree, Interview Sync and Hostly) · Development Journey · Education & Achievements · Contact.

## Highlights

- **Typographic design system** — self-hosted Amiamie (sans, 300–900 with italics) paired with Newsreader Italic (variable serif, OFL) for editorial emphasis, set on a warm paper / ink / brass-gold palette with fluid `clamp()` type and a reusable `.container-x` grid. Brass accents are context-aware (deep brass on paper, light brass on ink) and checked for contrast.
- **Scroll choreography** — Lenis smooth scrolling driven by GSAP's ticker, GSAP ScrollTrigger reveals, a hide-on-scroll header, scroll progress bar and marquee ticker.
- **Lazy 3D hero** — a React Three Fiber scene (brass sphere, wireframe icosahedron, orbiting rings) loads in its own chunk only when WebGL is available. Visitors without WebGL, or who prefer reduced motion, get a lightweight static SVG illustration instead.
- **Interactive case studies** — hover-preview project index, browser-framed screenshots with keyboard-accessible tabs and a focus-trapped lightbox viewer.
- **Accessible by default** — skip link, landmarks, visible focus states, a modal mobile menu with focus trap and scroll lock, an `inert` page while the intro plays, `prefers-reduced-motion` support, and copy-email feedback via a live region.
- **Real content only** — verified project details, real screenshots of the deployed apps, and live GitHub / LinkedIn / LeetCode / email links.

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | React 19, Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Motion | GSAP 3 + ScrollTrigger (`@gsap/react`), Lenis |
| 3D hero | Three.js, React Three Fiber, Drei |
| Icons | `lucide-react`, `react-icons` |
| Quality | ESLint (flat config), axe-core + Playwright during QA |

## Getting started

Requires Node.js 20.19+ or 22.12+ (developed on Node 23.5).

```bash
npm install
npm run dev       # start the Vite dev server
npm run lint      # run ESLint across the project
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

`vite.config.js` forces `NODE_ENV=production` during `npm run build` so the bundle is never shipped with React development code even if your shell exports `NODE_ENV=development`.

## Project structure

```text
.
├─ index.html                  # document head, meta, Open Graph / Twitter tags, font preloads
├─ public/
│  ├─ fonts/                   # Amiamie (Light, Regular, Italic, Black, Black Italic)
│  │                           # + Newsreader Italic (variable, OFL)
│  ├─ textures/grain.png       # subtle paper grain overlay
│  ├─ Om_Kamboj_Resume.pdf     # downloadable résumé
│  ├─ og-image.jpg             # 1200×630 social preview image
│  ├─ favicon.svg, robots.txt
├─ src/
│  ├─ App.jsx                  # page shell, intro / preloader state, section order
│  ├─ index.css                # design tokens, base styles, shared component utilities
│  ├─ assets/projects/         # real WebP screenshots (social-media, interview-ai, hostly)
│  ├─ components/
│  │  ├─ hero/                 # HeroVisual (WebGL detection + lazy scene), HeroScene, HeroFallback
│  │  ├─ ui/                   # Preloader, Lightbox, BrowserFrame, Marquee, SectionHeader,
│  │  │                        # ScrollProgress, SocialLinks
│  │  └─ work/                 # ProjectIndex, ProjectCaseStudy, ProjectScreens
│  ├─ context/                 # SmoothScrollProvider (Lenis + scroll lock + queued scrollTo + deep links)
│  ├─ data/                    # site, about, services, skills, projects, journey content
│  ├─ hooks/                   # useSmoothScroll, useActiveSection, useInView, useMediaQuery
│  ├─ lib/                     # gsap setup, preloader session helpers
│  └─ sections/                # Navbar, Hero, About, Statement, Services, Skills, Work,
│                              # Journey, Education, Contact, Footer
└─ vite.config.js
```

## Editing content

All copy lives in `src/data/` — components read from these modules, so most updates need no JSX changes:

- `site.js` — name, role, tagline, email, availability, navigation links, socials, hero meta, marquee items.
- `about.js` — bio paragraphs, quick facts and the principles behind how I build.
- `services.js` — service rows and the four engineering principles.
- `skills.js` — six skill groups (Languages, Frontend, Backend & APIs, Data & Caching, AI & Document Automation, Tools & Deployment). No percentage bars — just the tools used where they matter.
- `projects.js` — the three case studies (screenshots, stack, highlights, engineering notes, links).
- `journey.js` — development timeline, education entries and achievements.

## Notes on the featured work

- **Vibetree** (Social Media Platform) — solo build: React + Redux Toolkit frontend, Express + MongoDB backend, cursor-paginated Redis-cached feed, Socket.IO notifications.
- **Interview Sync** (AI Interview Preparation) — solo build: Gemini-powered interview reports validated with Zod, plus tailored résumé PDFs rendered with Puppeteer.
- **Hostly** (Accommodation Platform) — team project by four contributors, deployed live as **Hotspot**. My contributions (auth + OTP, listings, maps, live viewer counts, deployment) are listed explicitly in the case study.

Project links (live URLs and GitHub repositories) are stored in `src/data/projects.js`.

## Deployment

The site is a static single-page bundle; `dist/` can be hosted on Vercel, Netlify, Cloudflare Pages, GitHub Pages or any static host.

1. `npm run build`
2. Publish `dist/` (for Vercel/Netlify, build command `npm run build`, output directory `dist`).
3. After the production domain is known, replace the relative `og:image` / `twitter:image` values (`/og-image.jpg`) in `index.html` with absolute URLs — Open Graph crawlers require a full `https://…` URL. The same applies to the resume link if the site is ever served from a sub-path.

There is no client-side router, so no SPA rewrite rule is needed. Section deep links such as `/#work` are handled on load.

## Accessibility & performance

- Audited with axe-core on desktop, mobile, lightbox-open and mobile-menu-open states: **0 violations**.
- `prefers-reduced-motion` disables the preloader, Lenis smooth scrolling, GSAP reveals and the 3D scene (static SVG fallback renders instead).
- Without WebGL, the lazy `HeroScene` chunk is never requested.
- Keyboard tested: skip link, nav, project index, screenshot tabs (arrow keys with wrap-around), lightbox (Escape, arrows, focus trap, focus restore) and mobile menu dialog.
- Three.js is split into its own lazy chunk (~263 kB gzip) and does not block first paint.

---

Designed and built by [Om Kamboj](https://github.com/omkamboj975-cyber) · [LinkedIn](https://www.linkedin.com/in/om-kamboj09) · [LeetCode](https://leetcode.com/u/Kamboj_om) · [omkamboj09@gmail.com](mailto:omkamboj09@gmail.com)
