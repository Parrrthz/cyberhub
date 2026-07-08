export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type OwaspModule = {
  slug: string;
  phase: string;
  code: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  explanation: string;
  importance: string;
  realWorldExample: string;
  practicalScenario: string;
  detect: string[];
  safeExploit: string[];
  businessImpact: string;
  vaptRelevance: string;
  socRelevance: string;
  tools: string[];
  burpWorkflow: string[];
  requestExample: string[];
  responseExample: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  remediation: string[];
  cheatSheet: string[];
};

type OwaspSeed = {
  slug: string;
  code: string;
  title: string;
  level: OwaspModule["level"];
  coverage: string[];
  explanation: string;
  importance: string;
  example: string;
  scenario: string;
  detect: string[];
  safeExploit: string[];
  impact: string;
  tools: string[];
  request: string[];
  response: string[];
  remediation: string[];
};

const safePracticeNotice =
  "Practice only in PortSwigger Web Security Academy, OWASP Juice Shop or WebGoat running locally, intentionally vulnerable components in an isolated lab, or a system you are explicitly authorized to test.";

function createModule(seed: OwaspSeed, index: number): OwaspModule {
  return {
    slug: seed.slug,
    phase: `Phase ${index + 1}`,
    code: seed.code,
    title: seed.title,
    level: seed.level,
    description: seed.explanation,
    coverage: seed.coverage,
    explanation: seed.explanation,
    importance: seed.importance,
    realWorldExample: seed.example,
    practicalScenario: seed.scenario,
    detect: seed.detect,
    safeExploit: seed.safeExploit,
    businessImpact: seed.impact,
    vaptRelevance: `${seed.title} is part of attack-surface review, manual validation, evidence collection, risk analysis, remediation guidance, and retesting. A VAPT tester should prove the smallest safe impact inside scope and avoid accessing unrelated records or disrupting services.`,
    socRelevance: `SOC teams can detect ${seed.title.toLowerCase()} through identity, endpoint, application, gateway, database, process, DNS, and network telemetry. Analysts need enough context to distinguish normal errors from repeated abuse and to preserve a useful incident timeline.`,
    tools: seed.tools,
    burpWorkflow: [
      "Add only the authorized lab host and paths to Burp scope.",
      "Capture a valid baseline in HTTP history and send it to Repeater.",
      "Change one relevant identity, object, parameter, header, method, or payload at a time.",
      "Compare status, headers, body, timing, length, and persistent server-side state.",
      "Keep the minimum redacted proof, restore lab state, and record a remediation-focused finding.",
    ],
    requestExample: seed.request,
    responseExample: seed.response,
    labs: [
      `Map the normal behavior related to ${seed.title} in a purpose-built lab.`,
      ...seed.safeExploit.slice(0, 2),
      "Create a finding containing expected control, actual result, business impact, redacted evidence, remediation, and a retest step.",
    ],
    interviewQuestions: [
      {
        question: `What is ${seed.code} ${seed.title}?`,
        answer: seed.explanation,
      },
      {
        question: `How would you detect ${seed.title}?`,
        answer: seed.detect.join(" "),
      },
      {
        question: `How would you remediate ${seed.title}?`,
        answer: seed.remediation.join(" "),
      },
    ],
    remediation: seed.remediation,
    cheatSheet: [
      ...seed.coverage,
      `Primary evidence: baseline plus one controlled ${seed.title} test.`,
      "Validate the response and actual server-side state.",
      "Stop after minimum proof and redact identities, tokens, secrets, and customer data.",
      safePracticeNotice,
    ],
  };
}

const seeds: OwaspSeed[] = [
  {
    slug: "broken-access-control",
    code: "A01",
    title: "Broken Access Control",
    level: "Intermediate",
    coverage: ["IDOR", "Horizontal privilege escalation", "Vertical privilege escalation", "Missing authorization checks", "Forced browsing", "Admin panel access", "Object ownership checks", "Deny by default"],
    explanation: "Broken access control occurs when a server fails to enforce what an authenticated or unauthenticated user may read, change, create, delete, or execute. Controls must cover roles, permissions, tenants, object ownership, methods, and workflow state.",
    importance: "A valid session proves identity, not universal permission. Missing object or function checks can expose another user's records or administrative capabilities.",
    example: "A customer changes GET /api/orders/101 to /api/orders/102 and receives another customer's order because the server loads the object without checking ownership.",
    scenario: "Use two supplied accounts in an Academy access-control lab. Build a subject-object-action matrix, capture User A's baseline, and test only User B's lab object and one harmless admin function.",
    detect: ["Inventory roles, tenants, objects, and privileged functions.", "Repeat the same request as unauthenticated, User A, User B, and an approved admin.", "Test direct paths, alternate methods, object IDs, and server-side state after denied writes."],
    safeExploit: ["Complete an Academy IDOR lab using only its supplied object IDs.", "Request a lab admin path as a normal lab user and stop after the first authorization proof.", "Do not enumerate bulk records or alter data beyond the lab objective."],
    impact: "Attackers may read or modify other users' data, cross tenant boundaries, take administrative actions, commit fraud, or delete critical records.",
    tools: ["Burp Proxy", "Burp Repeater", "Comparer", "Autorize", "Browser DevTools"],
    request: ["GET /api/orders/102 HTTP/1.1", "Host: lab.example.test", "Cookie: session=USER_A_LAB_SESSION", "Accept: application/json"],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"orderId":102,"owner":"user-b","total":49.00}'],
    remediation: ["Deny by default and authorize every object and function server-side.", "Check subject, action, object ownership, tenant, and workflow state.", "Do not rely on hidden links or unguessable identifiers.", "Add negative authorization tests for every role and route."],
  },
  {
    slug: "cryptographic-failures",
    code: "A02",
    title: "Cryptographic Failures",
    level: "Intermediate",
    coverage: ["Sensitive data exposure", "Weak encryption", "Plaintext secrets", "Insecure TLS", "Password storage", "Hashing vs encryption", "Key management", "Data classification"],
    explanation: "Cryptographic failures happen when sensitive data lacks appropriate protection in transit or at rest, uses obsolete algorithms or modes, stores passwords reversibly, exposes keys, or applies encryption without sound key management.",
    importance: "Encryption is only effective when the right data is protected with modern algorithms, trustworthy TLS, strong keys, secure storage, rotation, and verified certificate handling.",
    example: "An application stores passwords with fast unsalted SHA-1 and logs reset tokens in plaintext. A database or log leak turns both weaknesses into account compromise.",
    scenario: "Inspect a local lab's TLS configuration, cookies, storage, responses, logs, and sample password records. Compare encryption, keyed hashing, and adaptive password hashing without handling real credentials.",
    detect: ["Classify sensitive fields and trace them through transport, storage, backups, logs, and exports.", "Inspect TLS versions, certificate validation, HSTS, cookie flags, algorithms, modes, salts, and key sources.", "Search authorized repositories and lab logs for plaintext secrets or hard-coded keys."],
    safeExploit: ["Use testssl.sh or browser security details against a local TLS lab.", "Identify a deliberately weak lab password hash and explain offline cracking risk without attacking real credentials.", "Verify that a local sample secret appears in an intentionally vulnerable log."],
    impact: "Failures can expose credentials, PII, financial records, session material, intellectual property, and signing keys, leading to account takeover and regulatory impact.",
    tools: ["Browser DevTools", "Burp Suite", "testssl.sh", "OpenSSL", "Semgrep or secret scanner"],
    request: ["POST /login HTTP/1.1", "Host: lab.example.test", "Content-Type: application/json", "", '{"email":"student@example.test","password":"LAB_PASSWORD"}'],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "Set-Cookie: session=LAB_VALUE; HttpOnly; Secure; SameSite=Lax", "Cache-Control: no-store", "", '{"status":"authenticated"}'],
    remediation: ["Classify data and minimize collection and retention.", "Use current TLS and maintained cryptographic libraries with secure defaults.", "Hash passwords with Argon2id, scrypt, or bcrypt using appropriate work factors and unique salts.", "Store keys in a managed secret or key service and rotate them safely."],
  },
  {
    slug: "injection",
    code: "A03",
    title: "Injection",
    level: "Advanced",
    coverage: ["SQL Injection", "NoSQL Injection", "Command Injection", "LDAP Injection basics", "Template injection basics", "Cross-site scripting", "Input validation", "Parameterized queries"],
    explanation: "Injection occurs when untrusted input is interpreted as part of a query, command, expression, template, or browser-executable context instead of remaining data.",
    importance: "An injection flaw can cross the intended boundary between data and instructions, exposing or changing records, executing system commands, or running script in another user's browser.",
    example: "A product search concatenates q into a SQL statement. A crafted lab value changes the query logic because the database receives attacker-controlled syntax rather than a bound parameter.",
    scenario: "Use Academy SQL injection, XSS, command injection, and server-side template injection labs. Establish a harmless baseline and follow only the payload pattern required by each exercise.",
    detect: ["Map every input source and interpreter: SQL, NoSQL, shell, LDAP, template, HTML, JavaScript, and URL contexts.", "Use syntax-neutral probes, controlled errors, timing in dedicated labs, and source review.", "Confirm behavior manually; do not treat scanner output or one server error as proof."],
    safeExploit: ["Complete an Academy SQL injection lab using its supplied table and objective.", "Use a harmless XSS proof such as a lab-provided alert payload in the intended training context.", "Use an Academy command injection lab's safe output command and never target production hosts."],
    impact: "Injection can expose or modify databases, steal sessions, execute commands, compromise servers, alter pages, and pivot into connected systems.",
    tools: ["Burp Repeater", "Burp Intruder", "Browser DevTools", "SQLMap in authorized labs", "Code analysis tools"],
    request: ["GET /products?category=Gifts HTTP/1.1", "Host: LAB-ID.web-security-academy.net", "Cookie: session=LAB_SESSION"],
    response: ["HTTP/1.1 200 OK", "Content-Type: text/html", "", "<h1>Gifts</h1><p>Three products found</p>"],
    remediation: ["Use parameterized queries and safe APIs rather than string concatenation.", "Avoid shell execution; use structured library calls and strict allowlists.", "Apply context-aware output encoding and modern template auto-escaping.", "Validate schemas as defense in depth and run services with least privilege."],
  },
  {
    slug: "insecure-design",
    code: "A04",
    title: "Insecure Design",
    level: "Advanced",
    coverage: ["Threat modeling basics", "Insecure business logic", "Missing security controls", "Secure design patterns", "Abuse cases", "Trust boundaries", "Rate and value limits", "Secure defaults"],
    explanation: "Insecure design is a weakness in requirements, architecture, or business workflow where necessary controls were never designed, even if the implementation matches its specification.",
    importance: "A perfectly coded workflow can still be unsafe if it permits unlimited coupon use, skips maker-checker approval, trusts client prices, or lacks abuse resistance.",
    example: "A transfer workflow validates input correctly but allows one user to approve their own high-value payment because separation of duties was never part of the design.",
    scenario: "Threat-model a local shop checkout. Identify assets, actors, entry points, trust boundaries, misuse cases, limits, approvals, and recovery paths, then test one harmless business-rule abuse.",
    detect: ["Review requirements, data flows, trust boundaries, roles, states, limits, and failure modes.", "Write abuse cases for repetition, ordering, race, replay, price, quantity, approval, and recovery.", "Compare expected business invariants with server-side enforcement."],
    safeExploit: ["Use disposable lab orders to test whether a coupon can be reused beyond the intended rule.", "Attempt a harmless out-of-order workflow step in a local lab.", "Record the design gap without causing financial or shared-data impact."],
    impact: "Design flaws can enable fraud, workflow bypass, unsafe defaults, data misuse, denial of service, and systemic issues that cannot be fixed by input validation alone.",
    tools: ["Threat model diagram", "Data-flow diagram", "Burp Suite", "Browser DevTools", "Abuse-case checklist"],
    request: ["POST /api/checkout/apply-coupon HTTP/1.1", "Host: lab.example.test", "Content-Type: application/json", "Cookie: session=LAB_SESSION", "", '{"orderId":501,"coupon":"LAB10"}'],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"discount":10,"usesRemaining":"unlimited"}'],
    remediation: ["Threat-model high-risk features before implementation.", "Define and test abuse cases, invariants, limits, approvals, and secure failure states.", "Use proven secure design patterns and reference architectures.", "Include security acceptance criteria and architecture review in delivery."],
  },
  {
    slug: "security-misconfiguration",
    code: "A05",
    title: "Security Misconfiguration",
    level: "Intermediate",
    coverage: ["Default credentials", "Verbose errors", "Debug mode", "Open admin panels", "Unnecessary services", "Missing security headers", "CORS misconfiguration", "Hardening drift"],
    explanation: "Security misconfiguration occurs when applications, frameworks, servers, cloud services, or security controls use unsafe defaults, excessive exposure, verbose diagnostics, unnecessary features, or inconsistent hardening.",
    importance: "A secure application can be undermined by an exposed debug console, default account, broad CORS policy, directory listing, sample files, or missing environment separation.",
    example: "A production API exposes stack traces and an unrestricted CORS response that reflects arbitrary origins with credentials, revealing internals and enabling cross-origin data access.",
    scenario: "Review a local lab's headers, error behavior, routes, services, accounts, CORS, directory listings, and environment settings against a hardening checklist.",
    detect: ["Enumerate exposed ports, services, management interfaces, sample content, and HTTP methods inside scope.", "Trigger safe validation errors and inspect stack traces, versions, and internal paths.", "Test security headers and CORS with trusted and untrusted lab origins."],
    safeExploit: ["Complete an Academy CORS or information-disclosure lab.", "Use a local test page to verify missing clickjacking or content security controls.", "Log in only with credentials intentionally supplied by the lab."],
    impact: "Misconfiguration can expose sensitive data, management functions, credentials, internal architecture, browser trust, and unnecessary attack surface.",
    tools: ["Burp Suite", "Browser DevTools", "Nmap in local labs", "curl", "Security header scanner"],
    request: ["GET /api/account HTTP/1.1", "Host: lab.example.test", "Origin: https://untrusted.example", "Cookie: session=LAB_SESSION"],
    response: ["HTTP/1.1 200 OK", "Access-Control-Allow-Origin: https://untrusted.example", "Access-Control-Allow-Credentials: true", "Content-Type: application/json", "", '{"email":"student@example.test"}'],
    remediation: ["Create repeatable, minimal hardening baselines for every environment.", "Remove default accounts, samples, debug features, and unnecessary services.", "Return safe errors and set appropriate browser security headers.", "Use exact CORS allowlists and continuously detect configuration drift."],
  },
  {
    slug: "vulnerable-components",
    code: "A06",
    title: "Vulnerable and Outdated Components",
    level: "Intermediate",
    coverage: ["Outdated libraries", "CVEs", "Dependency inventory", "Dependency scanning", "npm audit basics", "Vulnerable plugins", "Transitive dependencies", "Patch verification"],
    explanation: "This risk appears when software uses unsupported, outdated, untracked, or vulnerable frameworks, libraries, runtimes, plugins, containers, or operating-system packages.",
    importance: "Known vulnerabilities often have public technical details, but version findings still require reachability, configuration, exposure, and impact analysis.",
    example: "A Node.js service depends on a vulnerable transitive package. The affected function is reachable from an upload endpoint, turning a dependency alert into a relevant application risk.",
    scenario: "Generate an inventory for a deliberately outdated sample project, run npm audit, map one advisory to the dependency tree and reachable code, upgrade it, and rerun tests.",
    detect: ["Create software and dependency inventories including versions and transitive packages.", "Use lockfiles, SBOMs, vendor advisories, CVE sources, and dependency scanners.", "Validate whether the vulnerable feature is present, reachable, configured, and exposed."],
    safeExploit: ["Use an isolated vulnerable sample application designed for the advisory.", "Demonstrate only the benign proof provided by the lab or vendor advisory.", "Do not scan or exploit internet systems solely because a version appears vulnerable."],
    impact: "Impact ranges from information disclosure and denial of service to authentication bypass, arbitrary file access, or remote code execution depending on component use.",
    tools: ["npm audit", "Dependabot", "OWASP Dependency-Check", "Trivy", "Syft or SBOM tooling"],
    request: ["GET /health/components HTTP/1.1", "Host: local-lab.example.test", "Accept: application/json"],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"runtime":"node","dependency":"example-package","version":"1.2.0"}'],
    remediation: ["Maintain an accurate SBOM and owner for every component.", "Remove unused dependencies and unsupported software.", "Patch through tested, repeatable update processes and monitor advisories.", "Use compensating controls only temporarily and verify remediation with rescanning and functional tests."],
  },
  {
    slug: "authentication-failures",
    code: "A07",
    title: "Identification and Authentication Failures",
    level: "Advanced",
    coverage: ["Weak password policy", "Brute force", "Missing MFA", "Session fixation", "Password reset flaws", "Credential stuffing", "Session rotation", "Logout and recovery"],
    explanation: "Authentication failures occur when identity proofing, login, MFA, recovery, session issuance, rotation, timeout, or logout can be bypassed, guessed, replayed, fixed, or abused.",
    importance: "A weakness in any authentication path can let an attacker impersonate a user even if the primary login form appears secure.",
    example: "A password reset code is predictable and not bound to the intended account, while successful login fails to rotate the pre-authentication session ID.",
    scenario: "Map every login and recovery channel in an Academy lab. Use supplied accounts to test generic errors, bounded throttling, MFA sequence, session rotation, logout, and reset-token binding.",
    detect: ["Inventory login, API, mobile, SSO, MFA, recovery, remember-me, and logout flows.", "Test account enumeration, bounded rate controls, challenge binding, token lifecycle, and session rotation.", "Compare behavior after password change, logout, reset, timeout, and parallel sessions."],
    safeExploit: ["Complete an Academy authentication lab using only its supplied credentials and lists.", "Verify session fixation using two lab browser sessions and synthetic accounts.", "Stop brute-force exercises at the lab objective and honor strict request limits."],
    impact: "Failures can enable account takeover, persistent session access, MFA bypass, credential stuffing, identity fraud, and privileged compromise.",
    tools: ["Burp Proxy", "Repeater", "Intruder with strict lab limits", "Sequencer", "Browser cookie storage"],
    request: ["POST /login HTTP/1.1", "Host: LAB-ID.web-security-academy.net", "Content-Type: application/x-www-form-urlencoded", "", "username=wiener&password=LAB_PASSWORD"],
    response: ["HTTP/1.1 302 Found", "Location: /my-account", "Set-Cookie: session=NEW_LAB_SESSION; Secure; HttpOnly; SameSite=Lax", ""],
    remediation: ["Use proven identity frameworks and MFA for sensitive access.", "Apply generic errors and risk-aware rate, lock, and challenge controls.", "Bind and expire recovery challenges and rotate sessions after authentication or privilege changes.", "Revoke sessions on logout and security events and monitor credential abuse."],
  },
  {
    slug: "integrity-failures",
    code: "A08",
    title: "Software and Data Integrity Failures",
    level: "Advanced",
    coverage: ["Insecure deserialization basics", "Supply chain risk", "Unsigned updates", "CI/CD risks", "Package tampering", "Artifact provenance", "Untrusted data integrity", "Build security"],
    explanation: "Integrity failures arise when code, updates, packages, pipelines, serialized data, or critical application state is trusted without verifying origin, authorization, signature, or tamper resistance.",
    importance: "A compromised dependency, build pipeline, update channel, or deserialization boundary can distribute malicious code through a trusted delivery path.",
    example: "An updater downloads a package over TLS but never verifies a trusted signature, so control of the repository or delivery path can replace the software artifact.",
    scenario: "In an isolated sample project, map source-to-build-to-artifact trust, verify lockfiles and signatures, review CI permissions and secrets, and inspect a deliberately unsafe deserialization example without running unknown payloads.",
    detect: ["Map repositories, registries, build workers, artifacts, update channels, signatures, approvals, and deployment identities.", "Review package names, lockfiles, provenance, checksums, CI permissions, branch protection, and secret exposure.", "Identify native deserialization of untrusted data and unsafe polymorphic types."],
    safeExploit: ["Use a local training sample to show that a modified unsigned artifact is accepted.", "Demonstrate a harmless integrity check failure by changing test data and comparing signatures.", "Never execute untrusted public deserialization payloads or tamper with real pipelines."],
    impact: "Attackers may distribute malicious updates, compromise builds, execute code, alter trusted data, steal release secrets, and affect every downstream user.",
    tools: ["SBOM tooling", "Package manager lockfiles", "cosign or signature tooling", "CI audit logs", "Static analysis"],
    request: ["POST /api/import/preferences HTTP/1.1", "Host: local-lab.example.test", "Content-Type: application/json", "", '{"data":"LAB_SERIALIZED_VALUE","signature":"missing"}'],
    response: ["HTTP/1.1 400 Bad Request", "Content-Type: application/json", "", '{"error":"integrity_verification_failed"}'],
    remediation: ["Verify trusted signatures and provenance for code and updates.", "Pin and review dependencies and protect repositories, registries, branches, and CI identities.", "Avoid native deserialization of untrusted data; use strict simple schemas.", "Use least-privilege ephemeral build workers and protect release secrets."],
  },
  {
    slug: "logging-monitoring-failures",
    code: "A09",
    title: "Security Logging and Monitoring Failures",
    level: "Intermediate",
    coverage: ["Missing logs", "Poor alerting", "Failed login logs", "Audit trails", "SOC detection relevance", "Log integrity", "Correlation context", "Incident readiness"],
    explanation: "Logging and monitoring failures occur when security-relevant events are absent, incomplete, unprotected, uncorrelated, retained incorrectly, or never turned into timely alerts and response.",
    importance: "Prevention eventually fails; teams need trustworthy evidence to detect abuse, investigate scope, contain incidents, and meet audit or regulatory obligations.",
    example: "An application logs successful login but not failures, password resets, role changes, object denials, or administrator exports, leaving credential attacks and privilege abuse invisible.",
    scenario: "Perform a small set of authorized lab actions, then review application and proxy logs for timestamp, identity, source, request ID, action, object, result, and reason without storing secrets.",
    detect: ["Create an event matrix for authentication, authorization, data access, configuration, administration, and high-risk business actions.", "Generate safe positive and negative lab events and trace them end-to-end.", "Measure alert quality, delivery, ownership, retention, clock sync, tamper protection, and response playbooks."],
    safeExploit: ["Trigger five failed lab logins below the agreed threshold and inspect whether events are complete.", "Perform one allowed and one denied lab object request and compare audit trails.", "Simulate an alert review without flooding monitoring systems."],
    impact: "Attackers may remain undetected, repeat abuse, destroy evidence, expand dwell time, and increase investigation, recovery, legal, and compliance costs.",
    tools: ["Application logs", "Reverse proxy logs", "SIEM", "Burp Suite", "jq or log query tools"],
    request: ["POST /login HTTP/1.1", "Host: lab.example.test", "X-Request-ID: lab-req-101", "Content-Type: application/json", "", '{"email":"student@example.test","password":"REDACTED"}'],
    response: ["HTTP/1.1 401 Unauthorized", "Content-Type: application/json", "X-Request-ID: lab-req-101", "", '{"error":"invalid_credentials"}'],
    remediation: ["Define and log security events with identity, source, action, object, result, reason, request ID, and reliable time.", "Never log passwords, full tokens, keys, or unnecessary personal data.", "Centralize, protect, retain, correlate, and alert on meaningful patterns.", "Assign alert ownership and test detection and response playbooks."],
  },
  {
    slug: "ssrf",
    code: "A10",
    title: "Server-Side Request Forgery",
    level: "Advanced",
    coverage: ["URL parameter testing", "Internal service access", "Cloud metadata basics", "Blind SSRF basics", "Safe lab examples", "Redirect validation", "DNS rebinding awareness", "Egress controls"],
    explanation: "SSRF occurs when a server fetches an attacker-influenced destination without correctly restricting scheme, host, resolved address, redirects, port, and response handling.",
    importance: "The server may access internal services, loopback interfaces, metadata endpoints, or trusted networks that are unreachable from the tester's browser.",
    example: "A stock-check feature accepts a URL. In an Academy lab, changing it to the supplied internal admin address or unique Collaborator domain proves server-side network access.",
    scenario: "Use only an Academy SSRF lab or local mock internal service. Establish a permitted external URL, then follow the lab objective for an internal address or OAST interaction.",
    detect: ["Map webhook, preview, import, image, PDF, callback, proxy, and stock-check features that accept destinations.", "Test allowed and blocked schemes, redirects, ports, resolved addresses, and unique OAST payloads in a lab.", "Correlate DNS and HTTP interactions, timing, errors, and internal response differences."],
    safeExploit: ["Complete an Academy basic or blind SSRF lab using only its supplied internal target.", "Use a unique Collaborator payload where the lab explicitly supports OAST.", "Never query real cloud metadata, internal addresses, or third-party systems without written permission."],
    impact: "SSRF can expose internal services and metadata, steal cloud credentials, bypass network controls, scan trusted networks, or reach dangerous administrative operations.",
    tools: ["Burp Repeater", "Burp Collaborator", "Interactsh in authorized labs", "DNS and HTTP logs", "Local mock service"],
    request: ["POST /product/stock HTTP/1.1", "Host: LAB-ID.web-security-academy.net", "Content-Type: application/x-www-form-urlencoded", "", "stockApi=http://UNIQUE-ID.oastify.com/stock"],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"status":"stock check queued"}'],
    remediation: ["Use a strict allowlist of required schemes, hosts, ports, and destinations.", "Resolve and validate addresses safely and repeat validation after every redirect.", "Block private, loopback, link-local, and metadata ranges unless explicitly required.", "Run fetchers in isolated networks with minimal egress and credentials."],
  },
  {
    slug: "methodology",
    code: "WSTG",
    title: "OWASP Testing Methodology",
    level: "Advanced",
    coverage: ["Scope and rules", "Recon", "Application mapping", "Authentication testing", "Authorization testing", "Input validation testing", "Configuration testing", "Business logic", "Reporting", "Retesting"],
    explanation: "An OWASP-aligned testing methodology organizes an assessment from authorization and information gathering through configuration, identity, sessions, access control, validation, business logic, client behavior, evidence, reporting, and retesting.",
    importance: "A repeatable methodology reduces missed attack surface, unsafe testing, duplicated effort, weak evidence, and findings that cannot be reproduced or fixed.",
    example: "A tester maps a staging shop, identifies three roles and two API versions, builds an endpoint and object matrix, tests each control category, reports minimal proofs, and verifies fixes.",
    scenario: "Perform a miniature assessment of local Juice Shop: define scope, map routes and roles, test one safe scenario in each relevant category, maintain evidence, and write a short report.",
    detect: ["Start with written scope, data sensitivity, architecture, accounts, environments, and sensitive operations.", "Map hosts, technologies, routes, parameters, roles, objects, sessions, APIs, and business workflows.", "Track coverage, evidence, limitations, severity reasoning, root cause, remediation, and retest results."],
    safeExploit: ["Choose the smallest lab proof that validates each hypothesis.", "Coordinate destructive, automated, OAST, brute-force, upload, and high-volume tests before running them.", "Use synthetic accounts and data, preserve baselines, restore state, and stop when scope is uncertain."],
    impact: "Poor methodology can miss critical weaknesses, damage data, test outside authorization, create false positives, and deliver reports that developers cannot act on.",
    tools: ["OWASP WSTG checklist", "Burp Suite", "Browser DevTools", "Nmap in scope", "Evidence and reporting template"],
    request: ["GET /api/profile HTTP/1.1", "Host: local-juice-shop.example.test", "Cookie: session=LAB_SESSION", "Accept: application/json"],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "X-Request-ID: assessment-101", "", '{"id":101,"role":"customer","email":"student@example.test"}'],
    remediation: ["Use a risk-based test plan tied to architecture and business context.", "Track coverage across roles, objects, versions, channels, and high-value workflows.", "Preserve reproducible evidence and report root cause and practical fixes.", "Retest remediation and add regression tests for the corrected controls."],
  },
];

export const owaspModules = seeds.map(createModule);

export const owaspModuleMap = Object.fromEntries(
  owaspModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, OwaspModule>;

const interviewConcepts = owaspModules.flatMap((moduleItem) =>
  moduleItem.coverage.map((concept) => ({ concept, moduleItem })),
);

export const owaspInterviewQuestions: QuestionAnswer[] = interviewConcepts
  .flatMap(({ concept, moduleItem }) => [
    {
      question: `What is ${concept} in ${moduleItem.code} ${moduleItem.title}?`,
      answer: `${moduleItem.explanation} ${concept} should be evaluated through the application's actual trust boundaries and server-side controls.`,
    },
    {
      question: `How would you test ${concept} safely?`,
      answer: `${moduleItem.detect[0]} ${moduleItem.safeExploit[0]} Preserve a clean baseline, change one variable, and stop after minimum proof.`,
    },
  ])
  .slice(0, 110);

export type OwaspLab = {
  title: string;
  category: string;
  level: OwaspModule["level"];
  target: string;
  objective: string;
  workflow: string[];
  evidence: string;
  remediation: string;
};

export const owaspLabs: OwaspLab[] = [
  ["IDOR lab", "A01 Broken Access Control", "Intermediate", "PortSwigger Academy access-control lab", "Verify object ownership using two supplied users.", ["Capture User A's valid object request.", "Replace only the object ID with User B's supplied lab object.", "Compare the expected denial with the actual response and stop after one proof."], "Redacted subject-object request pair and ownership result.", "Authorize every object against the current subject and tenant."],
  ["SQL Injection lab", "A03 Injection", "Intermediate", "PortSwigger Academy SQL injection lab", "Confirm that input reaches a SQL interpreter.", ["Capture the normal product-filter request.", "Use only the Academy lab's intended syntax and objective.", "Compare the baseline and result without extracting unrelated data."], "Baseline, controlled payload, response difference, and root cause.", "Use parameterized queries and least-privilege database accounts."],
  ["XSS lab", "A03 Injection", "Beginner", "PortSwigger Academy reflected or DOM XSS lab", "Identify source, sink, context, and safe proof.", ["Trace the lab input into HTML or JavaScript context.", "Use the payload supplied or implied by the training objective.", "Record execution in your own lab browser only."], "Input, output context, harmless execution proof, and affected scope.", "Apply context-aware output encoding, safe DOM APIs, and CSP as defense in depth."],
  ["Command injection lab", "A03 Injection", "Advanced", "PortSwigger Academy OS command injection lab", "Prove controlled command interpretation.", ["Capture the lab stock-check request.", "Use the harmless output command expected by the Academy exercise.", "Stop immediately after the lab proof."], "Request, benign output, interpreter boundary, and impact note.", "Avoid shell execution; use structured library calls and strict allowlists."],
  ["SSRF lab", "A10 SSRF", "Advanced", "PortSwigger Academy SSRF lab", "Prove one controlled server-side request.", ["Capture the URL-fetching request.", "Use only the lab's supplied internal target or unique Collaborator payload.", "Record the minimum internal or OAST evidence."], "Request and correlated internal response or OAST interaction.", "Allowlist destinations, validate after redirects, and restrict egress."],
  ["Weak authentication lab", "A07 Authentication Failures", "Intermediate", "PortSwigger Academy authentication lab", "Test one bounded login or recovery weakness.", ["Map the supplied lab login or reset flow.", "Use only the supplied accounts and credential lists.", "Honor a strict request limit and stop at the objective."], "Flow diagram, request pattern, differentiating response, and session result.", "Use MFA, generic errors, safe recovery, rotation, and risk-aware throttling."],
  ["File upload lab", "A04/A05", "Advanced", "PortSwigger Academy file-upload lab", "Evaluate type, content, storage, retrieval, and execution controls.", ["Upload a harmless baseline file.", "Follow only the Academy objective for validation behavior.", "Avoid persistent or destructive payloads and clean up lab artifacts."], "Multipart request, storage path, validation result, and safe retrieval proof.", "Allowlist required types, verify content, rename files, isolate storage, and prevent execution."],
  ["CORS lab", "A05 Security Misconfiguration", "Intermediate", "PortSwigger Academy CORS lab", "Test cross-origin trust with lab origins.", ["Add one trusted and one untrusted Origin header in Repeater.", "Inspect ACAO, credentials, Vary, and preflight behavior.", "Use the lab exploit server only where the exercise requires it."], "Origin-response matrix and controlled cross-origin proof.", "Use exact origin allowlists and avoid credentials with wildcard or reflected origins."],
  ["Security headers lab", "A05 Security Misconfiguration", "Beginner", "Local Juice Shop or WebGoat", "Review browser security header coverage.", ["Capture main HTML and sensitive responses.", "Record CSP, HSTS, framing, MIME, referrer, and cache controls.", "Explain which controls are applicable rather than scoring headers blindly."], "Header matrix with applicability and risk notes.", "Set tested headers centrally and tailor CSP and cache controls to each response type."],
  ["Vulnerable components lab", "A06 Vulnerable Components", "Intermediate", "Isolated outdated sample project", "Trace one advisory from inventory to reachable impact.", ["Generate the dependency tree and run npm audit or equivalent.", "Read the advisory and validate affected version and reachability.", "Upgrade, run tests, and rescan."], "Dependency path, advisory, reachability decision, fixed version, and clean rescan.", "Maintain an SBOM, patch process, ownership, monitoring, and regression tests."],
  ["Logging review lab", "A09 Logging and Monitoring", "Intermediate", "Local application and test SIEM", "Verify visibility for a small security event set.", ["Perform safe login failure, access denial, and admin-like lab actions.", "Trace request IDs across application and proxy logs.", "Check alert quality without flooding the system."], "Event matrix showing timestamp, identity, source, action, object, result, and alert.", "Centralize protected logs, avoid secrets, correlate meaningful events, and test playbooks."],
].map(([title, category, level, target, objective, workflow, evidence, remediation]) => ({
  title: title as string,
  category: category as string,
  level: level as OwaspLab["level"],
  target: target as string,
  objective: objective as string,
  workflow: workflow as string[],
  evidence: evidence as string,
  remediation: remediation as string,
}));

export { safePracticeNotice };
