import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import { getProjectBySlug } from "@/lib/data";

export default function EcoSpherePage() {
  return <ProjectCaseStudy project={getProjectBySlug("ecosphere")} />;
}
