import { notFound } from "next/navigation";
import { WebIndividualTopicPage } from "../../_components";
import { webModules, webModuleMap } from "../../_content";

export function generateStaticParams() {
  return webModules.flatMap((module) =>
    module.topics.map((topic) => ({
      module: module.slug,
      topic: topic.slug,
    })),
  );
}

export default async function WebFundamentalsTopicPage({
  params,
}: {
  params: Promise<{ module: string; topic: string }>;
}) {
  const { module: moduleSlug, topic: topicSlug } = await params;
  const moduleItem = webModuleMap[moduleSlug];
  const topic = moduleItem?.topics.find((item) => item.slug === topicSlug);

  if (!moduleItem || !topic) {
    notFound();
  }

  return <WebIndividualTopicPage module={moduleItem} topic={topic} />;
}
