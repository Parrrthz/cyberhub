import { notFound } from "next/navigation";
import { ReportModulePage } from "../_components";
import { reportModuleMap, reportModules } from "../_content";

export const dynamicParams = false;

export function generateStaticParams() {
  return reportModules.map((moduleItem) => ({ module: moduleItem.slug }));
}

export default async function ReportPhasePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleSlug } = await params;
  const moduleItem = reportModuleMap[moduleSlug];

  if (!moduleItem) notFound();

  return <ReportModulePage moduleItem={moduleItem} />;
}
