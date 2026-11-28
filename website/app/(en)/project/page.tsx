import type { Metadata } from "next";

import { ProjectView } from "@/components/views/project-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("project", "en");

export default function ProjectPage() {
  return <ProjectView locale="en" />;
}