import type { Metadata } from "next";
import { ProjectsHome } from "@/components/app/ProjectsHome";

// Só se desenha depois de o SessionProvider confirmar a sessão no browser.
export const instant = false;

export const metadata: Metadata = {
  title: "Obras",
};

export default function ProjectsPage() {
  return <ProjectsHome />;
}
