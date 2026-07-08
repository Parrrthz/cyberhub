import { notFound } from "next/navigation";
import { RedTeamModulePage } from "../_components";
import { redTeamModuleMap, redTeamModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return redTeamModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function RedTeamPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = redTeamModuleMap[moduleSlug];
  if (!moduleItem) notFound();
  return <RedTeamModulePage moduleItem={moduleItem} />;
}
