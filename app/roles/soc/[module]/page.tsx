import { notFound } from "next/navigation";
import { SocModulePage } from "../_components";
import { socModuleMap, socModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return socModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function SocPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = socModuleMap[moduleSlug];

  if (!moduleItem) notFound();

  return <SocModulePage moduleItem={moduleItem} />;
}
