import ProjectCaseStudy from "@/components/ui/ProjectCaseStudy";
import { getProjectBySlug } from "@/lib/data";

const project = getProjectBySlug("qrshield");

export const metadata = {
  title: project.title + " | " + project.tagline,
  description: project.summary,
  alternates: { canonical: project.detailUrl },
};

export default function QRShieldPage() {
  return <ProjectCaseStudy project={project} />;
}
