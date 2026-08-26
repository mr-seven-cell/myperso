import {
  Globe,
  LayoutPanelTop,
  PenTool,
  Rocket,
  Database,
  Wrench,
  Package,
  MessagesSquare,
  AppWindow,
  Briefcase,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Website Development",
    description:
      "Fast, responsive, well-structured websites for brands and individuals — built with modern web technology and clean code.",
    deliverables: [
      "Custom responsive design",
      "SEO-optimised structure",
      "Cross-browser compatibility",
      "Performance-optimised images",
      "Mobile-first layout",
    ],
    icon: Globe,
  },
  {
    title: "Web Application Development",
    description:
      "Functional web applications with real logic, data flows and interactive features — from concept to deployment.",
    deliverables: [
      "Full-stack application architecture",
      "Database design and integration",
      "Authentication and user management",
      "API development",
      "Deployment and hosting setup",
    ],
    icon: AppWindow,
  },
  {
    title: "UI Implementation",
    description:
      "Turning Figma designs into precise, production-ready code — pixel-perfect interfaces that work exactly as designed.",
    deliverables: [
      "Pixel-perfect Figma-to-code conversion",
      "Responsive implementation",
      "Animation and micro-interactions",
      "Component library creation",
      "Design system documentation",
    ],
    icon: LayoutPanelTop,
  },
  {
    title: "UI/UX Design",
    description:
      "Clean, intuitive interfaces designed around real user needs — from wireframes to polished high-fidelity mockups.",
    deliverables: [
      "User research and analysis",
      "Wireframing and prototyping",
      "High-fidelity UI design in Figma",
      "Interactive prototype",
      "Design handoff documentation",
    ],
    icon: PenTool,
  },
  {
    title: "Landing Page Development",
    description:
      "Focused, high-converting pages that communicate clearly and turn visitors into customers or leads.",
    deliverables: [
      "Conversion-focused layout",
      "Clear call-to-action design",
      "Performance optimisation",
      "Analytics integration",
      "A/B testing readiness",
    ],
    icon: Rocket,
  },
  {
    title: "Business Website Development",
    description:
      "Professional online presences for businesses and organisations — establishing credibility and reaching new customers.",
    deliverables: [
      "Professional business layout",
      "Content management integration",
      "Contact forms and lead capture",
      "Google Maps and business info",
      "Social media integration",
    ],
    icon: Briefcase,
  },
  {
    title: "Database Integration",
    description:
      "Structured data storage, retrieval and management connected to your product — reliable and scalable data architecture.",
    deliverables: [
      "Database schema design",
      "CRUD operations",
      "Data validation and security",
      "Backup and recovery setup",
      "Performance optimisation",
    ],
    icon: Database,
  },
  {
    title: "Website Maintenance",
    description:
      "Regular updates, fixes and improvements that keep your site healthy, secure and performing well over time.",
    deliverables: [
      "Security updates and patches",
      "Performance monitoring",
      "Content updates",
      "Bug fixes and troubleshooting",
      "Uptime monitoring",
    ],
    icon: Wrench,
  },
  {
    title: "Digital Product Development",
    description:
      "End-to-end building of ideas into working digital products — from concept through design, development and launch.",
    deliverables: [
      "Product concept validation",
      "MVP development",
      "Iterative design and build",
      "User testing and feedback",
      "Launch preparation and support",
    ],
    icon: Package,
  },
  {
    title: "Technical Consultancy",
    description:
      "Practical guidance on technology choices, architecture decisions and execution strategy for your digital projects.",
    deliverables: [
      "Technology stack recommendation",
      "Architecture review",
      "Project scoping and planning",
      "Code review and audit",
      "Growth strategy consultation",
    ],
    icon: MessagesSquare,
  },
];
