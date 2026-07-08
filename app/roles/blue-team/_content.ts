export type QuestionAnswer = { question: string; answer: string };

export type BlueTeamModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  blueTeamScenario: string;
  commands: string[];
  tools: string[];
  logExample: string[];
  detectionLogic: string[];
  workflow: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
};

type Seed = Omit<BlueTeamModule, "phase" | "description" | "workflow" | "labs" | "interviewQuestions" | "cheatSheet"> & { lab: string };

function createModule(seed: Seed, index: number): BlueTeamModule {
  return {
    ...seed,
    phase: `Phase ${index + 1}`,
    description: seed.theory,
    workflow: [
      "Validate the alert source, detection rule, event time, affected entity, severity, and collection health.",
      "Establish normal context for the user, host, process, IP, domain, application, and business owner.",
      "Build a timeline and pivot across identity, endpoint, network, DNS, proxy, email, cloud, and change records.",
      "Test competing hypotheses, identify scope and impact, preserve decisive evidence, and record confidence and gaps.",
      "Contain through an approved playbook, verify the result, remove root cause, recover safely, and feed lessons into hardening and detections.",
    ],
    labs: [
      seed.lab,
      "Extract decisive fields from the sanitized evidence and build a five-event UTC timeline.",
      "Write an analyst disposition with facts, hypothesis, scope, confidence, containment recommendation, owner, and next action.",
    ],
    interviewQuestions: [
      { question: `What should a defender understand about ${seed.title}?`, answer: seed.theory },
      { question: `How would you investigate a ${seed.title} alert?`, answer: `Validate the alert, establish entity context, and build a correlated timeline. ${seed.blueTeamScenario} Test alternate explanations, define scope, preserve evidence, and document the disposition.` },
      { question: `How does ${seed.title} improve security?`, answer: seed.importance },
    ],
    cheatSheet: [
      ...seed.coverage,
      "Normalize time but preserve original timestamps, precision, time zone, source, and event identifier.",
      "An IOC is a pivot, not a verdict; combine identity, behavior, prevalence, ownership, and sequence.",
      "Separate observed facts, analyst inference, unknowns, confidence, impact, and recommended action.",
      "Tune with environment context and narrow exclusions; never disable a useful detection because of noisy implementation.",
    ],
  };
}

const seeds: Seed[] = [
  {
    slug: "fundamentals", title: "Blue Team Fundamentals", level: "Beginner",
    coverage: ["What is Blue Team", "Roles and responsibilities", "Defensive security", "SOC vs Blue Team", "Detection vs prevention", "Daily workflow", "Security operations lifecycle"],
    theory: "Blue Team is the broader defensive function that reduces risk through architecture, hardening, monitoring, detection, investigation, incident response, recovery, and continuous improvement. A SOC is commonly one operational capability within that function, focused on continuous monitoring and response.",
    importance: "Defenders need shared ownership, escalation criteria, evidence standards, service objectives, and feedback loops. Prevention lowers likelihood, detection reduces time to awareness, and response limits impact when controls fail.",
    realWorldExample: "A SOC analyst triages suspicious PowerShell, an incident responder scopes affected hosts, an engineer blocks the execution path, and detection engineering converts the incident into a tested rule and dashboard.",
    blueTeamScenario: "Twenty-five VPN failures for j.singh are followed by a successful login from an unmanaged device. The analyst checks MFA, source reputation, device history, peer accounts, endpoint activity, and business travel before escalation.",
    commands: ["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625} -MaxEvents 30", "journalctl --since '-1 hour'", "tshark -r lab.pcapng -q -z conv,tcp"],
    tools: ["SIEM", "EDR", "NDR", "Identity provider", "Ticketing and case management", "Threat intelligence platform"],
    logExample: ["2026-06-29T08:14:02Z source=vpn action=login_failed user=j.singh src_ip=203.0.113.44", "2026-06-29T08:15:31Z source=vpn action=login_success user=j.singh src_ip=203.0.113.44 mfa=approved device=unmanaged", "2026-06-29T08:16:04Z source=idp risk=medium user=j.singh new_device=true"],
    detectionLogic: ["selection: 10 or more failures for one account from one source in 10 minutes", "correlation: a success follows the failures", "raise severity: privileged account, unusual MFA, unmanaged device, or new geography", "tune: approved testing only when source, schedule, account, and change record all match"],
    lab: "Triage a synthetic VPN password-attack alert and decide whether to close, monitor, or escalate.",
  },
  {
    slug: "network-defense", title: "Network Defense", level: "Intermediate",
    coverage: ["Firewalls", "IDS", "IPS", "Proxy", "VPN", "Network segmentation", "NAC", "DNS security", "Web filtering", "Zero Trust basics"],
    theory: "Network defense combines identity-aware access, segmentation, stateful firewalls, IDS and IPS, secure DNS, proxy controls, NAC, VPN, encrypted-traffic context, and network telemetry. Zero Trust treats network location as one signal rather than proof of trust.",
    importance: "Layered network controls reduce reachable attack surface, constrain movement, expose command-and-control patterns, and provide evidence when endpoint telemetry is missing or impaired.",
    realWorldExample: "A workstation resolves a newly observed domain and sends low-volume TLS sessions every 60 seconds while bypassing the proxy. DNS, firewall, TLS SNI, flow, and EDR process data together support escalation.",
    blueTeamScenario: "WS-042 repeatedly connects to 198.51.100.23:443. The defender compares DNS age, proxy visibility, byte counts, process ownership, peer prevalence, and permitted egress before containment.",
    commands: ["ss -tpna", "Get-NetTCPConnection | Sort-Object RemoteAddress", "dig update-check.example A", "tshark -r traffic.pcapng -Y 'dns or tcp.port == 443'"],
    tools: ["Wireshark", "Zeek", "Suricata or Snort", "Firewall console", "DNS and proxy logs", "NetFlow or NDR"],
    logExample: ["2026-06-29T10:02:11Z dns client=10.10.20.42 query=update-check.example answer=198.51.100.23", "2026-06-29T10:02:12Z firewall src=10.10.20.42:51844 dst=198.51.100.23:443 action=allow out=842 in=221", "2026-06-29T10:03:12Z firewall src=10.10.20.42:51847 dst=198.51.100.23:443 action=allow out=839 in=220"],
    detectionLogic: ["group by source, destination, port, and time delta", "flag low-jitter periodic sessions to rare destinations", "enrich with DNS, TLS, proxy, process, and peer prevalence", "exclude approved monitoring only after owner and destination validation"],
    lab: "Analyze a PCAP and flow logs for DNS, handshake, TLS beaconing, and policy-control gaps.",
  },
  {
    slug: "windows-security", title: "Windows Security", level: "Intermediate",
    coverage: ["Event Logs", "Registry", "Services", "User accounts", "Microsoft Defender", "PowerShell logging", "Scheduled Tasks", "Security baselines"],
    theory: "Windows defense uses Security, System, Defender, PowerShell, Sysmon, and operational logs with process trees, services, tasks, registry, account activity, application control, patching, and secure baselines.",
    importance: "Windows hosts are common enterprise targets. Events such as 4624, 4625, 4688, 4697, 4702, 4720, 4728, and 1102 become useful when audit policy, command-line logging, retention, and forwarding are configured correctly.",
    realWorldExample: "Event 4688 and Sysmon Event 1 show WINWORD.EXE spawning PowerShell, Event 4104 records a download command, and EDR links the process to a network connection and file write.",
    blueTeamScenario: "FIN-WS17 runs encoded PowerShell from an Office parent. The analyst decodes without executing, checks the logon session, file hash, network activity, persistence, peer hosts, and user context.",
    commands: ["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4688} -MaxEvents 50", "Get-WinEvent -LogName 'Microsoft-Windows-PowerShell/Operational' -MaxEvents 50", "Get-ScheduledTask", "Get-FileHash C:\\Lab\\sample.bin -Algorithm SHA256"],
    tools: ["Event Viewer", "Sysmon", "Microsoft Defender", "EDR", "Autoruns", "Procmon and Process Explorer"],
    logExample: ["EventID=4688 Computer=FIN-WS17 User=a.khan NewProcess=powershell.exe Parent=WINWORD.EXE CommandLine='powershell.exe -EncodedCommand REDACTED_LAB_VALUE'", "EventID=4104 Computer=FIN-WS17 ScriptBlockText='Invoke-WebRequest https://download.example.test/update.bin -OutFile C:\\Users\\a.khan\\AppData\\Local\\Temp\\update.bin'", "EventID=1 Source=Sysmon Image=powershell.exe DestinationIp=198.51.100.23 DestinationPort=443"],
    detectionLogic: ["title: Office Application Spawns Script Interpreter", "logsource: category=process_creation product=windows", "selection: ParentImage endswith WINWORD.EXE and Image endswith powershell.exe", "condition: selection; tune signed automation by parent, signer, account, host group, and change window"],
    lab: "Correlate Windows 4688, PowerShell 4104, Sysmon process, network, and file events into an execution timeline.",
  },
  {
    slug: "linux-security", title: "Linux Security", level: "Intermediate",
    coverage: ["File permissions", "SSH hardening", "Services", "Audit logs", "Process monitoring", "SELinux basics", "Firewall basics", "System hardening"],
    theory: "Linux security combines least-privilege accounts, file permissions, hardened SSH, minimal services, patching, host firewalling, mandatory access control, audit policy, process and network monitoring, and protected logs.",
    importance: "Linux hosts power servers, cloud workloads, and appliances. Authentication, sudo, cron, systemd, process, socket, package, and file-integrity evidence can expose initial access, persistence, escalation, and impact.",
    realWorldExample: "auth.log shows SSH failures followed by success for a service account, sudo usage, and a new cron entry. Network and process data reveal an outbound connection from the same session.",
    blueTeamScenario: "web-02 accepts SSH after failures from 203.0.113.77. Validate key or password method, account history, sudo, parent processes, sockets, changed files, service state, and persistence.",
    commands: ["journalctl --since '-2 hours'", "grep -E 'Failed|Accepted|sudo' /var/log/auth.log", "ps auxf", "ss -tpna", "systemctl --type=service --state=running", "find /etc /usr/local/bin -type f -mtime -1 -ls"],
    tools: ["journalctl", "auditd", "osquery", "Wazuh", "Linux EDR", "File-integrity monitoring"],
    logExample: ["Jun 29 08:41:12 web-02 sshd[1842]: Failed password for svc_backup from 203.0.113.77 port 52210 ssh2", "Jun 29 08:42:03 web-02 sshd[1857]: Accepted password for svc_backup from 203.0.113.77 port 52244 ssh2", "Jun 29 08:43:18 web-02 sudo: svc_backup : PWD=/tmp ; USER=root ; COMMAND=/usr/bin/systemctl status ssh"],
    detectionLogic: ["correlate SSH failures and success by user, source, and host", "increase priority for service accounts, first-seen sources, sudo, cron changes, or new egress", "validate distribution, log source, rotation, and time zone before concluding absence"],
    lab: "Investigate synthetic auth, journal, process, socket, service, and integrity records for a Linux server.",
  },
  {
    slug: "active-directory-defense", title: "Active Directory Defense", level: "Advanced",
    coverage: ["AD security basics", "Kerberos", "NTLM", "Group Policy", "Service accounts", "Privileged accounts", "Password policies", "LAPS basics", "Tiered administration"],
    theory: "Active Directory defense protects domain controllers, privileged identities, Kerberos and NTLM authentication, group policy, service accounts, local administrator credentials, delegation, trusts, and administrative tiers.",
    importance: "One privileged identity can affect many systems. Domain-controller auditing and identity correlation help detect password attacks, ticket abuse, account changes, privilege escalation, and lateral authentication.",
    realWorldExample: "Event 4728 records a privileged group addition, 4624 identifies the actor session and source host, while 4768 and 4769 show related Kerberos ticket activity.",
    blueTeamScenario: "helpdesk-temp is added to Domain Admins after hours. Confirm the actor, source, change record, account age, Kerberos activity, related group changes, and follow-on privileged actions.",
    commands: ["klist", "Get-ADUser helpdesk-temp -Properties MemberOf,whenCreated,lastLogonTimestamp", "Get-ADGroupMember 'Domain Admins'", "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4728,4732,4756,4768,4769,4771}"],
    tools: ["Domain Controller logs", "Microsoft Sentinel", "SIEM", "EDR", "Microsoft LAPS", "BloodHound for authorized defensive analysis"],
    logExample: ["EventID=4728 DC=DC01 Actor=admin.ops Target=helpdesk-temp Group='Domain Admins' LogonId=0x8A31", "EventID=4624 Computer=DC01 User=admin.ops LogonType=3 IpAddress=10.10.40.23 LogonId=0x8A31", "EventID=4769 DC=DC01 User=helpdesk-temp ServiceName=cifs/fileserver01 TicketEncryptionType=0x12"],
    detectionLogic: ["selection: EventID in 4728, 4732, 4756 and target group is privileged", "correlate actor LogonId, source host, account age, ticket activity, and approved change", "raise severity for new accounts, unusual administrators, after-hours change, or follow-on access"],
    lab: "Investigate a privileged-group change and produce an actor-to-target-to-domain-controller timeline.",
  },
  {
    slug: "log-analysis", title: "Log Analysis", level: "Intermediate",
    coverage: ["Windows logs", "Linux logs", "Web logs", "Authentication logs", "Firewall logs", "DNS logs", "Proxy logs", "VPN logs", "IOC detection"],
    theory: "Log analysis interprets source-specific fields, timestamps, collection paths, retention, parsing, and gaps before correlating events into behavior. Windows, Linux, web, identity, network, DNS, proxy, and VPN logs each answer different questions.",
    importance: "A parsed field can lose context and a missing event can mean disabled auditing, collection failure, retention loss, or no activity. Evidence quality and provenance are central to reliable investigations.",
    realWorldExample: "A VPN success, IdP session, DNS lookup, proxy request, and EDR process share the same user, host, and time window, revealing activity that no single source proves alone.",
    blueTeamScenario: "A web server returns 500 responses after requests containing suspicious shell characters. Review raw request, WAF, process, DNS, egress, file, and application evidence without assuming exploitation succeeded.",
    commands: ["Get-WinEvent -LogName Security -MaxEvents 50", "journalctl --output=json --since '-1 hour'", "awk '{print $1,$7,$9}' access.log | sort | uniq -c | sort -nr", "tshark -r lab.pcapng -T fields -e frame.time -e ip.src -e ip.dst"],
    tools: ["SIEM", "Log pipeline", "EVTX parser", "jq", "Wireshark", "Timeline tooling"],
    logExample: ["2026-06-29T11:08:12Z web src=198.51.100.55 method=GET uri='/search?q=%3Bwhoami' status=500 request_id=req-72", "2026-06-29T11:08:12Z waf request_id=req-72 rule=command-injection action=alert", "2026-06-29T11:08:13Z edr host=web-01 parent=nginx child=/bin/sh command='sh -c whoami'"],
    detectionLogic: ["correlate web request ID with WAF, application, process, file, DNS, and network events", "separate attempted payload, application handling, command execution, and impact", "alert on web-server process spawning shell or interpreter; tune approved maintenance narrowly"],
    lab: "Correlate eight mixed log sources and explain what each source proves, suggests, or cannot establish.",
  },
  {
    slug: "threat-hunting", title: "Threat Hunting", level: "Advanced",
    coverage: ["Hunting process", "IOCs", "IOAs", "TTPs", "Hypothesis-driven hunting", "Pivoting", "Threat hunting methodology"],
    theory: "Threat hunting is a structured, evidence-driven search for threats not already handled by alerts. A hunt defines a hypothesis, required telemetry, analytic method, expected benign behavior, pivots, findings, coverage gaps, and conversion opportunities.",
    importance: "Hunting tests assumptions, discovers visibility gaps, identifies weak signals across entities, and turns learned behavior into durable detections or hardening improvements.",
    realWorldExample: "A hunt hypothesizes that adversaries use remote service creation for movement. Analysts query service-install events, process parents, admin shares, source hosts, accounts, and peer prevalence.",
    blueTeamScenario: "Search for rare command interpreters launched under service accounts after network logons. Pivot from process to logon ID, source host, service creation, destination, and credential use.",
    commands: ["Get-WinEvent -FilterHashtable @{LogName='System'; Id=7045} -MaxEvents 100", "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4688,4697} -MaxEvents 200", "osqueryi \"select pid,name,path,parent from processes;\""],
    tools: ["SIEM", "EDR", "osquery", "Velociraptor", "Threat intelligence", "ATT&CK Navigator"],
    logExample: ["EventID=4624 Host=APP-03 User=svc_deploy LogonType=3 Source=10.10.50.18 LogonId=0x91F2", "EventID=7045 Host=APP-03 ServiceName=UpdaterSvc ImagePath='C:\\ProgramData\\updater.exe'", "EventID=4688 Host=APP-03 User=SYSTEM Parent=services.exe Image=updater.exe"],
    detectionLogic: ["hypothesis: service accounts are used to create uncommon remote services", "query service creation plus network logon and process start in a 15-minute window", "rank by first-seen service name, unsigned path, unusual source, account scope, and peer count", "document false positives, gaps, hunt yield, and detection candidate"],
    lab: "Run a hypothesis-driven hunt over synthetic process, logon, and service data, then propose one production detection.",
  },
  {
    slug: "siem", title: "SIEM", level: "Intermediate",
    coverage: ["Splunk", "ELK", "Wazuh", "Microsoft Sentinel", "QRadar", "Correlation rules", "Dashboards", "Alerting", "Use cases"],
    theory: "A SIEM centralizes and normalizes security telemetry for search, correlation, detections, dashboards, cases, and retention. Useful SIEM engineering starts with threat and business requirements, data quality, field mapping, identity and asset context, then measurable detections.",
    importance: "A rule cannot detect fields that are absent or late. Collection health, parser quality, event volume, suppression logic, case workflow, and outcome metrics determine whether SIEM content is operationally useful.",
    realWorldExample: "A brute-force rule correlates failures and success by account and source, enriches privileged status and device ownership, suppresses an approved scanner, and creates a case with the decisive events attached.",
    blueTeamScenario: "A new parser maps source IP incorrectly, causing a spike in brute-force alerts. Analysts compare raw and normalized events, fix mapping, replay samples, and document the affected detection window.",
    commands: ["index=auth (action=failure OR action=success) | stats count values(action) by user src", "SecurityEvent | where EventID in (4624,4625) | summarize Failures=countif(EventID==4625), Successes=countif(EventID==4624) by Account, IpAddress", "event.dataset:windows.security AND winlog.event_id:(4624 OR 4625)"],
    tools: ["Splunk", "Elastic Stack", "Wazuh", "Microsoft Sentinel", "QRadar", "Data pipeline and schema registry"],
    logExample: ["raw: EventID=4625 IpAddress=203.0.113.9 TargetUserName=m.ali", "normalized: event.code=4625 source.ip=HOSTNAME_WRONG user.name=m.ali", "pipeline: parser=windows_auth version=17 status=field_type_error field=source.ip"],
    detectionLogic: ["monitor source freshness, volume, parser errors, null rates, and field cardinality", "unit-test detections with positive, negative, boundary, and missing-field samples", "measure true positives, benign positives, false positives, time to triage, and coverage gaps"],
    lab: "Build and test one failed-login correlation in SPL and KQL using synthetic events and explicit tuning notes.",
  },
  {
    slug: "edr-xdr", title: "EDR and XDR", level: "Intermediate",
    coverage: ["What is EDR", "What is XDR", "Endpoint monitoring", "Telemetry", "Response actions", "Investigation workflow"],
    theory: "EDR records endpoint behavior such as processes, files, registry, users, modules, persistence, and network connections. XDR correlates signals across endpoint, identity, email, network, and cloud, but correlation quality still depends on complete telemetry and correct entity resolution.",
    importance: "Endpoint context can distinguish a blocked file from successful execution and reveal parent-child chains, persistence, credential access, movement, and impact. Response actions must be authorized and verified.",
    realWorldExample: "An EDR alert links a browser download to a script interpreter, archive extraction, scheduled task, and outbound connection. The analyst scopes the hash, command line, URL, user, and related devices.",
    blueTeamScenario: "EDR detects credential-dumping behavior on HR-WS08. Validate sensor health and prevention status, isolate if approved, capture volatile context, scope similar behavior, and protect affected credentials.",
    commands: ["Get-Process | Sort-Object StartTime", "Get-NetTCPConnection", "Get-ScheduledTask", "Get-CimInstance Win32_Service", "Get-FileHash C:\\Lab\\sample.bin -Algorithm SHA256"],
    tools: ["Microsoft Defender for Endpoint", "CrowdStrike Falcon", "SentinelOne", "EDR live response", "XDR platform", "Case management"],
    logExample: ["2026-06-29T12:01:02Z host=HR-WS08 event=process_start user=h.rao image=rundll32.exe parent=winword.exe cmd='rundll32.exe C:\\Users\\h.rao\\AppData\\Local\\Temp\\doc.dll,Start'", "2026-06-29T12:01:04Z host=HR-WS08 event=credential_access target=lsass.exe action=blocked", "2026-06-29T12:01:08Z host=HR-WS08 event=network image=rundll32.exe dst=198.51.100.61:443"],
    detectionLogic: ["correlate suspicious parent-child process, credential access, and egress", "include prevention result, sensor state, signer, hash prevalence, user, and device risk", "response: isolate, collect, terminate, or quarantine only through approved playbooks and verify completion"],
    lab: "Investigate a synthetic EDR process tree and write a containment decision with scope and verification.",
  },
  {
    slug: "incident-response", title: "Incident Response", level: "Advanced",
    coverage: ["Preparation", "Identification", "Containment", "Eradication", "Recovery", "Lessons learned", "NIST SP 800-61 Rev. 3"],
    theory: "Modern incident response is integrated with cybersecurity risk management. Preparation spans governance and protection; incidents are detected, analyzed, responded to, and recovered from with communication and improvement throughout. Older phase labels remain useful operationally when adapted to current organizational processes.",
    importance: "Response choices balance evidence, safety, availability, legal and privacy duties, business impact, and attacker behavior. Prepared access, telemetry, playbooks, backups, and decision authority reduce delay and harmful improvisation.",
    realWorldExample: "A ransomware response protects backups, isolates affected segments, disables abused identities, preserves volatile and persistent evidence, scopes SMB and identity activity, rebuilds from trusted sources, and validates recovery in phases.",
    blueTeamScenario: "Three file servers show rapid encryption and ransom notes. Declare the incident, preserve logs, stop spread, protect recovery systems, identify patient zero and credentials, eradicate persistence, and define recovery gates.",
    commands: ["Get-SmbSession", "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4688,5140,5145} -MaxEvents 200", "Get-FileHash C:\\Lab\\sample.bin -Algorithm SHA256", "tshark -r incident.pcapng -q -z conv,tcp"],
    tools: ["SIEM", "EDR", "SOAR", "Identity provider", "Forensic collection", "Crisis communications and case management"],
    logExample: ["2026-06-29T13:20:01Z host=FS-01 event=file_rename count=1840 extension=.locked user=svc_backup", "2026-06-29T13:20:04Z host=FS-02 event=smb_write source=10.10.30.17 user=svc_backup count=921", "2026-06-29T13:20:08Z idp user=svc_backup action=session_revoke result=success"],
    detectionLogic: ["correlate high-rate file modification, ransom-note creation, shadow-copy or backup changes, SMB fan-out, and identity use", "prioritize recovery-system protection and identity containment", "verify isolation, session revocation, persistence removal, clean rebuild, telemetry health, and staged service recovery"],
    lab: "Run a tabletop ransomware incident and produce a timed decision log, evidence plan, containment sequence, and recovery criteria.",
  },
  {
    slug: "malware-defense", title: "Malware Defense", level: "Intermediate",
    coverage: ["Malware types", "Indicators", "Sandbox basics", "Malware detection", "IOC extraction", "Containment"],
    theory: "Malware defense combines safe static and behavioral triage, delivery and execution analysis, host and network indicators, prevalence, sandbox evidence, endpoint controls, containment, and root-cause remediation. Unknown samples must remain isolated.",
    importance: "A hash alone changes easily and does not show execution or impact. Process lineage, persistence, network behavior, affected identities, file provenance, and peer scope support stronger detection and response.",
    realWorldExample: "A document launches a script, writes a DLL, creates a scheduled task, and contacts a rare domain. Defenders extract hashes and domains, but also detect the process chain and persistence behavior.",
    blueTeamScenario: "An email attachment is quarantined on one host but executed on another before signatures updated. Scope by message ID, URL, file metadata, process behavior, persistence, and network activity.",
    commands: ["Get-FileHash C:\\Lab\\sample.bin -Algorithm SHA256", "Get-AuthenticodeSignature C:\\Lab\\sample.bin", "strings -n 8 lab-sample.bin", "yara lab_rules.yar lab_samples/"],
    tools: ["Isolated sandbox", "YARA", "EDR", "VirusTotal with sharing policy awareness", "Static analysis tools", "Wireshark"],
    logExample: ["2026-06-29T14:02:01Z host=SALES-04 process=winword.exe child=wscript.exe cmd='wscript.exe invoice.js'", "2026-06-29T14:02:03Z host=SALES-04 file_write path='C:\\ProgramData\\updater.dll' sha256=LAB_HASH", "2026-06-29T14:02:05Z host=SALES-04 dns_query=cdn-update.example.test process=rundll32.exe"],
    detectionLogic: ["detect Office or archive tools spawning script engines and LOLBins", "correlate file write, persistence, rare DNS, and egress", "use behavioral logic plus scoped IOCs; never execute unknown samples on a normal workstation"],
    lab: "Triage synthetic file metadata, strings, sandbox behavior, EDR, and DNS evidence without executing the sample.",
  },
  {
    slug: "phishing-defense", title: "Phishing Defense", level: "Intermediate",
    coverage: ["Phishing identification", "Email headers", "Suspicious links", "QR phishing", "Spear phishing", "User awareness"],
    theory: "Phishing defense combines user reporting, message authentication, sender and reply-path analysis, URL and attachment handling, identity telemetry, endpoint evidence, campaign scoping, mailbox remediation, and awareness feedback.",
    importance: "A message can be malicious without failing SPF, DKIM, or DMARC, especially from a compromised trusted account. Defenders must investigate content, infrastructure, delivery, interaction, and follow-on identity or endpoint activity.",
    realWorldExample: "A QR-code invoice bypasses URL rewriting because the destination is inside an image. OCR and safe analysis reveal a credential-harvesting site; IdP logs identify users who submitted credentials.",
    blueTeamScenario: "An executive reports a payroll-change message. Compare From, Reply-To, Return-Path, Received chain, authentication results, lookalike domain, links, recipients, clicks, and sign-ins.",
    commands: ["Get-FileHash .\\attachment.bin -Algorithm SHA256", "Resolve-DnsName example.test -Type MX", "dig example.test TXT", "curl -I https://example.test --max-time 10"],
    tools: ["Secure email gateway", "Message trace", "Header analyzer", "URL sandbox", "EDR", "Identity provider logs"],
    logExample: ["From: payroll@example.test", "Reply-To: payroll-support@examp1e.test", "Authentication-Results: spf=pass dkim=pass dmarc=pass", "2026-06-29T15:08:11Z idp user=r.sen sign_in=success source=198.51.100.88 device=unmanaged after_click=true"],
    detectionLogic: ["detect display-name and reply-to mismatch, lookalike domains, QR payloads, new senders, and unusual tenant links", "scope by message ID, sender infrastructure, URL, attachment hash, subject pattern, and recipient actions", "correlate clicks with sign-in, MFA, consent, session, and endpoint activity"],
    lab: "Investigate a sanitized EML, extract headers and indicators safely, scope recipients, and recommend identity containment.",
  },
  {
    slug: "email-security", title: "Email Security", level: "Intermediate",
    coverage: ["SPF", "DKIM", "DMARC", "Secure Email Gateway", "Attachment analysis", "Business Email Compromise"],
    theory: "Email security uses SPF for sending-host authorization, DKIM for signed message integrity and domain association, DMARC for alignment and policy, plus gateways, attachment controls, identity security, payment verification, and mailbox auditing.",
    importance: "Authentication reduces spoofing but does not prove message intent or sender account safety. BEC often uses compromised legitimate mailboxes, conversation hijacking, forwarding rules, and social engineering.",
    realWorldExample: "A supplier account is compromised and sends a validly authenticated bank-change request in an existing thread. Out-of-band payment verification stops the fraud despite SPF, DKIM, and DMARC passing.",
    blueTeamScenario: "Finance reports a changed invoice destination. Investigate message trace, mailbox sign-ins, rules, OAuth grants, sent items, delegate access, recipients, and payment workflow.",
    commands: ["dig example.test TXT", "dig _dmarc.example.test TXT", "dig selector1._domainkey.example.test TXT", "openssl s_client -starttls smtp -connect mail.example.test:25"],
    tools: ["Secure email gateway", "DMARC reporting", "Microsoft Defender for Office 365", "Google Workspace security", "Mailbox audit logs", "Identity protection"],
    logExample: ["2026-06-29T16:01:12Z mail sender=supplier@example.test recipient=ap@example.test spf=pass dkim=pass dmarc=pass subject='Updated payment details'", "2026-06-29T15:55:02Z mailbox user=supplier@example.test action=New-InboxRule rule='Archive' forward=external@example.test", "2026-06-29T15:54:11Z idp user=supplier@example.test source=203.0.113.91 device=unmanaged"],
    detectionLogic: ["alert on external forwarding, suspicious inbox rules, new OAuth grants, impossible travel, and payment-language anomalies", "authentication pass is context, not a benign verdict", "verify financial changes out of band through an established contact path"],
    lab: "Analyze DMARC records and a BEC timeline, then write containment and business-process recommendations.",
  },
  {
    slug: "mitre-attack", title: "MITRE ATT&CK for Defenders", level: "Intermediate",
    coverage: ["ATT&CK Matrix", "Tactics", "Techniques", "Sub-techniques", "Detection mapping", "Coverage analysis"],
    theory: "MITRE ATT&CK is a knowledge base of observed adversary tactics and techniques. Defenders use it to communicate behavior, map data sources and analytics, identify coverage gaps, plan emulation, and compare incidents without treating the matrix as a mandatory checklist.",
    importance: "Technique labels create a common language, but a colored heatmap does not prove detection quality. Coverage requires relevant telemetry, tested analytics, documented assumptions, tuning, ownership, and response workflow.",
    realWorldExample: "A detection for Office spawning PowerShell maps to command and scripting behavior, but coverage documentation also records required process telemetry, parent and command fields, exclusions, tests, and expected response.",
    blueTeamScenario: "After an incident, map observed behaviors to ATT&CK, identify which were detected or missed, determine whether the gap was telemetry or analytic logic, and create prioritized improvements.",
    commands: ["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4688} -MaxEvents 100", "Get-WinEvent -LogName 'Microsoft-Windows-PowerShell/Operational' -MaxEvents 100", "jq '.objects[] | select(.type==\"attack-pattern\") | .name' enterprise-attack.json"],
    tools: ["MITRE ATT&CK", "ATT&CK Navigator", "SIEM", "EDR", "Detection repository", "Adversary emulation lab"],
    logExample: ["Observed: WINWORD.EXE -> powershell.exe -EncodedCommand REDACTED", "Telemetry: Sysmon Event 1 plus PowerShell 4104", "Detection: Office child interpreter rule fired", "Gap: no script-block logs from 14 percent of endpoints"],
    detectionLogic: ["map observed behavior, not merely an IOC, to the most specific supported technique", "record data source, required fields, analytic, test case, owner, response, and limitations", "measure validated coverage separately from planned or telemetry-only coverage"],
    lab: "Map a synthetic intrusion timeline to ATT&CK and build an evidence-backed coverage matrix with gaps.",
  },
  {
    slug: "detection-engineering", title: "Detection Engineering", level: "Advanced",
    coverage: ["Detection logic", "Sigma rules", "YARA basics", "Splunk queries", "Detection-as-code", "Alert tuning"],
    theory: "Detection engineering turns threat behavior into maintainable analytics with requirements, telemetry contracts, normalized fields, version control, tests, deployment, monitoring, tuning, response guidance, and retirement criteria. Sigma expresses portable log-detection logic; backend queries still require validation.",
    importance: "Untested rules can silently fail or overwhelm analysts. Detection-as-code makes reviews, test fixtures, change history, rollback, and quality gates repeatable.",
    realWorldExample: "A Sigma process-creation rule is converted to SPL and KQL, tested against positive and benign samples, reviewed for field mapping, deployed in audit mode, tuned, and promoted with a runbook.",
    blueTeamScenario: "A rule misses PowerShell because one source maps `Image` to `process.executable` and another leaves it null. Engineering fixes the telemetry contract and adds missing-field tests.",
    commands: ["sigma check rules/", "sigma convert -t splunk_windows rules/office_child.yml", "yara -r lab_rules.yar lab_samples/", "git diff -- rules/ tests/"],
    tools: ["Sigma CLI", "YARA", "Splunk", "Microsoft Sentinel", "Elastic", "Git and CI"],
    logExample: ["title: Office Application Spawns PowerShell", "logsource: {category: process_creation, product: windows}", "detection:", "  selection:", "    ParentImage|endswith: '\\WINWORD.EXE'", "    Image|endswith: '\\powershell.exe'", "  condition: selection"],
    detectionLogic: ["define threat hypothesis, data requirements, severity, response, and known limitations", "test positive, negative, boundary, duplicate, delayed, and missing-field events", "monitor rule execution, input freshness, alert yield, outcomes, latency, and analyst feedback"],
    lab: "Write a Sigma rule with fixtures, convert it to one SIEM query, and document tuning plus a triage runbook.",
  },
  {
    slug: "system-hardening", title: "System Hardening", level: "Intermediate",
    coverage: ["Windows hardening", "Linux hardening", "CIS Benchmarks", "Secure configurations", "Patch management", "Least privilege"],
    theory: "System hardening reduces attack surface through secure baselines, minimal services, patching, least privilege, application control, credential protection, firewalling, logging, backups, and monitored exception management.",
    importance: "A baseline is not a one-time checklist. Defenders must test compatibility, deploy in stages, measure drift, document justified exceptions, and verify that protective settings and telemetry remain effective.",
    realWorldExample: "An organization pilots a Windows security baseline, enables advanced auditing and PowerShell logging, removes local admin rights, deploys LAPS, blocks risky macros, and monitors policy drift.",
    blueTeamScenario: "A legacy service requires an insecure protocol. The team documents owner and expiry, limits source and destination, adds monitoring, plans replacement, and reviews the exception regularly.",
    commands: ["Get-MpComputerStatus", "Get-NetFirewallProfile", "auditpol /get /category:*", "sshd -T", "systemctl list-unit-files --state=enabled", "getenforce"],
    tools: ["Microsoft Security Compliance Toolkit", "CIS Benchmarks", "Group Policy", "Configuration management", "Vulnerability management", "File-integrity monitoring"],
    logExample: ["2026-06-29T17:20:02Z host=APP-07 control=firewall profile=domain expected=enabled observed=disabled", "2026-06-29T17:20:03Z host=APP-07 change_user=localadmin change_process=powershell.exe", "2026-06-29T17:20:08Z host=APP-07 control=firewall remediation=success ticket=CHG-2026-118"],
    detectionLogic: ["compare observed configuration with approved baseline and exception registry", "alert on security-control disablement, local-admin changes, audit-policy changes, and unapproved services", "verify remediation and investigate the actor, process, session, and change record"],
    lab: "Assess a synthetic Windows and Linux baseline, prioritize five gaps, and create a staged remediation plan.",
  },
  {
    slug: "cloud-defense", title: "Cloud Defense", level: "Advanced",
    coverage: ["Cloud monitoring", "IAM security", "Logging", "Storage security", "Detection use cases", "Cloud incident response"],
    theory: "Cloud defense protects identities, control planes, workloads, data, networks, CI/CD, and recovery using service-specific shared responsibility, least privilege, organization-wide logging, configuration history, posture management, threat detection, and prepared incident roles.",
    importance: "Cloud attacks often use valid APIs and short-lived resources. Effective access, role chains, source context, data events, and protected central logs are needed to distinguish expected automation from compromise.",
    realWorldExample: "An organization centralizes AWS CloudTrail, Azure Activity Logs, Google Cloud Audit Logs, IdP events, and posture findings, then detects risky role changes, public storage, log tampering, and unusual data access.",
    blueTeamScenario: "A leaked CI credential assumes a deployment role, changes a serverless function, reads a secret, and accesses storage. Correlate repository, identity, cloud audit, workload, secret, and data events.",
    commands: ["aws cloudtrail lookup-events --max-results 20", "az monitor activity-log list --max-events 20 --output table", "gcloud logging read 'timestamp>\"2026-06-29T00:00:00Z\"' --limit=20", "kubectl auth can-i --list"],
    tools: ["AWS Security Hub and GuardDuty", "Microsoft Defender for Cloud and Sentinel", "Google Security Command Center", "CSPM and CIEM", "Cloud audit logs", "Infrastructure as code"],
    logExample: ["2026-06-29T18:12:18Z cloud action=AssumeRole principal=ci-release role=deploy-prod source=198.51.100.24", "2026-06-29T18:13:02Z cloud action=UpdateFunction role=deploy-prod resource=orders-api", "2026-06-29T18:13:31Z cloud action=GetSecretValue role=orders-api resource=db-password"],
    detectionLogic: ["correlate identity sign-in, role assumption, control-plane change, secret access, and data activity", "alert on first-seen sources, unusual regions, privilege changes, public access, and logging changes", "contain sessions and persistence while preserving organization-level evidence"],
    lab: "Investigate a synthetic multi-cloud identity compromise and write containment plus recovery validation steps.",
  },
  {
    slug: "tools", title: "Blue Team Tools", level: "Intermediate",
    coverage: ["Sysmon", "Wazuh", "Splunk", "ELK", "Microsoft Sentinel", "Wireshark", "Velociraptor", "osquery", "Procmon", "Process Explorer"],
    theory: "Blue Team tools collect, normalize, search, visualize, correlate, and respond to evidence. Analysts should understand each tool's data source, privileges, collection impact, schema, time handling, limitations, retention, and validation method rather than memorize interfaces.",
    importance: "Tools can omit fields, parse incorrectly, drop events, or change systems during collection. Source provenance and cross-tool verification keep conclusions defensible and make platform migration easier.",
    realWorldExample: "Sysmon records a process and network event, Velociraptor collects targeted artifacts, osquery confirms system state, Wireshark validates network behavior, and SIEM correlation creates the case timeline.",
    blueTeamScenario: "EDR shows a connection but not its DNS request. The analyst pivots to DNS logs and packet evidence, validates time alignment, and records the visibility gap rather than claiming the domain was absent.",
    commands: ["Get-WinEvent -LogName 'Microsoft-Windows-Sysmon/Operational' -MaxEvents 30", "osqueryi \"select pid,name,path from processes limit 20;\"", "tshark -r lab.pcapng -Y dns", "procmon.exe /AcceptEula /Quiet /BackingFile C:\\Lab\\capture.pml"],
    tools: ["Sysmon", "Wazuh", "Splunk and Elastic", "Microsoft Sentinel", "Wireshark", "Velociraptor", "osquery", "Sysinternals"],
    logExample: ["Sysmon EventID=1 Host=WS-12 Image=powershell.exe ParentImage=winword.exe ProcessGuid={LAB-GUID}", "Sysmon EventID=3 Host=WS-12 Image=powershell.exe DestinationIp=198.51.100.29 DestinationPort=443 ProcessGuid={LAB-GUID}", "DNS Host=WS-12 QueryName=download.example.test Answer=198.51.100.29"],
    detectionLogic: ["join events with stable identifiers such as ProcessGuid, logon ID, request ID, or trace ID", "validate collection coverage and time synchronization before hunting", "use the least invasive collection needed and record tool version, query, source, and limitations"],
    lab: "Use Sysmon-style events, osquery results, and a PCAP to reconstruct one host's process and network activity.",
  },
];

export const blueTeamModules = seeds.map(createModule);
export const blueTeamModuleMap = Object.fromEntries(blueTeamModules.map((item) => [item.slug, item])) as Record<string, BlueTeamModule>;

const questionTemplates = [
  (item: BlueTeamModule) => ({ question: `Define ${item.title} from a defender's perspective.`, answer: item.theory }),
  (item: BlueTeamModule) => ({ question: `Why is ${item.title} operationally important?`, answer: item.importance }),
  (item: BlueTeamModule) => ({ question: `Which evidence would you collect for ${item.title}?`, answer: `Start with the original alert and raw event, then collect identity, endpoint, network, application, and change context. Useful sources include ${item.tools.slice(0, 4).join(", ")}.` }),
  (item: BlueTeamModule) => ({ question: `How would you investigate ${item.title}?`, answer: `Validate collection and alert logic, establish normal context, correlate a timeline, test alternate hypotheses, determine scope and impact, preserve evidence, and document confidence plus next action.` }),
  (item: BlueTeamModule) => ({ question: `How would you build or tune a detection for ${item.title}?`, answer: `${item.detectionLogic.join(" ")} Test positive, negative, boundary, delayed, duplicate, and missing-field cases before promotion.` }),
  (item: BlueTeamModule) => ({ question: `What common mistake should defenders avoid in ${item.title}?`, answer: "Do not treat one alert, IOC, normalized field, or missing event as conclusive. Validate source semantics, collection health, identity, prevalence, sequence, ownership, and independent evidence." }),
];

export const blueTeamInterviewQuestions: QuestionAnswer[] = [
  { question: "What is the difference between a SOC and a Blue Team?", answer: "A SOC is usually the continuous monitoring, triage, and response operation. Blue Team is broader and can also include architecture, hardening, vulnerability reduction, detection engineering, threat hunting, incident response, recovery, and security improvement." },
  { question: "What makes a Blue Team investigation defensible?", answer: "Clear authorization, source provenance, preserved timestamps and identifiers, corroborated facts, tested alternatives, documented scope and gaps, justified confidence, repeatable queries, and actions tied to approved playbooks." },
  ...blueTeamModules.flatMap((item) => questionTemplates.map((template) => template(item))),
].slice(0, 110);

export type BlueTeamLab = { title: string; level: "Beginner" | "Intermediate" | "Advanced"; objective: string; evidence: string[]; workflow: string[]; deliverable: string };

export const blueTeamLabs: BlueTeamLab[] = [
  { title: "Sysmon Investigation", level: "Beginner", objective: "Reconstruct a suspicious Office-to-PowerShell process chain.", evidence: ["Sysmon Events 1, 3, 11, and 13", "PowerShell 4104", "Synthetic file metadata"], workflow: ["Validate host, user, time, and sensor coverage.", "Build process and network timeline using ProcessGuid.", "Scope hash, path, command, domain, and persistence."], deliverable: "Timeline, disposition, ATT&CK mapping, and containment recommendation." },
  { title: "Failed Login Detection", level: "Beginner", objective: "Build a reliable failed-login analytic without locking onto raw count alone.", evidence: ["Windows 4624 and 4625", "IdP sign-ins", "Asset and user context"], workflow: ["Group by account, source, host, and window.", "Correlate failures with success.", "Tune scanners and expected service behavior narrowly."], deliverable: "Detection query, tests, tuning notes, and triage guide." },
  { title: "Brute Force Detection", level: "Intermediate", objective: "Detect distributed and password-spray behavior across VPN and identity data.", evidence: ["VPN authentication logs", "IdP risk events", "MFA events"], workflow: ["Compare one-to-many and many-to-one patterns.", "Identify successful follow-on access.", "Scope devices, sessions, and privileged accounts."], deliverable: "Correlation logic, severity model, and response playbook." },
  { title: "Malware Investigation", level: "Intermediate", objective: "Triage a suspicious file using safe static and behavioral evidence.", evidence: ["Hash and signature", "Strings and sandbox report", "EDR process and network events"], workflow: ["Do not execute the sample.", "Build delivery, execution, persistence, and egress timeline.", "Extract behavioral detections and scoped IOCs."], deliverable: "Malware triage note, scope, containment, and rule candidates." },
  { title: "Threat Hunting Lab", level: "Advanced", objective: "Hunt for service-account misuse and remote service creation.", evidence: ["4624, 4688, 4697, and 7045 events", "Account inventory", "Host prevalence"], workflow: ["Write a falsifiable hypothesis.", "Query and rank rare behavior.", "Validate findings and record coverage gaps."], deliverable: "Hunt report and one tested detection proposal." },
  { title: "SIEM Alert Investigation", level: "Intermediate", objective: "Investigate an alert affected by a parser regression.", evidence: ["Raw and normalized events", "Pipeline error logs", "Rule and case history"], workflow: ["Compare source and mapped fields.", "Determine missed or false alert window.", "Fix, test, replay, and notify owners."], deliverable: "Root cause, impact assessment, corrected mapping, and regression tests." },
  { title: "Phishing Investigation", level: "Intermediate", objective: "Scope a QR-code credential phishing campaign.", evidence: ["Sanitized EML and headers", "Message trace", "URL and IdP events"], workflow: ["Extract indicators safely.", "Identify recipients, clicks, and submitted credentials.", "Contain messages, sessions, grants, and affected endpoints."], deliverable: "Campaign scope, timeline, containment, and awareness feedback." },
  { title: "DNS Investigation", level: "Intermediate", objective: "Analyze rare-domain lookups and periodic egress.", evidence: ["DNS logs", "Proxy and firewall logs", "PCAP and EDR events"], workflow: ["Check age, prevalence, process, and client scope.", "Correlate answers with subsequent flows.", "Separate benign updater behavior from beaconing."], deliverable: "Network timeline, confidence, gaps, and detection logic." },
  { title: "Incident Response Exercise", level: "Advanced", objective: "Run a ransomware tabletop aligned to current risk-management and response practices.", evidence: ["Endpoint alerts", "Identity and SMB logs", "Backup status", "Synthetic business context"], workflow: ["Declare roles and decision authority.", "Protect evidence and recovery systems.", "Contain, eradicate, recover, communicate, and improve."], deliverable: "Decision log, scope, containment order, recovery gates, and lessons." },
  { title: "Hardening Exercise", level: "Intermediate", objective: "Prioritize Windows and Linux baseline gaps without breaking business services.", evidence: ["Baseline scan", "Exception register", "Service owner notes", "Control-change logs"], workflow: ["Rank exploitable and high-impact gaps.", "Design pilot and rollback.", "Monitor drift and exception expiry."], deliverable: "Phased hardening plan, validation tests, monitoring, and rollback." },
];
