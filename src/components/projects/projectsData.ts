export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  liveUrl?: string;
  sourceUrl?: string;
};

// The single source of truth for the Projects section.
export const projectsSection = {
  id: "projects",
  title: "Personal Projects",
  intro:
    "A collection of personal projects showcasing my technical skills and interest in web development with a focus on responsive design and user experience.",
  autoDelayMs: 5000,
  maxVisibleCards: 3,
} as const;

// Add another project object here to automatically enable the carousel.
// Each id must be unique; keep preview images under public/pictures/.
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "zurfrk-shoes",
    title: "ZURFRK Men’s Shoes",
    category: "Web project",
    year: "2024",
    description:
      "A responsive footwear showcase focused on modern design and user experience",
    image: {
      src: "/pictures/zurfrk-shoes.webp",
      alt: "ZURFRK footwear landing page",
      width: 1080,
      height: 510,
    },
    liveUrl: "https://zurfrk-sneakers.vercel.app/",
  },
  {
    id: "zurfrk-toolkit",
    title: "ZURFRK Toolkit",
    category: "Web utility",
    year: "2026",
    description:
      "A browser-based toolkit for tracking work performance and decoding redirect URLs",
    image: {
      src: "/pictures/zurfrk-toolkit.webp",
      alt: "ZURFRK Toolkit interface",
      width: 1080,
      height: 510,
    },
    liveUrl: "https://zurfrk-toolkit.vercel.app/",
  },
  {
    id: "zurfrk-residence",
    title: "ZURFRK Residence",
    category: "Web project",
    year: "2027",
    description:
      "A responsive real estate listing platform focused on modern design and user experience",
    image: {
      src: "/pictures/zurfrk-residence.webp",
      alt: "ZURFRK Residence interface",
      width: 1080,
      height: 510,
    },
    liveUrl: "https://zurfrk-residence.vercel.app/",
  },
];
