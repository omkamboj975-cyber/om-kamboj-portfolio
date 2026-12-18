import socialLogin from "../assets/projects/social-media/login.webp";
import socialRegister from "../assets/projects/social-media/register.webp";
import interviewLanding from "../assets/projects/interview-ai/landing.webp";
import interviewLogin from "../assets/projects/interview-ai/login.webp";
import interviewRegister from "../assets/projects/interview-ai/register.webp";
import hostlyHome from "../assets/projects/hostly/home.webp";
import hostlyExplore from "../assets/projects/hostly/explore.webp";
import hostlyShow from "../assets/projects/hostly/show.webp";

export const projects = [
  {
    id: "vibetree",
    index: "01",
    name: "Vibetree",
    subtitle: "Social Media Platform",
    indexCategory: "Social network · Feed, caching & real-time",
    year: "2026",
    timeline: "Oct — Dec 2026",
    role: "Solo build — frontend, backend, real-time & data layer",
    tagline: "Where your people and ideas grow.",
    shortDescription:
      "A full social network with a Redis-cached, cursor-paginated feed and live notifications over Socket.IO.",
    overview: [
      "Vibetree is a full-stack social platform built around a simple idea: a feed should feel instant even when the graph behind it gets complicated. Users follow people, post photos and thoughts, comment, save favourites, and choose whether their account is public or private.",
      "I built the product end to end — from the React and Redux Toolkit interface to the Express API and MongoDB aggregation pipelines. The most interesting work lives in the feed and real-time layer: pages are fetched with composite cursors, cached in Redis for 30 seconds, and invalidated the moment a post is created or deleted.",
    ],
    liveUrl: "https://social-media-platform-theta-eight.vercel.app/",
    githubUrl: "https://github.com/omkamboj975-cyber/social-media-platform",
    stack: [
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Redis",
      "Cloudinary",
    ],
    screenshots: [
      {
        src: socialLogin,
        label: "Sign in",
        caption: "Editorial split-screen sign in with email or Google.",
        alt: "Vibetree sign-in page showing the headline 'Keep what matters.' beside the login form",
      },
      {
        src: socialRegister,
        label: "Create account",
        caption: "Account creation that leads into username onboarding.",
        alt: "Vibetree account creation page with the 'Start your archive.' form",
      },
    ],
    highlights: [
      {
        title: "Feed pages that stay consistent",
        body: "A composite cursor built from createdAt + post ID keeps pagination stable while new posts arrive. Each query fetches limit + 1 rows to know when there is more, and the Redis cache stores pages by cursor for 30 seconds.",
      },
      {
        title: "Live without the polling",
        body: "Socket.IO connections authenticate with JWT during the handshake. Likes, comments, follows and follow requests are pushed to personal rooms, while open post pages join a room gated by access checks to keep like counts in sync.",
      },
      {
        title: "Privacy enforced in the data layer",
        body: "Private accounts, follow requests, and two-way blocking are applied as query filters rather than UI hints. Trending hashtags exclude private authors, and blocked users disappear from feeds, search and profiles alike.",
      },
    ],
    underTheHood: [
      "Cursor pagination over an aggregation pipeline covering the viewer and accepted follows, using a base64url composite cursor of createdAt + post ID and a limit+1 look-ahead for hasMore.",
      "Cache-aside feed built on a Redis hash per user, keyed by cursor and limit; like and comment counts are re-read fresh, and caches invalidate for the author and followers on post create or delete.",
      "Socket.IO rooms for users and posts, with viewer access verified before joining a post room and a cap of 120 post rooms per socket.",
      "Seven compound and unique indexes across likes, follows, saved posts, blocks and reports — plus dedicated rate limiters for auth, posts, comments, interactions, follows and search.",
      "Google OAuth alongside email auth, a temporary-username onboarding step, and browser-side image compression before Cloudinary upload.",
    ],
  },
  {
    id: "interview-sync",
    index: "02",
    name: "Interview Sync",
    subtitle: "AI Interview Preparation",
    indexCategory: "AI product · Structured reports & PDF generation",
    year: "2026",
    timeline: "Aug 2026",
    role: "Solo build — product, API, AI pipeline & deployment",
    tagline: "Turn your resume into an interview strategy.",
    shortDescription:
      "An AI coach that turns a resume and job description into a scored, structured prep plan — and a tailored resume PDF.",
    overview: [
      "Interview Sync takes three inputs — a PDF resume, a job description and a short self-description — and returns a structured interview report: a match score with reasoning, technical and behavioural questions with suggested answers, severity-tagged skill gaps, and a day-by-day preparation plan.",
      "A second flow turns the same context into a tailored, A4 resume PDF without inventing experience. The model generates self-contained HTML, and Puppeteer renders it server-side into a downloadable document.",
    ],
    liveUrl: "https://interview-ai-nine-liard.vercel.app/",
    githubUrl: "https://github.com/omkamboj975-cyber/interview-ai",
    stack: [
      "React",
      "React Router",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "Zod",
      "Puppeteer",
    ],
    screenshots: [
      {
        src: interviewLanding,
        label: "Landing",
        caption: "Landing page built around a single, direct promise.",
        alt: "Interview Sync landing page with the headline 'Turn your resume into an interview strategy.'",
      },
      {
        src: interviewLogin,
        label: "Sign in",
        caption: "Focused sign-in card with the product's dark visual language.",
        alt: "Interview Sync login card on a dark background",
      },
      {
        src: interviewRegister,
        label: "Create account",
        caption: "Account creation for saving reports and history.",
        alt: "Interview Sync registration card on a dark background",
      },
    ],
    highlights: [
      {
        title: "AI output treated as untrusted input",
        body: "One Zod schema defines the entire report — score bounds, question counts, severity levels and plan length. It is converted to a JSON schema for Gemini, then parsed and validated again in Node before anything is saved to MongoDB.",
      },
      {
        title: "Two AI flows, one context",
        body: "The same resume and job description power both the interview report and a tailored resume. The PDF flow asks for self-contained A4 HTML and pipes it through headless Puppeteer to return a print-ready PDF buffer.",
      },
      {
        title: "Cookie auth with real revocation",
        body: "Authentication uses httpOnly cookies, bcrypt-hashed passwords and a token blacklist with a TTL so signing out genuinely invalidates the session. Reports are scoped to their owner on every read.",
      },
    ],
  },
  {
    id: "hostly",
    index: "03",
    name: "Hostly",
    subtitle: "Accommodation Platform · Team Project",
    indexCategory: "Team project · Listings, maps, OTP auth & live viewers",
    year: "2026",
    timeline: "Nov 2026",
    role: "Team of four — auth, listings, maps, real-time & deployment",
    tagline: "Find your next perfect stay.",
    shortDescription:
      "An Airbnb-inspired booking platform with verified accounts, mapped listings and live viewer counts. Built with a team of four.",
    teamNote:
      "Built with a team of four — live as Hotspot. My contributions are listed below.",
    overview: [
      "Hostly is an Airbnb-inspired accommodation platform built by a team of four. Hosts publish stays with photos, pricing and a map location; guests browse, search and book them. The live product runs as Hotspot on Render.",
      "My work covered the account and listing backbone: Passport.js sessions, six-digit email OTP verification before account creation, owner-protected listing CRUD, OpenStreetMap geocoding with Leaflet maps, Cloudinary uploads, and Socket.IO-powered live viewer counts. The product also includes reviews, a booking flow with server-side price calculation and clash detection, and HMAC-signed mock payments.",
    ],
    liveUrl: "https://hostly-lllf.onrender.com/",
    githubUrl: "https://github.com/omkamboj975-cyber/Hostly",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "EJS",
      "Passport.js",
      "Joi",
      "Socket.IO",
      "Cloudinary",
      "Brevo",
      "Leaflet",
      "Render",
    ],
    screenshots: [
      {
        src: hostlyHome,
        label: "Home",
        caption: "A photo-led landing page with a search bar and clear calls to action.",
        alt: "Hotspot landing page with a beachfront stay photo and the headline 'Find your next perfect stay'",
      },
      {
        src: hostlyExplore,
        label: "Explore",
        caption: "Explore page with a responsive card grid of stays, prices and locations.",
        alt: "Explore page showing a grid of stay listings with photos, locations, and nightly prices",
      },
      {
        src: hostlyShow,
        label: "Listing",
        caption: "Listing detail with Leaflet map, live viewer count and reservation panel.",
        alt: "Listing detail page for Cozy Beachfront Cottage with photo, rating, price, and reserve button",
      },
    ],
    contributions: [
      "Passport.js local auth with MongoDB-backed sessions, flash messages, and a six-digit email OTP (10-minute expiry, resendable) sent through Brevo before account creation.",
      "Owner-protected listing create, edit and delete flows with Joi validation, up to five Cloudinary images, availability and publish toggles, and case-insensitive search.",
      "Addresses geocoded through OpenStreetMap's Nominatim into GeoJSON points and rendered with Leaflet, plus profiles with bookings and the last five recently viewed listings.",
      "Socket.IO rooms per listing broadcast a live viewer count; the app is deployed on Render with custom 404 and error pages.",
    ],
  },
];
