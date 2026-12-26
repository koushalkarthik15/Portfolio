import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import { getProjectBySlug } from "@/lib/data";

export default function CrisisPilotPage() {
  return <ProjectCaseStudy project={getProjectBySlug("crisispilot")} />;
}
