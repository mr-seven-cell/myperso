export type ApproachStep = {
  name: string;
  description: string;
};

export const approachSteps: ApproachStep[] = [
  {
    name: "Idea",
    description: "Every build starts with a raw idea worth exploring.",
  },
  {
    name: "Understand",
    description: "I focus on understanding the problem before touching any tool.",
  },
  {
    name: "Design",
    description: "A practical solution takes shape — in flows, wireframes and Figma.",
  },
  {
    name: "Build",
    description: "The right technology brings the design to life as a working product.",
  },
  {
    name: "Test",
    description: "Real usage reveals what theory never shows.",
  },
  {
    name: "Improve",
    description: "Continuous refinement until the experience feels right.",
  },
  {
    name: "Deliver",
    description: "A finished product that solves the problem it set out to solve.",
  },
];

export const whatIDo = [
  {
    title: "Software Development",
    description: "Building modern web applications and digital platforms.",
  },
  {
    title: "Product Development",
    description: "Turning ideas into functional digital products.",
  },
  {
    title: "UI/UX",
    description: "Designing interfaces that are clean, intuitive and responsive.",
  },
  {
    title: "Technology",
    description: "Exploring modern technologies and applying them to practical problems.",
  },
  {
    title: "Entrepreneurship",
    description: "Building and experimenting with digital businesses and products.",
  },
  {
    title: "Music",
    description: "Piano performance, worship music and musical development.",
  },
] as const;

export const entrepreneurship = {
  heading: "Entrepreneurship",
  paragraphs: [
    "I am interested in building technology-based businesses and digital products that solve real-world problems.",
    "My goal is to combine technical knowledge, creativity, and entrepreneurship to transform ideas into useful products, services, and sustainable opportunities.",
  ],
};

export const music = {
  instruments: ["Piano", "Bass Guitar", "Vocals"],
  intro:
    "Technology is not my only creative outlet. I am also a musician — music has strengthened my creativity, discipline, teamwork, leadership, and ability to communicate through different forms of expression.",
  gallery: [
    { src: "/images/music-1.jpeg", alt: "Samuel at the piano" },
    { src: "/images/music-2.jpeg", alt: "Playing bass guitar" },
    { src: "/images/music-3.jpeg", alt: "Leading music with vocals" },
  ],
} as const;
