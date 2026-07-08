import { notFound } from "next/navigation";
import { ApiModulePage } from "../_components";
import { apiModuleMap, apiModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return apiModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function ApiPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = apiModuleMap[moduleSlug];

  if (!moduleItem) notFound();

  return <ApiModulePage moduleItem={moduleItem} />;
}
