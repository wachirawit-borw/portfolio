export type ArchiveProject = {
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

// Add or edit your projects here. The main website does not import this list.
export const archiveProjects: ArchiveProject[] = [
  {
    id: "zurfrk-shoes",
    title: "ZURFRK Men’s Shoes",
    category: "Web projects",
    year: "2024",
    description: "A mobile-first landing page for a footwear brand.",
    image: {
      src: "/pictures/zurfrk-shoes.webp",
      alt: "ZURFRK footwear landing page",
      width: 1080,
      height: 510,
    },
    liveUrl: "https://zurfrk-landing-page.vercel.app/",
  },
];
