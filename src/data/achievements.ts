export type Achievement = {
  year: string;
  title: string;
  description: string;
  kind: "Academic" | "Project" | "Music" | "Milestone";
};

export const achievements: Achievement[] = [
  {
    year: "Foundation",
    title: "First School Leaving Certificate",
    description: "Successfully completed primary education.",
    kind: "Academic",
  },
  {
    year: "O-Level",
    title: "Ordinary Level Certificate — 10 papers passed",
    description:
      "Including A grades in Mathematics, Economics, Chemistry and Physics.",
    kind: "Academic",
  },
  {
    year: "A-Level",
    title: "Advanced Level Certificate — 5 papers passed",
    description:
      "Mathematics, Chemistry, Biology, ICT and Physics.",
    kind: "Academic",
  },
  {
    year: "University",
    title: "B.Sc. Computer Science — University of Buea",
    description:
      "Final year, with focus across software development, web technologies and databases.",
    kind: "Academic",
  },
  {
    year: "Now",
    title: "Building KAMVA & MYPERSO",
    description:
      "Founder-led product development: a Cameroon-focused marketplace platform and this personal identity platform.",
    kind: "Project",
  },
];
