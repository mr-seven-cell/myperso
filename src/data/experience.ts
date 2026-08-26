export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string;
  category: "Development" | "Entrepreneurship" | "Music" | "Other";
  description: string;
  achievements: string[];
  technologies?: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Founder & Lead Developer",
    organization: "KAMVA",
    period: "Present",
    category: "Entrepreneurship",
    description:
      "Building a Cameroon-focused property and marketplace platform from idea to product — owning the vision, design and engineering.",
    achievements: [
      "Defined the product concept and user experience",
      "Designed the interface in Figma before implementation",
      "Developing the platform with a modern web stack",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    role: "Freelance Web Developer & UI Builder",
    organization: "Independent",
    period: "Present",
    category: "Development",
    description:
      "Designing and building websites and web applications for clients, combining Figma-based UI/UX design with AI-assisted development workflows.",
    achievements: [
      "Deliver responsive, production-ready interfaces",
      "Translate ideas and sketches into working products",
      "Maintain clear professional documentation",
    ],
  },
  {
    role: "B.Sc. Computer Science — Final Year Project Work",
    organization: "University of Buea",
    period: "Final Year",
    category: "Development",
    description:
      "Applying computer science fundamentals — programming, databases, software development and networking — to practical academic and personal projects.",
    achievements: [
      "Coursework spanning programming, databases, operating systems and HCI",
      "Continuous personal project building outside class",
    ],
  },
  {
    role: "Musician — Piano, Bass Guitar & Vocals",
    organization: "Church & Community",
    period: "Ongoing",
    category: "Music",
    description:
      "Performing and serving as a musician across piano, bass guitar and vocals — developing discipline, teamwork and leadership through music.",
    achievements: [
      "Multi-instrument performance experience",
      "Team collaboration and musical leadership",
    ],
  },
];
