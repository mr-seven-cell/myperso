export type NavLink = {
  label: string;
  href: string;
};

export const navigation: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
};

export const posts: BlogPost[] = [];
