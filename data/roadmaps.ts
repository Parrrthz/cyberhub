export type Roadmap = {
  title: string;
  slug: string;
  description: string;
  steps: string[];
};

export const roadmaps: Roadmap[] = [
  {
    title: "VAPT Roadmap",
    slug: "vapt",
    description:
      "A practical path from networking basics to web, API, network testing, labs, and reporting.",
    steps: [
      "Networking and Linux fundamentals",
      "HTTP, browsers, DNS, and web architecture",
      "Burp Suite, Nmap, Wireshark, FFUF, and Gobuster",
      "OWASP Top 10 and API testing",
      "Hands-on labs and professional report writing",
    ],
  },
  {
    title: "SOC Analyst Roadmap",
    slug: "soc",
    description:
      "Learn monitoring, log analysis, alert triage, incident handling, and detection basics.",
    steps: [
      "Networking, Windows, and Linux basics",
      "Logs, SIEM, EDR, and alert workflow",
      "Phishing, malware, brute force, and web attack triage",
      "MITRE ATT&CK mapping",
      "Incident notes, escalation, and reporting",
    ],
  },
  {
    title: "DFIR Roadmap",
    slug: "dfir",
    description:
      "Build investigation skills for endpoints, memory, timelines, evidence, and recovery.",
    steps: [
      "Operating system internals",
      "Evidence collection and chain of custody",
      "Timeline analysis and log correlation",
      "Memory and disk forensics",
      "Incident report and lessons learned",
    ],
  },
  {
    title: "Cloud Security Roadmap",
    slug: "cloud-security",
    description:
      "Understand cloud identity, networking, logging, hardening, posture management, and incident response.",
    steps: [
      "Cloud fundamentals and shared responsibility",
      "IAM, MFA, roles, policies, and least privilege",
      "VPC/VNet networking and security groups",
      "Logging, monitoring, and cloud threat detection",
      "Storage, container, and workload hardening",
    ],
  },
  {
    title: "Red Team Roadmap",
    slug: "red-team",
    description:
      "Move from offensive fundamentals to controlled adversary simulation and reporting.",
    steps: [
      "VAPT and scripting fundamentals",
      "Recon, initial access, and payload safety",
      "Active Directory attack paths",
      "Lateral movement and privilege escalation",
      "Detection-aware reporting and debriefs",
    ],
  },
  {
    title: "Blue Team Roadmap",
    slug: "blue-team",
    description:
      "Learn hardening, detection engineering, threat hunting, and response improvement.",
    steps: [
      "Security fundamentals and baseline hardening",
      "Logs, SIEM rules, and detection logic",
      "Endpoint, network, and cloud monitoring",
      "Threat hunting with hypotheses",
      "Response playbooks and tuning",
    ],
  },
];
