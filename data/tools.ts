export type ToolSection = "Recon" | "Web Testing" | "API Testing" | "SOC/SIEM" | "DFIR" | "Cloud" | "Blue Team" | "Red Team";

export type Tool = {
  name: string;
  section: ToolSection;
  category: string;
  usedFor: string;
  beginnerUse: string;
  href?: string;
};

export const toolSections: ToolSection[] = ["Recon", "Web Testing", "API Testing", "SOC/SIEM", "DFIR", "Cloud", "Blue Team", "Red Team"];

export const tools: Tool[] = [
  { name: "Nmap", section: "Recon", category: "Network Scanning", usedFor: "Host discovery, port scanning, service detection, and network mapping.", beginnerUse: "Scan a lab machine and explain every discovered service.", href: "/roles/vapt/networking/ports" },
  { name: "Amass", section: "Recon", category: "Asset Discovery", usedFor: "Discover subdomains and map an authorized organization's external attack surface.", beginnerUse: "Enumerate domains you own or an approved training target.", href: "/roles/red-team/reconnaissance" },
  { name: "Burp Suite", section: "Web Testing", category: "Intercepting Proxy", usedFor: "Intercept, modify, replay, and analyze HTTP/HTTPS traffic during authorized web testing.", beginnerUse: "Capture a lab request and send it to Repeater.", href: "/roles/vapt/burp-suite" },
  { name: "FFUF", section: "Web Testing", category: "Web Fuzzing", usedFor: "Discover directories, files, virtual hosts, and parameters with controlled wordlists.", beginnerUse: "Find hidden paths on an intentionally vulnerable lab.", href: "/roles/red-team/web-attacks" },
  { name: "Postman", section: "API Testing", category: "API Client", usedFor: "Send API requests, manage collections, test authentication, and inspect responses.", beginnerUse: "Build GET and POST requests against a practice REST API.", href: "/roles/vapt/api-testing/postman" },
  { name: "curl", section: "API Testing", category: "Command-line HTTP", usedFor: "Send reproducible HTTP requests and inspect headers, bodies, redirects, and API behavior.", beginnerUse: "Request a lab endpoint with verbose output and custom headers.", href: "/roles/vapt/api-testing/curl-api-testing" },
  { name: "Splunk", section: "SOC/SIEM", category: "SIEM", usedFor: "Search, correlate, visualize, and alert on security and operational event data.", beginnerUse: "Search failed logins and summarize source, user, and timeline.", href: "/roles/soc/siem" },
  { name: "Wazuh", section: "SOC/SIEM", category: "Security Monitoring", usedFor: "Collect endpoint telemetry, monitor integrity, detect threats, and support compliance visibility.", beginnerUse: "Review a lab endpoint alert and identify supporting evidence.", href: "/roles/soc/edr-xdr" },
  { name: "Autopsy", section: "DFIR", category: "Disk Forensics", usedFor: "Analyze forensic disk images, filesystems, deleted files, metadata, and artifacts.", beginnerUse: "Open a training image and build a small file activity timeline.", href: "/roles/dfir/disk-forensics" },
  { name: "Volatility", section: "DFIR", category: "Memory Forensics", usedFor: "Analyze memory captures for processes, network activity, injected code, and investigation artifacts.", beginnerUse: "List processes in a safe memory sample and flag anomalies.", href: "/roles/dfir/memory-forensics" },
  { name: "Prowler", section: "Cloud", category: "Cloud Posture Review", usedFor: "Assess cloud configurations against security best practices and compliance controls.", beginnerUse: "Review findings from a sandbox AWS account and prioritize risk.", href: "/roles/cloud-security/aws" },
  { name: "ScoutSuite", section: "Cloud", category: "Multi-cloud Audit", usedFor: "Collect and present cloud configuration risks across supported providers.", beginnerUse: "Run against a training tenant and inspect IAM and storage findings.", href: "/roles/cloud-security/cloud-threats" },
  { name: "Wireshark", section: "Blue Team", category: "Packet Analysis", usedFor: "Inspect protocols, DNS activity, TCP sessions, and suspicious network traffic.", beginnerUse: "Capture a DNS lookup and explain query and response packets.", href: "/roles/vapt/networking/wireshark" },
  { name: "Suricata", section: "Blue Team", category: "Network Detection", usedFor: "Inspect network traffic with signatures and generate security alerts for investigation.", beginnerUse: "Review a sample alert and correlate it with packet evidence.", href: "/roles/blue-team/network-defense" },
  { name: "Metasploit", section: "Red Team", category: "Exploitation Framework", usedFor: "Validate known vulnerabilities safely in authorized lab environments.", beginnerUse: "Use an intentionally vulnerable VM and document validation evidence.", href: "/roles/red-team/exploitation" },
  { name: "BloodHound", section: "Red Team", category: "Active Directory Analysis", usedFor: "Map Active Directory relationships and identify risky privilege paths.", beginnerUse: "Explore a sample dataset and explain one attack path defensively.", href: "/roles/red-team/active-directory" },
];
