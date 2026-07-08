import type { LearningRole, LearningTopic, LessonDifficulty } from "@/types/progress";

const titleOverrides: Record<string, string> = {
  api: "API",
  aws: "AWS",
  cidr: "CIDR",
  cvss: "CVSS",
  dfir: "DFIR",
  dhcp: "DHCP",
  dns: "DNS",
  edr: "EDR",
  gcp: "GCP",
  http: "HTTP",
  https: "HTTPS",
  iam: "IAM",
  idor: "IDOR",
  ids: "IDS",
  ips: "IPS",
  ip: "IP",
  ipv4: "IPv4",
  ipv6: "IPv6",
  jwt: "JWT",
  mitre: "MITRE",
  nat: "NAT",
  oauth2: "OAuth 2.0",
  owasp: "OWASP",
  siem: "SIEM",
  soc: "SOC",
  soap: "SOAP",
  ssrf: "SSRF",
  tcp: "TCP",
  udp: "UDP",
  vapt: "VAPT",
  vlan: "VLAN",
  vpn: "VPN",
  xdr: "XDR",
  xml: "XML",
};

export const learningRoles: LearningRole[] = [
  "VAPT",
  "SOC",
  "DFIR",
  "Cloud Security",
  "Blue Team",
  "Red Team",
];

export function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => titleOverrides[word] ?? `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ")
    .replace("TCP IP", "TCP/IP")
    .replace("HTTP HTTPS", "HTTP & HTTPS")
    .replace("MITRE Attack", "MITRE ATT&CK")
    .replace("EDR XDR", "EDR & XDR");
}

function topicMetadata(slug: string, difficulty: LessonDifficulty = "Intermediate") {
  if (slug === "labs") return { estimatedReadingTime: 25, difficulty: "Practice" as const };
  if (slug === "interview-questions") return { estimatedReadingTime: 20, difficulty: "Intermediate" as const };
  return { estimatedReadingTime: difficulty === "Beginner" ? 8 : difficulty === "Advanced" ? 15 : 12, difficulty };
}

function createTopics(role: LearningRole, module: string, prefix: string, slugs: string[], difficulty: LessonDifficulty = "Intermediate"): LearningTopic[] {
  return slugs.map((slug) => {
    const href = `${prefix}/${slug}`;
    return { id: href, href, title: titleFromSlug(slug), role, module, ...topicMetadata(slug, difficulty) };
  });
}

function createNestedTopics(
  role: LearningRole,
  prefix: string,
  modules: Record<string, { difficulty: LessonDifficulty; topics: string[] }>,
): LearningTopic[] {
  return Object.entries(modules).flatMap(([moduleSlug, config]) =>
    config.topics.map((slug) => {
      const href = `${prefix}/${moduleSlug}/${slug}`;
      return {
        id: href,
        href,
        title: titleFromSlug(slug),
        role,
        module: titleFromSlug(moduleSlug),
        ...topicMetadata(slug, config.difficulty),
      };
    }),
  );
}

const networking = ["osi-model", "tcp-ip", "ipv4", "ipv6", "subnetting", "cidr", "ports", "dns", "dhcp", "nat", "routing", "switching", "vlan", "vpn", "proxy", "firewall", "ids", "ips", "wireshark", "packet-analysis", "interview-questions", "labs"];
const linux = ["linux-basics", "navigation-commands", "file-management", "search-text-processing", "permissions", "users-groups", "process-management", "networking-commands", "archives-compression", "package-management", "services-logs", "bash-scripting", "linux-for-vapt", "interview-questions", "labs"];
const webFundamentals = ["internet-working", "client-server", "browser-architecture", "html-basics", "css-basics", "javascript-basics", "web-servers", "databases", "cookies-sessions", "storage", "authentication", "authorization", "jwt", "cors", "google-request-flow", "interview-questions", "labs"];
const httpHttps = ["http-basics", "url-structure", "requests-responses", "http-methods", "status-codes", "headers", "content-types", "cookies", "sessions", "authentication-headers", "authorization-headers", "caching", "encoding", "https-basics", "tls-ssl", "certificates", "http2-http3", "websockets", "interview-questions", "labs"];
const burpSuite = ["installation", "proxy", "intercept", "target", "repeater", "intruder", "decoder", "comparer", "logger", "extensions", "scope", "http-history", "websocket-history", "session-handling", "macros", "collaborator", "interview-questions", "labs"];
const apiTesting = ["api-basics", "rest-api", "soap-api", "json", "xml", "endpoints", "parameters", "http-methods", "request-response", "authentication", "authorization", "api-keys", "bearer-token", "jwt", "oauth2", "postman", "burp-api-testing", "curl-api-testing", "rate-limiting", "broken-authentication", "broken-authorization", "idor", "mass-assignment", "excessive-data-exposure", "bola", "bfla", "ssrf", "graphql", "api-documentation", "methodology", "interview-questions", "labs"];
const owasp = ["broken-access-control", "cryptographic-failures", "injection", "insecure-design", "security-misconfiguration", "vulnerable-components", "authentication-failures", "integrity-failures", "logging-monitoring-failures", "ssrf", "methodology", "interview-questions", "labs"];
const reportWriting = ["what-is-report", "report-structure", "executive-summary", "scope", "methodology", "vulnerability-details", "risk-rating", "cvss", "proof-of-concept", "impact-analysis", "remediation", "screenshots", "references", "conclusion", "client-presentation", "sample-reports", "interview-questions", "labs"];
const soc = ["fundamentals", "networking", "linux", "windows", "active-directory", "log-analysis", "siem", "incident-response", "threat-hunting", "threat-intelligence", "mitre-attack", "edr-xdr", "email-security", "malware-fundamentals", "phishing-analysis", "detection-engineering", "interview-questions", "labs"];
const dfir = ["fundamentals", "incident-response", "disk-forensics", "memory-forensics", "log-analysis", "windows-forensics", "linux-forensics", "network-forensics", "malware-analysis", "email-forensics", "mobile-forensics", "file-system-forensics", "timeline-analysis", "enterprise-investigations", "chain-of-custody", "tools", "interview-questions", "labs"];
const cloud = ["fundamentals", "cloud-architecture", "shared-responsibility", "iam", "authentication-authorization", "storage-security", "compute-security", "network-security", "encryption", "logging-monitoring", "incident-response", "containers-docker", "kubernetes", "api-security", "aws", "azure", "gcp", "cloud-threats", "interview-questions", "labs"];
const blue = ["fundamentals", "network-defense", "windows-security", "linux-security", "active-directory-defense", "log-analysis", "threat-hunting", "siem", "edr-xdr", "incident-response", "malware-defense", "phishing-defense", "email-security", "mitre-attack", "detection-engineering", "system-hardening", "cloud-defense", "tools", "interview-questions", "labs"];
const red = ["fundamentals", "methodology", "reconnaissance", "enumeration", "initial-access", "exploitation", "privilege-escalation", "lateral-movement", "persistence", "command-control", "evasion-opsec", "active-directory", "cloud-red-teaming", "web-attacks", "network-attacks", "mitre-attack", "reporting-purple-team", "interview-questions", "labs"];

const linuxNested = {
  "linux-basics": { difficulty: "Beginner", topics: ["what-is-linux", "linux-distributions", "linux-file-system", "absolute-path", "relative-path"] },
  "navigation-commands": { difficulty: "Beginner", topics: ["pwd", "ls", "cd"] },
  "file-management": { difficulty: "Beginner", topics: ["mkdir", "touch", "cp", "mv", "rm", "cat", "less", "head", "tail", "nano", "vim-basics"] },
  "search-text-processing": { difficulty: "Intermediate", topics: ["grep", "find", "locate", "which", "whereis", "sort", "uniq", "wc", "cut", "tr", "awk", "sed", "xargs"] },
  permissions: { difficulty: "Intermediate", topics: ["chmod", "chown", "chgrp", "numeric-permissions", "symbolic-permissions", "suid", "sgid", "sticky-bit", "umask"] },
  "users-groups": { difficulty: "Intermediate", topics: ["useradd", "passwd", "usermod", "groupadd", "id", "whoami"] },
  "process-management": { difficulty: "Intermediate", topics: ["ps", "top", "htop", "kill", "killall", "jobs", "bg", "fg", "nice", "systemctl", "service"] },
  "networking-commands": { difficulty: "Intermediate", topics: ["ip-a", "ifconfig", "ping", "traceroute", "ss", "netstat", "dig", "nslookup", "host", "curl", "wget", "nc", "ssh", "scp"] },
  "archives-compression": { difficulty: "Beginner", topics: ["tar", "gzip", "gunzip", "zip", "unzip"] },
  "package-management": { difficulty: "Beginner", topics: ["apt", "dnf", "yum", "rpm", "dpkg"] },
  "services-logs": { difficulty: "Intermediate", topics: ["systemctl", "journalctl", "var-log", "auth-log", "syslog", "dmesg"] },
  "bash-scripting": { difficulty: "Intermediate", topics: ["variables", "input-output", "conditions", "loops", "functions", "automation-scripts"] },
  "linux-for-vapt": { difficulty: "Advanced", topics: ["file-enumeration", "permission-enumeration", "service-enumeration", "network-enumeration", "cron-jobs", "environment-variables", "suid-exploitation-basics", "path-misconfiguration", "log-analysis", "ssh-security-basics", "linux-privilege-escalation-basics", "linux-cheat-sheet"] },
} satisfies Record<string, { difficulty: LessonDifficulty; topics: string[] }>;

const webNested = {
  "internet-working": { difficulty: "Beginner", topics: ["how-internet-works", "ip-address", "dns-basics", "domain-name", "browser-request-flow", "cdn-basics"] },
  "client-server": { difficulty: "Beginner", topics: ["what-is-client", "what-is-server", "frontend-vs-backend", "request-response-model", "api-basics"] },
  "browser-architecture": { difficulty: "Intermediate", topics: ["browser-components", "rendering-engine", "javascript-engine", "dom", "cookies-storage", "developer-tools"] },
  "google-request-flow": { difficulty: "Intermediate", topics: ["dns-resolution", "tcp-connection", "tls-handshake", "http-request", "browser-rendering"] },
  "html-basics": { difficulty: "Beginner", topics: ["html-structure", "forms", "input-fields", "buttons", "tables", "links", "hidden-fields"] },
  "css-basics": { difficulty: "Beginner", topics: ["selectors", "classes", "ids", "layout", "flexbox", "grid"] },
  "javascript-basics": { difficulty: "Intermediate", topics: ["variables", "functions", "events", "dom-manipulation", "fetch-api", "json"] },
  "cookies-sessions": { difficulty: "Intermediate", topics: ["cookies", "sessions", "session-ids", "cookie-flags", "secure", "httponly", "samesite"] },
  storage: { difficulty: "Intermediate", topics: ["local-storage", "session-storage", "indexeddb-basics"] },
  cors: { difficulty: "Advanced", topics: ["same-origin-policy", "cors", "preflight-request", "access-control-allow-origin", "common-misconfigurations"] },
  authentication: { difficulty: "Advanced", topics: ["login-flow", "password-authentication", "mfa-basics", "session-authentication"] },
  authorization: { difficulty: "Advanced", topics: ["roles", "permissions", "rbac", "access-control"] },
  jwt: { difficulty: "Advanced", topics: ["jwt-structure", "header", "payload", "signature", "token-validation", "jwt-risks"] },
  "web-servers": { difficulty: "Intermediate", topics: ["apache", "nginx", "iis", "reverse-proxy", "load-balancer-basics"] },
  databases: { difficulty: "Intermediate", topics: ["sql-database", "nosql-database", "mysql", "postgresql", "mongodb-basics"] },
} satisfies Record<string, { difficulty: LessonDifficulty; topics: string[] }>;

export const learningTopics: LearningTopic[] = [
  ...createTopics("VAPT", "Networking", "/roles/vapt/networking", networking, "Beginner"),
  ...createTopics("VAPT", "Linux", "/roles/vapt/linux", linux, "Beginner"),
  ...createNestedTopics("VAPT", "/roles/vapt/linux", linuxNested),
  ...createTopics("VAPT", "Web Fundamentals", "/roles/vapt/web-fundamentals", webFundamentals, "Beginner"),
  ...createNestedTopics("VAPT", "/roles/vapt/web-fundamentals", webNested),
  ...createTopics("VAPT", "HTTP & HTTPS", "/roles/vapt/http-https", httpHttps),
  ...createTopics("VAPT", "Burp Suite", "/roles/vapt/burp-suite", burpSuite),
  ...createTopics("VAPT", "API Testing", "/roles/vapt/api-testing", apiTesting),
  ...createTopics("VAPT", "OWASP Top 10", "/roles/vapt/owasp-top-10", owasp),
  ...createTopics("VAPT", "Report Writing", "/roles/vapt/report-writing", reportWriting),
  ...createTopics("SOC", "SOC Analyst", "/roles/soc", soc),
  ...createTopics("DFIR", "DFIR", "/roles/dfir", dfir),
  ...createTopics("Cloud Security", "Cloud Security", "/roles/cloud-security", cloud),
  ...createTopics("Blue Team", "Blue Team", "/roles/blue-team", blue),
  ...createTopics("Red Team", "Red Team", "/roles/red-team", red),
];

const topicMap = new Map(learningTopics.map((topic) => [topic.href, topic]));
const dashboardPaths = new Set([
  "/roles",
  "/roles/vapt",
  "/roles/soc",
  "/roles/dfir",
  "/roles/cloud-security",
  "/roles/blue-team",
  "/roles/red-team",
  "/roles/vapt/networking",
  "/roles/vapt/linux",
  "/roles/vapt/web-fundamentals",
  "/roles/vapt/http-https",
  "/roles/vapt/burp-suite",
  "/roles/vapt/api-testing",
  "/roles/vapt/owasp-top-10",
  "/roles/vapt/report-writing",
]);

export function getRoleFromPath(pathname: string): LearningRole | null {
  if (pathname.startsWith("/roles/vapt")) return "VAPT";
  if (pathname.startsWith("/roles/soc")) return "SOC";
  if (pathname.startsWith("/roles/dfir")) return "DFIR";
  if (pathname.startsWith("/roles/cloud-security")) return "Cloud Security";
  if (pathname.startsWith("/roles/blue-team")) return "Blue Team";
  if (pathname.startsWith("/roles/red-team")) return "Red Team";
  return null;
}

export function getLearningTopic(pathname: string): LearningTopic | null {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const registered = topicMap.get(normalizedPath);
  if (registered) return registered;
  if (dashboardPaths.has(normalizedPath)) return null;

  const role = getRoleFromPath(normalizedPath);
  const segments = normalizedPath.split("/").filter(Boolean);
  if (!role || segments.length < 3) return null;

  const slug = segments.at(-1) ?? "topic";
  const moduleSlug = segments.length > 3 ? segments.at(-2) ?? role : role;
  return {
    id: normalizedPath,
    href: normalizedPath,
    title: titleFromSlug(slug),
    role,
    module: titleFromSlug(moduleSlug),
    ...topicMetadata(slug),
  };
}

export function getTopicById(topicId: string) {
  return topicMap.get(topicId) ?? getLearningTopic(topicId);
}

export function getTopicSequence(topic: LearningTopic) {
  const sequence = learningTopics.filter(
    (candidate) => candidate.role === topic.role && candidate.module === topic.module,
  );
  const index = sequence.findIndex((candidate) => candidate.id === topic.id);
  return {
    topics: index >= 0 ? sequence : [topic],
    index: index >= 0 ? index : 0,
    previous: index > 0 ? sequence[index - 1] : null,
    next: index >= 0 && index < sequence.length - 1 ? sequence[index + 1] : null,
  };
}
