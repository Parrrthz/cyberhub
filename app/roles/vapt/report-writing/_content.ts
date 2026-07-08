export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type ReportModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  sampleSection: string[];
  commonMistakes: string[];
  vaptRelevance: string;
  bestPractices: string[];
  exercises: string[];
  interviewQuestions: QuestionAnswer[];
  templates: string[];
  cheatSheet: string[];
};

type ReportSeed = {
  slug: string;
  title: string;
  level: ReportModule["level"];
  coverage: string[];
  theory: string;
  importance: string;
  example: string;
  sample: string[];
  mistakes: string[];
  bestPractices: string[];
  exercises: string[];
  templates: string[];
};

function createModule(seed: ReportSeed, index: number): ReportModule {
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
    sampleSection: seed.sample,
    commonMistakes: seed.mistakes,
    vaptRelevance: `${seed.title} turns assessment evidence into a deliverable that clients can understand, reproduce, prioritize, remediate, and retest. A VAPT professional is responsible for technical accuracy, business context, confidentiality, and clear ownership of next actions.`,
    bestPractices: seed.bestPractices,
    exercises: seed.exercises,
    interviewQuestions: [
      {
        question: `What is the purpose of ${seed.title} in a VAPT report?`,
        answer: seed.importance,
      },
      {
        question: `What makes ${seed.title} professional and actionable?`,
        answer: seed.bestPractices.join(" "),
      },
      {
        question: `What common mistake should be avoided in ${seed.title}?`,
        answer: seed.mistakes[0],
      },
    ],
    templates: seed.templates,
    cheatSheet: [
      ...seed.coverage,
      "Use synthetic or redacted examples in shared drafts.",
      "Separate observed facts, analyst interpretation, business impact, and recommendations.",
      "Write for the intended audience and preserve enough evidence for retesting.",
    ],
  };
}

const seeds: ReportSeed[] = [
  {
    slug: "what-is-report",
    title: "What is a VAPT Report?",
    level: "Beginner",
    coverage: ["Why reports matter", "Deliverables", "Professional standards", "Point-in-time assessment", "Real-world examples", "Confidential handling"],
    theory: "A VAPT report is the controlled deliverable that explains what was tested, what was observed, why it matters, how to reproduce validated findings, and how the organization should reduce risk. It serves executives, security teams, engineers, auditors, and retesters.",
    importance: "Technical testing creates value only when decision-makers can understand the risk and engineers can act on accurate evidence. The report also records scope, limitations, assumptions, and point-in-time conditions.",
    example: "A consultancy delivers an encrypted PDF and an agreed evidence archive after testing a customer portal. Management receives the risk picture; developers receive reproducible findings; security receives priorities and retest criteria.",
    sample: ["Document: Web Application VAPT Report", "Client: Example Finance Ltd. (synthetic)", "Assessment window: 10-14 June 2026", "Classification: Confidential", "Deliverables: Final report, findings tracker, sanitized evidence pack", "Limitation: Point-in-time assessment of the agreed scope"],
    mistakes: ["Treating scanner output as the final report.", "Omitting scope, dates, limitations, or evidence handling.", "Using accusatory language or promising that no other vulnerabilities exist.", "Sending sensitive reports through unapproved channels."],
    bestPractices: ["Agree deliverables, format, recipients, encryption, and retention before testing.", "Use consistent finding IDs, terminology, severity definitions, and version control.", "State that the assessment is point-in-time and limited to the agreed scope.", "Use constructive, evidence-based language."],
    exercises: ["Review a sample scan export and list what a professional report must add.", "Write a delivery note describing files, classification, recipients, and password exchange.", "Create a one-page report quality checklist."],
    templates: ["[Report title]", "Prepared for: [Client]", "Prepared by: [Assessment team]", "Assessment dates: [Start-End]", "Version: [1.0 Final]", "Classification: [Confidential]", "Approved recipients: [Names/Roles]"],
  },
  {
    slug: "report-structure",
    title: "Report Structure",
    level: "Beginner",
    coverage: ["Cover Page", "Document control", "Table of Contents", "Executive Summary", "Scope", "Methodology", "Findings", "Risk Ratings", "Remediation", "Conclusion"],
    theory: "A report structure creates predictable navigation from business context to technical detail. A common consultancy format includes cover and control data, executive summary, engagement details, scope, methodology, findings summary, detailed findings, strategic recommendations, conclusion, and appendices.",
    importance: "Readers have different needs. Executives should find strategic risk quickly, while engineers should reach complete evidence and remediation without searching across disconnected sections.",
    example: "A 45-page web assessment starts with a two-page executive section, then engagement and scope details, a findings table, individual finding records, remediation roadmap, retest status, and appendices.",
    sample: ["1. Document Control", "2. Executive Summary", "3. Engagement Overview", "4. Scope and Limitations", "5. Methodology", "6. Findings Summary", "7. Detailed Findings", "8. Strategic Remediation", "9. Conclusion", "Appendix A: Severity Model", "Appendix B: Test Coverage"],
    mistakes: ["Mixing executive and technical content in one dense section.", "Using inconsistent finding order, names, or severity labels.", "Leaving navigation, page numbers, or cross-references broken.", "Dumping raw tool output into the main report."],
    bestPractices: ["Keep a stable hierarchy and automated table of contents.", "Use unique finding IDs across report, tracker, presentation, and retest.", "Place cleaned supporting detail in appendices.", "Perform a final navigation and consistency review."],
    exercises: ["Design a table of contents for a web and API assessment.", "Reorder a mixed draft into executive, engagement, findings, and appendix sections.", "Create finding IDs that remain stable through retesting."],
    templates: ["[Cover and classification]", "[Document control and distribution]", "[Executive summary]", "[Scope, exclusions, assumptions, limitations]", "[Methodology and coverage]", "[Findings summary table]", "[Detailed findings]", "[Remediation roadmap]", "[Conclusion and appendices]"],
  },
  {
    slug: "executive-summary",
    title: "Executive Summary",
    level: "Intermediate",
    coverage: ["Business language", "Non-technical audience", "Assessment objective", "Security posture", "Key themes", "Strategic recommendations", "Writing examples"],
    theory: "The executive summary explains the assessment objective, overall risk picture, important themes, business consequences, strengths, limitations, and prioritized next steps without requiring detailed technical knowledge.",
    importance: "Senior leaders use this section to allocate budget, assign accountability, accept or reduce risk, and understand whether findings are isolated defects or systemic control gaps.",
    example: "Instead of saying 'three IDORs were found,' a summary explains that inconsistent customer-record authorization could expose private account data and recommends a centralized deny-by-default authorization layer.",
    sample: ["CyberHub assessed the customer portal during 10-14 June 2026 to evaluate externally reachable web and API controls.", "The assessment identified one High, two Medium, and three Low findings. The most significant theme was inconsistent server-side authorization for customer records.", "No evidence of active compromise was observed during the assessment. The results represent the agreed scope and testing window.", "Priority actions are to centralize object-level authorization, remediate the High finding, add negative access-control tests, and complete a focused retest."],
    mistakes: ["Copying technical finding descriptions into the summary.", "Using fear, blame, unsupported claims, or absolute guarantees.", "Listing counts without explaining business themes.", "Providing detailed payloads, URLs, credentials, or personal data."],
    bestPractices: ["Write for management and product ownership.", "Lead with objective and overall posture, then themes and prioritized actions.", "Use measured language based on validated evidence.", "Mention important strengths and limitations where they affect decisions."],
    exercises: ["Rewrite a technical IDOR finding in business language.", "Create a 150-word summary from six synthetic findings.", "Present the same risk in one sentence for a CEO and one paragraph for a security manager."],
    templates: ["Objective: [Why the assessment was performed]", "Overall posture: [Measured summary]", "Key risk themes: [Business-oriented themes]", "Positive observations: [Relevant strengths]", "Priority actions: [Three to five strategic actions]", "Limitations: [Scope or timing context]"],
  },
  {
    slug: "scope",
    title: "Scope",
    level: "Beginner",
    coverage: ["In Scope", "Out of Scope", "IP ranges", "Domains", "APIs", "Mobile apps", "Accounts and roles", "Limitations"],
    theory: "The scope section records exactly which assets, environments, interfaces, identities, roles, and test types were authorized, plus exclusions, dependencies, assumptions, and constraints.",
    importance: "Precise scope protects the client and tester, prevents misleading coverage claims, and lets future readers understand what conclusions the evidence can and cannot support.",
    example: "A mobile assessment includes Android build 4.8.1 and api-staging.example.test, excludes production payment processing and third-party identity infrastructure, and permits testing with customer and administrator lab roles.",
    sample: ["In scope: portal-staging.example.test", "API: api-staging.example.test/v2/*", "Mobile: Android build 4.8.1 (SHA-256: [hash])", "IP range: 192.0.2.16/28 (synthetic documentation range)", "Authorized roles: Customer, Support, Administrator test accounts", "Out of scope: Production, third-party SSO, payment provider", "Constraint: No denial-of-service or social engineering testing"],
    mistakes: ["Writing vague scope such as 'the company website.'", "Omitting environment, version, API prefix, build hash, or role coverage.", "Confusing observed assets with authorized assets.", "Hiding test restrictions that materially limited assurance."],
    bestPractices: ["Reproduce the signed rules of engagement accurately.", "Identify asset, environment, protocol, path, version, build, account, and role where relevant.", "List exclusions and prohibited activities explicitly.", "Record scope changes with approval and dates."],
    exercises: ["Convert a short rules-of-engagement note into a scope table.", "Identify ambiguity in a mixed web, API, and mobile scope.", "Write a transparent limitation for an unavailable administrator account."],
    templates: ["Asset ID: [S-01]", "Asset: [Host/IP/API/build]", "Environment: [Staging/Production]", "Included interfaces: [Web/API/Mobile]", "Authorized roles: [Roles]", "Exclusions: [Explicit exclusions]", "Restrictions: [Prohibited tests]", "Scope changes: [Approval reference/date]"],
  },
  {
    slug: "methodology",
    title: "Methodology",
    level: "Intermediate",
    coverage: ["Reconnaissance", "Enumeration", "Vulnerability Assessment", "Exploitation", "Validation", "Reporting", "Retesting", "Standards mapping"],
    theory: "The methodology section explains the repeatable process used to discover, test, validate, rate, report, and retest security issues. It should be tailored to the engagement rather than copied as generic marketing text.",
    importance: "Methodology gives readers confidence in coverage and helps distinguish automated discovery, manual testing, safe validation, and activities excluded by scope.",
    example: "A web/API report states that testers combined authenticated manual testing, proxy-assisted request analysis, targeted scanning, role and object matrices, business-logic review, and manual validation of every reported finding.",
    sample: ["1. Reconnaissance: Reviewed authorized hosts, DNS, certificates, and public application metadata.", "2. Enumeration: Mapped routes, APIs, parameters, roles, sessions, and technologies.", "3. Assessment: Performed OWASP-aligned configuration, authentication, authorization, session, input, and logic testing.", "4. Validation: Reproduced candidate findings manually and retained minimum evidence.", "5. Reporting: Rated findings using the agreed model and provided root-cause remediation.", "6. Retest: Replayed original proofs and nearby variants after fixes."],
    mistakes: ["Listing tools instead of explaining the testing process.", "Claiming complete OWASP coverage when constraints prevented it.", "Failing to distinguish automated checks from manual validation.", "Including methods that were not actually performed."],
    bestPractices: ["Tie methodology to scope, architecture, roles, and business workflows.", "State frameworks and versions without treating them as a substitute for judgment.", "Explain validation and safety controls.", "Document meaningful coverage gaps and limitations."],
    exercises: ["Write a methodology for a three-role API assessment.", "Turn a tool list into a six-phase process description.", "Map ten performed tests to methodology categories and evidence."],
    templates: ["Approach: [Black/gray/white box]", "Standards: [OWASP WSTG version, ASVS, client standard]", "Phases: [Recon, enumeration, assessment, validation, reporting, retest]", "Manual testing: [Techniques]", "Automation: [Purpose and validation]", "Safety controls: [Rate limits, synthetic data, prohibited actions]", "Coverage limitations: [Details]"],
  },
  {
    slug: "vulnerability-details",
    title: "Vulnerability Details",
    level: "Intermediate",
    coverage: ["Title", "Reference ID", "Description", "Affected Assets", "Prerequisites", "Steps to Reproduce", "Evidence", "Impact", "Remediation"],
    theory: "A detailed finding is a self-contained technical record that names the weakness, identifies affected assets, explains root cause, supplies reproducible steps and evidence, describes impact, and gives actionable remediation and retest guidance.",
    importance: "Engineers should be able to reproduce and fix a finding without guessing, while managers should understand ownership, severity, affected scope, and business consequence.",
    example: "Finding WEB-001 documents an order IDOR with two approved accounts, a redacted request-response pair, expected and actual authorization behavior, impact boundaries, and a centralized object-authorization recommendation.",
    sample: ["ID: WEB-001", "Title: Missing Object-Level Authorization Exposes Other Customers' Orders", "Severity: High", "Affected asset: portal-staging.example.test/api/orders/{id}", "Prerequisite: Authenticated customer account", "Description: The endpoint retrieves an order by identifier without verifying ownership against the current user.", "Expected: Requests for another customer's order return 403.", "Observed: User A received User B's synthetic order after changing only the order ID.", "Evidence: Redacted request and response E-001 to E-002", "Recommendation: Enforce centralized object authorization and add negative tests."],
    mistakes: ["Using vague titles such as 'Authorization issue.'", "Omitting prerequisites, exact endpoint, role, expected behavior, or state verification.", "Mixing multiple root causes into one finding.", "Including unredacted tokens or unnecessary customer data."],
    bestPractices: ["Make each finding independently understandable.", "State observed facts before interpretation.", "Use stable IDs and precise affected asset lists.", "Describe root cause and provide short-term and durable remediation where useful."],
    exercises: ["Write a complete IDOR finding from a synthetic request pair.", "Split a mixed finding into separate root causes.", "Review a finding for reproducibility, evidence, impact, and actionability."],
    templates: ["ID / Title / Severity / Status", "Affected assets and roles", "Description and root cause", "Prerequisites", "Steps to reproduce", "Expected result", "Observed result", "Evidence references", "Technical and business impact", "Remediation and retest guidance", "CWE / CVE / OWASP / vendor references"],
  },
  {
    slug: "risk-rating",
    title: "Risk Rating",
    level: "Intermediate",
    coverage: ["Critical", "High", "Medium", "Low", "Informational", "Likelihood", "Technical impact", "Business impact", "Environmental context"],
    theory: "Risk rating prioritizes findings using a defined model that considers exploitability or likelihood, technical consequences, business context, exposure, data sensitivity, existing controls, and sometimes standardized severity scores.",
    importance: "A consistent rating model helps clients allocate resources, but a label is useful only when its criteria and reasoning are transparent and tailored to the environment.",
    example: "An internet-facing IDOR exposing regulated customer records may be High even if exploitation requires a normal account; the same defect on synthetic training data in an isolated environment may have lower business priority.",
    sample: ["Technical severity: High", "Likelihood: Likely - requires a normal authenticated user and predictable object reference", "Impact: Major confidentiality impact to customer order records", "Business modifiers: Internet-facing, regulated personal data, cross-tenant exposure", "Overall risk: High", "Rationale: Low-complexity exploitation by any customer could expose another customer's sensitive order data."],
    mistakes: ["Using severity labels without defined criteria.", "Treating CVSS as the complete business-risk decision.", "Inflating ratings to create urgency.", "Lowering severity because exploitation was not automated during testing."],
    bestPractices: ["Publish the rating matrix and definitions in the report.", "Document likelihood, technical impact, and business modifiers separately.", "Use consistent evidence and peer review for edge cases.", "Record accepted client-specific adjustments and their rationale."],
    exercises: ["Rate five synthetic findings using a likelihood-impact matrix.", "Explain why the same technical issue has different business priorities in two environments.", "Peer-review a disputed High versus Medium rating."],
    templates: ["Severity: [Critical/High/Medium/Low/Informational]", "Likelihood: [Rating and evidence]", "Technical impact: [C/I/A and scope]", "Business context: [Data, exposure, process, compliance]", "Existing controls: [Effective limitations]", "Rationale: [Two to four sentences]", "CVSS: [Version, score, vector if required]"],
  },
  {
    slug: "cvss",
    title: "CVSS",
    level: "Advanced",
    coverage: ["CVSS v4.0", "Base Score", "Base metrics", "Threat metrics", "Environmental metrics", "Supplemental metrics", "Severity levels", "Vector strings", "FIRST calculator"],
    theory: "CVSS is an open framework maintained by FIRST for communicating technical vulnerability characteristics and severity. CVSS v4.0 uses Base, Threat, Environmental, and Supplemental metric groups; a score should be accompanied by its version and vector.",
    importance: "CVSS provides repeatable technical-severity language across teams, but it does not replace business context, asset criticality, exposure, compensating controls, or remediation priority.",
    example: "A tester records an illustrative v4.0 vector for an authenticated network flaw, validates every metric against evidence, calculates the score with the official FIRST calculator, and separately explains business impact.",
    sample: ["CVSS version: 4.0", "Vector draft: CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:L/VA:N/SC:N/SI:N/SA:N", "Base score: [Calculate with the official FIRST CVSS v4.0 calculator]", "Qualitative rating: [None 0.0 | Low 0.1-3.9 | Medium 4.0-6.9 | High 7.0-8.9 | Critical 9.0-10.0]", "Metric rationale: [Explain each selected value using observed evidence]", "Business priority: [Document separately from technical score]"],
    mistakes: ["Publishing a score without its version and vector.", "Guessing metrics or copying a similar CVE score.", "Using CVSS as a business-risk or patch-deadline formula.", "Mixing v3.1 and v4.0 metric names."],
    bestPractices: ["Use the CVSS version required by the engagement and identify it explicitly.", "Score the actual deployment and evidence, not the vulnerability name.", "Use the official FIRST calculator and document metric rationale.", "Keep technical severity and business priority related but distinct."],
    exercises: ["Score an IDOR and document every v4.0 Base metric choice.", "Compare Base and Environmental context for two assets.", "Review a vector for unsupported assumptions and version errors."],
    templates: ["CVSS: [4.0]", "Score and rating: [x.x / Rating]", "Vector: [Complete vector]", "Attack Vector / Complexity / Requirements: [Rationale]", "Privileges / User Interaction: [Rationale]", "Vulnerable and Subsequent System impacts: [Rationale]", "Threat and Environmental adjustments: [If used]", "Calculator: [FIRST reference]"],
  },
  {
    slug: "proof-of-concept",
    title: "Proof of Concept (POC)",
    level: "Intermediate",
    coverage: ["Safe POC writing", "Prerequisites", "Numbered steps", "Screenshots", "Request and response", "Payload examples", "State validation", "Avoid dangerous content"],
    theory: "A proof of concept demonstrates a validated weakness with the smallest reproducible sequence and evidence needed for the client to verify the issue. It is not a showcase of maximum exploitation.",
    importance: "A safe POC reduces ambiguity, supports remediation and retesting, and limits unnecessary access, persistence, disruption, or disclosure.",
    example: "An IDOR POC uses two synthetic accounts, changes one order ID, shows only one redacted record, confirms ownership, and stops without enumerating additional customers.",
    sample: ["Prerequisite: Two approved customer test accounts, User A and User B.", "1. Sign in as User A and request GET /api/orders/501.", "2. Send the request to Burp Repeater and save the baseline.", "3. Change only the order identifier to User B's synthetic order 502.", "4. Send the request. The server returns 200 and User B's order instead of 403.", "Evidence: E-001 baseline request; E-002 unauthorized response (session and PII redacted).", "Cleanup: No data was modified."],
    mistakes: ["Including destructive payloads or unnecessary post-exploitation.", "Omitting prerequisites, baseline, expected result, or cleanup.", "Using screenshots without searchable request text.", "Embedding active credentials, tokens, malware, or personal data."],
    bestPractices: ["Use numbered deterministic steps and one change per test.", "Include sanitized raw requests and relevant responses.", "State expected versus observed behavior and persistent state.", "Provide cleanup and safety notes for state-changing tests."],
    exercises: ["Write a safe five-step IDOR POC.", "Reduce an overlong SQL injection narrative to minimum proof.", "Create a retest procedure from a POC."],
    templates: ["Prerequisites: [Role, account, state]", "Baseline: [Normal request and result]", "Steps: [Numbered, exact, minimal]", "Expected result: [Secure behavior]", "Observed result: [Validated behavior]", "Evidence: [IDs and redaction notes]", "Safety and cleanup: [Details]", "Retest: [Pass criteria]"],
  },
  {
    slug: "impact-analysis",
    title: "Impact Analysis",
    level: "Advanced",
    coverage: ["Confidentiality", "Integrity", "Availability", "Business processes", "Financial impact", "Compliance impact", "Reputation", "Evidence boundaries"],
    theory: "Impact analysis translates validated technical behavior into plausible consequences for data, systems, users, operations, revenue, legal obligations, and organizational objectives without overstating what was proven.",
    importance: "Clients prioritize remediation based on consequences. A technically accurate finding can still be ignored when its impact is generic, speculative, or disconnected from the affected business process.",
    example: "For an order IDOR, confidentiality impact is cross-customer exposure; integrity impact exists only if update endpoints are also affected; financial and compliance consequences depend on fields, scale, jurisdiction, and controls.",
    sample: ["Validated impact: An authenticated customer can read one synthetic order belonging to another customer.", "Confidentiality: Customer name, delivery region, product, and order total are exposed.", "Integrity: Not demonstrated; write operations were not tested or were correctly denied.", "Availability: No impact observed.", "Business impact: Cross-customer disclosure may create privacy, trust, support, and notification costs.", "Scale: The assessment validated one record; potential broader exposure requires client-side review and log analysis."],
    mistakes: ["Claiming full database compromise from a single exposed record.", "Listing every possible consequence without evidence or conditions.", "Ignoring scope, scale, existing controls, and untested paths.", "Confusing technical severity with confirmed incident impact."],
    bestPractices: ["Separate validated, likely, possible, and untested consequences.", "Explain confidentiality, integrity, and availability independently.", "Tie impact to affected data and business workflow.", "State assumptions and ask the client to confirm organization-specific financial or compliance context."],
    exercises: ["Write bounded impact for IDOR, SQL injection, and missing headers.", "Remove speculation from a sample impact paragraph.", "Create impact variants for a public brochure site and a payment portal."],
    templates: ["Validated technical impact: [Observed]", "Confidentiality: [Data and audience]", "Integrity: [Actions and state]", "Availability: [Service effect]", "Affected process/users: [Context]", "Business consequences: [Conditional and plausible]", "Scale and limitations: [What was and was not tested]", "Compliance note: [Client/legal review required]"],
  },
  {
    slug: "remediation",
    title: "Remediation",
    level: "Intermediate",
    coverage: ["Fix recommendations", "Root cause", "Developer guidance", "Short-term mitigation", "Secure coding references", "Ownership", "Validation after fix", "Regression testing"],
    theory: "Remediation guidance explains how to remove the root cause, not merely block the demonstrated payload. It can include immediate containment, durable engineering changes, validation criteria, ownership, and trusted implementation references.",
    importance: "Generic advice such as 'sanitize input' or 'add authorization' leaves developers to rediscover the problem and may produce narrow fixes that attackers bypass.",
    example: "For IDOR, the report recommends a centralized authorization policy that resolves the object, derives user and tenant identity server-side, checks the requested action, denies by default, and includes negative tests.",
    sample: ["Immediate mitigation: Monitor and rate-limit unusual sequential order access while the fix is developed.", "Root-cause fix: Enforce object-level authorization after loading each order and before returning or changing it.", "Implementation guidance: Derive user and tenant from the validated session; do not trust client-supplied owner fields.", "Regression tests: User A may access Order A; User A receives 403 for Order B; administrators require explicit support permission.", "Retest pass criteria: Original POC and identifier variants are denied without exposing record fields."],
    mistakes: ["Recommending a WAF rule as the permanent fix for an application flaw.", "Using vague phrases without implementation direction.", "Fixing only the exact payload or endpoint tested.", "Omitting validation criteria and nearby regression cases."],
    bestPractices: ["Address root cause at the responsible trust boundary.", "Separate short-term mitigation from durable remediation.", "Provide technology-appropriate guidance without rewriting the client's application.", "Include positive, negative, and abuse-case test criteria."],
    exercises: ["Rewrite five generic recommendations as actionable guidance.", "Create short-term and long-term remediation for a vulnerable component.", "Write retest pass criteria for an authentication flaw."],
    templates: ["Root cause: [Control failure]", "Immediate containment: [Optional]", "Durable remediation: [Required]", "Implementation guidance: [Technology-aware]", "Owner: [Team or function]", "Priority/dependencies: [Context]", "Regression tests: [Positive and negative]", "Retest pass criteria: [Observable result]", "References: [Trusted guidance]"],
  },
  {
    slug: "screenshots",
    title: "Screenshots Best Practices",
    level: "Beginner",
    coverage: ["Good screenshots", "Redaction", "Annotation", "Evidence IDs", "Context", "Resolution", "Evidence handling", "Request and response text"],
    theory: "Screenshots support findings by showing the relevant application state, tool result, or response difference. They should supplement searchable text evidence, not replace complete reproduction steps.",
    importance: "Poor screenshots can leak secrets, confuse readers, become unreadable in PDF, or fail to prove which user, asset, request, and result were involved.",
    example: "A good IDOR screenshot shows the scoped host, redacted session, changed order ID, response owner field, evidence ID, and a small annotation around the relevant result without exposing unrelated tabs or customer data.",
    sample: ["Evidence ID: E-002", "Caption: User A receives User B's synthetic order after changing only orderId from 501 to 502.", "Include: Host, method, path, changed parameter, status, relevant response field.", "Redact: Session cookie, Authorization token, passwords, personal data, local file paths, client identifiers.", "Annotation: One rectangle and short label around the decisive evidence.", "Companion artifact: Sanitized raw request and response as text."],
    mistakes: ["Capturing the entire desktop with unrelated client information.", "Using blur that can be reversed or weakly obscures secrets.", "Cropping away the host, role, status, or changed value.", "Adding many arrows, colors, or labels that hide evidence."],
    bestPractices: ["Capture only necessary context at readable resolution.", "Use solid redaction before distribution and verify the exported PDF.", "Assign evidence IDs and precise captions.", "Keep sanitized raw requests and responses alongside images."],
    exercises: ["Create a redaction checklist for Burp screenshots.", "Annotate a synthetic request-response pair with one decisive callout.", "Review a PDF export for readability at 100 percent zoom."],
    templates: ["Evidence ID: [E-###]", "Finding ID: [WEB-###]", "Caption: [What this proves]", "Identity/role: [Synthetic role]", "Asset: [Host/path]", "Redactions applied: [List]", "Original evidence location: [Restricted reference]", "Integrity hash if required: [SHA-256]"],
  },
  {
    slug: "references",
    title: "References",
    level: "Beginner",
    coverage: ["OWASP", "FIRST CVSS", "CVE", "CWE", "Vendor documentation", "Standards versions", "Direct links", "Reference relevance"],
    theory: "References connect a finding to trusted technical definitions, scoring standards, vendor guidance, secure coding recommendations, and known vulnerability records. They support understanding but do not replace assessment evidence.",
    importance: "Accurate references help developers find authoritative remediation guidance and prevent confusion between weakness classes, vulnerability records, technical severity, and product-specific fixes.",
    example: "A SQL injection finding links to CWE-89 and the OWASP SQL Injection Prevention Cheat Sheet; a vulnerable product finding links to the exact CVE record and vendor advisory for the installed version.",
    sample: ["OWASP WSTG Reporting Structure: https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/01-Reporting_Structure", "FIRST CVSS v4.0: https://www.first.org/cvss/v4.0/", "CWE: https://cwe.mitre.org/", "CVE Program: https://www.cve.org/", "Vendor advisory: [Direct advisory URL]", "Accessed: [YYYY-MM-DD]", "Relevance: [One sentence explaining why the reference applies]"],
    mistakes: ["Linking search results, blogs, or generic homepages instead of the relevant page.", "Assigning a CVE to custom application code that has no CVE record.", "Confusing CWE weakness classes with CVE vulnerability records.", "Using outdated standards without identifying the version."],
    bestPractices: ["Prefer primary sources and direct stable links.", "Identify standard and specification versions.", "Explain why each reference applies.", "Verify links before final delivery and preserve critical excerpts in controlled documentation where required."],
    exercises: ["Choose appropriate OWASP, CWE, CVE, CVSS, and vendor references for five findings.", "Correct a reference list that confuses CWE and CVE.", "Verify every link in a synthetic final report."],
    templates: ["Reference title: [Exact title]", "Publisher: [OWASP/FIRST/MITRE/Vendor]", "Version/date: [If applicable]", "URL: [Direct HTTPS URL]", "Accessed: [Date]", "Finding relevance: [Why this supports definition, scoring, or remediation]"],
  },
  {
    slug: "conclusion",
    title: "Final Conclusion",
    level: "Intermediate",
    coverage: ["Security posture summary", "Key findings", "Risk themes", "Positive observations", "Next steps", "Ownership", "Retest", "Point-in-time context"],
    theory: "The final conclusion closes the report by restating the overall posture, major themes, strengths, limitations, prioritized next actions, and retest expectations without introducing new findings.",
    importance: "A clear close leaves readers with a shared understanding of what matters now, who should act, and how progress will be verified.",
    example: "A report concludes that core transport controls were effective but authorization was inconsistently enforced, then prioritizes the High finding, centralized policy, regression testing, and a focused retest.",
    sample: ["The assessment identified meaningful risk in object-level authorization while transport security and session cookie configuration were generally well implemented.", "The organization should prioritize WEB-001, extend centralized authorization checks across related endpoints, and add negative role and ownership tests.", "Medium and Low findings should be addressed through the agreed remediation plan and ownership model.", "A focused retest is recommended after the High and Medium fixes are deployed. Results reflect the agreed scope and assessment window."],
    mistakes: ["Introducing technical findings not documented elsewhere.", "Repeating the executive summary word for word.", "Ending with vague advice such as 'improve security.'", "Omitting ownership, priority, or retest next steps."],
    bestPractices: ["Synthesize themes rather than repeat every finding.", "Balance risks with relevant positive observations.", "Prioritize a small set of clear next actions.", "Restate point-in-time and retest context where useful."],
    exercises: ["Write a 120-word conclusion for six synthetic findings.", "Convert a vague conclusion into prioritized actions.", "Check that every conclusion statement is supported elsewhere in the report."],
    templates: ["Overall posture: [Measured statement]", "Primary risk themes: [Themes]", "Positive observations: [Strengths]", "Priority actions: [Ordered list]", "Ownership: [Teams or roles]", "Retest recommendation: [Scope and timing]", "Context: [Point-in-time and limitations]"],
  },
  {
    slug: "client-presentation",
    title: "Client Presentation",
    level: "Advanced",
    coverage: ["Presentation structure", "Talking to developers", "Talking to management", "Explaining risk", "Prioritization", "Handling questions", "Evidence boundaries", "Action tracking"],
    theory: "A client presentation turns the report into a focused conversation. Management needs posture, themes, consequences, and decisions; developers need root cause, evidence, fix patterns, and validation criteria.",
    importance: "A technically correct report can still fail when findings are presented defensively, drowned in detail, or disconnected from owners, deadlines, and business priorities.",
    example: "A 30-minute readout uses five slides for objective, posture, findings distribution, top three themes, and roadmap, followed by a technical walkthrough of the High finding and open discussion.",
    sample: ["Slide 1: Objective, scope, dates, and limitations", "Slide 2: Overall posture and relevant strengths", "Slide 3: Findings by severity and affected area", "Slide 4: Top risk themes and business consequences", "Slide 5: Prioritized remediation roadmap and owners", "Technical appendix: Reproduction, root cause, and retest criteria", "Close: Decisions, questions, deliverables, and next checkpoint"],
    mistakes: ["Reading the report or every payload aloud.", "Using the same depth for executives and developers.", "Arguing about severity instead of explaining evidence and context.", "Leaving without owners, actions, or unanswered-question tracking."],
    bestPractices: ["Confirm audience, time, desired decisions, and confidentiality first.", "Lead with business context and move into technical detail as needed.", "Use calm, constructive, precise language.", "Record questions, decisions, owners, and follow-up dates."],
    exercises: ["Deliver a five-minute executive readout of an IDOR finding.", "Explain the same finding to a developer with root cause and tests.", "Practice responding to a client who disputes the severity."],
    templates: ["Audience and objective: [Who/why]", "Agenda: [Scope, posture, themes, top findings, roadmap, Q&A]", "Decision required: [Risk/fix/owner/timeline]", "Technical evidence: [Minimal redacted proof]", "Action log: [Action, owner, due date, status]", "Open questions: [Question, owner, response date]"],
  },
  {
    slug: "sample-reports",
    title: "Sample Reports",
    level: "Advanced",
    coverage: ["Web Application Report", "API Report", "Internal VAPT Report", "Executive Summary Sample", "Finding samples", "Report comparison", "Sanitized evidence", "Delivery package"],
    theory: "Sample reports demonstrate how a common professional structure changes for web, API, internal network, and executive audiences while preserving scope, evidence, risk rationale, remediation, and confidentiality.",
    importance: "Learners need realistic models to practice tone and completeness, but templates must be adapted to the engagement rather than copied with irrelevant sections or claims.",
    example: "A web report emphasizes routes, roles, sessions, and browser evidence; an API report emphasizes endpoints, schemas, tokens, objects, and methods; an internal report emphasizes hosts, identities, services, paths, and segmentation.",
    sample: ["Web report sample: Scope portal-staging.example.test; finding WEB-001 Missing Order Authorization; evidence Burp request-response; owner Application Team.", "API report sample: Scope api-staging.example.test/v2; finding API-001 Excessive Customer Fields; evidence schema diff; owner API Platform.", "Internal report sample: Scope 192.0.2.16/28; finding INT-001 Weak Service Account Segmentation; evidence sanitized path; owner Infrastructure.", "Executive sample: Overall risk is elevated by inconsistent authorization and legacy dependency ownership; prioritize centralized access policy and component inventory.", "Delivery package: Encrypted report, sanitized evidence, findings tracker, presentation, and retest plan."],
    mistakes: ["Copying a sample's scope, claims, score, or legal language into a real report.", "Using one template for every engagement and audience.", "Leaving synthetic client names, dates, IDs, or placeholders in final output.", "Sharing real client reports as learning examples."],
    bestPractices: ["Use only synthetic or explicitly approved sanitized examples.", "Adapt sections to scope, audience, architecture, and deliverables.", "Run placeholder, consistency, secret, and metadata checks before release.", "Keep report, tracker, slides, and evidence IDs synchronized."],
    exercises: ["Build a five-page synthetic web report.", "Convert the same evidence into an API finding and executive paragraph.", "Create a final delivery package and run a release checklist."],
    templates: ["Sample A - Web: [Executive, scope, web methodology, findings, remediation]", "Sample B - API: [Endpoint inventory, auth model, object/function matrix, findings]", "Sample C - Internal: [Host inventory, identity paths, services, segmentation, findings]", "Sample D - Executive: [Objective, posture, themes, actions, limitations]", "Release check: [Placeholders, secrets, metadata, links, IDs, versions, encryption]"],
  },
];

export const reportModules = seeds.map(createModule);

export const reportModuleMap = Object.fromEntries(
  reportModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, ReportModule>;

const interviewConcepts = reportModules.flatMap((moduleItem) =>
  moduleItem.coverage.map((concept) => ({ concept, moduleItem })),
);

export const reportInterviewQuestions: QuestionAnswer[] = interviewConcepts
  .flatMap(({ concept, moduleItem }) => [
    {
      question: `What does ${concept} mean in ${moduleItem.title}?`,
      answer: `${moduleItem.theory} ${concept} should be written for the intended audience and supported by assessment evidence.`,
    },
    {
      question: `How would you apply ${concept} professionally?`,
      answer: `${moduleItem.bestPractices[0]} ${moduleItem.bestPractices[1]} Preserve confidentiality and use synthetic or redacted examples.`,
    },
  ])
  .slice(0, 110);

export type ReportLab = {
  title: string;
  level: ReportModule["level"];
  objective: string;
  inputs: string[];
  deliverable: string;
  reviewChecklist: string[];
};

export const reportLabs: ReportLab[] = [
  ["Write an Executive Summary", "Beginner", "Turn six synthetic findings into a concise management narrative.", ["One High IDOR", "Two Medium authentication and CORS findings", "Three Low configuration findings", "Scope and assessment dates"], "A 150-200 word objective, posture, themes, and priority-actions summary.", ["No payloads or jargon", "Business context is bounded", "Priorities and limitations are clear"]],
  ["Write an IDOR Finding", "Intermediate", "Create a reproducible, safe object-authorization finding.", ["Two synthetic users", "Baseline GET /api/orders/501", "Unauthorized GET /api/orders/502", "Redacted 200 response"], "A complete finding with title, scope, steps, evidence, impact, rating rationale, remediation, and retest criteria.", ["Ownership is proven", "No bulk data access", "Expected and observed behavior are explicit"]],
  ["Write an SQL Injection Finding", "Intermediate", "Convert a controlled Academy result into a professional finding.", ["Normal product-filter request", "Lab-approved SQL syntax", "Response difference", "Database and endpoint context"], "A finding that explains interpreter boundary, proof, bounded impact, parameterized-query remediation, and validation.", ["No unnecessary data extraction", "Root cause is clear", "Payload is sanitized and reproducible"]],
  ["Create CVSS Scores", "Advanced", "Practice evidence-based CVSS v4.0 metric selection.", ["Synthetic IDOR", "Local command injection", "Missing security header", "Two different business environments"], "Versioned score worksheets with complete vectors, metric rationale, official calculator results, and separate business priority.", ["Version and vector included", "Every metric has evidence", "CVSS is not treated as business risk"]],
  ["Create a Complete Vulnerability Report", "Advanced", "Assemble one validated issue into a client-ready mini-report.", ["Synthetic scope", "Methodology notes", "One complete finding", "Risk model", "Redacted evidence"], "A 5-8 page report with cover, control, executive summary, scope, methodology, finding, remediation, conclusion, and references.", ["Stable IDs and navigation", "Audience separation", "No secrets or placeholders", "Actionable remediation"]],
  ["Build a Sample Final Report", "Advanced", "Produce a coherent multi-finding delivery package.", ["One High, two Medium, two Low findings", "Web and API scope", "Retest status", "Client presentation requirement"], "Encrypted synthetic final report, sanitized evidence pack, findings tracker, five-slide readout, and delivery note.", ["All artifacts agree", "Links and metadata checked", "Distribution and classification clear", "Retest plan included"]],
].map(([title, level, objective, inputs, deliverable, reviewChecklist]) => ({
  title: title as string,
  level: level as ReportLab["level"],
  objective: objective as string,
  inputs: inputs as string[],
  deliverable: deliverable as string,
  reviewChecklist: reviewChecklist as string[],
}));
