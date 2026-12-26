import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import { getProjectBySlug } from "@/lib/data";

export default function QRShieldPage() {
  return <ProjectCaseStudy project={getProjectBySlug("qrshield")} />;
}
