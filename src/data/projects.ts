export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  problem?: string;
  objective?: string;
  solution?: string;
  role?: string;
  features: string[];
  technologies: string[];
  status: "Live" | "In Development" | "Coming Soon";
  image?: string;
  liveUrl?: string;
  sourceUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "kamva",
    name: "KAMVA",
    category: "Marketplace Platform",
    tagline:
      "A Cameroon-focused property and marketplace platform connecting buyers, sellers and renters.",
    description:
      "KAMVA is a modern digital platform built for the Cameroonian market. It brings property and product listings into one trustworthy, well-designed system — replacing fragmented informal channels with a structured, searchable marketplace.",
    problem:
      "Finding and listing property and goods in Cameroon is fragmented across informal channels — WhatsApp groups, word of mouth and scattered listings — with no reliable structure, trust mechanism or modern user experience.",
    objective:
      "Build a centralised, modern platform that brings order, trust and a premium user experience to how people find and list property and products in Cameroon.",
    solution:
      "Designed and developing a full-stack web application with a clean, mobile-first interface. Built with modern web technology to ensure fast performance, intuitive navigation and a trustworthy listing system tailored to the Cameroonian market.",
    role: "Founder & Lead Developer",
    features: [
      "Property and marketplace listings",
      "Advanced search and filtering",
      "Mobile-first responsive design",
      "Modern, trustworthy user interface",
      "Built specifically for Cameroon",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    status: "In Development",
    featured: true,
  },
  {
    slug: "myperso",
    name: "MYPERSO",
    category: "Personal Brand Platform",
    tagline:
      "My personal digital identity platform — showcasing skills, projects, services and creative journey.",
    description:
      "MYPERSO is my personal digital identity platform. It presents my complete professional identity — development, design, entrepreneurship and music — as one coherent, premium brand experience. Built from scratch with Next.js, TypeScript and Tailwind CSS.",
    problem:
      "A developer's online presence should communicate more than just a list of projects. MYPERSO was designed to present a complete professional identity — the person, the skills, the work and the vision — in one polished platform.",
    objective:
      "Create a premium personal portfolio that communicates who I am, what I build and what I offer — with excellent design, performance and accessibility.",
    solution:
      "Built a multi-page portfolio with a lemon-green design system, dark/light mode, centralised data architecture, SEO optimisation, responsive layouts and smooth animations. Every section is editable from a single data layer.",
    role: "Creator & Developer",
    features: [
      "Premium lemon-green design system",
      "Fully responsive, mobile-intentional layout",
      "Dark / light mode with persistence",
      "Centralised data architecture for easy updates",
      "SEO, performance and accessibility focused",
      "Multi-page portfolio architecture",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Live",
    liveUrl: "/",
    featured: true,
  },
  {
    slug: "greenleafx",
    name: "GreenLeafX",
    category: "Information & E-commerce Platform",
    tagline:
      "A modern global cannabis information and e-commerce-style platform.",
    description:
      "GreenLeafX is a modern global platform for cannabis information and e-commerce-style browsing. It includes a structured product system, pricing logic, administration layer and responsible legal and age-gating considerations.",
    problem:
      "Cannabis-related information online is scattered, unreliable and often poorly presented. GreenLeafX organises it into a clean, modern platform with responsible access controls and professional product presentation.",
    objective:
      "Build a comprehensive, legally-aware platform that provides trustworthy cannabis information and a modern e-commerce-style browsing experience.",
    solution:
      "Developed a structured platform with a clean product system, tiered pricing, administration area and age-gating — designed with legal compliance and responsible content presentation in mind.",
    role: "Developer",
    features: [
      "Structured information and product system",
      "Tiered pricing and product plans",
      "Administration dashboard",
      "Legal compliance and age-gating",
      "Modern, clean product presentation",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "In Development",
    featured: false,
  },
];
