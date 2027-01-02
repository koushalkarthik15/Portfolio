import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import { getProjectBySlug } from "@/lib/data";

const project = getProjectBySlug("budgetatlas");

export const metadata = {
  title: project.title + " | " + project.tagline,
  description: project.summary,
  alternates: { canonical: project.detailUrl },
};

export default function BudgetAtlasPage() {
  return <ProjectCaseStudy project={project} />;
}
