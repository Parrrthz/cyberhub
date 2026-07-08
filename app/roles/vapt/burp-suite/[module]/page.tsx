import { notFound } from "next/navigation";
import { BurpModulePage } from "../_components";
import { burpModuleMap, burpModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return burpModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function BurpPhasePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleSlug } = await params;
  const moduleItem = burpModuleMap[moduleSlug];

  if (!moduleItem) {
    notFound();
  }

  return <BurpModulePage moduleItem={moduleItem} />;
}
