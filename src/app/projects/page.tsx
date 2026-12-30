import type { Metadata } from "next";
import ProjectsArchive from "@/components/projects/ProjectsArchive";

export const metadata: Metadata = {
  title: "Project Archive | ZURFRK",
  description: "Explore personal projects by Wachirawit Borwonsuk.",
  openGraph: {
    title: "Project Archive | ZURFRK",
    description: "Explore personal projects by Wachirawit Borwonsuk.",
    url: "https://zurfrk.vercel.app/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
