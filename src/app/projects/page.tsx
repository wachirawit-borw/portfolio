import { redirect } from "next/navigation";
import { projectsSection } from "@/components/projects/projectsData";

// Keep old /projects links working. The only Projects UI lives on the homepage.
export default function ProjectsPage() {
  redirect(`/#${projectsSection.id}`);
}
