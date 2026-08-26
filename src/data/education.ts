export const education = {
  degree: "B.Sc. Computer Science",
  institution: "University of Buea",
  status: "Final Year",
  description:
    "Currently completing a Bachelor's degree in Computer Science, with interests spanning software development, web technologies, UI/UX, databases, networking, cybersecurity, and technology entrepreneurship.",
  areas: [
    "Programming",
    "Databases",
    "Operating Systems",
    "Human-Computer Interaction",
    "Java",
    "Functional Programming",
    "Software Development",
    "Networking",
    "Cybersecurity",
  ],
} as const;

export type TimelineItem = {
  title: string;
  period: string;
  description: string;
};

export const personalTimeline: TimelineItem[] = [
  {
    title: "Education",
    period: "The foundation",
    description:
      "From First School Leaving Certificate through Ordinary and Advanced Levels — building strong foundations in mathematics and the sciences.",
  },
  {
    title: "University of Buea",
    period: "B.Sc. Computer Science",
    description:
      "Deepening the craft: programming, databases, operating systems, HCI and software development.",
  },
  {
    title: "Learning & Building",
    period: "Continuous",
    description:
      "Modern web technologies, UI/UX design with Figma, and AI-assisted development — applied immediately in real projects.",
  },
  {
    title: "Projects",
    period: "KAMVA · MYPERSO · GreenLeafX",
    description:
      "Turning ideas into real platforms — from a Cameroon-focused marketplace to this personal identity system.",
  },
  {
    title: "Experience",
    period: "Growing",
    description:
      "Freelance development, product leadership and musical performance — building discipline, teamwork and vision.",
  },
  {
    title: "Vision",
    period: "What's next",
    description:
      "Building technology-based businesses and digital products that solve real-world problems across Africa and beyond.",
  },
];
