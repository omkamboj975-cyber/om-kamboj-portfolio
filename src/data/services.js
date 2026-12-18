export const services = [
  {
    index: "01",
    title: "Full-Stack Engineering",
    summary:
      "End-to-end features, from the first Mongoose schema to the last empty, loading and error state.",
    items: [
      "REST APIs with Node.js & Express",
      "React SPAs with Redux Toolkit",
      "JWT, OAuth & session authentication",
      "Request validation with Zod & Joi",
    ],
    icon: "layers",
  },
  {
    index: "02",
    title: "Real-Time & Performance",
    summary:
      "Interfaces that update live without making the user wait — or the database sweat.",
    items: [
      "Socket.IO rooms & live events",
      "Redis caching with smart invalidation",
      "Cursor pagination over aggregation pipelines",
      "Rate limiting & query-level privacy",
    ],
    icon: "zap",
  },
  {
    index: "03",
    title: "AI-Powered Products",
    summary:
      "Turning model capabilities into focused, dependable product flows instead of a chat box bolted on top.",
    items: [
      "Gemini API integration",
      "Structured JSON output validated with Zod",
      "PDF parsing & Puppeteer document generation",
      "Prompt design with guardrails",
    ],
    icon: "sparkles",
  },
  {
    index: "04",
    title: "Ship & Maintain",
    summary:
      "Getting a product live, observable and ready for the next feature is part of the job — not an afterthought.",
    items: [
      "Cloudinary media pipelines",
      "Transactional email with Brevo & Nodemailer",
      "Deployments on Vercel & Render",
      "Git workflows & Docker basics",
    ],
    icon: "rocket",
  },
];

export const principles = [
  {
    index: "01",
    title: "Model the data first.",
    body: "Indexes, uniqueness constraints and ownership rules decide what the API can safely do later.",
  },
  {
    index: "02",
    title: "Validate at the edges.",
    body: "Request bodies, uploads and even language-model output pass through schemas before they reach the database.",
  },
  {
    index: "03",
    title: "Privacy is a query filter.",
    body: "Private accounts, blocked users and owner-only reports are enforced in the data layer — not hidden in the UI.",
  },
  {
    index: "04",
    title: "Ship it, then watch it.",
    body: "Deployment, logs and cache headers are part of the feature, not a final checkbox.",
  },
];
