export type Role = {
  title: string;
  slug: string;
  summary: string;
  level: string;
  skills: string[];
};

export const roles: Role[] = [
  {
    title: "VAPT",
    slug: "vapt",
    summary:
      "Find, validate, exploit safely, and report vulnerabilities in web apps, APIs, networks, and systems.",
    level: "Beginner to job-ready",
    skills: ["Networking", "Linux", "Web Security", "Burp Suite", "Reporting"],
  },
  {
    title: "SOC Analyst",
    slug: "soc",
    summary:
      "Monitor alerts, analyze logs, triage incidents, and help organizations detect attacks early.",
    level: "Beginner friendly",
    skills: ["SIEM", "Logs", "EDR", "Incident Triage", "MITRE ATT&CK"],
  },
  {
    title: "DFIR",
    slug: "dfir",
    summary:
      "Investigate compromised systems, collect evidence, analyze timelines, and support incident recovery.",
    level: "Intermediate",
    skills: ["Forensics", "Memory Analysis", "Timeline Analysis", "Malware Triage"],
  },
  {
    title: "Cloud Security",
    slug: "cloud-security",
    summary:
      "Secure AWS, Azure, and GCP environments using identity, network, logging, and posture controls.",
    level: "Intermediate",
    skills: ["IAM", "Cloud Networking", "Logging", "CSPM", "Hardening"],
  },
  {
    title: "Red Team",
    slug: "red-team",
    summary:
      "Simulate realistic adversary behavior to test detection, response, and organizational resilience.",
    level: "Advanced",
    skills: ["AD Security", "OPSEC", "Phishing Simulation", "Lateral Movement"],
  },
  {
    title: "Blue Team",
    slug: "blue-team",
    summary:
      "Build detections, harden systems, hunt threats, and improve defensive security operations.",
    level: "Beginner to intermediate",
    skills: ["Detection Engineering", "Threat Hunting", "Hardening", "Response"],
  },
  {
    title: "Malware Analysis",
    slug: "malware-analysis",
    summary:
      "Understand suspicious files through static and dynamic analysis in a controlled lab.",
    level: "Intermediate",
    skills: ["Static Analysis", "Dynamic Analysis", "Sandboxing", "Reverse Engineering"],
  },
  {
    title: "Threat Hunting",
    slug: "threat-hunting",
    summary:
      "Proactively search for attacker behavior using hypotheses, telemetry, and detection logic.",
    level: "Intermediate",
    skills: ["KQL", "Sigma", "ATT&CK", "Endpoint Telemetry"],
  },
  {
    title: "DevSecOps",
    slug: "devsecops",
    summary:
      "Add security checks into development pipelines without slowing teams down unnecessarily.",
    level: "Intermediate",
    skills: ["SAST", "DAST", "Secrets Scanning", "CI/CD", "Containers"],
  },
  {
    title: "GRC",
    slug: "grc",
    summary:
      "Work with policies, risk, compliance, audits, and security governance frameworks.",
    level: "Beginner friendly",
    skills: ["Risk", "ISO 27001", "SOC 2", "Policies", "Audits"],
  },
  {
    title: "IAM",
    slug: "iam",
    summary:
      "Manage identities, access permissions, authentication, authorization, and least privilege.",
    level: "Beginner to intermediate",
    skills: ["SSO", "MFA", "RBAC", "PAM", "Access Reviews"],
  },
  {
    title: "Network Security",
    slug: "network-security",
    summary:
      "Secure networks with segmentation, firewall rules, VPNs, IDS/IPS, and traffic analysis.",
    level: "Beginner to intermediate",
    skills: ["Firewalls", "VLANs", "VPN", "IDS/IPS", "Packet Analysis"],
  },
  {
    title: "API Security",
    slug: "api-security",
    summary:
      "Test REST and GraphQL APIs for authentication, authorization, data exposure, and abuse cases.",
    level: "Intermediate",
    skills: ["REST", "JWT", "OAuth", "Postman", "Burp Suite"],
  },
  {
    title: "Web Security",
    slug: "web-security",
    summary:
      "Learn browser, server, and application security through OWASP Top 10 style weaknesses.",
    level: "Beginner to intermediate",
    skills: ["HTTP", "XSS", "SQLi", "IDOR", "SSRF"],
  },
  {
    title: "Mobile Security",
    slug: "mobile-security",
    summary:
      "Assess Android and iOS apps, APIs, storage, traffic, and runtime security controls.",
    level: "Intermediate",
    skills: ["Android", "iOS", "Frida", "MobSF", "Reverse Engineering"],
  },
  {
    title: "Bug Bounty",
    slug: "bug-bounty",
    summary:
      "Practice ethical vulnerability hunting on approved programs with strong reporting discipline.",
    level: "Beginner to advanced",
    skills: ["Recon", "Web Testing", "API Testing", "Writing Reports"],
  },
  {
    title: "Active Directory Security",
    slug: "active-directory-security",
    summary:
      "Understand Windows domains, AD attacks, privilege escalation, and defensive hardening.",
    level: "Advanced",
    skills: ["Kerberos", "LDAP", "BloodHound", "Hardening", "Detection"],
  },
];
