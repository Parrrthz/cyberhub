import { learningTopics } from "@/data/learningTopics";
import { tools } from "@/data/tools";

export type SearchResultType = "Lesson" | "Lab" | "Interview" | "Tool" | "Role";

export type SearchIndexItem = {
  id: string;
  title: string;
  context: string;
  type: SearchResultType;
  description: string;
  href: string;
  keywords: string[];
};

const rolePages: SearchIndexItem[] = [
  { id: "role-vapt", title: "VAPT", context: "Cybersecurity Role", type: "Role", description: "Learn vulnerability assessment, penetration testing, practical exploitation, and professional reporting.", href: "/roles/vapt", keywords: ["pentest", "penetration testing", "vulnerability assessment"] },
  { id: "role-soc", title: "SOC Analyst", context: "Cybersecurity Role", type: "Role", description: "Learn alert monitoring, SIEM, log analysis, detection, triage, and incident response.", href: "/roles/soc", keywords: ["security operations center", "siem", "analyst"] },
  { id: "role-dfir", title: "DFIR", context: "Cybersecurity Role", type: "Role", description: "Study digital forensics, evidence handling, investigation workflows, and incident response.", href: "/roles/dfir", keywords: ["forensics", "incident response", "investigation"] },
  { id: "role-cloud", title: "Cloud Security", context: "Cybersecurity Role", type: "Role", description: "Secure AWS, Azure, GCP, cloud identities, workloads, networks, logs, and containers.", href: "/roles/cloud-security", keywords: ["aws", "azure", "gcp", "iam"] },
  { id: "role-blue", title: "Blue Team", context: "Cybersecurity Role", type: "Role", description: "Build defensive skills across monitoring, hardening, threat hunting, and detection engineering.", href: "/roles/blue-team", keywords: ["defense", "detection", "threat hunting"] },
  { id: "role-red", title: "Red Team", context: "Cybersecurity Role", type: "Role", description: "Learn authorized adversary simulation, reconnaissance, exploitation, and attack-path reporting.", href: "/roles/red-team", keywords: ["offensive security", "adversary simulation", "exploitation"] },
];

const vaptModules: SearchIndexItem[] = [
  ["Networking", "/roles/vapt/networking", "Protocols, addressing, routing, traffic analysis, and network security foundations."],
  ["Linux", "/roles/vapt/linux", "Linux commands, permissions, services, logs, scripting, and VAPT enumeration."],
  ["Web Fundamentals", "/roles/vapt/web-fundamentals", "Browsers, servers, HTML, JavaScript, sessions, authentication, and web security foundations."],
  ["HTTP & HTTPS", "/roles/vapt/http-https", "Requests, responses, headers, methods, cookies, TLS, certificates, and web traffic."],
  ["Burp Suite", "/roles/vapt/burp-suite", "Intercept, inspect, modify, and replay web and API traffic during authorized testing."],
  ["API Testing", "/roles/vapt/api-testing", "REST, SOAP, authentication, authorization, Postman, Burp, and API vulnerabilities."],
  ["OWASP Top 10", "/roles/vapt/owasp-top-10", "Learn common web application risks, testing workflows, impact, and remediation."],
  ["Report Writing", "/roles/vapt/report-writing", "Turn technical findings into reproducible, risk-focused professional VAPT reports."],
].map(([title, href, description]) => ({
  id: `module-${href}`,
  title,
  context: "VAPT Module",
  type: "Lesson" as const,
  description,
  href,
  keywords: [title, "vapt", "module"],
}));

const learningItems: SearchIndexItem[] = learningTopics.map((topic) => {
  const isLab = topic.href.endsWith("/labs");
  const isInterview = topic.href.endsWith("/interview-questions");
  const type: SearchResultType = isLab ? "Lab" : isInterview ? "Interview" : "Lesson";

  return {
    id: topic.id,
    title: topic.title,
    context: `${topic.role} / ${topic.module}`,
    type,
    description: isLab
      ? `Hands-on ${topic.module} exercises for safe, practical cybersecurity learning.`
      : isInterview
        ? `${topic.module} interview questions and concise answers for revision and job preparation.`
        : `Study ${topic.title} in the ${topic.module} learning path with practical security context.`,
    href: topic.href,
    keywords: [topic.role, topic.module, topic.difficulty, topic.title],
  };
});

const toolItems: SearchIndexItem[] = tools.map((tool) => ({
  id: `tool-${tool.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  title: tool.name,
  context: tool.category,
  type: "Tool",
  description: tool.usedFor,
  href: "/tools",
  keywords: [tool.category, tool.beginnerUse, "cybersecurity tool"],
}));

const supportingPages: SearchIndexItem[] = [
  { id: "global-labs", title: "CyberHub Labs", context: "Practice", type: "Lab", description: "Browse practical cybersecurity labs across CyberHub learning paths.", href: "/labs", keywords: ["practice", "hands-on", "exercises"] },
  { id: "global-interviews", title: "Interview Questions", context: "Job Preparation", type: "Interview", description: "Review cybersecurity interview questions across technical roles and modules.", href: "/interview-questions", keywords: ["answers", "job", "revision"] },
];

export const searchIndex: SearchIndexItem[] = [
  ...rolePages,
  ...vaptModules,
  ...learningItems,
  ...toolItems,
  ...supportingPages,
];

function normalized(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function searchCyberHub(query: string) {
  const terms = normalized(query).split(" ").filter(Boolean);
  if (terms.length === 0) return [];

  return searchIndex
    .map((item) => {
      const title = normalized(item.title);
      const context = normalized(item.context);
      const searchable = normalized([item.title, item.context, item.type, item.description, ...item.keywords].join(" "));
      if (!terms.every((term) => searchable.includes(term))) return null;

      const score = terms.reduce((total, term) => {
        if (title === term) return total + 12;
        if (title.startsWith(term)) return total + 8;
        if (title.includes(term)) return total + 5;
        if (context.includes(term)) return total + 3;
        return total + 1;
      }, 0);

      return { item, score };
    })
    .filter((result): result is { item: SearchIndexItem; score: number } => result !== null)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .map(({ item }) => item);
}
