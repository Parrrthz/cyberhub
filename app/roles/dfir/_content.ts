export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type DfirModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  investigationScenario: string;
  commands: string[];
  tools: string[];
  workflow: string[];
  evidenceExample: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
  screenshots: string[];
};

type DfirSeed = {
  slug: string;
  title: string;
  level: DfirModule["level"];
  coverage: string[];
  theory: string;
  importance: string;
  example: string;
  scenario: string;
  commands: string[];
  tools: string[];
  evidence: string[];
  lab: string;
};

function createDfirModule(seed: DfirSeed, index: number): DfirModule {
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
    investigationScenario: seed.scenario,
    commands: seed.commands,
    tools: seed.tools,
    workflow: [
      "Confirm legal authority, incident objective, scope, systems, time window, and evidence-handling requirements.",
      "Preserve volatile or fragile evidence in the order justified by the incident while minimizing changes to the source.",
      "Record collector, time, source, destination, tool and version, settings, identifiers, hashes, and every transfer or access.",
      "Examine verified working copies, normalize timestamps, correlate independent sources, and test competing hypotheses.",
      "Report observed facts, analyst interpretation, limitations, confidence, impact, response actions, and recommended next steps.",
    ],
    evidenceExample: seed.evidence,
    labs: [
      seed.lab,
      "Verify evidence hashes before and after analysis, then record the result in a chain-of-custody worksheet.",
      "Build a concise timeline and investigation note separating observed facts, inferences, unknowns, and next actions.",
    ],
    interviewQuestions: [
      {
        question: `What should an investigator understand about ${seed.title}?`,
        answer: seed.theory,
      },
      {
        question: `How would you approach a ${seed.title} investigation?`,
        answer: `${seed.scenario} Preserve integrity, work from verified copies, correlate independent sources, and document limitations.`,
      },
      {
        question: `Why is ${seed.title} important in DFIR?`,
        answer: seed.importance,
      },
    ],
    cheatSheet: [
      ...seed.coverage,
      "Authority, scope, objective, evidence source, acquisition method, tool version, and time zone must be documented.",
      "Hash the acquired artifact and working copy with an approved algorithm; verify before analysis and after transfer.",
      "Never analyze the only original when a verified forensic copy can be used.",
      "Correlation raises confidence; absence of evidence may reflect collection or retention gaps.",
    ],
    screenshots: [
      `${seed.title}: acquisition or source context`,
      `${seed.title}: artifact examination and pivots`,
      `${seed.title}: timeline, hashes, and findings`,
    ],
  };
}

const seeds: DfirSeed[] = [
  {
    slug: "fundamentals",
    title: "DFIR Fundamentals",
    level: "Beginner",
    coverage: ["What is DFIR", "Why DFIR matters", "Digital evidence", "Incident lifecycle", "Roles and responsibilities", "Blue Team vs DFIR", "Evidence integrity", "Forensic readiness"],
    theory: "Digital Forensics and Incident Response combines coordinated incident handling with the identification, preservation, examination, analysis, and reporting of electronic evidence. DFIR answers what happened, when, how, which systems and identities were affected, what evidence supports the conclusion, and how recovery can proceed safely.",
    importance: "Reliable DFIR reduces incident impact, supports containment and recovery, preserves decision-quality evidence, identifies root cause and scope, and helps organizations improve controls and readiness.",
    example: "After an EDR alert, responders isolate one workstation, preserve memory and selected disk artifacts, collect identity and network logs, reconstruct the phishing-to-execution timeline, search peers, and document recovery criteria.",
    scenario: "A finance endpoint runs an unknown executable after opening an attachment. Define authority, collection order, volatile evidence, business constraints, incident roles, initial hypotheses, and a case log before touching the host.",
    commands: ["Get-Date -Format o", "hostname", "whoami /all", "Get-FileHash C:\\Evidence\\memory.raw -Algorithm SHA256", "sha256sum evidence.img", "Get-ChildItem C:\\Evidence | Select-Object Name,Length,LastWriteTimeUtc"],
    tools: ["Case-management system", "EDR", "SIEM", "Forensic workstation", "Evidence storage", "Chain-of-custody form"],
    evidence: ["Case: IR-2026-051", "Collected: 2026-06-27T09:12:41Z", "Source: FIN-WS17 memory", "Collector: dfir.analyst", "Tool: Approved RAM collector vX.Y", "Output: FIN-WS17_20260627T091241Z.raw", "SHA-256: LAB_SHA256_VALUE", "Storage: Evidence vault EV-02 / read-only case folder"],
    lab: "Create a DFIR case plan for a synthetic endpoint compromise, including roles, order of volatility, evidence list, and reporting cadence.",
  },
  {
    slug: "incident-response",
    title: "Incident Response",
    level: "Intermediate",
    coverage: ["Preparation", "Identification", "Containment", "Eradication", "Recovery", "Lessons learned", "NIST SP 800-61 Rev. 3", "CSF 2.0 alignment", "Communication"],
    theory: "Incident response coordinates preparation, detection, response, and recovery as part of cybersecurity risk management. NIST SP 800-61 Rev. 3 aligns incident response with CSF 2.0; familiar operational activities such as identification, containment, eradication, recovery, and lessons learned remain useful within that broader lifecycle.",
    importance: "Response actions affect evidence, availability, legal obligations, customer communication, and recovery. A structured process prevents rushed containment from destroying evidence or incomplete eradication from leaving persistence.",
    example: "A ransomware response validates encryption, isolates affected segments, disables compromised identities, preserves volatile and log evidence, identifies initial access and lateral movement, rebuilds systems, restores verified backups, and monitors recovery.",
    scenario: "Multiple file servers show rapid extension changes and ransom notes. Determine declaration threshold, containment authority, evidence priorities, identity actions, backup protection, stakeholder communication, eradication criteria, and phased recovery.",
    commands: ["Get-SmbSession", "Get-NetTCPConnection", "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4688,5140,5145}", "wevtutil epl Security C:\\Evidence\\Security.evtx", "Get-FileHash C:\\Evidence\\Security.evtx -Algorithm SHA256", "journalctl --since '-4 hours' > incident-journal.txt"],
    tools: ["Incident case system", "EDR or XDR", "SIEM", "Identity controls", "Network controls", "Backup and recovery platform"],
    evidence: ["2026-06-27T09:00:12Z alert=MassFileModification host=FS-02 process=encryptor.exe count=1840", "2026-06-27T09:02:31Z identity user=svc_backup action=interactive_logon host=FS-02 source=10.10.44.23", "2026-06-27T09:04:55Z response action=isolate host=FS-02 actor=ir.lead case=IR-2026-052 status=success", "2026-06-27T09:06:10Z backup action=protect_repository status=success"],
    lab: "Run a ransomware tabletop from preparation and declaration through containment, eradication, recovery, communications, and lessons learned.",
  },
  {
    slug: "disk-forensics",
    title: "Disk Forensics",
    level: "Intermediate",
    coverage: ["Disk imaging", "Hashing", "Deleted files", "Partitions", "Evidence acquisition", "Mounting images", "Read-only analysis", "Slack and unallocated space"],
    theory: "Disk forensics acquires and examines storage media while preserving integrity. Analysts work from forensic images, document source geometry and acquisition errors, verify hashes, identify partitions and file systems, and recover allocated, deleted, and unallocated artifacts.",
    importance: "Disk evidence can show files, persistence, user activity, downloads, timestamps, deletion, and historical state that volatile memory or centralized logs no longer contain.",
    example: "An investigator images a workstation drive through a write blocker, calculates SHA-256, validates the copy, identifies NTFS partitions, recovers a deleted archive, and correlates its metadata with USB and browser artifacts.",
    scenario: "Acquire a training disk image from a powered-off lab workstation. Record device serial, capacity, write-blocker status, tool version, destination, bad sectors, start/end times, and hashes before mounting the copy read-only.",
    commands: ["sudo ewfacquire /dev/sdX", "sha256sum case.E01", "mmls case.E01", "fsstat -o 2048 case.E01", "fls -r -m / -o 2048 case.E01 > bodyfile.txt", "sudo mount -o ro,loop,offset=$((2048*512)) case.raw /mnt/evidence"],
    tools: ["FTK Imager", "Autopsy", "The Sleuth Kit", "Guymager", "ewfacquire", "Hardware write blocker"],
    evidence: ["Source device: LAB-DISK-07 / serial LAB123456", "Acquisition: E01 / compression level 6 / verified", "Sector size: 512", "Partition 1 start: 2048 sectors", "Acquisition errors: 0", "Source SHA-256: LAB_SOURCE_HASH", "Image SHA-256: LAB_IMAGE_HASH", "Mount: Read-only working copy"],
    lab: "Analyze a provided disk image, identify partitions, recover one deleted synthetic file, and document hashes and timeline artifacts.",
  },
  {
    slug: "memory-forensics",
    title: "Memory Forensics",
    level: "Advanced",
    coverage: ["RAM acquisition", "Processes", "Process trees", "Network connections", "Malware in memory", "Credential artifacts basics", "Volatility 3", "Injected memory", "Acquisition risk"],
    theory: "Memory forensics examines volatile system state including processes, command lines, loaded modules, handles, network connections, injected regions, and artifacts that may never be written to disk. Acquisition itself changes memory, so timing, tooling, and limitations matter.",
    importance: "Fileless execution, decrypted payloads, active sessions, injected code, and short-lived network connections may be visible only in memory or endpoint telemetry.",
    example: "Volatility 3 reveals winword.exe spawning powershell.exe, a suspicious memory region in rundll32.exe, and an established connection to a rare address that aligns with EDR and proxy logs.",
    scenario: "Analyze a provided Windows memory image from FIN-WS17. Verify hash, identify OS context, review processes and trees, inspect network connections, triage suspicious regions, and correlate with disk and log evidence without extracting real credentials.",
    commands: ["python3 vol.py -f FIN-WS17.raw windows.info", "python3 vol.py -f FIN-WS17.raw windows.pslist", "python3 vol.py -f FIN-WS17.raw windows.pstree", "python3 vol.py -f FIN-WS17.raw windows.cmdline", "python3 vol.py -f FIN-WS17.raw windows.netscan", "python3 vol.py -f FIN-WS17.raw windows.malfind"],
    tools: ["Volatility 3", "Approved memory acquisition tool", "YARA", "strings", "EDR telemetry", "Forensic workstation"],
    evidence: ["Image: FIN-WS17_20260627.raw", "SHA-256 verified: LAB_MEMORY_HASH", "OS context: Windows 11 x64 lab", "PID 4320: WINWORD.EXE", "PID 5172: powershell.exe / PPID 4320 / encoded lab command", "PID 6044: rundll32.exe / suspicious executable region", "Connection: PID 6044 -> 198.51.100.23:443 ESTABLISHED"],
    lab: "Use Volatility 3 on a training memory image to build a process tree, identify suspicious network activity, and document one memory anomaly.",
  },
  {
    slug: "log-analysis",
    title: "Log Analysis",
    level: "Intermediate",
    coverage: ["Windows Event Logs", "Linux logs", "Web logs", "Authentication logs", "Firewall logs", "VPN logs", "Proxy logs", "Time normalization", "Collection gaps"],
    theory: "Forensic log analysis reconstructs activity across systems by preserving raw records, understanding source semantics, normalizing timestamps, following stable identifiers, and correlating independent evidence. Event time and ingestion time must not be confused.",
    importance: "Logs can establish account use, process execution, service access, network paths, user actions, and response steps at enterprise scale, but retention and parsing gaps can limit conclusions.",
    example: "VPN logs show an external login, Windows 4624 links it to a remote session, proxy logs show an archive upload, and identity logs show an MFA approval from a new device.",
    scenario: "Investigate potential data exfiltration by m.rao. Preserve exported logs, verify export hashes, normalize UTC and local time, correlate session IDs and hosts, and state which conclusions are limited by missing endpoint retention.",
    commands: ["Get-WinEvent -Path .\\Security.evtx | Where-Object Id -in 4624,4625,4688", "journalctl --file system.journal --output=json", "jq -r '[.timestamp,.user,.host,.action] | @tsv' events.json", "grep 'session=vpn-881' proxy.log", "sha256sum *.evtx *.json *.log"],
    tools: ["Event Viewer", "Chainsaw or EVTX parser", "jq", "SIEM", "Plaso", "Timeline spreadsheet"],
    evidence: ["2026-06-27T11:01:03Z source=vpn user=m.rao src_ip=203.0.113.44 action=success session=vpn-881", "2026-06-27T11:03:20Z source=windows EventID=4624 user=m.rao host=HR-WS09 LogonType=10 IpAddress=10.10.8.12", "2026-06-27T11:18:42Z source=proxy user=m.rao host=HR-WS09 method=PUT url=https://files.example.test/upload bytes_out=84219331 session=vpn-881"],
    lab: "Correlate Windows, VPN, proxy, and identity logs into a verified incident timeline with explicit evidence gaps.",
  },
  {
    slug: "windows-forensics",
    title: "Windows Forensics",
    level: "Advanced",
    coverage: ["Registry", "Event Viewer", "Prefetch", "ShimCache", "Jump Lists", "Recycle Bin", "User activity artifacts", "LNK files", "SRUM", "Amcache"],
    theory: "Windows forensics correlates registry hives, event logs, Prefetch, Amcache, ShimCache, Jump Lists, LNK files, Recycle Bin metadata, SRUM, browser data, services, tasks, and file-system artifacts. Each artifact has specific creation rules and evidentiary limits.",
    importance: "Artifact combinations can show execution, file access, device use, persistence, logons, and user context even when a file was deleted or centralized telemetry is incomplete.",
    example: "Prefetch suggests update.exe executed, Amcache records file metadata, a Jump List links a user to invoice.docm, Event 4688 shows the parent process, and Recycle Bin metadata records deletion of the original attachment.",
    scenario: "Determine whether User A opened invoice.docm and executed update.exe on FIN-WS17. Use a verified disk image and exported EVTX files; correlate artifacts rather than treating any single source as proof of user intent.",
    commands: ["Get-WinEvent -Path .\\Security.evtx | Where-Object Id -in 4624,4688", "reg.exe load HKLM\\LAB_SYSTEM .\\SYSTEM", "reg.exe query HKLM\\LAB_SYSTEM\\Select", "fls -r -m / evidence.E01 > bodyfile.txt", "Get-FileHash .\\Evidence\\Security.evtx -Algorithm SHA256"],
    tools: ["Autopsy", "KAPE", "Zimmerman tools", "RegRipper", "Event Viewer", "The Sleuth Kit"],
    evidence: ["2026-06-27T12:01:14Z artifact=JumpList user=a.khan target=invoice.docm source_path=C:\\Users\\a.khan\\Downloads", "2026-06-27T12:02:03Z artifact=Prefetch executable=UPDATE.EXE run_count=1 last_run=2026-06-27T12:02:03Z", "2026-06-27T12:02:04Z EventID=4688 process=update.exe parent=WINWORD.EXE user=a.khan", "2026-06-27T12:10:44Z artifact=RecycleBin original_path=C:\\Users\\a.khan\\Downloads\\invoice.docm"],
    lab: "Use a synthetic Windows artifact set to determine document access, executable activity, deletion, and user context.",
  },
  {
    slug: "linux-forensics",
    title: "Linux Forensics",
    level: "Intermediate",
    coverage: ["Authentication logs", "Bash history", "Cron jobs", "System services", "Processes", "File timestamps", "Journald", "Packages", "Shell artifacts"],
    theory: "Linux forensics examines journal and text logs, authentication, shell histories, sudo, cron, systemd services, processes, sockets, package records, file metadata, SSH keys, and persistence. Distribution, container, and logging differences must be documented.",
    importance: "Linux hosts often support critical infrastructure and cloud services. Short retention, shared accounts, shell-history controls, and mutable logs make cross-source evidence essential.",
    example: "auth.log shows a service-account SSH success, sudo records a root command, a new systemd unit creates persistence, and shell history plus file metadata helps reconstruct operator activity.",
    scenario: "Investigate web-02 after suspicious SSH access. Work from a snapshot or verified image where possible, preserve journal and auth logs, identify account, process, socket, service, cron, key, and modified-file evidence.",
    commands: ["journalctl --directory=/mnt/evidence/var/log/journal --since '2026-06-27 08:00'", "grep -E 'Failed|Accepted|sudo' /mnt/evidence/var/log/auth.log", "last -f /mnt/evidence/var/log/wtmp", "find /mnt/evidence/etc /mnt/evidence/usr/local/bin -type f -newermt '2026-06-27' -ls", "sha256sum collected-linux-logs.tar"],
    tools: ["journalctl", "Sleuth Kit", "Plaso", "auditd logs", "osquery", "Velociraptor"],
    evidence: ["Jun 27 08:42:03 web-02 sshd[1857]: Accepted password for svc_backup from 203.0.113.77 port 52244 ssh2", "Jun 27 08:43:18 web-02 sudo: svc_backup : PWD=/tmp ; USER=root ; COMMAND=/usr/bin/systemctl enable update-check.service", "2026-06-27T08:43:20Z file=/etc/systemd/system/update-check.service mtime=2026-06-27T08:43:19Z uid=0", "2026-06-27T08:44:01Z network process=update-check dst=198.51.100.23:443"],
    lab: "Analyze a synthetic Linux evidence bundle for SSH access, sudo activity, systemd persistence, and outbound communication.",
  },
  {
    slug: "network-forensics",
    title: "Network Forensics",
    level: "Intermediate",
    coverage: ["PCAP analysis", "DNS investigation", "HTTP investigation", "C2 traffic", "Suspicious connections", "Packet analysis", "Flow records", "TLS metadata", "Session reconstruction"],
    theory: "Network forensics examines packet captures, flow records, DNS, HTTP, TLS, proxy, firewall, and network-sensor logs to reconstruct communication. Analysts distinguish attempted from established sessions and encrypted metadata from decrypted content.",
    importance: "Network evidence can reveal initial access, command-and-control, lateral movement, downloads, and exfiltration across multiple hosts even when endpoint data is missing.",
    example: "A PCAP shows a DNS query for a rare domain, TCP handshake, periodic TLS sessions with low jitter, and a larger outbound transfer. EDR links the connection to an unsigned process.",
    scenario: "Analyze lab-traffic.pcapng for suspected beaconing. Verify capture time zone and completeness, identify conversations, DNS answers, TCP establishment, TLS SNI, intervals, byte direction, and endpoint process context.",
    commands: ["capinfos lab-traffic.pcapng", "tshark -r lab-traffic.pcapng -q -z conv,tcp", "tshark -r lab-traffic.pcapng -Y dns -T fields -e frame.time_epoch -e ip.src -e dns.qry.name -e dns.a", "tshark -r lab-traffic.pcapng -Y 'tls.handshake.extensions_server_name' -T fields -e ip.src -e ip.dst -e tls.handshake.extensions_server_name", "zeek -r lab-traffic.pcapng"],
    tools: ["Wireshark", "tshark", "Zeek", "NetworkMiner", "Arkime", "Flow and DNS platforms"],
    evidence: ["2026-06-27T13:00:11Z dns client=10.10.20.42 query=update-check.example answer=198.51.100.23 ttl=60", "2026-06-27T13:00:12Z tcp src=10.10.20.42:51844 dst=198.51.100.23:443 flags=S,S/A,A established=true", "2026-06-27T13:00:13Z tls sni=update-check.example bytes_out=842 bytes_in=221", "2026-06-27T13:01:13Z tls sni=update-check.example bytes_out=839 bytes_in=220 interval=60s"],
    lab: "Analyze a provided PCAP for DNS, TCP, HTTP or TLS behavior and write a network-evidence timeline with limitations.",
  },
  {
    slug: "malware-analysis",
    title: "Malware Analysis Basics",
    level: "Intermediate",
    coverage: ["Static analysis", "Dynamic analysis", "Strings extraction", "Hashes", "Sandbox basics", "Indicators of compromise", "Behavior", "Safe handling", "Triage reporting"],
    theory: "Malware triage combines file metadata, hashes, signatures, strings, imports, structure, endpoint behavior, sandbox observations, persistence, network, and environment prevalence. Samples must be handled in isolated, authorized environments.",
    importance: "Rapid safe triage supports containment and scoping without requiring immediate deep reverse engineering, while poor handling can execute malware or leak evidence.",
    example: "An unsigned PE in a temp directory has low prevalence, suspicious strings, a document parent process, scheduled-task persistence, and network communication to a rare domain.",
    scenario: "Triage a benign training sample and associated synthetic telemetry. Never execute it on the host or normal analyst workstation. Verify hash, file type, signature, strings, imports, behavior report, persistence, network, and peer prevalence.",
    commands: ["sha256sum sample.bin", "file sample.bin", "strings -n 8 sample.bin | head -100", "Get-AuthenticodeSignature C:\\Lab\\sample.bin", "Get-FileHash C:\\Lab\\sample.bin -Algorithm SHA256", "yara -r lab_rules.yar sample.bin"],
    tools: ["Isolated sandbox", "VirusTotal with data-handling approval", "YARA", "PEStudio", "capa", "EDR"],
    evidence: ["File: update.exe", "Size: 184320 bytes", "SHA-256: LAB_SAMPLE_HASH", "Type: PE32+ executable (GUI) x86-64", "Signature: NotSigned", "Strings: 'UpdaterCheck', 'https://update-check.example/api'", "Sandbox: creates scheduled task; connects 198.51.100.23:443", "Internal prevalence: 1 host"],
    lab: "Perform static triage on a harmless training file and correlate the result with provided sandbox and EDR evidence.",
  },
  {
    slug: "email-forensics",
    title: "Email Forensics",
    level: "Intermediate",
    coverage: ["Email headers", "SPF", "DKIM", "DMARC", "Received chain", "Phishing investigation", "Attachment analysis", "Message preservation", "Mailbox evidence"],
    theory: "Email forensics preserves the original message and examines routing, sender identities, Authentication-Results, Message-ID, timestamps, MIME structure, URLs, attachments, recipient scope, mailbox actions, and related identity or endpoint activity.",
    importance: "Rendered sender names hide routing and authentication details. One message may be part of a broader campaign, and passing SPF or DKIM does not prove benign intent.",
    example: "A BEC email passes SPF and DKIM for an attacker-owned domain, impersonates an executive display name, uses a mismatched Reply-To, and precedes an unusual mailbox rule and sign-in.",
    scenario: "Preserve a synthetic EML and calculate its hash. Parse headers and MIME parts, verify sender authentication and alignment, extract indicators safely, scope recipients, and correlate clicks, attachments, mailbox rules, and sign-ins.",
    commands: ["sha256sum message.eml", "grep -Ei '^(From|To|Reply-To|Return-Path|Received|Authentication-Results|Message-ID|Subject):' message.eml", "python3 -m email message.eml", "dig TXT _dmarc.example.test", "Get-FileHash C:\\Evidence\\message.eml -Algorithm SHA256"],
    tools: ["Email gateway", "Message trace", "Header parser", "Forensic email viewer", "Sandbox", "Identity and mailbox audit logs"],
    evidence: ["SHA-256(message.eml)=LAB_EMAIL_HASH", "Authentication-Results: spf=pass; dkim=pass header.d=invoice-alert.example; dmarc=pass", "From: 'Chief Financial Officer' <billing@invoice-alert.example>", "Reply-To: accounts-update@another-example.test", "Received: from mail.invoice-alert.example by mx.lab.example at 2026-06-27T14:11:02Z", "Attachment: invoice-qr.png / SHA-256 LAB_ATTACHMENT_HASH"],
    lab: "Investigate a synthetic phishing EML, document authentication results, extract indicators, and scope recipient and identity impact.",
  },
  {
    slug: "mobile-forensics",
    title: "Mobile Forensics",
    level: "Advanced",
    coverage: ["Android artifacts", "iOS artifacts", "Application data", "Device backups", "Acquisition concepts", "Logical acquisition", "File-system acquisition", "Encryption", "Legal authority"],
    theory: "Mobile forensics acquires and analyzes device, backup, application, communication, location, account, and system artifacts under strict authority. Available methods depend on platform, model, OS, lock state, encryption, management, and legal constraints.",
    importance: "Mobile devices contain high-value personal and business evidence, but collection can alter state, trigger remote actions, violate privacy, or fail because encryption and platform controls change rapidly.",
    example: "An authorized investigation preserves a managed Android device, records state and identifiers, disables network access under procedure, performs a supported logical acquisition, hashes the output, and examines one business application's database and logs.",
    scenario: "Plan acquisition of a corporate-managed phone involved in a data-leak inquiry. Confirm ownership, consent or authority, scope, remote-wipe risk, isolation method, lock state, credentials, supported tool, encryption, cloud data, and privacy minimization.",
    commands: ["adb devices -l", "adb shell getprop ro.build.version.release", "adb shell getprop ro.product.model", "sha256sum mobile-acquisition.zip", "Get-FileHash C:\\Evidence\\mobile-acquisition.zip -Algorithm SHA256"],
    tools: ["Approved mobile forensic suite", "Android Debug Bridge in authorized labs", "iOS backup analysis tool", "Faraday isolation procedure", "Evidence camera", "Encrypted evidence storage"],
    evidence: ["Device ID: LAB-MOB-04", "Ownership: Corporate / assigned to synthetic user", "Platform: Android lab image", "Collection authority: Case IR-2026-060", "Acquisition: Supported logical backup", "Start: 2026-06-27T15:00:12Z", "End: 2026-06-27T15:18:41Z", "SHA-256: LAB_MOBILE_HASH", "Excluded: Personal app content outside approved scope"],
    lab: "Analyze an authorized synthetic mobile backup, identify one application database and timeline, and document acquisition limitations.",
  },
  {
    slug: "file-system-forensics",
    title: "File System Forensics",
    level: "Advanced",
    coverage: ["NTFS", "FAT32", "EXT4", "Metadata", "MACB timestamps", "MFT basics", "Inodes", "Deleted entries", "Alternate data streams", "Time semantics"],
    theory: "File-system forensics interprets allocation structures, directory entries, metadata records, timestamps, journals, deletion state, and content. NTFS MFT records, FAT directory entries, and EXT4 inodes and journals have different semantics and limits.",
    importance: "File metadata can show creation, modification, access, rename, deletion, and location, but timestamps are mutable and their meaning varies by file system and operation.",
    example: "An NTFS MFT record shows update.exe created in a temp directory, renamed, executed according to Prefetch, and later deleted; USN and event evidence corroborate the sequence.",
    scenario: "Use a training image containing NTFS and EXT4 partitions. Identify file systems, inspect metadata for a suspicious file, recover content where available, and explain timestamp and deletion limitations.",
    commands: ["mmls evidence.E01", "fsstat -o 2048 evidence.E01", "fls -r -o 2048 evidence.E01", "istat -o 2048 evidence.E01 128-4", "icat -o 2048 evidence.E01 128-4 > recovered.bin", "sha256sum recovered.bin"],
    tools: ["The Sleuth Kit", "Autopsy", "MFTECmd", "Eric Zimmerman tools", "Plaso", "Hex viewer"],
    evidence: ["Partition: NTFS / offset 2048 sectors", "MFT entry: 128-4", "Name: update.exe", "Allocated: false", "Created: 2026-06-27T12:02:01Z", "Modified: 2026-06-27T12:02:03Z", "MFT changed: 2026-06-27T12:10:45Z", "Recovered SHA-256: LAB_RECOVERED_HASH"],
    lab: "Inspect NTFS and EXT4 metadata in training images, recover one deleted synthetic file, and explain timestamp semantics.",
  },
  {
    slug: "timeline-analysis",
    title: "Timeline Analysis",
    level: "Advanced",
    coverage: ["Building timelines", "Event correlation", "Incident reconstruction", "Super timeline", "Time zones", "Clock skew", "Source confidence", "Gap analysis", "Hypothesis testing"],
    theory: "Timeline analysis orders events from file systems, logs, memory, network, applications, identity, and response records to reconstruct incident sequence. Analysts normalize time, preserve source precision, account for skew, and avoid forcing unrelated events into one story.",
    importance: "A reliable timeline reveals initial access, execution, persistence, privilege use, lateral movement, collection, exfiltration, impact, and response, while exposing evidence gaps and competing explanations.",
    example: "Email delivery, document access, process creation, DNS, TLS, scheduled-task persistence, account use, and isolation form a multi-source timeline with increasing confidence at each corroborated step.",
    scenario: "Build a super timeline for FIN-WS17 using EVTX, Prefetch, MFT, proxy, DNS, email, and EDR evidence. Normalize UTC, preserve original values, mark inferred relationships, and document collection gaps.",
    commands: ["log2timeline.py timeline.plaso /mnt/evidence", "psort.py -o l2tcsv -w timeline.csv timeline.plaso", "Get-WinEvent -Path .\\Security.evtx | Sort-Object TimeCreated", "jq -s 'sort_by(.timestamp)' events.json", "sha256sum timeline.plaso timeline.csv"],
    tools: ["Plaso", "Timesketch", "KAPE", "SIEM", "Spreadsheet", "Case timeline tool"],
    evidence: ["2026-06-27T16:00:11.000Z email delivery invoice.docm source=email_gateway", "2026-06-27T16:01:14.221Z document opened source=jumplist", "2026-06-27T16:02:03.472Z update.exe executed source=prefetch+4688", "2026-06-27T16:02:10.015Z DNS update-check.example source=dns", "2026-06-27T16:03:01.882Z scheduled task created source=4698+EDR", "2026-06-27T16:15:40.000Z host isolated source=response_log"],
    lab: "Build and explain a multi-source super timeline for a synthetic phishing-led endpoint compromise.",
  },
  {
    slug: "enterprise-investigations",
    title: "Enterprise Investigations",
    level: "Advanced",
    coverage: ["Ransomware investigation", "Insider threats", "Data exfiltration", "Credential compromise", "Lateral movement basics", "Scoping", "Enterprise collection", "Stakeholders", "Containment"],
    theory: "Enterprise investigations coordinate evidence and response across endpoints, identity, email, cloud, network, applications, business owners, legal, privacy, HR, and leadership. The goal is rapid, defensible scoping and safe recovery, not exhaustive collection from every system.",
    importance: "Large incidents involve shared identities, distributed telemetry, business dependencies, regulatory concerns, and adversary movement. Poor scoping can miss persistence or over-isolate critical operations.",
    example: "A ransomware investigation starts from encrypted hosts, traces privileged account use and remote services, identifies staging and exfiltration, protects backups, searches enterprise telemetry, and sequences restoration by business criticality.",
    scenario: "Investigate potential insider exfiltration involving a departing employee. Coordinate HR and legal authority, minimize personal data, preserve identity, endpoint, USB, file, proxy, and cloud audit evidence, and test legitimate business explanations.",
    commands: ["index=* user='m.rao' earliest=-30d | stats count values(action) by sourcetype,host", "SecurityEvent | where Account == 'm.rao' | summarize count() by EventID, Computer", "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4663,4688,5140,5145}", "Get-FileHash C:\\Evidence\\enterprise-export.zip -Algorithm SHA256"],
    tools: ["SIEM", "EDR/XDR", "Identity platform", "Cloud audit logs", "DLP", "Velociraptor", "Case and legal-hold systems"],
    evidence: ["2026-06-20T10:11:04Z user=m.rao action=bulk_file_read repository=finance-share files=842", "2026-06-20T10:18:31Z user=m.rao action=archive_created host=HR-WS09 file=C:\\Temp\\quarterly.zip size=822MB", "2026-06-20T10:22:48Z proxy user=m.rao method=PUT dst=personal-storage.example bytes_out=862145922", "2026-06-20T10:30:05Z dlp user=m.rao action=alert severity=high policy=FinancialDataUpload"],
    lab: "Scope a synthetic insider or ransomware case across identity, endpoint, network, and business evidence with stakeholder constraints.",
  },
  {
    slug: "chain-of-custody",
    title: "Chain of Custody",
    level: "Intermediate",
    coverage: ["Evidence handling", "Documentation", "Integrity", "Legal considerations", "Transfers", "Storage", "Access log", "Hash verification", "Original vs working copy"],
    theory: "Chain of custody is the documented history of evidence identification, collection, possession, transfer, storage, access, analysis, and disposition. It supports integrity and accountability but does not by itself prove the correctness of an analysis.",
    importance: "Incomplete handling records, uncontrolled access, unverified copies, or altered originals can weaken confidence, violate policy, and create legal or regulatory problems.",
    example: "A disk is assigned evidence ID EV-2026-014, photographed, sealed, acquired through a write blocker, hashed, stored in a controlled vault, and analyzed through a separately verified working copy with every transfer logged.",
    scenario: "Receive a laptop and removable drive for an authorized investigation. Document who transferred them, condition, identifiers, packaging, times, storage, acquisition, hashes, working copies, access, and final disposition under organizational policy and legal guidance.",
    commands: ["Get-Date -Format o", "Get-FileHash C:\\Evidence\\EV-2026-014.E01 -Algorithm SHA256", "certutil -hashfile C:\\Evidence\\EV-2026-014.E01 SHA256", "sha256sum EV-2026-014.E01", "stat EV-2026-014.E01"],
    tools: ["Chain-of-custody form", "Tamper-evident packaging", "Evidence labels", "Write blocker", "Evidence vault", "Access-controlled case system"],
    evidence: ["Evidence ID: EV-2026-014", "Item: Laptop SSD / serial LAB-SSD-4451", "Received from: it.manager", "Received by: dfir.analyst", "Time: 2026-06-27T17:02:11Z", "Condition: Powered off; intact; photographed", "Transfer: Evidence locker L-02 at 2026-06-27T17:14:02Z", "Image SHA-256: LAB_EVIDENCE_HASH", "Working copy: WC-2026-014-01 / verified"],
    lab: "Complete a chain-of-custody and integrity record for synthetic disk, memory, and log evidence through one transfer and analysis session.",
  },
  {
    slug: "tools",
    title: "DFIR Tools",
    level: "Intermediate",
    coverage: ["Volatility 3", "Autopsy", "FTK Imager", "KAPE", "Redline", "Wireshark", "CyberChef", "Velociraptor", "Procmon", "Process Explorer", "Tool validation"],
    theory: "DFIR tools acquire, parse, search, visualize, and report evidence. Investigators must understand what each tool changes, which formats and versions it supports, how results are validated, and when a second method is needed.",
    importance: "A tool output is an interpretation, not unquestionable fact. Version differences, parser bugs, unsupported artifacts, configuration, and collection gaps can alter results.",
    example: "An analyst uses FTK Imager for a verified image, Autopsy and Sleuth Kit for disk artifacts, Volatility 3 for memory, Wireshark and Zeek for PCAP, KAPE for targeted Windows collection, and Velociraptor for enterprise scope.",
    scenario: "Choose tools for a lab case with one Windows disk image, memory image, PCAP, and EVTX bundle. Record purpose, version, command or settings, input hash, output path, limitations, and independent validation for key findings.",
    commands: ["python3 vol.py --help", "autopsy", "tshark -v", "tshark -r traffic.pcapng -q -z conv,tcp", "sha256sum evidence/*", "Get-FileHash C:\\Evidence\\* -Algorithm SHA256"],
    tools: ["Volatility 3", "Autopsy", "FTK Imager", "KAPE", "Redline", "Wireshark", "CyberChef", "Velociraptor", "Procmon", "Process Explorer"],
    evidence: ["Tool: Volatility 3 / approved release", "Purpose: Memory process and network examination", "Input: FIN-WS17.raw / SHA-256 LAB_MEMORY_HASH", "Command: windows.pstree and windows.netscan", "Output: case/volatility/", "Validation: Process IDs compared with EDR timeline", "Limitation: Memory captured 18 minutes after isolation"],
    lab: "Create a tool-selection matrix and process the same synthetic evidence with two complementary methods for validation.",
  },
];

export const dfirModules = seeds.map(createDfirModule);

export const dfirModuleMap = Object.fromEntries(
  dfirModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, DfirModule>;

const interviewConcepts = dfirModules.flatMap((moduleItem) =>
  moduleItem.coverage.map((concept) => ({ concept, moduleItem })),
);

export const dfirInterviewQuestions: QuestionAnswer[] = interviewConcepts
  .flatMap(({ concept, moduleItem }) => [
    {
      question: `What is ${concept} in ${moduleItem.title}?`,
      answer: `${moduleItem.theory} ${concept} should be interpreted using documented collection context, artifact semantics, and corroborating evidence.`,
    },
    {
      question: `How would you investigate or apply ${concept}?`,
      answer: `${moduleItem.workflow[0]} ${moduleItem.workflow[1]} Verify hashes, analyze a working copy, correlate independent sources, and document limitations and confidence.`,
    },
  ])
  .slice(0, 110);

export type DfirLab = {
  title: string;
  level: DfirModule["level"];
  evidence: string[];
  objective: string;
  workflow: string[];
  deliverable: string;
};

export const dfirLabs: DfirLab[] = [
  ["Windows Event Investigation", "Intermediate", ["Security.evtx", "PowerShell Operational EVTX", "Synthetic EDR export"], "Reconstruct Office-to-PowerShell execution and user context.", ["Verify artifact hashes.", "Parse 4624, 4688, and 4104 events.", "Correlate process, user, network, and time."], "Validated timeline and technical finding."],
  ["Memory Analysis Lab", "Advanced", ["Windows memory image", "Acquisition record", "Known-good hash"], "Identify suspicious processes, network connections, and memory regions with Volatility 3.", ["Verify image and run windows.info.", "Review pslist, pstree, cmdline, and netscan.", "Triage one anomaly with malfind and corroborating evidence."], "Memory triage report with commands, outputs, and limitations."],
  ["PCAP Investigation", "Intermediate", ["PCAPNG capture", "Sensor metadata", "Endpoint inventory"], "Determine whether periodic outbound sessions indicate command-and-control.", ["Validate capture details.", "Review conversations, DNS, TCP, HTTP or TLS.", "Measure intervals, byte direction, and endpoint context."], "Network timeline and confidence assessment."],
  ["Malware Triage Lab", "Intermediate", ["Harmless training file", "Sandbox report", "Synthetic EDR events"], "Produce a safe static and behavioral triage record.", ["Hash and identify file type.", "Review signature, strings, and structure.", "Correlate sandbox, persistence, network, and prevalence."], "IOC and behavior table with containment recommendation."],
  ["Phishing Email Investigation", "Intermediate", ["Synthetic EML", "Attachment hash", "Message trace and identity logs"], "Assess authenticity, campaign scope, and user impact.", ["Hash and preserve the EML.", "Parse routing, SPF, DKIM, DMARC, and MIME.", "Scope recipients, clicks, sign-ins, and endpoint activity."], "Email forensic report and incident timeline."],
  ["Timeline Analysis Lab", "Advanced", ["EVTX", "MFT and Prefetch", "DNS, proxy, and EDR events"], "Build a multi-source super timeline.", ["Verify all inputs.", "Normalize time and preserve source precision.", "Correlate events and label facts, inferences, and gaps."], "Chronology with confidence and alternative hypotheses."],
  ["Registry Investigation", "Advanced", ["SYSTEM, SOFTWARE, SAM, SECURITY, and NTUSER.DAT hives", "Case context"], "Identify persistence and user activity artifacts.", ["Verify and load copies safely.", "Determine control set and relevant keys.", "Correlate registry values with files, logs, and execution artifacts."], "Registry artifact table and supported conclusions."],
  ["Log Correlation Lab", "Intermediate", ["Windows, Linux, VPN, proxy, firewall, and identity logs", "Export hashes"], "Reconstruct a credential compromise across sources.", ["Normalize schemas and time.", "Pivot by user, session, host, source, and request ID.", "Document collection and retention gaps."], "Cross-source incident timeline and scope summary."],
  ["Incident Response Exercise", "Advanced", ["High-severity endpoint alert", "Business impact brief", "Authority and communications matrix"], "Coordinate evidence-aware containment and recovery.", ["Validate and declare the incident.", "Choose evidence and containment order.", "Plan eradication, recovery, monitoring, and lessons learned."], "Incident action log and executive update."],
  ["Ransomware Investigation Lab", "Advanced", ["Ransom note and file events", "Identity and SMB logs", "EDR and backup telemetry"], "Scope initial access, lateral movement, encryption, and recovery risk.", ["Preserve evidence and protect backups.", "Trace accounts, hosts, shares, processes, and timing.", "Define containment, eradication, recovery, and monitoring criteria."], "Ransomware timeline, affected-asset list, and response plan."],
].map(([title, level, evidence, objective, workflow, deliverable]) => ({
  title: title as string,
  level: level as DfirLab["level"],
  evidence: evidence as string[],
  objective: objective as string,
  workflow: workflow as string[],
  deliverable: deliverable as string,
}));
