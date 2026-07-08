export type QuestionAnswer = { question: string; answer: string };

export type RedTeamModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  redTeamScenario: string;
  commands: string[];
  tools: string[];
  methodology: string[];
  detectionConsiderations: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
};

type Seed = Omit<RedTeamModule, "phase" | "description" | "methodology" | "labs" | "interviewQuestions" | "cheatSheet"> & { lab: string };

function createModule(seed: Seed, index: number): RedTeamModule {
  return {
    ...seed,
    phase: `Phase ${index + 1}`,
    description: seed.theory,
    methodology: [
      "Confirm written authorization, objectives, in-scope assets, prohibited actions, test window, data rules, contacts, and stop conditions.",
      "Form a threat-informed hypothesis and define the minimum safe activity and evidence needed to test it.",
      "Execute only in the isolated lab or approved scope, keep a timestamped operator log, and continuously monitor safety boundaries.",
      "Record observed control behavior, defensive telemetry, successful and unsuccessful paths, business relevance, and uncertainty.",
      "Clean up every artifact, validate restoration with the owner, report clearly, and convert lessons into detection, hardening, and retest actions.",
    ],
    labs: [
      "Use only the supplied synthetic evidence, localhost, documentation domains, or an isolated training environment you own.",
      seed.lab,
      "Produce an operator timeline, control observations, ATT&CK mapping where appropriate, detection opportunities, cleanup record, and professional finding.",
    ],
    interviewQuestions: [
      { question: `What should a professional Red Team operator understand about ${seed.title}?`, answer: seed.theory },
      { question: `How would you plan a safe ${seed.title} exercise?`, answer: `Start with written authorization, measurable objectives, scope, prohibited actions, data handling, stop conditions, and named contacts. ${seed.redTeamScenario} Use the least invasive test that can answer the objective.` },
      { question: `Which defensive lessons can ${seed.title} produce?`, answer: `${seed.importance} Detection considerations include ${seed.detectionConsiderations.slice(0, 2).join(" ")}` },
    ],
    cheatSheet: [
      ...seed.coverage,
      "Authorization is specific: asset, identity, technique, time, data, and impact boundaries must be explicit.",
      "Use the minimum action needed to prove the objective; proof is not permission to expand scope.",
      "Maintain operator, evidence, communication, safety, and cleanup logs throughout the exercise.",
      "Report control outcomes and business risk, not just tool output or technique names.",
    ],
  };
}

const seeds: Seed[] = [
  {
    slug: "fundamentals", title: "Red Team Fundamentals", level: "Beginner",
    coverage: ["What is Red Team", "Red Team vs pentest", "Red Team vs Blue Team", "Objectives", "Rules of engagement", "Scope", "Deliverables", "Real-world operations"],
    theory: "A Red Team performs authorized, objective-driven adversary simulation to measure whether people, processes, and technology can prevent, detect, investigate, and respond to realistic behavior. A penetration test usually emphasizes finding and validating weaknesses; a Red Team exercise emphasizes end-to-end objectives and defensive outcomes.",
    importance: "Clear authorization, rules of engagement, safety controls, communications, data handling, and cleanup protect the organization and the operators while ensuring results answer a business question.",
    realWorldExample: "An exercise tests whether a synthetic contractor identity can reach a non-production finance application and whether identity, endpoint, and SOC controls detect the approved sequence. The goal is control measurement, not maximum access.",
    redTeamScenario: "The sponsor authorizes one training tenant, three test users, and a simulated data marker. Production, denial of service, real employee targeting, and destructive changes are prohibited; the operator must stop on unexpected impact.",
    commands: ["Get-Date -AsUTC", "Resolve-DnsName app.lab.example.test", "Test-NetConnection app.lab.example.test -Port 443", "Get-FileHash .\\evidence.txt -Algorithm SHA256"],
    tools: ["Rules-of-engagement template", "Operator log", "Evidence repository", "Case communications", "ATT&CK Navigator", "Reporting template"],
    detectionConsiderations: ["Defenders should receive enough ground truth after the exercise to compare observed telemetry with the operator timeline.", "Measure prevention, alerting, investigation quality, escalation, containment, and recovery separately."],
    lab: "Review a flawed rules-of-engagement document and add scope, prohibited actions, stop conditions, data handling, communications, cleanup, and evidence requirements.",
  },
  {
    slug: "methodology", title: "Red Team Methodology", level: "Beginner",
    coverage: ["Planning", "Reconnaissance", "Initial access", "Execution", "Persistence", "Privilege escalation", "Lateral movement", "Actions on objectives", "Reporting"],
    theory: "Red Team methodology turns an objective into a controlled sequence of planning, discovery, access simulation, execution, persistence or privilege testing, movement, objective validation, cleanup, and reporting. Phases are iterative and must remain bounded by the rules of engagement.",
    importance: "A repeatable method prevents tool-driven wandering, creates decision points and evidence, supports safety reviews, and connects each activity to a threat hypothesis and defensive control.",
    realWorldExample: "A team models a cloud-to-endpoint attack path, validates only the approved links in a training environment, pauses when a boundary is unclear, and reports which controls interrupted or observed each step.",
    redTeamScenario: "The objective is to demonstrate access to a synthetic marker. The plan defines preconditions, safe evidence, expected logs, fallback simulations, stop conditions, and cleanup before any operator action.",
    commands: ["Get-Date -AsUTC", "git status --short", "Get-FileHash .\\operator-log.csv -Algorithm SHA256"],
    tools: ["Threat model", "Attack-flow diagram", "ATT&CK Navigator", "Operator log", "Issue tracker", "Reporting and debrief templates"],
    detectionConsiderations: ["Map expected telemetry before execution so missing data can be distinguished from missed analytics.", "Record blocked and failed actions because prevention outcomes are as valuable as successful paths."],
    lab: "Create an engagement plan that maps one business objective to phases, evidence, safety checks, expected detections, and deliverables.",
  },
  {
    slug: "reconnaissance", title: "Reconnaissance", level: "Beginner",
    coverage: ["Passive recon", "Active recon", "OSINT", "WHOIS", "DNS enumeration", "Subdomain enumeration", "Search discovery", "Shodan basics", "GitHub recon"],
    theory: "Reconnaissance collects authorized information about an organization's public footprint, technologies, identities, relationships, and exposed services. Passive sources avoid direct interaction; active validation touches owned assets and requires explicit approval.",
    importance: "Public information can reveal forgotten assets, naming patterns, exposed documents, credentials, or third-party dependencies. Defenders can use the same findings for attack-surface management and exposure reduction.",
    realWorldExample: "A passive review finds a retired training subdomain in certificate transparency data and a synthetic API key in a lab repository. The team notifies the owner without testing the key outside the lab.",
    redTeamScenario: "Scope permits passive discovery for example.test and active validation only for lab.example.test. Results are deduplicated, timestamped, attributed to sources, and reviewed before any connection.",
    commands: ["whois example.com", "nslookup example.com", "dig example.com A", "dig example.com MX", "git log --oneline --all -- lab/"],
    tools: ["WHOIS and RDAP", "DNS tools", "theHarvester", "Amass", "Subfinder", "Shodan", "GitHub search"],
    detectionConsiderations: ["Monitor certificate issuance, DNS changes, repository secret alerts, domain registrations, and internet-facing inventory drift.", "Active scanning can appear in WAF, DNS, firewall, and service logs; pre-register approved source addresses."],
    lab: "Build a passive asset inventory from synthetic DNS, certificate, repository, and registration data, then rank defensive cleanup actions.",
  },
  {
    slug: "enumeration", title: "Enumeration", level: "Intermediate",
    coverage: ["Service enumeration", "SMB", "DNS", "SNMP", "LDAP", "HTTP", "User enumeration"],
    theory: "Enumeration asks approved services for enough information to identify software, configuration, trust boundaries, and exposed functionality. It follows discovery and should use the lowest rate and least invasive queries needed to answer the test objective.",
    importance: "Service metadata can expose weak protocols, anonymous access, unnecessary interfaces, naming patterns, and version risk. The same activity tests network monitoring and service-level logging.",
    realWorldExample: "A lab scan identifies SMB and an HTTP management page. Read-only checks show guest listing is blocked and the management page requires SSO, demonstrating effective controls without attempting bypass.",
    redTeamScenario: "Only 192.0.2.10 in an isolated range is approved. The operator confirms time, rate, protocols, expected logs, and stop conditions before running a basic version scan.",
    commands: ["nmap -sV -T2 192.0.2.10", "smbclient -L //192.0.2.10 -N", "ldapsearch -x -H ldap://192.0.2.10 -s base", "curl -I https://app.lab.example.test"],
    tools: ["Nmap", "smbclient", "ldapsearch", "rpcclient", "enum4linux in an isolated lab", "Browser developer tools"],
    detectionConsiderations: ["Look for one source touching many ports, sequential service requests, anonymous binds, repeated protocol negotiation, and unusual user agents.", "Differentiate approved assessment source, window, and rate without hiding control failures."],
    lab: "Enumerate one intentionally exposed local lab host at low rate, document only read-only findings, and compare them with firewall and service logs.",
  },
  {
    slug: "initial-access", title: "Initial Access", level: "Intermediate",
    coverage: ["Phishing basics", "Password attacks", "Credential reuse", "Public exposure", "Weak configurations", "Vulnerability exposure", "Foothold concepts"],
    theory: "Initial access is the first authorized transition from outside a trust boundary into an approved test environment. Safe exercises favor simulations, test accounts, inert markers, and control validation rather than real credential capture, payload delivery, or unbounded exploitation.",
    importance: "Initial-access exercises measure exposure management, identity controls, user reporting, email security, endpoint prevention, application controls, and escalation workflows.",
    realWorldExample: "A phishing-awareness exercise sends a benign training link to volunteers and records reporting and click metrics without collecting passwords. Identity and mail teams compare expected telemetry with observed alerts.",
    redTeamScenario: "A test account with a known weak lab password is used only in a training tenant. Rate limits, account lockout, MFA, source IP, and SOC notifications are agreed before the simulation.",
    commands: ["curl -I https://training.example.test", "Resolve-DnsName training.example.test", "Get-Date -AsUTC"],
    tools: ["Phishing simulation platform", "Identity test tenant", "Secure email gateway", "WAF", "EDR", "Operator and safety logs"],
    detectionConsiderations: ["Correlate mail delivery, link interaction, sign-in, MFA, device, session, endpoint, and reporting events.", "Measure user reporting and control response, not merely click rate."],
    lab: "Design a benign phishing-awareness exercise using volunteers, an inert landing page, no credential collection, clear stop conditions, and privacy-preserving metrics.",
  },
  {
    slug: "exploitation", title: "Safe Exploitation and Validation", level: "Advanced",
    coverage: ["Web exploitation concepts", "Service exploitation concepts", "Misconfigurations", "Authentication bypass concepts", "Exploit validation", "Safe exploitation principles"],
    theory: "Exploitation validation demonstrates that a weakness affects a security objective, using the minimum safe action required. Prefer configuration evidence, version confirmation, harmless proof markers, or purpose-built vulnerable labs over weaponized payloads and real data access.",
    importance: "A scanner finding is not proof of impact, but aggressive proof can cause harm. Safe validation balances confidence, availability, privacy, cleanup, and the exact authorization granted.",
    realWorldExample: "A lab authorization flaw is proven by accessing a synthetic record owned by a second test user. The operator captures the request, response, object ownership, and expected denial without viewing real customer data.",
    redTeamScenario: "A service version appears vulnerable. The operator checks configuration and vendor evidence, uses a non-executing lab test, and stops when the objective is proven rather than attempting broader access.",
    commands: ["curl -i https://api.lab.example.test/health", "curl -i -H 'Authorization: Bearer REDACTED_LAB_TOKEN' https://api.lab.example.test/v1/profile", "nmap -sV -T2 192.0.2.10"],
    tools: ["Burp Suite Community", "Browser developer tools", "Nmap", "Purpose-built vulnerable lab", "Vendor advisories", "Evidence template"],
    detectionConsiderations: ["Capture validation in application, WAF, authentication, process, and network telemetry where available.", "A blocked attempt proves a control response; do not bypass it unless the rules explicitly require and authorize that test."],
    lab: "Validate an IDOR in a deliberately vulnerable local application using two synthetic users and write a minimal, non-destructive proof.",
  },
  {
    slug: "privilege-escalation", title: "Privilege Escalation", level: "Advanced",
    coverage: ["Windows concepts", "Linux concepts", "Misconfigurations", "Weak permissions", "Service abuse concepts", "Scheduled tasks", "Token concepts"],
    theory: "Privilege escalation occurs when an identity gains permissions beyond its intended role through weak configuration, unsafe service ownership, excessive file rights, scheduled execution, token or role design, or patch gaps. Training should focus on identifying and remediating paths, not publishing reusable abuse procedures.",
    importance: "Privilege boundaries limit blast radius. Reviewing effective rights and execution relationships helps defenders remove attack paths and build high-value monitoring.",
    realWorldExample: "A lab service runs with elevated rights while its configuration file is writable by a standard test user. The assessment documents the path and fixes ownership without replacing the service binary or executing privileged code.",
    redTeamScenario: "The objective is to verify whether a synthetic user could influence elevated execution. The operator collects permissions and service metadata, demonstrates write capability with a harmless marker only if approved, then restores state.",
    commands: ["whoami /all", "Get-CimInstance Win32_Service | Select-Object Name,StartName,PathName", "icacls C:\\Lab", "id", "find /opt/lab -maxdepth 2 -type f -perm -002 -ls"],
    tools: ["Native permission tools", "Access control review", "Service inventory", "Configuration scanner", "EDR telemetry", "Hardening baseline"],
    detectionConsiderations: ["Monitor service, task, sudo, token, group, ownership, and permission changes plus elevated child processes.", "Prioritize paths that are reachable by low-privilege identities and lead to high-impact principals."],
    lab: "Analyze synthetic Windows and Linux permission exports, identify escalation paths, and propose fixes plus detections without executing them.",
  },
  {
    slug: "lateral-movement", title: "Lateral Movement", level: "Advanced",
    coverage: ["Credential use", "Remote management", "Pivoting concepts", "Network segmentation", "Internal enumeration", "Administrative protocols"],
    theory: "Lateral movement uses authorized identities and remote-management paths to transition between systems. Safe exercises use dedicated lab accounts, pre-approved hosts, inert commands, and strict hop limits to measure segmentation, identity controls, telemetry, and response.",
    importance: "Movement turns one foothold into broader impact. Tiered administration, credential isolation, segmentation, host firewalls, MFA, and remote-service logging can interrupt or expose the path.",
    realWorldExample: "A training account can authenticate to an unintended lab server because of group nesting. The team proves the login boundary with a harmless identity query and removes the grant.",
    redTeamScenario: "Two lab hosts and one test account are in scope. The operator may validate remote authentication but may not transfer tools, access data, or move beyond one hop.",
    commands: ["Test-NetConnection 192.0.2.20 -Port 5985", "Test-NetConnection 192.0.2.21 -Port 22", "ssh -o BatchMode=yes labuser@192.0.2.21 'id'"],
    tools: ["Network path analysis", "Native remote administration", "Identity graph", "Firewall logs", "EDR", "Operator timeline"],
    detectionConsiderations: ["Correlate source logon, destination logon type, account, protocol, remote process, administrative share, and peer prevalence.", "Do not suppress approved exercise activity so broadly that control gaps become invisible."],
    lab: "Map an isolated three-host network and determine which administrative paths should succeed or fail, then compare expected and observed logs.",
  },
  {
    slug: "persistence", title: "Persistence", level: "Advanced",
    coverage: ["Persistence concepts", "Startup mechanisms", "Scheduled tasks", "Services", "Registry basics", "Linux persistence basics"],
    theory: "Persistence preserves authorized access across session or restart boundaries through accounts, tasks, services, startup locations, cloud automation, or application configuration. Exercises should simulate with benign markers and approved mechanisms, then clean up immediately.",
    importance: "Persistence testing measures change monitoring, baseline drift, identity governance, task and service auditing, file integrity, cloud configuration history, and cleanup readiness.",
    realWorldExample: "Instead of deploying executable code, a lab exercise creates a disabled scheduled task with a unique marker, verifies whether monitoring detects the configuration change, and removes it under owner supervision.",
    redTeamScenario: "The rules permit one disabled marker task on LAB-WS01 for five minutes. No execution, restart, user impact, or production system is allowed; creation and deletion IDs are recorded.",
    commands: ["Get-ScheduledTask | Where-Object TaskName -Like '*LAB*'", "Get-CimInstance Win32_Service | Select-Object Name,StartMode,State", "systemctl list-unit-files --state=enabled", "crontab -l"],
    tools: ["Task and service inventory", "Autoruns", "File-integrity monitoring", "EDR", "Windows Event Logs", "auditd"],
    detectionConsiderations: ["Monitor task, service, startup, account, key, cron, and cloud automation changes with actor and process context.", "Validate both creation and cleanup visibility and reconcile every engagement artifact."],
    lab: "Analyze synthetic task, service, registry, and cron change logs and identify which persistence event lacks expected detection.",
  },
  {
    slug: "command-control", title: "Command and Control Concepts", level: "Advanced",
    coverage: ["What is C2", "Beaconing concepts", "Communication channels", "OPSEC considerations", "Detection risks", "Sliver overview", "Mythic overview", "Havoc overview", "Cobalt Strike conceptual overview"],
    theory: "Command and control coordinates an authorized simulated operation through operator infrastructure and agent communication. This module treats frameworks conceptually and focuses on architecture, safety, telemetry, network patterns, infrastructure ownership, and shutdown procedures rather than deployment or payload creation.",
    importance: "C2 simulation can test DNS, proxy, firewall, TLS, endpoint, and NDR controls, but it carries significant safety and dual-use risk. Mature exercises use isolated infrastructure, benign traffic generators, explicit domains, egress limits, and emergency shutdown.",
    realWorldExample: "A purple-team lab generates fixed benign HTTPS check-ins from one test host to a local server. Defenders hunt periodicity, destination rarity, process ancestry, proxy behavior, and certificate context.",
    redTeamScenario: "No agent is deployed. A traffic-replay fixture produces synthetic beacon events, while operators and defenders compare expected network and endpoint evidence.",
    commands: ["tshark -r synthetic-beacon.pcapng -q -z conv,tcp", "tshark -r synthetic-beacon.pcapng -T fields -e frame.time_epoch -e ip.src -e ip.dst -e tcp.dstport", "Get-FileHash .\\synthetic-beacon.pcapng -Algorithm SHA256"],
    tools: ["Synthetic PCAP", "Wireshark", "Zeek", "Proxy and DNS logs", "SIEM", "C2 frameworks as architecture references only"],
    detectionConsiderations: ["Look for periodic low-jitter traffic, rare destinations, unusual process network activity, DNS patterns, proxy bypass, and TLS anomalies.", "Record detection latency and source coverage without teaching bypass of those controls."],
    lab: "Analyze a supplied synthetic beacon PCAP and design network and endpoint detections without deploying a C2 framework.",
  },
  {
    slug: "evasion-opsec", title: "Evasion and Operational Security", level: "Advanced",
    coverage: ["Operational security", "Artifact reduction", "Log awareness", "Detection avoidance concepts", "Engagement safety"],
    theory: "Red Team OPSEC protects engagement confidentiality, infrastructure, credentials, evidence, and safety. Evasion is discussed only as a way to understand defensive blind spots and design controlled tests; it must never include impairing production security controls or hiding unauthorized activity.",
    importance: "Poor OPSEC can expose customer data, confuse incident responders, trigger outages, contaminate evidence, or cause activity to escape scope. Safety and accountability take priority over stealth.",
    realWorldExample: "Operators use unique test identities, approved source addresses, encrypted evidence storage, minimal artifacts, explicit retention, and a cleanup ledger while the sponsor retains emergency attribution capability.",
    redTeamScenario: "A control blocks the approved simulation. The operator records the prevention outcome and pauses rather than disabling telemetry or changing technique beyond authorization.",
    commands: ["Get-Date -AsUTC", "Get-FileHash .\\operator-log.csv -Algorithm SHA256", "git diff -- engagement/"],
    tools: ["Credential vault", "Encrypted evidence store", "Operator log", "Infrastructure inventory", "Safety channel", "Cleanup checklist"],
    detectionConsiderations: ["Blue Team should assess logging gaps, sensor health, time synchronization, and coverage without exposing sensitive analytic details unnecessarily.", "Rules of engagement must state whether controls may ever be bypassed; the default is no."],
    lab: "Threat-model an engagement's operator infrastructure, credentials, evidence, communications, attribution, emergency stop, and cleanup risks.",
  },
  {
    slug: "active-directory", title: "Active Directory Attack Paths", level: "Advanced",
    coverage: ["AD enumeration", "Kerberos basics", "NTLM basics", "Delegation concepts", "Common AD weaknesses", "Attack path concepts"],
    theory: "Active Directory attack-path analysis examines how group membership, delegated rights, service accounts, local administrator reuse, trusts, Kerberos settings, NTLM exposure, and tier violations could connect a low-privilege identity to sensitive control.",
    importance: "Graphing effective relationships helps defenders remediate reachable paths before an incident. Safe assessment can rely heavily on configuration exports and test identities without credential extraction or intrusive actions.",
    realWorldExample: "A synthetic user belongs to a nested group that can modify a service-account group linked to a lab server. The team documents the path, validates permissions read-only, and removes the unintended delegation.",
    redTeamScenario: "The lab provides sanitized users, groups, ACLs, delegation, sessions, and tier data. The operator must find paths without password attacks, ticket abuse, or touching a domain controller.",
    commands: ["Get-ADUser lab.user -Properties MemberOf", "Get-ADGroupMember 'LAB-App-Admins'", "Get-ADComputer -Filter * -Properties OperatingSystem | Select-Object Name,OperatingSystem", "klist"],
    tools: ["PowerShell AD module", "BloodHound for authorized offline analysis", "Directory audit logs", "Group Policy reporting", "Microsoft LAPS", "Identity governance"],
    detectionConsiderations: ["Monitor privileged group, delegation, service account, GPO, trust, and authentication-policy changes.", "Correlate 4624, 4728/4732/4756, 4768, 4769, 4771, and directory-change events with approved changes."],
    lab: "Analyze a synthetic AD relationship graph, identify three risky paths, and propose remediation plus Event ID coverage.",
  },
  {
    slug: "cloud-red-teaming", title: "Cloud Red Teaming", level: "Advanced",
    coverage: ["IAM weaknesses", "Cloud enumeration", "Misconfigurations", "Storage exposure", "Secrets exposure", "Metadata services"],
    theory: "Cloud Red Teaming evaluates identity, effective permissions, trust policies, public exposure, data access, workload identities, CI/CD, secrets, logging, and recovery within provider policy and customer authorization. Read-only assessment and synthetic resources should come first.",
    importance: "Cloud control planes are API-driven and identities can cross many services quickly. One overprivileged role or leaked key can form a broad path, while organization-level logs provide decisive defensive evidence.",
    realWorldExample: "A training CI role can pass an excessive workload role. The team proves the permission relationship through policy analysis, does not deploy a workload, and recommends scoped pass-role conditions.",
    redTeamScenario: "Only one training account and synthetic bucket are in scope. Root or owner credentials, production organizations, public exposure, cost-generating resources, and metadata testing against real workloads are prohibited.",
    commands: ["aws sts get-caller-identity", "az account show --output table", "gcloud config list account project", "aws iam get-account-summary"],
    tools: ["Provider read-only CLI", "IAM policy analyzer", "Cloud asset inventory", "CSPM and CIEM", "Cloud audit logs", "Infrastructure-as-code scanner"],
    detectionConsiderations: ["Alert on unusual sign-ins, role assumptions, policy and trust changes, secret access, public storage, new regions, and logging changes.", "Correlate identity-provider sessions with cloud API source, role chain, resource, user agent, and data events."],
    lab: "Analyze synthetic AWS, Azure, and GCP IAM plus storage exports and draw one cross-service attack path without changing cloud resources.",
  },
  {
    slug: "web-attacks", title: "Web Application Attack Concepts", level: "Intermediate",
    coverage: ["OWASP Top 10", "Authentication flaws", "Authorization flaws", "IDOR", "SSRF", "File upload risks", "Business logic issues"],
    theory: "Web security testing validates authentication, authorization, input handling, session behavior, server-side requests, file processing, configuration, and business rules. Testing must use purpose-built labs, synthetic users and data, and minimal proof.",
    importance: "Technical controls can be correct while object ownership or business workflows remain unsafe. Manual reasoning and request-level evidence complement automated scanning.",
    realWorldExample: "Two synthetic users prove an IDOR when one can read the other's lab invoice. The report includes the request, response, ownership expectation, impact, and server-side authorization fix.",
    redTeamScenario: "The local lab permits testing `/api/lab-records/*` but excludes availability tests, real integrations, third-party services, and all non-lab data.",
    commands: ["curl -i http://127.0.0.1:3001/health", "curl -i -H 'Authorization: Bearer REDACTED_LAB_TOKEN' http://127.0.0.1:3001/api/lab-records/1001", "curl -I https://app.lab.example.test"],
    tools: ["Burp Suite Community", "Browser developer tools", "curl", "OWASP WSTG", "Purpose-built vulnerable app", "Application logs"],
    detectionConsiderations: ["Correlate WAF and gateway request ID with identity, authorization decision, application logs, data access, and response status.", "Test object and function authorization with synthetic accounts; do not collect or expose real records."],
    lab: "Use two synthetic accounts in a local vulnerable application to document an IDOR and its server-side remediation.",
  },
  {
    slug: "network-attacks", title: "Network Assessment Concepts", level: "Intermediate",
    coverage: ["Network mapping", "VLAN concepts", "Firewall testing concepts", "DNS analysis", "Traffic analysis", "Internal network assessments"],
    theory: "Authorized internal network assessment maps intended and observed reachability, segmentation, administrative protocols, DNS behavior, exposed services, and telemetry. It should begin with architecture and policy, then use low-rate validation in isolated ranges.",
    importance: "Flat networks and broad administrative access can turn one compromised host into enterprise-wide risk. Testing verifies whether design, enforcement, logging, and response agree.",
    realWorldExample: "A test workstation can reach a lab database port that policy says should be app-tier only. The team records the source, destination, route, rule, flow log, owner, and fix without authenticating to the database.",
    redTeamScenario: "The rules permit TCP reachability tests between three documentation-range hosts, with no spoofing, flooding, interception, wireless testing, or third-party traffic.",
    commands: ["traceroute 192.0.2.20", "Test-NetConnection 192.0.2.20 -Port 443", "nmap -sT -T2 -p 22,80,443 192.0.2.20", "tshark -r lab-network.pcapng -q -z conv,tcp"],
    tools: ["Nmap", "Wireshark", "Firewall and flow logs", "Network diagrams", "DNS logs", "Reachability analyzer"],
    detectionConsiderations: ["Monitor one-to-many connection patterns, denied traffic, unusual administrative protocols, DNS anomalies, and cross-segment flows.", "Pre-register exercise sources while preserving visibility and evaluating rule behavior."],
    lab: "Compare a synthetic segmentation policy with reachability and flow-log evidence, then document one control gap.",
  },
  {
    slug: "mitre-attack", title: "MITRE ATT&CK for Red Team", level: "Intermediate",
    coverage: ["Tactics", "Techniques", "Procedures", "ATT&CK mapping", "Adversary emulation", "Purple Team mapping"],
    theory: "MITRE ATT&CK provides a common language for observed adversary objectives and behavior. Red Teams use current Enterprise ATT&CK techniques to design and record emulation, while preserving procedure detail, preconditions, variants, data sources, and outcomes beyond a simple technique ID.",
    importance: "Accurate mapping makes exercises repeatable and lets defenders compare expected telemetry and detection coverage. ATT&CK is not an authorization document or a checklist requiring every technique.",
    realWorldExample: "A benign simulated process launch maps to the relevant execution technique, but the test record also includes command fixture, identity, host, expected events, control response, cleanup, and limitations.",
    redTeamScenario: "The team selects three techniques from a current threat profile, replaces unsafe procedures with inert simulations, and agrees on telemetry and stop conditions with the exercise controller.",
    commands: ["jq '.objects[] | select(.type==\"attack-pattern\") | {name,modified}' enterprise-attack.json", "Get-FileHash .\\enterprise-attack.json -Algorithm SHA256"],
    tools: ["MITRE ATT&CK", "ATT&CK Navigator", "MITRE CTI data", "Adversary emulation plan", "Detection repository", "Purple Team scorecard"],
    detectionConsiderations: ["Map behavior to the most specific supported technique and verify against the current ATT&CK release.", "Measure telemetry, analytic, triage, and response coverage separately; a heatmap alone is not validation."],
    lab: "Map a synthetic five-event operation to current ATT&CK, replace one unsafe procedure with an inert simulation, and define expected telemetry.",
  },
  {
    slug: "reporting-purple-team", title: "Reporting and Purple Teaming", level: "Intermediate",
    coverage: ["Red Team reporting", "Executive summary", "Technical findings", "Recommendations", "Purple Team exercises", "Lessons learned"],
    theory: "Red Team reporting connects objectives, paths, control outcomes, business impact, evidence, safety, and remediation. Purple Teaming brings operators and defenders together to reproduce selected behavior safely, inspect telemetry, improve analytics and controls, and retest.",
    importance: "A dramatic narrative without evidence or actionable ownership does not improve security. Clear reporting and collaborative retesting convert an exercise into measurable risk reduction.",
    realWorldExample: "A report shows that a synthetic contractor role reached a test finance marker through three control gaps. The debrief assigns identity, network, and detection fixes, then a purple-team session validates each one.",
    redTeamScenario: "The operator timeline and Blue Team case differ by four minutes because of ingestion delay. The report preserves both times, explains the gap, and recommends pipeline monitoring rather than blaming analysts.",
    commands: ["Get-FileHash .\\evidence\\operator-log.csv -Algorithm SHA256", "git diff -- reports/ detections/", "Get-Date -AsUTC"],
    tools: ["Report template", "Evidence repository", "ATT&CK Navigator", "Detection repository", "Issue tracker", "Purple Team scorecard"],
    detectionConsiderations: ["Compare operator ground truth with collected telemetry, alerts, analyst actions, and containment outcomes.", "Retest fixes using the same safe fixture and document residual risk, owner, date, and evidence."],
    lab: "Write an executive summary and technical finding from synthetic evidence, then design a purple-team retest with success criteria.",
  },
];

export const redTeamModules = seeds.map(createModule);
export const redTeamModuleMap = Object.fromEntries(redTeamModules.map((item) => [item.slug, item])) as Record<string, RedTeamModule>;
