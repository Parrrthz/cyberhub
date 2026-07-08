import { notFound } from "next/navigation";
import { OwaspModulePage } from "../_components";
import { owaspModuleMap, owaspModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return owaspModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function OwaspPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = owaspModuleMap[moduleSlug];

  if (!moduleItem) notFound();

  return <OwaspModulePage moduleItem={moduleItem} />;
}
