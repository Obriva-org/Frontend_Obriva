import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectOverview } from "@/components/app/ProjectOverview";

// Só aparece depois de o SessionProvider confirmar a sessão: ver (app)/layout.tsx.
export const instant = false;

export const metadata: Metadata = {
  title: "Obra",
};

export default function ProjectPage() {
  return (
    <Suspense fallback={<p role="status" className="text-text-secondary">A carregar a obra…</p>}>
      <ProjectOverview />
    </Suspense>
  );
}
