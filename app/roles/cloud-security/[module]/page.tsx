import { notFound } from "next/navigation";
import { CloudModulePage } from "../_components";
import { cloudModuleMap, cloudModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return cloudModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function CloudPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = cloudModuleMap[moduleSlug];

  if (!moduleItem) notFound();

  return <CloudModulePage moduleItem={moduleItem} />;
}
