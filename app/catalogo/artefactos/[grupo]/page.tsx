import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Playfair_Display } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import ArtifactWorkspace from "@/components/artifacts/ArtifactWorkspace";
import { ARTIFACT_GROUPS, getArtifactGroup } from "@/lib/artifacts";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--cat-serif" });

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTIFACT_GROUPS.map((g) => ({ grupo: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ grupo: string }> }): Promise<Metadata> {
  const group = getArtifactGroup((await params).grupo);
  return { title: group ? `Artefactos · ${group.tab} — CUVÉE` : "Artefactos — CUVÉE" };
}

// Espacio de una categoría de Artefactos & Componentes, con la estética del catálogo.
export default async function ArtifactGroupPage({ params }: { params: Promise<{ grupo: string }> }) {
  const group = getArtifactGroup((await params).grupo);
  if (!group) notFound();

  return (
    <main className={`catalogo-bg min-h-dvh ${serif.variable}`}>
      <SiteNav />
      <ArtifactWorkspace group={group} />
    </main>
  );
}
