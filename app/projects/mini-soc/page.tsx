import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import { getProjectBySlug } from "@/lib/data";

export default function MiniSOCPage() {
  return <ProjectCaseStudy project={getProjectBySlug("mini-soc")} />;
}
