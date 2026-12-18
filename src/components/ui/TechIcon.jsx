import {
  SiBrevo,
  SiCloudinary,
  SiDocker,
  SiExpress,
  SiFramer,
  SiGit,
  SiGooglegemini,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPassport,
  SiPostman,
  SiPuppeteer,
  SiReact,
  SiReactrouter,
  SiRedis,
  SiRedux,
  SiRender,
  SiSocketdotio,
  SiTailwindcss,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";
import { FaGithub } from "react-icons/fa6";
import {
  Braces,
  Database,
  FileCode2,
  FileText,
  ListFilter,
  Workflow,
} from "lucide-react";

const ICONS = {
  JavaScript: SiJavascript,
  Java: SiOpenjdk,
  SQL: Database,
  "React.js": SiReact,
  React: SiReact,
  "Redux Toolkit": SiRedux,
  "React Router": SiReactrouter,
  "Tailwind CSS": SiTailwindcss,
  Vite: SiVite,
  "Framer Motion": SiFramer,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "REST APIs": Braces,
  "Socket.IO": SiSocketdotio,
  Zod: SiZod,
  "Zod Structured Output": SiZod,
  "Passport.js": SiPassport,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  MySQL: SiMysql,
  Redis: SiRedis,
  "Aggregation Pipelines": Workflow,
  "Cursor Pagination": ListFilter,
  "Gemini API": SiGooglegemini,
  "Google Gen AI SDK": SiGooglegemini,
  Puppeteer: SiPuppeteer,
  "pdf-parse": FileText,
  Git: SiGit,
  GitHub: FaGithub,
  Postman: SiPostman,
  "Docker (Basics)": SiDocker,
  Vercel: SiVercel,
  Render: SiRender,
  Cloudinary: SiCloudinary,
  Brevo: SiBrevo,
  EJS: FileCode2,
};

export function TechIcon({ name, className = "h-3.5 w-3.5" }) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return <Icon className={`shrink-0 ${className}`} aria-hidden="true" />;
}

export default TechIcon;
