import {
  Code2,
  Server,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const personalInfo = {
  name: "Ahmad Cahyadi Rahman",
  profession: "Full Stack Developer",
  tagline:
    "Building Modern Web Experiences with Clean Code & Beautiful Design.",
  email: "ahmadcahyadirahman@gmail.com",
  github: "https://github.com/ahmadcahyadirahman",
  linkedin: "https://linkedin.com/in/ahmadcahyadirahman",
  instagram: "https://instagram.com/ahmadcahyadirahman",
  location: "Indonesia",
  education: "Informatics Engineering",
  experience: "3+ Years",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { label: "Projects", value: "20+" },
  { label: "Happy Clients", value: "15+" },
  { label: "Experience", value: "3+ Years" },
  { label: "Technologies", value: "15+" },
];

interface SkillItem {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: SkillItem[];
}

export const skills: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express", level: 80 },
      { name: "Laravel", level: 75 },
      { name: "PHP", level: 78 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MySQL", level: 82 },
      { name: "PostgreSQL", level: 75 },
      { name: "MongoDB", level: 78 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 85 },
      { name: "Docker", level: 72 },
      { name: "Figma", level: 70 },
      { name: "Vercel", level: 85 },
    ],
  },
];

export type ProjectCategory = "All" | "Frontend" | "Backend" | "Full Stack";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo: string;
  category: ProjectCategory;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Full stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.",
    image: "/images/project-1.jpg",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    github: "https://github.com/ahmadcahyadirahman",
    demo: "#",
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates, drag-and-drop boards, and team collaboration features.",
    image: "/images/project-2.jpg",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com/ahmadcahyadirahman",
    demo: "#",
    category: "Full Stack",
  },
  {
    id: 3,
    title: "Portfolio Dashboard",
    description:
      "Modern analytics dashboard with interactive charts, data visualization, and responsive design.",
    image: "/images/project-3.jpg",
    tech: ["Next.js", "Tailwind CSS", "Chart.js", "TypeScript"],
    github: "https://github.com/ahmadcahyadirahman",
    demo: "#",
    category: "Frontend",
  },
  {
    id: 4,
    title: "REST API Service",
    description:
      "Scalable REST API with authentication, rate limiting, caching, and comprehensive documentation.",
    image: "/images/project-4.jpg",
    tech: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker"],
    github: "https://github.com/ahmadcahyadirahman",
    demo: "#",
    category: "Backend",
  },
  {
    id: 5,
    title: "Social Media Platform",
    description:
      "Full-featured social platform with posts, comments, real-time notifications, and media sharing.",
    image: "/images/project-5.jpg",
    tech: ["Next.js", "Prisma", "tRPC", "Tailwind CSS"],
    github: "https://github.com/ahmadcahyadirahman",
    demo: "#",
    category: "Full Stack",
  },
  {
    id: 6,
    title: "Landing Page SaaS",
    description:
      "High-converting landing page for a SaaS product with animations, responsive design, and SEO optimization.",
    image: "/images/project-6.jpg",
    tech: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/ahmadcahyadirahman",
    demo: "#",
    category: "Frontend",
  },
];

export interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "Tech Company",
    period: "2024 - Present",
    description:
      "Leading frontend development team, architecting scalable UI solutions, and implementing design systems for enterprise applications.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Digital Agency",
    period: "2023 - 2024",
    description:
      "Developed end-to-end web applications, integrated third-party APIs, and optimized application performance.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: 3,
    title: "Junior Developer",
    company: "Startup Inc",
    period: "2022 - 2023",
    description:
      "Built responsive web interfaces, collaborated with design team, and contributed to open source projects.",
    technologies: ["React", "JavaScript", "PHP", "MySQL"],
  },
  {
    id: 4,
    title: "Freelance Developer",
    company: "Self Employed",
    period: "2021 - 2022",
    description:
      "Delivered custom web solutions for clients, managed projects from concept to deployment.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "Laravel"],
  },
];

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Meta Front-End Developer Professional",
    issuer: "Meta (Coursera)",
    date: "2024",
    image: "/images/cert-1.jpg",
  },
  {
    id: 2,
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024",
    image: "/images/cert-2.jpg",
  },
  {
    id: 3,
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
    image: "/images/cert-3.jpg",
  },
  {
    id: 4,
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2022",
    image: "/images/cert-4.jpg",
  },
  {
    id: 5,
    title: "Next.js Developer Certification",
    issuer: "Udemy",
    date: "2023",
    image: "/images/cert-5.jpg",
  },
  {
    id: 6,
    title: "Docker and Kubernetes Fundamentals",
    issuer: "Coursera",
    date: "2024",
    image: "/images/cert-6.jpg",
  },
];

export const typingTexts = [
  "Frontend Developer",
  "Backend Developer",
  "Next.js Developer",
  "UI Designer",
  "Open Source Enthusiast",
];
