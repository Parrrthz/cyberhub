import { notFound } from "next/navigation";
import { LinuxTopicPage } from "../../_components";
import { linuxModuleMap } from "../../_content";

const linuxModule = linuxModuleMap["search-text-processing"];

export function generateStaticParams() {
  return linuxModule.topics.map((topic) => ({ topic: topic.slug }));
}

export default async function SearchTextProcessingTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic: topicSlug } = await params;
  const topic = linuxModule.topics.find((item) => item.slug === topicSlug);

  if (!topic) {
    notFound();
  }

  return <LinuxTopicPage module={linuxModule} topic={topic} />;
}
