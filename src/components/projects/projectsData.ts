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

// Add another project object here to automatically enable the carousel.
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "zurfrk-shoes",
    title: "ZURFRK Men’s Shoes",
    category: "Web project",
    year: "2024",
    description: "A mobile-first landing page for a footwear brand.",
    image: {
      src: "/pictures/zurfrk-shoes.webp",
      alt: "ZURFRK footwear landing page",
      width: 1080,
      height: 510,
    },
    liveUrl: "https://zurfrk-sneakers.vercel.app/",
  },
];
