import { notFound } from "next/navigation";
import { BlueTeamModulePage } from "../_components";
import { blueTeamModuleMap, blueTeamModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return blueTeamModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function BlueTeamPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = blueTeamModuleMap[moduleSlug];
  if (!moduleItem) notFound();
  return <BlueTeamModulePage moduleItem={moduleItem} />;
}
