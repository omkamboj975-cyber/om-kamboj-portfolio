// index.js
export const servicesData = [
    {
        title: "FullStack Development",
        description:
            "I build complete web applications from the database to the UI. With the MERN stack, I create clean, well-structured apps with secure authentication, reliable APIs, and interfaces that feel fast and smooth.",
        items: [
            {
                title: "Backend Engineering",
                description: "(REST APIs, Authentication, Passport.js, Zod Validation)",
            },
            {
                title: "Frontend Excellence",
                description: "(React, Redux Toolkit, Vite, Tailwind CSS)",
            },
            {
                title: "Database Design",
                description: "(MongoDB, Mongoose, MySQL, Redis)",
            },
        ],
    },
    {
        title: "Real-Time Features",
        description:
            "Apps feel alive when things update instantly. I add live functionality that keeps users engaged, from instant notifications to live activity updates, without slowing the app down.",
        items: [
            {
                title: "Live Notifications",
                description: "(Socket.IO, Event-Driven Updates)",
            },
            {
                title: "Live Activity",
                description: "(Real-time Visitor Count, Presence Updates)",
            },
            {
                title: "Efficient Data Loading",
                description: "(Cursor-based Pagination, Redis Caching)",
            },
        ],
    },
    {
        title: "AI-Powered Applications",
        description:
            "I integrate AI into real products so it solves actual problems. I connect language models to clean backends and use structured, validated data so the results are useful and dependable.",
        items: [
            {
                title: "LLM Integration",
                description: "(Gemini API, Prompting, AI-driven Analysis)",
            },
            {
                title: "Structured Data",
                description: "(Zod Schemas, Request Validation)",
            },
            {
                title: "Resume & Report Tools",
                description: "(Resume Parsing, Interview Report Generation)",
            },
        ],
    },
    {
        title: "Deployment & Tools",
        description:
            "A project isn't finished until people can use it. I deploy my apps to the cloud, manage media and email services, and use professional tools to keep my workflow organized.",
        items: [
            {
                title: "Cloud Deployment",
                description: "(Vercel, Render, MongoDB Atlas)",
            },
            {
                title: "Media & Email Services",
                description: "(Cloudinary Uploads, Brevo Email OTP)",
            },
            {
                title: "Dev Workflow",
                description: "(Git, GitHub, Postman, Docker Basics)",
            },
        ],
    },
];

export const projects = [
    {
        id: 1,
        name: "Social Media Platform",
        description:
            "A full-stack social network with authentication, private accounts, follow requests, posts with images, likes, comments, bookmarks, a personalized feed with cursor-based pagination, real-time notifications, trending hashtags, and moderation tools like reporting and blocking.",
        href: "https://social-media-platform-theta-eight.vercel.app/",
        github: "https://github.com/omkamboj975-cyber/social-media-platform",
        image: "/assets/projects/social-media-platform.jpg",
        bgImage: "/assets/backgrounds/blanket.jpg",
        frameworks: [
            { id: 1, name: "React" },
            { id: 2, name: "Redux Toolkit" },
            { id: 3, name: "Node.js" },
            { id: 4, name: "Express.js" },
            { id: 5, name: "MongoDB" },
            { id: 6, name: "Socket.IO" },
            { id: 7, name: "Redis" },
            { id: 8, name: "Tailwind CSS" },
        ],
    },
    {
        id: 2,
        name: "AI-Powered Interview Report Generator",
        description:
            "An AI application that takes a candidate's resume, a job description, and a short self-description, then generates a tailored interview report using the Gemini API, with Zod-based request validation.",
        href: "https://interview-ai-nine-liard.vercel.app",
        github: "https://github.com/omkamboj975-cyber/interview-ai",
        image: "/assets/projects/interview-ai.jpg",
        bgImage: "/assets/backgrounds/curtains.jpg",
        frameworks: [
            { id: 1, name: "JavaScript" },
            { id: 2, name: "Node.js" },
            { id: 3, name: "Express.js" },
            { id: 4, name: "Gemini API" },
            { id: 5, name: "Zod" },
        ],
    },
    {
        id: 3,
        name: "Hostly: Accommodation Platform",
        description:
            "A team-built, Airbnb-inspired listing platform with Passport.js authentication, property listings with search, filters and availability, map-based locations, image uploads, email OTP verification, and a real-time visitor count.",
        href: "https://hostly-lllf.onrender.com",
        github: "https://github.com/Om-kamboj/Backend1-Project",
        image: "/assets/projects/hostly.jpg",
        bgImage: "/assets/backgrounds/map.jpg",
        frameworks: [
            { id: 1, name: "Node.js" },
            { id: 2, name: "Express.js" },
            { id: 3, name: "MongoDB" },
            { id: 4, name: "EJS" },
            { id: 5, name: "Passport.js" },
            { id: 6, name: "Socket.IO" },
            { id: 7, name: "Cloudinary" },
            { id: 8, name: "Brevo" },
        ],
    },
];

export const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/om-kamboj09" },
    { name: "GitHub", href: "https://github.com/omkamboj975-cyber" },
    { name: "LeetCode", href: "https://leetcode.com/u/Kamboj_om" },
    { name: "Email", href: "mailto:omkamboj09@gmail.com" },
];