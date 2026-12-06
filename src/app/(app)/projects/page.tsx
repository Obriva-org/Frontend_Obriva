import type { Metadata } from "next";
import { ProjectsHome } from "@/components/app/ProjectsHome";

// Só aparece depois de o SessionProvider confirmar a sessão: ver (app)/layout.tsx.
export const instant = false;

export const metadata: Metadata = {
  title: "Obras",
};

export default function ProjectsPage() {
  return <ProjectsHome />;
}
