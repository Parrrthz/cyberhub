export type LinuxTopic = {
  slug: string;
  title: string;
  meaning: string;
  purpose: string;
  syntax: string;
  parameters: string[];
  realWorldExample: string;
  outputExample: string[];
  outputExplanation: string[];
  commonMistakes: string[];
  realWorldUsage: string;
  vaptRelevance: string;
  socRelevance: string;
  practicalLab: string[];
  interviewQuestions: { question: string; answer: string }[];
  cheatSheet: string[];
  summary: string;
};

export type LinuxModule = {
  slug: string;
  phase: string;
  title: string;
  dashboardTitle: string;
  icon: string;
  level: string;
  description: string;
  topics: LinuxTopic[];
};

export const topicSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const commandTopic = (
  title: string,
  meaning: string,
  syntax: string,
  parameters: string[],
  realWorldExample: string,
  outputExample: string[],
  usage: string,
): LinuxTopic => ({
  slug: topicSlug(title),
  title,
  meaning,
  purpose: `${title} helps Linux users inspect, manage, troubleshoot, or automate systems from the terminal.`,
  syntax,
  parameters,
  realWorldExample,
  outputExample,
  outputExplanation: outputExample.map((line) =>
    line.includes("drwx")
      ? "Directory line showing permissions, owner, group, size, date, and name."
      : line.includes("-rw")
        ? "File line showing permissions, owner, group, size, date, and filename."
        : line.includes("root")
          ? "System output showing privileged or service-related context."
          : "Command output line that should be interpreted based on columns, status, and target.",
  ),
  commonMistakes: [
    "Running commands without understanding the target path.",
    "Using destructive options before verifying files or scope.",
    "Ignoring permissions, ownership, and hidden files during analysis.",
  ],
  realWorldUsage: usage,
  vaptRelevance:
    "Used during Linux enumeration, service review, file discovery, permission checks, evidence collection, and privilege escalation preparation.",
  socRelevance:
    "Used during incident response, log review, triage, timeline building, persistence checks, and forensic investigation.",
  practicalLab: [
    `Run ${title} in a local Linux VM or WSL lab.`,
    "Repeat the command against /etc, /var/log, and your home directory where safe.",
    "Write what each output column or line means.",
    "Note one security observation from the output.",
  ],
  interviewQuestions: [
    {
      question: `What is ${title} used for?`,
      answer: meaning,
    },
    {
      question: `How is ${title} useful in cybersecurity?`,
      answer:
        "It helps analysts collect system context, validate configuration, and support evidence-based conclusions.",
    },
  ],
  cheatSheet: [syntax, ...parameters.slice(0, 5), realWorldExample],
  summary: `${title} is a practical Linux command/concept that becomes valuable when you can explain the output and connect it to security impact.`,
});

const conceptTopic = (
  title: string,
  meaning: string,
  purpose: string,
  example: string,
): LinuxTopic => ({
  slug: topicSlug(title),
  title,
  meaning,
  purpose,
  syntax: "Concept topic - no single command syntax.",
  parameters: [
    "Definition",
    "Security impact",
    "Real-world example",
    "Troubleshooting approach",
  ],
  realWorldExample: example,
  outputExample: [
    "Example observation: /etc/passwd exists",
    "Example observation: /var/log contains auth and system logs",
  ],
  outputExplanation: [
    "The first line points to a system file or location that should be understood before testing.",
    "The second line shows where operational evidence may be stored.",
  ],
  commonMistakes: [
    "Memorizing the term without understanding how it appears on a real Linux system.",
    "Skipping file paths, permissions, and ownership context.",
  ],
  realWorldUsage:
    "Used to understand how Linux systems are organized, administered, secured, and investigated.",
  vaptRelevance:
    "Helps VAPT engineers enumerate systems, find misconfigurations, and explain Linux attack surface clearly.",
  socRelevance:
    "Helps SOC analysts interpret Linux evidence, logs, file paths, user activity, and process behavior.",
  practicalLab: [
    "Open a Linux VM or WSL terminal.",
    "Find the related files, paths, commands, or configuration.",
    "Write a short note explaining what you observed.",
  ],
  interviewQuestions: [
    {
      question: `What is ${title}?`,
      answer: meaning,
    },
    {
      question: `Why is ${title} important?`,
      answer: purpose,
    },
  ],
  cheatSheet: [title, meaning, purpose, example],
  summary: `${title} is a foundation concept for understanding Linux in VAPT, SOC, and system administration work.`,
});

export const linuxModules: LinuxModule[] = [
  {
    slug: "linux-basics",
    phase: "Phase 1",
    title: "Linux Basics",
    dashboardTitle: "Linux Basics",
    icon: "🐧",
    level: "Beginner",
    description:
      "Understand what Linux is, common distributions, the filesystem, and path types.",
    topics: [
      conceptTopic(
        "What is Linux",
        "Linux is an open-source operating system kernel commonly used in servers, cloud, security labs, embedded systems, and developer environments.",
        "Linux is important because many real production systems, security tools, and CTF/VAPT labs run on Linux.",
        "A VAPT engineer logs into an Ubuntu server over SSH and reviews users, services, ports, logs, and permissions.",
      ),
      conceptTopic(
        "Linux Distributions",
        "A Linux distribution is a complete operating system built around the Linux kernel, such as Ubuntu, Debian, Kali, Fedora, CentOS, or Arch.",
        "Different distributions use different package managers, defaults, tools, and security hardening choices.",
        "Kali is common for security tools, Ubuntu is common for servers, and Fedora/RHEL-style systems are common in enterprises.",
      ),
      conceptTopic(
        "Linux File System",
        "The Linux filesystem is a tree that starts at / and contains directories such as /etc, /var, /home, /usr, /tmp, and /root.",
        "Knowing the filesystem helps learners find configs, logs, binaries, user files, and temporary files.",
        "During log analysis, /var/log/auth.log may show SSH logins and sudo usage.",
      ),
      conceptTopic(
        "Absolute Path",
        "An absolute path starts from / and points to the full location of a file or directory.",
        "Absolute paths avoid ambiguity when writing commands, scripts, and reports.",
        "The path /var/log/syslog points to the same location regardless of current directory.",
      ),
      conceptTopic(
        "Relative Path",
        "A relative path starts from the current working directory instead of /.",
        "Relative paths are convenient but can cause mistakes if the current directory is misunderstood.",
        "If you are inside /var, the relative path log/auth.log points to /var/log/auth.log.",
      ),
    ],
  },
  {
    slug: "navigation-commands",
    phase: "Phase 2",
    title: "Navigation Commands",
    dashboardTitle: "Navigation Commands",
    icon: "🧭",
    level: "Beginner",
    description: "Move around the Linux filesystem and understand where you are.",
    topics: [
      commandTopic("pwd", "Print the current working directory.", "pwd", ["No common option required"], "pwd", ["/home/kali"], "Used to confirm location before running commands."),
      commandTopic("ls", "List files and directories.", "ls [options] [path]", ["-a shows hidden files", "-l long listing", "-h human-readable sizes", "-R recursive listing"], "ls -la /var/log", ["drwxr-xr-x  root root 4096 Jun 26 .", "-rw-r--r--  root root 2048 Jun 26 syslog"], "Used to inspect directories, hidden files, permissions, and evidence."),
      commandTopic("cd", "Change the current directory.", "cd [path]", [".. parent directory", "~ home directory", "- previous directory", "/ root path"], "cd /etc", ["/etc"], "Used to navigate to configuration, log, and user directories."),
    ],
  },
  {
    slug: "file-management",
    phase: "Phase 3",
    title: "File Management",
    dashboardTitle: "File Management",
    icon: "📁",
    level: "Beginner",
    description: "Create, copy, move, remove, read, and edit files safely.",
    topics: [
      commandTopic("mkdir", "Create directories.", "mkdir [options] directory", ["-p create parent directories", "-v verbose output"], "mkdir -p ~/labs/linux", ["mkdir: created directory '/home/kali/labs/linux'"], "Used to organize notes, reports, loot, and lab files."),
      commandTopic("touch", "Create an empty file or update timestamps.", "touch file", ["-a access time", "-m modification time"], "touch notes.txt", ["-rw-r--r-- kali kali 0 Jun 26 notes.txt"], "Used to create notes or test files during labs."),
      commandTopic("cp", "Copy files and directories.", "cp [options] source destination", ["-r recursive", "-a archive", "-v verbose"], "cp /etc/hosts ./hosts.bak", ["'hosts' -> './hosts.bak'"], "Used to preserve evidence before editing or testing."),
      commandTopic("mv", "Move or rename files.", "mv source destination", ["-i prompt before overwrite", "-v verbose"], "mv old.txt new.txt", ["renamed 'old.txt' -> 'new.txt'"], "Used to organize files and rename evidence."),
      commandTopic("rm", "Remove files or directories.", "rm [options] file", ["-r recursive", "-i interactive", "-f force"], "rm -i test.txt", ["rm: remove regular file 'test.txt'?"], "Used carefully for cleanup in lab environments."),
      commandTopic("cat", "Print file contents.", "cat file", ["-n number lines"], "cat /etc/hostname", ["cyberhub-lab"], "Used to quickly read small files."),
      commandTopic("less", "View large files page by page.", "less file", ["q quit", "/ search", "n next match"], "less /var/log/syslog", ["Jun 26 host systemd[1]: Started service"], "Used for reviewing long logs without loading everything at once."),
      commandTopic("head", "Show first lines of a file.", "head [options] file", ["-n number of lines"], "head -n 5 /var/log/syslog", ["Jun 26 host kernel: boot line"], "Used for checking file beginning and headers."),
      commandTopic("tail", "Show last lines of a file.", "tail [options] file", ["-n number of lines", "-f follow changes"], "tail -f /var/log/auth.log", ["Jun 26 sshd: Accepted password for user"], "Used for live log monitoring."),
      commandTopic("nano", "Edit files in a beginner-friendly terminal editor.", "nano file", ["Ctrl+O save", "Ctrl+X exit"], "nano notes.txt", ["GNU nano editor opens"], "Used for quick edits in labs."),
      commandTopic("vim basics", "Edit files with Vim basics.", "vim file", ["i insert mode", "Esc normal mode", ":w save", ":q quit"], "vim report.txt", ["Vim editor opens"], "Used on servers where Vim is available by default."),
    ],
  },
  {
    slug: "search-text-processing",
    phase: "Phase 4",
    title: "Search & Text Processing",
    dashboardTitle: "Search & Text Processing",
    icon: "🔍",
    level: "Core",
    description: "Search files, filter output, and transform text like an analyst.",
    topics: ["grep", "find", "locate", "which", "whereis", "sort", "uniq", "wc", "cut", "tr", "awk", "sed", "xargs"].map((cmd) =>
      commandTopic(cmd, `${cmd} is used for searching, locating, filtering, or processing Linux text/output.`, `${cmd} [options] [input]`, ["Common options depend on command", "Use man pages for exact flags"], `${cmd} example`, ["sample output line", "another matching line"], "Used to search logs, extract indicators, parse command output, and automate evidence collection."),
    ),
  },
  {
    slug: "permissions",
    phase: "Phase 5",
    title: "Permissions",
    dashboardTitle: "Permissions",
    icon: "🔐",
    level: "Core",
    description: "Understand ownership, numeric modes, symbolic modes, and special bits.",
    topics: [
      commandTopic("chmod", "Change file permissions.", "chmod mode file", ["u user", "g group", "o others", "r read", "w write", "x execute"], "chmod 640 secrets.txt", ["-rw-r----- kali analysts secrets.txt"], "Used to fix unsafe permissions and test access."),
      commandTopic("chown", "Change file owner.", "chown user:group file", ["user owner", "group group owner", "-R recursive"], "chown root:root app.conf", ["-rw-r--r-- root root app.conf"], "Used to review and correct ownership issues."),
      commandTopic("chgrp", "Change file group.", "chgrp group file", ["group target group", "-R recursive"], "chgrp analysts report.txt", ["-rw-r--r-- kali analysts report.txt"], "Used in shared team directories."),
      conceptTopic("Numeric Permissions", "Numeric permissions represent read, write, and execute using numbers such as 755 or 640.", "Numeric modes are fast and common in administration and security reviews.", "chmod 755 script.sh gives owner rwx, group rx, others rx."),
      conceptTopic("Symbolic Permissions", "Symbolic permissions use u, g, o, a with +, -, and = to change permissions.", "They are readable and reduce mistakes when changing one permission at a time.", "chmod u+x script.sh adds execute permission for the owner."),
      conceptTopic("SUID", "SUID allows an executable to run with the file owner's privileges.", "SUID is important because misconfigured SUID binaries can lead to privilege escalation.", "find / -perm -4000 -type f 2>/dev/null lists SUID binaries."),
      conceptTopic("SGID", "SGID allows files or processes to inherit group behavior.", "SGID is useful for shared directories but must be reviewed for privilege issues.", "A shared project directory can keep new files in the project group."),
      conceptTopic("Sticky Bit", "Sticky bit on directories lets only file owners delete their own files.", "It protects shared directories like /tmp from users deleting each other's files.", "ls -ld /tmp shows permissions ending with t."),
      conceptTopic("umask", "umask controls default permissions for new files and directories.", "It matters because weak defaults can expose files unintentionally.", "umask 027 restricts group and others on new files."),
    ],
  },
  {
    slug: "users-groups",
    phase: "Phase 6",
    title: "Users & Groups",
    dashboardTitle: "Users & Groups",
    icon: "👥",
    level: "Core",
    description: "Manage identities, groups, and account context.",
    topics: ["useradd", "passwd", "usermod", "groupadd", "id", "whoami"].map((cmd) =>
      commandTopic(cmd, `${cmd} is used to create, modify, inspect, or identify Linux users and groups.`, `${cmd} [options] [user/group]`, ["-a append", "-G groups", "-m create home", "-s shell"], `${cmd} kali`, ["uid=1000(kali) gid=1000(kali) groups=1000(kali),27(sudo)"], "Used to inspect account privileges, sudo membership, and identity context."),
    ),
  },
  {
    slug: "process-management",
    phase: "Phase 7",
    title: "Process Management",
    dashboardTitle: "Process Management",
    icon: "⚙️",
    level: "Core",
    description: "Inspect, prioritize, stop, and control processes and jobs.",
    topics: ["ps", "top", "htop", "kill", "killall", "jobs", "bg", "fg", "nice", "systemctl", "service"].map((cmd) =>
      commandTopic(cmd, `${cmd} helps inspect or control Linux processes, services, or shell jobs.`, `${cmd} [options]`, ["PID process ID", "signal termination signal", "-aux process listing", "status service state"], `${cmd} status ssh`, ["active (running)", "Main PID: 1234"], "Used to inspect suspicious processes, services, persistence, and resource usage."),
    ),
  },
  {
    slug: "networking-commands",
    phase: "Phase 8",
    title: "Networking Commands",
    dashboardTitle: "Networking Commands",
    icon: "🌐",
    level: "Core",
    description: "Troubleshoot interfaces, routes, sockets, DNS, HTTP, SSH, and file transfer.",
    topics: ["ip a", "ifconfig", "ping", "traceroute", "ss", "netstat", "dig", "nslookup", "host", "curl", "wget", "nc", "ssh", "scp"].map((cmd) =>
      commandTopic(cmd, `${cmd} is used for Linux network inspection, connectivity testing, DNS, transfer, or remote access.`, `${cmd} [options] [target]`, ["target host or IP", "-v verbose", "-p port", "-n numeric output"], `${cmd} example.com`, ["Connected or resolved target", "status/output line"], "Used in VAPT and SOC to validate reachability, open services, DNS behavior, and remote access."),
    ),
  },
  {
    slug: "archives-compression",
    phase: "Phase 9",
    title: "Archives & Compression",
    dashboardTitle: "Archives & Compression",
    icon: "📦",
    level: "Utility",
    description: "Create, extract, and inspect compressed evidence and tooling files.",
    topics: ["tar", "gzip", "gunzip", "zip", "unzip"].map((cmd) =>
      commandTopic(cmd, `${cmd} is used for archiving, compressing, or extracting Linux files.`, `${cmd} [options] archive files`, ["-c create", "-x extract", "-z gzip", "-v verbose", "-f file"], `${cmd} logs.tar.gz /var/log`, ["archive created", "file extracted"], "Used to package logs, reports, scripts, and evidence safely."),
    ),
  },
  {
    slug: "package-management",
    phase: "Phase 10",
    title: "Package Management",
    dashboardTitle: "Package Management",
    icon: "📦",
    level: "Utility",
    description: "Install, remove, query, and audit Linux software packages.",
    topics: ["apt", "dnf", "yum", "rpm", "dpkg"].map((cmd) =>
      commandTopic(cmd, `${cmd} is used to install, remove, update, or inspect packages on specific Linux distributions.`, `${cmd} [options] package`, ["install install package", "remove uninstall", "update refresh", "query inspect"], `${cmd} list installed`, ["package/version output", "installed status"], "Used to verify installed tools, vulnerable packages, and system maintenance state."),
    ),
  },
  {
    slug: "services-logs",
    phase: "Phase 11",
    title: "Services & Logs",
    dashboardTitle: "Services & Logs",
    icon: "📝",
    level: "Core",
    description: "Review services, journal entries, kernel messages, and log locations.",
    topics: [
      commandTopic("systemctl", "Control and inspect systemd services.", "systemctl [status|start|stop|restart] service", ["status check", "enable boot start", "restart reload service"], "systemctl status ssh", ["active (running)", "Loaded: loaded"], "Used to inspect active services and persistence."),
      commandTopic("journalctl", "Read systemd journal logs.", "journalctl [options]", ["-u unit", "-f follow", "--since time"], "journalctl -u ssh --since today", ["sshd log line", "authentication event"], "Used during incident investigation and service troubleshooting."),
      conceptTopic("/var/log", "The common directory for Linux logs.", "Logs provide evidence for authentication, services, kernel messages, and application behavior.", "SOC analysts review /var/log/auth.log for SSH login attempts."),
      conceptTopic("auth.log", "Authentication log on Debian/Ubuntu-style systems.", "It records sudo, SSH, and authentication-related events.", "Failed SSH attempts appear in /var/log/auth.log."),
      conceptTopic("syslog", "General system log on many Linux distributions.", "It records system messages useful for troubleshooting and timeline review.", "Service startup and system events may appear in /var/log/syslog."),
      commandTopic("dmesg", "Show kernel ring buffer messages.", "dmesg [options]", ["-T human-readable time", "-w follow"], "dmesg -T | tail", ["kernel device message", "driver status line"], "Used to inspect kernel, hardware, and low-level system events."),
    ],
  },
  {
    slug: "bash-scripting",
    phase: "Phase 12",
    title: "Bash Scripting",
    dashboardTitle: "Bash Scripting",
    icon: "💻",
    level: "Automation",
    description: "Write simple automation scripts for enumeration and operations.",
    topics: [
      conceptTopic("Variables", "Variables store values in shell scripts.", "They make scripts reusable and easier to maintain.", "TARGET=192.168.1.10 stores a target IP."),
      conceptTopic("Input/Output", "Input and output handle arguments, prompts, stdout, stderr, and redirects.", "I/O makes scripts useful for automation and reports.", "script.sh target.txt reads targets and writes results."),
      conceptTopic("Conditions", "Conditions use if statements to make decisions.", "They let scripts react to command success, files, users, or services.", "if [ -f /etc/passwd ]; then echo found; fi"),
      conceptTopic("Loops", "Loops repeat actions over files, users, hosts, or ports.", "They automate repetitive enumeration safely.", "for host in $(cat hosts.txt); do ping -c1 $host; done"),
      conceptTopic("Functions", "Functions group reusable script logic.", "They make scripts cleaner and easier to test.", "scan_host() { nmap -sV $1; }"),
      conceptTopic("Automation Scripts", "Automation scripts combine commands into repeatable workflows.", "They save time during labs, evidence collection, and health checks.", "A script can collect hostname, users, ports, services, and log snippets."),
    ],
  },
  {
    slug: "linux-for-vapt",
    phase: "Phase 13",
    title: "Linux for VAPT",
    dashboardTitle: "Linux for VAPT",
    icon: "🛡️",
    level: "VAPT",
    description: "Use Linux knowledge for enumeration, service review, logs, SSH, and privilege escalation basics.",
    topics: [
      "File Enumeration",
      "Permission Enumeration",
      "Service Enumeration",
      "Network Enumeration",
      "Cron Jobs",
      "Environment Variables",
      "SUID Exploitation Basics",
      "PATH Misconfiguration",
      "Log Analysis",
      "SSH Security Basics",
      "Linux Privilege Escalation Basics",
      "Linux Cheat Sheet",
    ].map((topic) =>
      conceptTopic(
        topic,
        `${topic} is a Linux VAPT practice area used to understand exposure, misconfiguration, evidence, or privilege boundaries.`,
        `${topic} helps testers move from basic command usage to security-focused enumeration and reporting.`,
        `In a legal lab, document ${topic.toLowerCase()} findings with commands, output, impact, and remediation.`,
      ),
    ),
  },
  {
    slug: "interview-questions",
    phase: "Phase 14",
    title: "Linux Interview Questions",
    dashboardTitle: "Interview Questions",
    icon: "❓",
    level: "Revision",
    description: "100+ Linux interview questions with short answers for VAPT and SOC preparation.",
    topics: [],
  },
  {
    slug: "labs",
    phase: "Phase 15",
    title: "Linux Labs",
    dashboardTitle: "Labs",
    icon: "🧪",
    level: "Practice",
    description: "Beginner, intermediate, enumeration, logs, VAPT, and privilege escalation practice labs.",
    topics: [],
  },
];

export const linuxModuleMap = Object.fromEntries(
  linuxModules.map((module) => [module.slug, module]),
) as Record<string, LinuxModule>;

const questionTopics = [
  "Linux",
  "Distributions",
  "Filesystem",
  "Absolute path",
  "Relative path",
  "pwd",
  "ls",
  "cd",
  "mkdir",
  "touch",
  "cp",
  "mv",
  "rm",
  "cat",
  "less",
  "head",
  "tail",
  "nano",
  "vim",
  "grep",
  "find",
  "locate",
  "which",
  "whereis",
  "sort",
  "uniq",
  "wc",
  "cut",
  "tr",
  "awk",
  "sed",
  "xargs",
  "chmod",
  "chown",
  "chgrp",
  "numeric permissions",
  "symbolic permissions",
  "SUID",
  "SGID",
  "sticky bit",
  "umask",
  "useradd",
  "passwd",
  "usermod",
  "groupadd",
  "id",
  "whoami",
  "ps",
  "top",
  "htop",
  "kill",
  "killall",
  "jobs",
  "bg",
  "fg",
  "nice",
  "systemctl",
  "service",
  "ip a",
  "ifconfig",
  "ping",
  "traceroute",
  "ss",
  "netstat",
  "dig",
  "nslookup",
  "host",
  "curl",
  "wget",
  "nc",
  "ssh",
  "scp",
  "tar",
  "gzip",
  "gunzip",
  "zip",
  "unzip",
  "apt",
  "dnf",
  "yum",
  "rpm",
  "dpkg",
  "journalctl",
  "/var/log",
  "auth.log",
  "syslog",
  "dmesg",
  "bash variables",
  "input output",
  "conditions",
  "loops",
  "functions",
  "automation",
  "file enumeration",
  "permission enumeration",
  "service enumeration",
  "network enumeration",
  "cron jobs",
  "environment variables",
  "SUID exploitation",
  "PATH misconfiguration",
  "log analysis",
  "SSH security",
  "privilege escalation",
  "Linux cheat sheet",
];

export const linuxInterviewQuestions = questionTopics.map((topic, index) => ({
  question: `${index + 1}. What should you know about ${topic} in Linux?`,
  answer: `${topic} should be understood by meaning, syntax or location, common options, output interpretation, and how it supports administration, VAPT enumeration, or SOC investigation.`,
}));

export const linuxLabs = [
  {
    title: "Beginner Labs",
    items: [
      "Navigate /, /etc, /var, and /home safely.",
      "Create a lab folder and practice pwd, ls, cd, mkdir, touch, cp, mv, and rm.",
      "Read small files with cat and larger files with less, head, and tail.",
    ],
  },
  {
    title: "Intermediate Labs",
    items: [
      "Search /etc for configuration files using grep and find.",
      "Parse a sample log using cut, awk, sed, sort, uniq, and wc.",
      "Archive and compress lab evidence with tar, gzip, zip, and unzip.",
    ],
  },
  {
    title: "Enumeration Labs",
    items: [
      "Enumerate users, groups, processes, services, ports, and network interfaces.",
      "Collect command output into a structured notes file.",
      "Write a short VAPT-style finding for one misconfiguration.",
    ],
  },
  {
    title: "Log Analysis Labs",
    items: [
      "Review auth.log, syslog, journalctl output, and dmesg.",
      "Identify successful and failed login events.",
      "Build a simple incident timeline from log entries.",
    ],
  },
  {
    title: "Linux Practical Exercises",
    items: [
      "Create users and groups in a lab VM.",
      "Set permissions with chmod, chown, chgrp, and umask.",
      "Write a bash script that collects hostname, users, ports, and services.",
    ],
  },
  {
    title: "VAPT Labs",
    items: [
      "Perform file, permission, service, and network enumeration.",
      "Find SUID binaries and explain why each is interesting.",
      "Check SSH configuration basics and log evidence.",
    ],
  },
  {
    title: "Privilege Escalation Labs",
    items: [
      "Practice only in legal local labs.",
      "Review SUID, PATH, cron, environment variable, and weak permission scenarios.",
      "Document impact, evidence, and remediation for each lab.",
    ],
  },
];
