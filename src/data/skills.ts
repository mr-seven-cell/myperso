import {
  Code2,
  Palette,
  Briefcase,
  UserRound,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SkillGroup = {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "technology",
    title: "Technology",
    icon: Code2,
    description: "Core engineering and product-building capability.",
    skills: [
      "Software Development",
      "Web Development",
      "Web Application Development",
      "Database Integration",
      "Digital Product Development",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: Layers,
    description: "Modern interfaces built with current web tooling.",
    skills: [
      "JavaScript",
      "TypeScript",
      "HTML & CSS",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    icon: Palette,
    description: "Designing clean, intuitive, responsive experiences.",
    skills: [
      "UI/UX Design",
      "Figma",
      "UI Implementation with Code",
      "AI-Assisted UI Development",
      "Responsive Web Design",
    ],
  },
  {
    id: "business",
    title: "Business & Productivity",
    icon: Briefcase,
    description: "The commercial and organisational side of the work.",
    skills: [
      "Entrepreneurship",
      "Data Entry",
      "Microsoft Excel",
      "Microsoft Word",
      "Professional Documentation",
    ],
  },
  {
    id: "personal",
    title: "Personal & Professional",
    icon: UserRound,
    description: "How I think, lead and keep growing.",
    skills: [
      "Creativity",
      "Leadership",
      "Problem Solving",
      "Critical Thinking",
      "Continuous Learning",
    ],
  },
];

export const currentlyLearning = [
  { name: "Advanced TypeScript", note: "Types as design tools" },
  { name: "System Design", note: "Architecture at scale" },
  { name: "Cloud Technologies", note: "Deployment and infrastructure" },
  { name: "AI-Assisted Development", note: "Building faster with AI tooling" },
  { name: "Software Architecture", note: "Structuring maintainable systems" },
] as const;
