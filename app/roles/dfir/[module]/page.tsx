import { notFound } from "next/navigation";
import { DfirModulePage } from "../_components";
import { dfirModuleMap, dfirModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return dfirModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function DfirPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = dfirModuleMap[moduleSlug];

  if (!moduleItem) notFound();

  return <DfirModulePage moduleItem={moduleItem} />;
}
