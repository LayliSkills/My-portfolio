import {
  Code2, GraduationCap, Presentation, Rocket, Smartphone, Database,
  type LucideIcon,
} from "lucide-react";

// ─── Edit everything about the site from this one file ───────────────────────

export const profile = {
  firstName: "Mohamud",
  lastName: "Said",
  name: "Mohamud Said",
  title: "Software Developer",
  roles: ["Software Developer", "University Lecturer", "Technology Educator", "Entrepreneur"],
  tagline: "Building software and teaching the people who will build what comes next.",
  email: "gaagaale@layliskills.com",
  phone: "+252907715300",
  phoneDisplay: "+252 90 771 5300",
  location: "Bosaso, Puntland, Somalia",
  company: "Layli Skills",
  companyRole: "Founder & CEO",
  cvUrl: "", // e.g. "/Mohamud-Said-CV.pdf" — put the PDF in /public and the button appears
};

// TODO: replace these numbers with your real figures.
export const stats = [
  { value: 8, suffix: "+", label: "Years of experience" },
  { value: 1000, suffix: "+", label: "Students taught" },
  { value: 30, suffix: "+", label: "Projects delivered" },
];

// Leave a url empty to hide that icon.
export const socials = {
  youtube: "https://www.youtube.com/@LayliSkills",
  facebook: "https://www.facebook.com/Layli.Skill",
  tiktok: "https://www.tiktok.com/@layli_skills",
  instagram: "https://www.instagram.com/layliskills/",
  linkedin: "",
  github: "https://github.com/LayliSkills",
  x: "",
};

export type Service = { icon: LucideIcon; title: string; sub: string; body: string };

export const services: Service[] = [
  { icon: Code2, title: "Web Development", sub: "Full-stack applications",
    body: "Fast, maintainable web apps with React, TypeScript and modern back-ends — from first sketch to production." },
  { icon: Smartphone, title: "Mobile & Systems", sub: "Business software",
    body: "Management systems, dashboards and mobile-friendly tools that fit how local businesses and schools actually work." },
  { icon: Database, title: "Data & Backend", sub: "APIs & databases",
    body: "Clean data models, secure APIs and reliable infrastructure that keep products running as they grow." },
  { icon: GraduationCap, title: "University Teaching", sub: "Computer science courses",
    body: "Lecturing on programming, software engineering and IT fundamentals with a focus on hands-on practice." },
  { icon: Presentation, title: "Tech Training", sub: "Workshops & bootcamps",
    body: "Practical, job-ready courses through Layli Skills for students, professionals and teams." },
  { icon: Rocket, title: "Mentorship & Consulting", sub: "Startups & digital strategy",
    body: "Helping founders and organisations plan, build and launch their digital products with confidence." },
];

export const journey = [
  { period: "Present", role: "Founder & CEO", org: "Layli Skills",
    text: "Leading a skills-development company that delivers practical technology training to young people and professionals across Somalia." },
  { period: "Present", role: "University Lecturer", org: "Higher Education, Bosaso",
    text: "Teaching programming and software engineering, supervising student projects and mentoring the next generation of developers." },
  { period: "Ongoing", role: "Software Developer", org: "Freelance & Client Projects",
    text: "Designing and building web applications and business systems for organisations, schools and startups." },
  { period: "Ongoing", role: "Technology Educator", org: "Community & Online",
    text: "Running workshops and creating learning content that makes modern technology accessible to everyone." },
];

export const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { group: "Backend", items: ["Node.js", "REST APIs", "PHP", "Python", "SQL"] },
  { group: "Tools", items: ["Git & GitHub", "Figma", "Linux", "Docker", "Cloud Hosting"] },
  { group: "Leadership", items: ["Curriculum Design", "Public Speaking", "Team Building", "Entrepreneurship", "Mentoring"] },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Journey", href: "#journey" },
  { label: "Layli Skills", href: "#layli" },
];
