export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type SocModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  socScenario: string;
  workflow: string[];
  commands: string[];
  tools: string[];
  logExample: string[];
  detectionLogic: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
  screenshots: string[];
};

type SocSeed = {
  slug: string;
  title: string;
  level: SocModule["level"];
  coverage: string[];
  theory: string;
  importance: string;
  example: string;
  scenario: string;
  commands: string[];
  tools: string[];
  log: string[];
  detection: string[];
  lab: string;
};

function createSocModule(seed: SocSeed, index: number): SocModule {
  return {
    slug: seed.slug,
    phase: `Phase ${index + 1}`,
    title: seed.title,
    level: seed.level,
    description: seed.theory,
    coverage: seed.coverage,
    theory: seed.theory,
    importance: seed.importance,
    realWorldExample: seed.example,
    socScenario: seed.scenario,
    workflow: [
      "Validate the alert source, detection time, severity, rule logic, and affected entity.",
      "Establish normal context for the user, host, process, IP, domain, application, and time window.",
      "Build a timeline and pivot across identity, endpoint, network, DNS, proxy, email, and cloud telemetry.",
      "Test competing hypotheses, identify scope, preserve evidence, and record confidence and gaps.",
      "Close as benign/false positive with rationale, or escalate with impact, IOCs, ATT&CK mapping, containment recommendation, and next owner.",
    ],
    commands: seed.commands,
    tools: seed.tools,
    logExample: seed.log,
    detectionLogic: seed.detection,
    labs: [
      seed.lab,
      "Identify the decisive fields, enrich the entities, and build a five-event investigation timeline.",
      "Write an analyst note with alert summary, observations, hypothesis, scope, disposition, confidence, and next action.",
    ],
    interviewQuestions: [
      {
        question: `What should a SOC analyst understand about ${seed.title}?`,
        answer: seed.theory,
      },
      {
        question: `How would you investigate a ${seed.title} alert?`,
        answer: `Start by validating the detection and establishing entity context. ${seed.scenario} Pivot across related telemetry, test alternate explanations, define scope, and document the disposition.`,
      },
      {
        question: `Why is ${seed.title} important for detection?`,
        answer: seed.importance,
      },
    ],
    cheatSheet: [
      ...seed.coverage,
      "Event time, ingestion time, host, user, source, destination, action, result, and correlation ID are core fields.",
      "A single IOC is context, not a verdict; validate prevalence, behavior, ownership, and timeline.",
      "Document what is known, inferred, unknown, and recommended next.",
      "Use only isolated labs and synthetic logs for practical exercises.",
    ],
    screenshots: [
      `${seed.title}: alert overview and rule context`,
      `${seed.title}: entity timeline and pivots`,
      `${seed.title}: evidence and analyst disposition`,
    ],
  };
}

const seeds: SocSeed[] = [
  {
    slug: "fundamentals",
    title: "SOC Fundamentals",
    level: "Beginner",
    coverage: ["What is SOC", "SOC team structure", "Tier 1 Analyst", "Tier 2 Analyst", "Tier 3 Analyst", "SOC Manager", "Daily responsibilities", "SOC workflow", "Alert lifecycle"],
    theory: "A Security Operations Center continuously monitors telemetry, triages alerts, investigates suspicious activity, coordinates containment and recovery, improves detections, and communicates operational risk. Tier labels vary by organization, but ownership and escalation criteria should be explicit.",
    importance: "SOC fundamentals prevent analysts from treating every alert as an incident. A repeatable lifecycle protects response time, evidence quality, escalation clarity, and consistent service to the organization.",
    example: "A Tier 1 analyst validates a burst of failed logins, enriches the source IP and account, checks for a later successful logon, and escalates to Tier 2 when the pattern includes a privileged account and unfamiliar host.",
    scenario: "An alert reports 25 failed VPN logins for j.singh followed by one success from 203.0.113.44. The analyst checks travel, device history, MFA, VPN logs, identity risk, endpoint telemetry, and other targeted accounts before disposition.",
    commands: ["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20", "index=auth (EventCode=4625 OR EventCode=4624) user=j.singh | sort _time", "SecurityEvent | where EventID in (4624, 4625) | where Account == 'j.singh' | sort by TimeGenerated asc"],
    tools: ["SIEM", "Ticketing system", "EDR", "Identity provider", "Threat intelligence portal", "Case-management runbook"],
    log: ["2026-06-27T08:14:02Z source=vpn action=login_failed user=j.singh src_ip=203.0.113.44 reason=bad_password", "2026-06-27T08:15:31Z source=vpn action=login_success user=j.singh src_ip=203.0.113.44 mfa=approved device=unmanaged", "2026-06-27T08:16:04Z source=idp risk=medium user=j.singh country=EXAMPLE new_device=true"],
    detection: ["Trigger when one account has >= 10 failures from one source in 10 minutes", "Increase severity when a success follows, MFA is unusual, the account is privileged, or the device is unmanaged", "Suppress known test accounts and approved password-audit sources after validation"],
    lab: "Triage a synthetic VPN brute-force alert and produce a disposition with escalation criteria.",
  },
  {
    slug: "networking",
    title: "Networking for SOC",
    level: "Beginner",
    coverage: ["TCP/IP", "Ports", "DNS", "DHCP", "HTTP/HTTPS", "VPN", "Proxy", "Packet analysis", "Wireshark"],
    theory: "SOC analysts use network fundamentals to reconstruct who communicated with whom, over which protocol and port, when the session began, how much data moved, and whether DNS, proxy, VPN, firewall, or packet evidence supports malicious behavior.",
    importance: "Most incidents cross network boundaries. Without TCP flags, DNS resolution, proxy semantics, TLS context, and packet-flow knowledge, analysts can misread blocked attempts as successful sessions or miss command-and-control patterns.",
    example: "A workstation resolves a newly observed domain, completes a TCP connection to port 443, sends periodic small TLS sessions, and bypasses the corporate proxy. Endpoint process telemetry links the flow to an unsigned binary.",
    scenario: "Investigate repeated outbound connections from WS-042 to 198.51.100.23:443. Compare DNS history, proxy gaps, firewall action, TLS SNI, byte counts, process ownership, and peer prevalence.",
    commands: ["ipconfig /all", "Get-NetTCPConnection | Sort-Object RemoteAddress", "ss -tpna", "dig suspicious.example A", "tshark -r lab-traffic.pcapng -Y 'dns or tcp.port == 443'"],
    tools: ["Wireshark", "Zeek", "Firewall console", "DNS logs", "Proxy logs", "NetFlow or NSM"],
    log: ["2026-06-27T10:02:11Z dns client=10.10.20.42 query=update-check.example type=A answer=198.51.100.23 ttl=60", "2026-06-27T10:02:12Z firewall src=10.10.20.42:51844 dst=198.51.100.23:443 action=allow bytes_out=842 bytes_in=221", "2026-06-27T10:03:12Z firewall src=10.10.20.42:51847 dst=198.51.100.23:443 action=allow bytes_out=839 bytes_in=220"],
    detection: ["Group outbound connections by source, destination, port, and time interval", "Flag low-jitter periodic sessions to rare destinations with low peer prevalence", "Enrich with DNS age, SNI, proxy visibility, endpoint process, and allowlist context before escalation"],
    lab: "Analyze a PCAP containing DNS, TCP handshake, HTTP, and periodic TLS traffic, then write a network timeline.",
  },
  {
    slug: "linux",
    title: "Linux for SOC",
    level: "Intermediate",
    coverage: ["Linux logs", "Authentication logs", "Process analysis", "Network connections", "File integrity", "System services", "Cron", "Journal"],
    theory: "Linux investigations combine journal and text logs with process, service, network, user, package, and file metadata. Analysts must account for distribution differences, log rotation, container boundaries, and timestamp zones.",
    importance: "Linux systems host critical servers and cloud workloads. Authentication, sudo, service, cron, process, and integrity evidence often reveal initial access, persistence, privilege escalation, or impact.",
    example: "auth.log shows repeated SSH failures, one success for a service account, sudo execution, and a new cron entry. Network telemetry then shows an outbound connection from the same host.",
    scenario: "Investigate an SSH success after failures on web-02. Validate the source, key or password method, account history, sudo use, parent processes, active sockets, modified files, services, and persistence.",
    commands: ["journalctl --since '2026-06-27 08:00' --until '2026-06-27 09:00'", "grep -E 'Failed|Accepted|sudo' /var/log/auth.log", "ps auxf", "ss -tpna", "systemctl --type=service --state=running", "find /etc /usr/local/bin -type f -mtime -1 -ls"],
    tools: ["journalctl", "auditd", "osquery", "Wazuh", "EDR for Linux", "File-integrity monitoring"],
    log: ["Jun 27 08:41:12 web-02 sshd[1842]: Failed password for svc_backup from 203.0.113.77 port 52210 ssh2", "Jun 27 08:42:03 web-02 sshd[1857]: Accepted password for svc_backup from 203.0.113.77 port 52244 ssh2", "Jun 27 08:43:18 web-02 sudo: svc_backup : TTY=pts/1 ; PWD=/tmp ; USER=root ; COMMAND=/usr/bin/systemctl status ssh"],
    detection: ["Correlate SSH failures and success by account, source, and host", "Raise priority for service accounts, first-seen sources, sudo, cron changes, or new outbound connections", "Exclude approved scanners only when source, schedule, account, and ticket all match"],
    lab: "Investigate synthetic auth.log, journal, process, socket, and file-integrity records for a compromised Linux server.",
  },
  {
    slug: "windows",
    title: "Windows Fundamentals",
    level: "Intermediate",
    coverage: ["Windows architecture", "Registry", "Services", "Event Viewer", "Task Scheduler", "User accounts", "Processes", "PowerShell logging", "Security Event IDs"],
    theory: "Windows investigations use Security, System, Application, PowerShell, Defender, Sysmon, and operational logs alongside process trees, services, tasks, registry changes, sessions, and endpoint telemetry.",
    importance: "Windows dominates many enterprise endpoints. Event IDs such as 4624, 4625, 4688, 4697, 4702, 4720, 4728, and 1102 provide high-value context when auditing and collection are configured correctly.",
    example: "Event 4688 records powershell.exe launched by winword.exe, PowerShell 4104 shows an encoded download command, and Defender or EDR records a network connection and blocked payload.",
    scenario: "Investigate suspicious PowerShell on FIN-WS17. Build a parent-child process tree, decode safely without executing, inspect user and logon session, query file hash and network activity, and check persistence and peer hosts.",
    commands: ["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4688} -MaxEvents 50", "Get-WinEvent -LogName 'Microsoft-Windows-PowerShell/Operational' -MaxEvents 50", "Get-Process | Sort-Object StartTime", "Get-ScheduledTask", "Get-CimInstance Win32_Service | Where-Object State -eq 'Running'", "Get-FileHash C:\Lab\sample.bin -Algorithm SHA256"],
    tools: ["Event Viewer", "PowerShell", "Sysmon", "Microsoft Defender", "EDR", "Autoruns in an isolated lab"],
    log: ["EventID=4688 Computer=FIN-WS17 SubjectUserName=a.khan NewProcessName=C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe ParentProcessName=C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE CommandLine='powershell.exe -EncodedCommand REDACTED_LAB_VALUE'", "EventID=4104 Computer=FIN-WS17 ScriptBlockText='Invoke-WebRequest https://download.example.test/update.bin -OutFile C:\\Users\\a.khan\\AppData\\Local\\Temp\\update.bin'"],
    detection: ["Detect Office or browser processes spawning script interpreters", "Correlate 4688 or Sysmon Event 1 with PowerShell 4104 and network telemetry", "Tune approved administration by signer, parent, account, host group, command pattern, and change window rather than disabling the detection"],
    lab: "Investigate a synthetic Windows process-creation alert using Events 4688 and 4104 plus endpoint telemetry.",
  },
  {
    slug: "active-directory",
    title: "Active Directory",
    level: "Advanced",
    coverage: ["Domain", "Forest", "Tree", "Organizational Unit", "Group Policy", "Users and groups", "Domain Controller", "Authentication flow", "Kerberos basics", "NTLM basics"],
    theory: "Active Directory provides centralized identity, authentication, authorization, policy, and directory services. Analysts investigate domain controllers, Kerberos tickets, NTLM fallback, group changes, account lifecycle, GPO changes, and lateral authentication patterns.",
    importance: "A compromised domain identity can provide broad access. AD telemetry helps detect password attacks, account abuse, privilege changes, Kerberos anomalies, and lateral movement.",
    example: "Event 4771 shows repeated Kerberos pre-authentication failures, 4768 records a successful TGT request, 4769 shows service tickets, and 4728 later adds the account to a privileged group.",
    scenario: "Investigate a privileged group addition for helpdesk-temp. Confirm the actor, target, domain controller, change ticket, prior logons, Kerberos activity, source host, related group changes, and whether the account performed privileged actions.",
    commands: ["klist", "nltest /dsgetdc:lab.example", "Get-ADUser helpdesk-temp -Properties MemberOf,whenCreated,lastLogonTimestamp", "Get-ADGroupMember 'Domain Admins'", "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4728,4732,4756,4768,4769,4771}"],
    tools: ["Domain Controller logs", "Microsoft Sentinel", "Splunk", "EDR", "BloodHound for authorized defensive review", "Identity protection platform"],
    log: ["EventID=4728 DC=DC01 SubjectUserName=admin.ops TargetUserName=helpdesk-temp GroupName='Domain Admins' SubjectLogonId=0x8A31", "EventID=4624 Computer=DC01 TargetUserName=admin.ops LogonType=3 IpAddress=10.10.40.23", "EventID=4769 DC=DC01 TargetUserName=helpdesk-temp ServiceName=cifs/fileserver01 TicketEncryptionType=0x12"],
    detection: ["Alert on additions to privileged security groups using 4728, 4732, or 4756", "Correlate actor logon session, source host, ticket activity, account age, and approved change", "Increase severity for newly created accounts, unusual administrators, after-hours changes, or follow-on access"],
    lab: "Investigate a synthetic privileged-group change and build the actor-to-target-to-domain-controller timeline.",
  },
  {
    slug: "log-analysis",
    title: "Log Analysis",
    level: "Intermediate",
    coverage: ["Windows Event Logs", "Linux logs", "Web logs", "Authentication logs", "Firewall logs", "Proxy logs", "DNS logs", "VPN logs", "Normalization"],
    theory: "Log analysis converts records from different systems into a normalized timeline. Analysts must understand source generation, field meaning, time zones, retention, parsing, missing data, and the difference between event occurrence and ingestion time.",
    importance: "No single log source tells the whole story. Correlation across identity, endpoint, application, network, DNS, proxy, and VPN evidence establishes sequence, scope, and confidence.",
    example: "A web log records repeated 401 responses, the proxy shows the same source downloading a file, DNS resolves the download host, and endpoint logs show the file executed by the affected user.",
    scenario: "Investigate a login anomaly spanning VPN, identity, Windows, DNS, and proxy logs. Normalize timestamps, follow correlation IDs, identify collection gaps, and distinguish event time from ingestion delay.",
    commands: ["jq -r '.timestamp,.user,.src_ip,.action' lab-events.json", "grep '203.0.113.44' access.log", "Get-WinEvent -FilterHashtable @{LogName='Security'; StartTime=(Get-Date).AddHours(-2)}", "index=* earliest=-2h '203.0.113.44' | table _time sourcetype host user action"],
    tools: ["SIEM", "jq", "PowerShell", "grep or ripgrep", "Log management platform", "Timeline worksheet"],
    log: ["2026-06-27T12:11:03Z sourcetype=vpn user=m.rao src_ip=203.0.113.44 action=success session_id=vpn-881", "2026-06-27T12:11:40Z sourcetype=windows EventID=4624 user=m.rao host=HR-WS09 IpAddress=10.0.8.12 LogonType=10", "2026-06-27T12:13:02Z sourcetype=proxy user=m.rao host=HR-WS09 url=https://files.example.test/invoice.zip action=allowed bytes=184233"],
    detection: ["Normalize time, user, host, source IP, action, result, and correlation IDs", "Join events using multiple stable entities rather than timestamp alone", "Track absent logs and parse failures as investigation limitations and monitoring risks"],
    lab: "Merge eight synthetic log sources into one timeline and identify the most likely incident sequence and evidence gaps.",
  },
  {
    slug: "siem",
    title: "SIEM",
    level: "Intermediate",
    coverage: ["What is SIEM", "Log collection", "Parsing", "Correlation rules", "Alerting", "Dashboards", "Use cases", "Splunk", "Wazuh", "ELK", "Microsoft Sentinel", "QRadar"],
    theory: "A SIEM collects and normalizes security telemetry, supports search and correlation, generates alerts, presents dashboards, and retains evidence. Effective SIEM engineering depends on source quality, field mapping, detection logic, tuning, ownership, and response workflows.",
    importance: "A dashboard is not detection coverage. Analysts need reliable ingestion, correct parsing, tested rules, useful context, manageable alert volume, and measurable response outcomes.",
    example: "A correlation rule joins repeated 4625 failures with a 4624 success for the same account and source, enriches the IP and user risk, and opens a case with a 30-minute timeline.",
    scenario: "A brute-force use case suddenly stops alerting. Check source heartbeat, event volume, parser fields, query time window, threshold logic, suppression, rule schedule, permissions, and case connector health.",
    commands: ["index=windows EventCode=4625 | stats count min(_time) as first max(_time) as last by user, src_ip | where count >= 10", "SecurityEvent | where EventID == 4625 | summarize Failures=count(), First=min(TimeGenerated), Last=max(TimeGenerated) by Account, IpAddress | where Failures >= 10", "GET _cat/indices?v", "/var/ossec/bin/wazuh-logtest"],
    tools: ["Splunk", "Wazuh", "Elastic Stack", "Microsoft Sentinel", "QRadar", "Source-health dashboard"],
    log: ["2026-06-27T13:00:00Z source_health source=windows_security host_count=812 eps=0 expected_eps=145 parse_errors=0 status=stale", "2026-06-27T13:05:00Z rule=win_bruteforce last_run=success result_count=0 suppression=none", "2026-06-27T13:06:00Z collector=wef-01 status=disconnected since=2026-06-27T12:51:22Z"],
    detection: ["Monitor source heartbeat, event volume, field completeness, parse failures, and time skew", "Test every rule with representative positive and negative fixtures", "Measure alert precision, recall proxies, latency, triage time, escalation rate, and detection gaps"],
    lab: "Build and validate a failed-login correlation in Splunk, Sentinel KQL, or Wazuh using synthetic events.",
  },
  {
    slug: "incident-response",
    title: "Incident Response",
    level: "Intermediate",
    coverage: ["Incident lifecycle", "Preparation", "Identification", "Containment", "Eradication", "Recovery", "Lessons learned", "Evidence preservation", "Communication"],
    theory: "Incident response coordinates preparation, identification, containment, eradication, recovery, and lessons learned. Phases can overlap, but actions require clear authority, evidence handling, business context, and communication.",
    importance: "Fast action without scope can destroy evidence or leave persistence behind; slow action can increase impact. A structured process balances safety, continuity, containment, and learning.",
    example: "After validating malware on one workstation, the team isolates the host through EDR, blocks confirmed indicators, preserves volatile and endpoint evidence, searches peers, removes persistence, rebuilds if required, and monitors recovery.",
    scenario: "A finance endpoint executes an unknown file and contacts a rare domain. Decide whether to isolate immediately based on confidence, criticality, active behavior, evidence needs, business owner input, and available containment alternatives.",
    commands: ["Get-Process | Sort-Object StartTime", "Get-NetTCPConnection", "Get-FileHash C:\Lab\sample.bin -Algorithm SHA256", "wevtutil epl Security C:\Evidence\Security.evtx", "journalctl --since '-2 hours' > incident-journal.txt", "sha256sum incident-journal.txt"],
    tools: ["Case management", "EDR", "SIEM", "Forensic collection tooling", "Firewall and identity controls", "Incident communication plan"],
    log: ["2026-06-27T14:22:11Z edr host=FIN-WS17 alert=Suspicious_Process severity=high process=update.exe parent=winword.exe sha256=LAB_HASH", "2026-06-27T14:23:02Z firewall host=FIN-WS17 dst=198.51.100.23:443 action=allow", "2026-06-27T14:27:40Z edr host=FIN-WS17 response=isolate status=success actor=soc.tier2 case=INC-2026-041"],
    detection: ["Declare an incident when validated behavior, impact, scope, or policy threshold is met", "Track every response action with actor, time, reason, target, result, and rollback plan", "Monitor containment effectiveness and search for the same behavior across peers"],
    lab: "Run a tabletop exercise from initial EDR alert through containment, evidence, eradication, recovery, and lessons learned.",
  },
  {
    slug: "threat-hunting",
    title: "Threat Hunting",
    level: "Advanced",
    coverage: ["IOC", "IOA", "Hunting process", "TTPs", "Pivoting", "Hunting hypothesis", "Baseline", "Scope", "Hunt findings"],
    theory: "Threat hunting is a hypothesis-driven search for attacker behavior not already handled by alerts. Hunters define a testable idea, select telemetry, query broadly, pivot on entities, validate behavior, document gaps, and convert useful findings into detections.",
    importance: "IOC-only searches miss changed infrastructure. Behavior and TTP-focused hunts can reveal unknown activity, telemetry gaps, weak detections, and opportunities for prevention.",
    example: "A hunt asks whether office applications spawned script interpreters in the last 30 days, then pivots from rare parent-child pairs to command lines, network connections, users, file hashes, and peer hosts.",
    scenario: "Hypothesis: a phishing payload may use Office to launch PowerShell and download content. Define data needs, query period, baseline, exclusion criteria, pivots, stop conditions, and detection handoff.",
    commands: ["index=edr parent_process_name IN (winword.exe,excel.exe,powerpnt.exe) process_name IN (powershell.exe,cmd.exe,wscript.exe) | stats count values(command_line) by host,user,parent_process_name,process_name", "DeviceProcessEvents | where InitiatingProcessFileName in~ ('winword.exe','excel.exe','powerpnt.exe') | where FileName in~ ('powershell.exe','cmd.exe','wscript.exe')", "osqueryi 'select pid,name,path,parent from processes;'"],
    tools: ["SIEM", "EDR", "osquery", "Jupyter or notebook", "MITRE ATT&CK", "Hunt tracking template"],
    log: ["2026-06-20T09:11:20Z host=OPS-WS04 user=r.patel parent=winword.exe process=powershell.exe command_line='powershell.exe -NoProfile -File C:\\ProgramData\\inventory.ps1' signer=Microsoft", "2026-06-25T16:44:03Z host=FIN-WS17 user=a.khan parent=winword.exe process=powershell.exe command_line='powershell.exe -EncodedCommand REDACTED' signer=Microsoft"],
    detection: ["Start with a falsifiable hypothesis and defined population", "Compare prevalence, rarity, signer, path, command, user, host role, and follow-on behavior", "Document benign patterns separately and convert validated malicious or high-risk behavior into tuned detections"],
    lab: "Conduct an Office-to-script-interpreter hunt over synthetic endpoint telemetry and produce a hunt report and detection candidate.",
  },
  {
    slug: "threat-intelligence",
    title: "Threat Intelligence",
    level: "Intermediate",
    coverage: ["IOC", "Malware hashes", "Domains", "IP reputation", "Threat feeds", "MISP", "VirusTotal", "Confidence", "Intelligence lifecycle"],
    theory: "Threat intelligence collects, evaluates, contextualizes, and shares information about adversaries, infrastructure, malware, campaigns, and behaviors. Useful intelligence records source, confidence, timestamps, scope, handling, and relevance.",
    importance: "A reputation score is not a verdict. Analysts must account for shared hosting, stale indicators, sinkholes, false positives, privacy, and the difference between observed, reported, and assessed information.",
    example: "A file hash appears malicious in multiple reputable sources, but the analyst also checks first-seen time, file signer, endpoint path, process behavior, contacted domains, internal prevalence, and whether the sample belongs to an approved security tool.",
    scenario: "Enrich a suspicious SHA-256 and domain from an EDR alert. Record source reliability, confidence, timestamps, relationships, internal sightings, passive DNS, certificate context, and handling restrictions.",
    commands: ["Get-FileHash C:\Lab\sample.bin -Algorithm SHA256", "sha256sum sample.bin", "dig suspicious.example A", "dig suspicious.example TXT", "whois 198.51.100.23"],
    tools: ["MISP", "VirusTotal", "Passive DNS", "WHOIS or RDAP", "Sandbox in an isolated lab", "Internal telemetry"],
    log: ["2026-06-27T15:02:11Z intel type=sha256 value=LAB_HASH source=vendor-report confidence=high first_seen=2026-06-20 last_seen=2026-06-27", "2026-06-27T15:03:49Z dns_query host=FIN-WS17 domain=update-check.example answer=198.51.100.23", "2026-06-27T15:04:20Z prevalence indicator=LAB_HASH internal_hosts=1 external_engines=18/70"],
    detection: ["Match high-confidence indicators only within valid time and scope", "Prioritize matches with behavioral support, low internal prevalence, and relevant host or user context", "Expire, review, and version indicators; avoid permanent blocks based only on one reputation source"],
    lab: "Enrich synthetic hash, domain, and IP indicators and write a confidence-scored intelligence note with internal context.",
  },
  {
    slug: "mitre-attack",
    title: "MITRE ATT&CK",
    level: "Intermediate",
    coverage: ["Tactics", "Techniques", "Sub-techniques", "Procedures", "Enterprise matrix", "Mapping alerts", "Detection coverage", "Versioning", "Data sources"],
    theory: "MITRE ATT&CK is a knowledge base of adversary tactics, techniques, sub-techniques, and procedures. Tactics describe why an adversary acts; techniques describe how. Mapping should reflect observed behavior and the ATT&CK version used.",
    importance: "ATT&CK provides common language for alerts, incidents, hunts, control assessment, and detection coverage, but a tag does not prove attribution or guarantee full technique coverage.",
    example: "An Office process spawning PowerShell maps to User Execution and Command and Scripting Interpreter behavior only when the observed procedure supports those technique definitions; analysts retain the raw evidence and confidence.",
    scenario: "Map a synthetic phishing-to-PowerShell-to-C2 timeline. Select the smallest supported set of tactic and technique IDs, note uncertainty, identify required data sources, and highlight coverage gaps.",
    commands: ["index=edr case_id=INC-2026-041 | table _time host user parent_process process command_line dst_ip", "DeviceProcessEvents | where ReportId == 41041 | project Timestamp, DeviceName, AccountName, InitiatingProcessFileName, FileName, ProcessCommandLine"],
    tools: ["MITRE ATT&CK website", "ATT&CK Navigator", "SIEM", "EDR", "Detection catalog", "Purple-team tracking"],
    log: ["2026-06-27T16:01:02Z stage=initial_access source=email user=a.khan attachment=invoice.docm", "2026-06-27T16:02:18Z stage=execution host=FIN-WS17 parent=winword.exe process=powershell.exe", "2026-06-27T16:03:10Z stage=command_and_control host=FIN-WS17 dst=198.51.100.23:443 periodic=true"],
    detection: ["Map only behavior supported by evidence, not the vulnerability name or alert title", "Record ATT&CK version, technique ID, confidence, telemetry, and procedure detail", "Measure coverage at data, analytic, validation, and operational-response levels rather than counting tags"],
    lab: "Map a synthetic incident to current Enterprise ATT&CK tactics and techniques, then build a small Navigator coverage layer.",
  },
  {
    slug: "edr-xdr",
    title: "EDR & XDR",
    level: "Intermediate",
    coverage: ["What is EDR", "What is XDR", "Endpoint monitoring", "Process trees", "Detection rules", "Response actions", "Isolation", "Evidence", "Tuning"],
    theory: "EDR records and analyzes endpoint behavior such as processes, files, registry, network, users, and response actions. XDR correlates endpoint evidence with identity, email, cloud, network, and other telemetry within an integrated detection and response workflow.",
    importance: "Endpoint visibility often provides the process and user context needed to explain a network or identity alert. Response actions can also disrupt business or evidence if used without validation and authority.",
    example: "EDR links winword.exe to powershell.exe, a downloaded file, persistence, and a rare network destination. XDR adds the original phishing email and identity sign-in context.",
    scenario: "Triage a high-severity endpoint alert on an executive laptop. Validate process lineage, command, signer, hash, prevalence, network, user intent, host criticality, and response authority before isolation.",
    commands: ["Get-Process", "Get-CimInstance Win32_Process | Select-Object ProcessId,ParentProcessId,Name,CommandLine", "Get-NetTCPConnection", "Get-FileHash C:\Lab\sample.bin -Algorithm SHA256", "Get-MpComputerStatus"],
    tools: ["Microsoft Defender XDR", "CrowdStrike Falcon", "SentinelOne", "Elastic Defend", "EDR live response", "Case management"],
    log: ["2026-06-27T17:10:04Z edr host=EXEC-LT02 user=cfo parent=outlook.exe process=winword.exe file=invoice.docm", "2026-06-27T17:10:31Z edr host=EXEC-LT02 parent=winword.exe process=powershell.exe command='-EncodedCommand REDACTED'", "2026-06-27T17:11:02Z edr host=EXEC-LT02 action=network_connect process=powershell.exe dst=198.51.100.23:443"],
    detection: ["Correlate process ancestry, command line, signer, path, hash, prevalence, network, and user context", "Increase confidence when email or identity telemetry explains initial access", "Document isolation authority, business impact, evidence preservation, rollback, and follow-up search"],
    lab: "Investigate a synthetic EDR process tree, decide containment, and write a defensible response recommendation.",
  },
  {
    slug: "email-security",
    title: "Email Security",
    level: "Intermediate",
    coverage: ["SPF", "DKIM", "DMARC", "Email headers", "Authentication-Results", "Malicious attachments", "BEC", "Display-name spoofing", "Mail flow"],
    theory: "Email security combines sender authentication, mail-flow controls, reputation, attachment and URL analysis, identity behavior, and user reporting. SPF authorizes sending infrastructure, DKIM signs selected message content, and DMARC evaluates aligned identity and policy.",
    importance: "A message can pass SPF or DKIM and still be malicious. Analysts must evaluate alignment, display name, reply-to, return path, routing, content, relationship context, and downstream user actions.",
    example: "A BEC message passes SPF for an attacker-owned domain but impersonates the CFO display name, changes Reply-To, requests an urgent bank update, and targets one finance employee.",
    scenario: "Investigate a payment-change email. Parse Received and Authentication-Results headers, compare From, Reply-To, Return-Path, domain age, prior conversation, attachment, URLs, target list, and mailbox activity.",
    commands: ["dig TXT example.test", "dig TXT _dmarc.example.test", "dig TXT selector1._domainkey.example.test", "Get-FileHash C:\Lab\attachment.bin -Algorithm SHA256", "openssl s_client -connect mail.example.test:25 -starttls smtp"],
    tools: ["Email security gateway", "Message trace", "Header analyzer", "MISP or VirusTotal", "Sandbox in an isolated lab", "Identity and mailbox audit logs"],
    log: ["Authentication-Results: mx.example.test; spf=pass smtp.mailfrom=invoice-alert.example; dkim=pass header.d=invoice-alert.example; dmarc=pass header.from=invoice-alert.example", "From: 'Chief Financial Officer' <billing@invoice-alert.example>", "Reply-To: accounts-update@another-example.test", "Subject: Urgent bank detail change before today's payment"],
    detection: ["Detect executive display-name impersonation with external or first-seen sender domains", "Increase priority for reply-to mismatch, financial language, rare sender-recipient relationship, new inbox rule, or unusual sign-in", "Do not mark a message safe solely because SPF, DKIM, or DMARC passed"],
    lab: "Analyze synthetic headers for spoofing and BEC indicators, then document authentication results and business context.",
  },
  {
    slug: "malware-fundamentals",
    title: "Malware Fundamentals",
    level: "Intermediate",
    coverage: ["Virus", "Worm", "Trojan", "Ransomware", "Spyware", "Malware triage", "Static analysis basics", "Dynamic analysis basics", "Isolation"],
    theory: "Malware is software used to disrupt, spy, steal, persist, spread, or provide unauthorized access. SOC triage focuses on safe classification, behavior, scope, indicators, containment, and escalation rather than deep reverse engineering on production systems.",
    importance: "Labels alone do not guide response. Analysts need process behavior, persistence, network, files, identities, affected hosts, and confidence while preserving samples and avoiding accidental execution.",
    example: "An EDR alert identifies an unsigned executable in a user temp directory, persistence through a scheduled task, credential access behavior, and encrypted outbound traffic to a rare domain.",
    scenario: "Triage a suspicious sample hash from FIN-WS17. Do not execute it on the analyst workstation. Collect metadata, signer, strings, prevalence, parent process, network, persistence, sandbox results, and peer sightings.",
    commands: ["Get-FileHash C:\Lab\sample.bin -Algorithm SHA256", "Get-AuthenticodeSignature C:\Lab\sample.bin", "file sample.bin", "sha256sum sample.bin", "strings -n 8 sample.bin | head -50"],
    tools: ["EDR", "VirusTotal", "Isolated sandbox", "YARA", "PEStudio or static triage tool", "Memory and disk forensic tooling"],
    log: ["2026-06-27T18:21:11Z edr host=FIN-WS17 file=C:\\Users\\a.khan\\AppData\\Local\\Temp\\update.exe sha256=LAB_HASH signer=unsigned prevalence=1", "2026-06-27T18:21:13Z edr host=FIN-WS17 parent=winword.exe process=update.exe", "2026-06-27T18:21:40Z edr host=FIN-WS17 persistence=scheduled_task task=UpdaterCheck action=created"],
    detection: ["Prioritize rare unsigned files in user-writable paths with suspicious parent processes", "Correlate execution, persistence, network, credential, defense-impairment, and impact behavior", "Search hash, path, filename, signer, certificate, domain, IP, and behavioral patterns across the environment"],
    lab: "Perform static triage of a benign training sample and correlate its synthetic EDR process, persistence, and network events.",
  },
  {
    slug: "phishing-analysis",
    title: "Phishing Analysis",
    level: "Intermediate",
    coverage: ["Email headers", "Suspicious URLs", "Attachments", "QR phishing", "Spear phishing", "Credential harvesting", "User reporting", "Scoping recipients", "Remediation"],
    theory: "Phishing analysis determines message authenticity, delivery scope, payload behavior, user interaction, credential or malware impact, and required containment. Analysts preserve the original message and avoid interacting with links or files outside isolated tooling.",
    importance: "One reported email may represent a campaign. Fast scoping can identify all recipients, clicks, credential submissions, attachment execution, mailbox rules, and follow-on sign-ins.",
    example: "A user reports a QR-code invoice. The QR resolves to a credential page on a newly registered lookalike domain, and identity logs show the user later authenticated from an unfamiliar device.",
    scenario: "Investigate a reported QR phishing email. Preserve the message, extract the QR in an isolated environment, expand redirects safely, search recipients and clicks, review sign-ins, revoke sessions if impact is confirmed, and block campaign indicators.",
    commands: ["Get-FileHash C:\Lab\message.eml -Algorithm SHA256", "grep -Ei '^(From|Reply-To|Return-Path|Received|Authentication-Results|Message-ID):' message.eml", "dig suspicious.example A", "curl -I --max-redirs 0 https://suspicious.example/lab-only"],
    tools: ["Email gateway", "Message trace", "URL detonation or sandbox", "QR decoder in an isolated lab", "Identity logs", "EDR"],
    log: ["2026-06-27T19:01:02Z email message_id=<lab-881@example> sender=invoice-alert.example recipients=14 attachment=invoice-qr.png verdict=unknown", "2026-06-27T19:04:33Z proxy user=n.shah url=https://login-example.test/verify category=new_domain action=allowed", "2026-06-27T19:08:19Z idp user=n.shah src_ip=203.0.113.92 device=new mfa=approved risk=high"],
    detection: ["Correlate reported message indicators with recipient, click, endpoint, and identity telemetry", "Prioritize credential pages, executable content, QR redirects, lookalike domains, and post-click sign-in anomalies", "Scope the entire campaign before closing on the initially reported user"],
    lab: "Investigate a synthetic phishing campaign from message headers through recipient scope, click evidence, and identity impact.",
  },
  {
    slug: "detection-engineering",
    title: "Detection Engineering",
    level: "Advanced",
    coverage: ["Detection logic", "Sigma rules", "YARA basics", "Splunk queries", "KQL", "SIEM use cases", "Testing", "Tuning", "Detection lifecycle", "Coverage"],
    theory: "Detection engineering turns threat hypotheses and observed behavior into versioned analytics with defined telemetry, logic, severity, ATT&CK mapping, test fixtures, false-positive analysis, response guidance, ownership, and lifecycle management.",
    importance: "A query becomes an operational detection only when the required data is reliable, the rule is tested and tuned, alert context supports triage, and someone owns maintenance and response.",
    example: "A Sigma rule detects Office spawning PowerShell, is converted to Splunk and Sentinel syntax, tested against positive and negative fixtures, tuned for a signed inventory script, and deployed with a runbook.",
    scenario: "Create a detection for Office-to-script-interpreter behavior. Define data source, event fields, logic, ATT&CK mapping, severity, exceptions, tests, alert fields, triage pivots, and review date.",
    commands: ["sigma convert -t splunk_windows office_child_process.yml", "index=edr parent_process_name IN (winword.exe,excel.exe,powerpnt.exe) process_name IN (powershell.exe,cmd.exe,wscript.exe)", "DeviceProcessEvents | where InitiatingProcessFileName in~ ('winword.exe','excel.exe','powerpnt.exe') | where FileName in~ ('powershell.exe','cmd.exe','wscript.exe')", "yara -r lab_rules.yar C:\Lab\samples"],
    tools: ["Sigma", "Splunk", "Microsoft Sentinel", "Elastic", "Wazuh", "YARA", "Detection-as-code repository"],
    log: ["title: Office Application Spawning Script Interpreter", "logsource: category: process_creation; product: windows", "detection: selection_parent: ParentImage|endswith: ['\\WINWORD.EXE','\\EXCEL.EXE','\\POWERPNT.EXE']", "detection: selection_child: Image|endswith: ['\\powershell.exe','\\cmd.exe','\\wscript.exe']", "condition: selection_parent and selection_child", "falsepositives: [Approved document automation]", "level: high"],
    detection: ["Define required fields and source health before writing logic", "Maintain positive, negative, edge, and known-benign fixtures", "Measure alert volume, precision, latency, investigation value, ATT&CK coverage, and rule age; tune with narrow contextual exceptions"],
    lab: "Write, convert, test, and document a Sigma rule for Office spawning a script interpreter using synthetic fixtures.",
  },
];

export const socModules = seeds.map(createSocModule);

export const socModuleMap = Object.fromEntries(
  socModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, SocModule>;

const interviewConcepts = socModules.flatMap((moduleItem) =>
  moduleItem.coverage.map((concept) => ({ concept, moduleItem })),
);

export const socInterviewQuestions: QuestionAnswer[] = interviewConcepts
  .flatMap(({ concept, moduleItem }) => [
    {
      question: `What is ${concept} in ${moduleItem.title}?`,
      answer: `${moduleItem.theory} ${concept} should be evaluated using the relevant entity context, timeline, telemetry, and operational objective.`,
    },
    {
      question: `How would you investigate or apply ${concept}?`,
      answer: `${moduleItem.workflow[0]} ${moduleItem.workflow[1]} Use the sample fields and detection logic for ${moduleItem.title}, then document confidence, gaps, disposition, and next action.`,
    },
  ])
  .slice(0, 110);

export type SocLab = {
  title: string;
  level: SocModule["level"];
  data: string[];
  objective: string;
  workflow: string[];
  deliverable: string;
};

export const socLabs: SocLab[] = [
  ["Windows Event Investigation", "Intermediate", ["Event 4688 process creation", "PowerShell 4104 script block", "EDR process and network events"], "Determine whether Office-to-PowerShell activity is malicious.", ["Build the process tree.", "Review command, signer, path, user, and network.", "Search peer hosts and document disposition."], "Timeline, evidence table, ATT&CK mapping, and escalation note."],
  ["Failed Login Investigation", "Beginner", ["Events 4625 and 4624", "VPN logs", "Identity risk and MFA"], "Distinguish user error from account attack.", ["Count failures by user and source.", "Check for later success and new device.", "Validate user, IP, MFA, and endpoint context."], "Disposition with confidence and next action."],
  ["Brute Force Detection", "Intermediate", ["Synthetic Windows authentication events", "Source allowlist", "Account inventory"], "Build and tune a threshold correlation.", ["Create an SPL or KQL rule.", "Test positive and benign fixtures.", "Add useful alert fields and tuning notes."], "Query, test cases, false-positive analysis, and runbook."],
  ["Malware Investigation", "Advanced", ["EDR process tree", "Synthetic hash intelligence", "Persistence and network events"], "Scope one suspicious endpoint execution.", ["Validate hash and process lineage.", "Check persistence and communication.", "Search environment prevalence and recommend containment."], "Malware triage report and scope table."],
  ["Phishing Investigation", "Intermediate", ["Synthetic EML headers", "URL and QR indicators", "Recipient, proxy, and identity logs"], "Determine campaign scope and user impact.", ["Validate sender and authentication headers.", "Analyze URL safely.", "Search recipients, clicks, sign-ins, and endpoint activity."], "Campaign timeline, impacted users, IOCs, and containment actions."],
  ["SIEM Alert Investigation", "Beginner", ["Alert metadata", "Raw events", "Rule logic", "Entity history"], "Perform complete Tier 1 triage.", ["Validate rule and source health.", "Enrich entities and build timeline.", "Close or escalate with clear rationale."], "SOC case note using a standard disposition template."],
  ["DNS Investigation", "Intermediate", ["DNS queries and answers", "Passive DNS context", "Firewall and endpoint records"], "Assess a rare-domain beaconing hypothesis.", ["Measure query frequency and host prevalence.", "Review domain and answer history.", "Correlate network sessions and owning process."], "DNS timeline, prevalence table, and confidence assessment."],
  ["Incident Response Exercise", "Advanced", ["High-severity EDR alert", "Business-critical host profile", "Response authority matrix"], "Coordinate incident declaration and containment.", ["Validate alert and scope.", "Choose containment while preserving evidence.", "Plan eradication, recovery, communication, and lessons learned."], "Incident action log and executive status update."],
  ["Splunk Lab", "Intermediate", ["Synthetic auth, endpoint, DNS, and proxy indexes", "Field normalization guide"], "Build searches and one correlation rule.", ["Validate source counts.", "Create entity pivots and timeline.", "Test and tune one use case."], "SPL workbook and detection validation record."],
  ["Wazuh Lab", "Intermediate", ["Linux auth logs", "Windows events", "Wazuh test fixtures"], "Validate decoding and create a local rule.", ["Test sample logs with wazuh-logtest.", "Confirm decoder fields.", "Create, tune, and document a detection."], "Rule XML, test output, and analyst runbook."],
  ["Threat Hunting Lab", "Advanced", ["Thirty days of synthetic endpoint telemetry", "Office-to-script hypothesis", "Known admin baseline"], "Run a hypothesis-driven behavior hunt.", ["Define population and data needs.", "Query, pivot, and test competing explanations.", "Document results, gaps, and detection handoff."], "Hunt report, scoped findings, and detection candidate."],
].map(([title, level, data, objective, workflow, deliverable]) => ({
  title: title as string,
  level: level as SocLab["level"],
  data: data as string[],
  objective: objective as string,
  workflow: workflow as string[],
  deliverable: deliverable as string,
}));
