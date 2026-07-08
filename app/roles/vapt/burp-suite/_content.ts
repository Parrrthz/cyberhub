export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type BurpModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  practicalScenario: string;
  burpDemo: string[];
  requestExample: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
  screenshots: string[];
};

type ModuleInput = Omit<
  BurpModule,
  "interviewQuestions" | "screenshots"
> & {
  interviewQuestions?: QuestionAnswer[];
};

const safeTargets =
  "Use only PortSwigger Web Security Academy labs, OWASP Juice Shop that you run locally, httpbin.org for harmless request inspection, or another target you are explicitly authorized to test.";

function buildModule(input: ModuleInput): BurpModule {
  const leadConcept = input.coverage[0];

  return {
    ...input,
    screenshots: [
      `${input.title}: configured Burp tab and controls`,
      `${input.title}: captured request or response`,
      `${input.title}: test result and evidence`,
    ],
    interviewQuestions: input.interviewQuestions ?? [
      {
        question: `What is ${leadConcept} in Burp Suite?`,
        answer: `${leadConcept} is part of the ${input.title} workflow. It helps a tester inspect, control, or compare authorized application traffic with repeatable evidence.`,
      },
      {
        question: `Why is ${input.title} useful during a web assessment?`,
        answer: input.importance,
      },
      {
        question: `How would you demonstrate ${input.title} safely in an interview?`,
        answer: `Explain the objective and scope, use a PortSwigger Academy or local Juice Shop lab, capture the baseline request, change one variable, compare the response, and record evidence without affecting unrelated data.`,
      },
    ],
  };
}

export const burpModules: BurpModule[] = [
  buildModule({
    slug: "installation",
    phase: "Phase 1",
    title: "Installation & First Setup",
    level: "Beginner",
    description: "Install Burp safely, understand editions, and create a clean first project.",
    coverage: [
      "What is Burp Suite",
      "Community vs Professional",
      "Windows installation",
      "Kali Linux installation",
      "Java requirements",
      "Burp Browser",
      "First project setup",
    ],
    theory:
      "Burp Suite is an intercepting web security platform placed between a browser and an application. Community Edition supports core manual testing; Professional adds features such as the web vulnerability scanner, project files, enhanced automation, and faster Intruder. Current installers bundle a suitable Java runtime, while a JAR installation requires a compatible Java environment.",
    importance:
      "A clean installation and isolated project prevent scope mistakes, certificate confusion, lost evidence, and accidental mixing of traffic from different assessments.",
    realWorldExample:
      "A consultant creates a project for an authorized customer portal, uses Burp's embedded browser, saves only in-scope traffic, and exports evidence for the final report. PortSwigger Web Security Academy is a safe real website for the first capture.",
    practicalScenario:
      "Install Community Edition on Windows using the official installer or use the packaged Burp launcher on Kali. Start a temporary project, keep the default configuration, open Burp Browser, and visit https://example.com followed by an Academy lab.",
    burpDemo: [
      "Download Burp only from PortSwigger or use the trusted Kali package source.",
      "Start a temporary project and choose Burp defaults.",
      "Open Proxy > Intercept > Open browser; browse to https://example.com.",
      "Confirm the request appears in Proxy > HTTP history.",
      "Create a named project folder only when the edition supports project files.",
    ],
    requestExample: [
      "GET / HTTP/1.1",
      "Host: example.com",
      "User-Agent: Mozilla/5.0",
      "Accept: text/html",
      "Connection: close",
    ],
    labs: [
      "Launch Burp Browser and capture one GET request to example.com.",
      "Open a PortSwigger Academy lab and identify its host in HTTP history.",
      "Create a notes file recording edition, version, project type, and proxy listener address.",
    ],
    cheatSheet: [
      "Windows: use the official PortSwigger installer.",
      "Kali: Burp is commonly available from the application menu or package repository.",
      "Burp Browser uses Burp's proxy and CA trust automatically.",
      "Temporary projects are suitable for learning; saved project files support longer assessments.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "proxy",
    phase: "Phase 2",
    title: "Proxy",
    level: "Beginner",
    description: "Understand browser-to-Burp-to-server flow and HTTPS interception.",
    coverage: [
      "Browser to Burp to Server flow",
      "Proxy Listener",
      "Proxy Options",
      "Certificate installation",
      "HTTPS interception",
    ],
    theory:
      "Burp Proxy is an HTTP/S interception point. The browser sends traffic to a listener, commonly 127.0.0.1:8080; Burp establishes the upstream connection and shows the request and response. HTTPS inspection works because the browser trusts Burp's local CA certificate and Burp creates per-host certificates for the authorized session.",
    importance:
      "The proxy exposes headers, cookies, parameters, API bodies, redirects, and client-server trust decisions that are hidden behind the browser interface.",
    realWorldExample:
      "A tester proxies a staging shop through Burp and notices that an account identifier is sent in a JSON API request. The same flow can be practiced safely with httpbin.org/anything.",
    practicalScenario:
      "Use Burp Browser for the simplest setup. For Firefox, configure manual HTTP and HTTPS proxy values to 127.0.0.1:8080, visit http://burp, export the CA certificate, and trust it only in the dedicated test profile.",
    burpDemo: [
      "Verify a listener is running on a local-only interface.",
      "Open Burp Browser and keep Intercept off for normal browsing.",
      "Visit https://httpbin.org/anything?source=cyberhub.",
      "Find the request in HTTP history and inspect the TLS, headers, query, and response.",
      "Remove a manually installed Burp CA from normal browser profiles after testing.",
    ],
    requestExample: [
      "GET /anything?source=cyberhub HTTP/1.1",
      "Host: httpbin.org",
      "Accept: application/json",
      "Connection: close",
    ],
    labs: [
      "Capture HTTP and HTTPS requests and compare what Burp displays.",
      "Create a dedicated Firefox test profile and configure its proxy.",
      "Document the certificate trust chain shown by the test browser.",
    ],
    cheatSheet: [
      "Default local listener: 127.0.0.1:8080.",
      "Burp Browser requires minimal manual configuration.",
      "The Burp CA private key must remain private to the test environment.",
      "Listener binding, request interception, and TLS trust are separate settings.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "intercept",
    phase: "Phase 3",
    title: "Intercept",
    level: "Beginner",
    description: "Pause, inspect, modify, forward, and drop requests and responses.",
    coverage: [
      "Intercept On and Off",
      "Modify requests",
      "Modify responses",
      "Drop request",
      "Forward request",
      "Login request testing",
    ],
    theory:
      "Intercept pauses matching messages before Burp forwards them. A tester can edit headers, parameters, cookies, or bodies, forward the modified message, or drop it. Response interception must be enabled deliberately because it can interrupt normal browsing.",
    importance:
      "It proves that browser-side controls are not security boundaries and lets testers validate how the server handles altered input.",
    realWorldExample:
      "In an Academy authentication lab, a tester intercepts a login POST, confirms the username and password fields, forwards the baseline, and sends a copy to Repeater for controlled analysis.",
    practicalScenario:
      "Turn Intercept on immediately before submitting a lab login form. Change a harmless field such as a remember-me value, forward the request, and compare behavior. Never capture credentials belonging to another person.",
    burpDemo: [
      "Open a PortSwigger Academy login lab and turn Intercept on.",
      "Submit the supplied lab credentials and inspect method, path, content type, and cookies.",
      "Change one harmless parameter, then click Forward.",
      "Repeat and click Drop to observe that the server never receives the request.",
      "Optionally enable response interception for one lab response, modify a display-only value, then disable it.",
    ],
    requestExample: [
      "POST /login HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Content-Type: application/x-www-form-urlencoded",
      "Content-Length: 45",
      "",
      "username=wiener&password=peter&remember=false",
    ],
    labs: [
      "Capture and forward a supplied Academy login request.",
      "Drop a harmless request and explain the browser result.",
      "Modify one response heading in a local Juice Shop-style lab and record that this does not change server-side data.",
    ],
    cheatSheet: [
      "Intercept off: traffic still appears in HTTP history.",
      "Forward sends the current message; Drop discards it.",
      "Change one variable per test to preserve clear evidence.",
      "Send important requests to Repeater before experimenting.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "target",
    phase: "Phase 4",
    title: "Target & Site Map",
    level: "Beginner",
    description: "Map an application, define scope, and remove irrelevant noise.",
    coverage: ["Site Map", "Scope", "Excluding items", "Mapping applications"],
    theory:
      "Target Site map organizes observed hosts, directories, endpoints, parameters, and responses. Scope rules identify the assets an assessment permits, while exclusion rules remove logout paths, destructive endpoints, third-party hosts, or static noise.",
    importance:
      "A reliable map reduces missed attack surface and helps prevent testing outside the written rules of engagement.",
    realWorldExample:
      "While browsing an authorized staging portal, Burp maps /login, /account, /api/orders, and JavaScript files. The tester excludes analytics hosts and marks the customer domain as in scope.",
    practicalScenario:
      "Map one PortSwigger Academy lab by browsing every supplied page. Review Target > Site map, compare discovered GET and POST endpoints, and add only the unique lab host to scope.",
    burpDemo: [
      "Browse the lab normally with Intercept off.",
      "Open Target > Site map and expand the lab host.",
      "Add the host to scope and enable the suite-wide out-of-scope display filter.",
      "Exclude logout and any state-changing endpoint from automated activity.",
      "Record endpoint, method, parameters, authentication need, and response status.",
    ],
    requestExample: [
      "GET /api/orders/101 HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Cookie: session=LAB_SESSION_VALUE",
      "Accept: application/json",
    ],
    labs: [
      "Build a site map for one Academy lab.",
      "Create in-scope and out-of-scope examples and verify filtering.",
      "Produce a five-column endpoint inventory from the observed map.",
    ],
    cheatSheet: [
      "Site map is evidence of observed attack surface, not proof of completeness.",
      "Scope should match written authorization exactly.",
      "Exclude logout, delete, payment, and other sensitive actions when appropriate.",
      "Use filters to hide images, fonts, analytics, and unrelated hosts.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "repeater",
    phase: "Phase 5",
    title: "Repeater",
    level: "Intermediate",
    description: "Repeat and carefully modify requests for manual validation.",
    coverage: ["Modify parameters", "IDOR testing", "Access control testing", "API testing"],
    theory:
      "Repeater is a manual request editor. It preserves a request so a tester can alter one detail at a time, send it repeatedly, inspect rendered or raw responses, and compare status, length, headers, and body.",
    importance:
      "Controlled repetition is central to validating access control, input handling, API behavior, and the exact conditions that produce a finding.",
    realWorldExample:
      "In an Academy access-control lab, a tester sends GET /account?id=101 to Repeater, changes only the lab-provided identifier, and checks whether the server enforces ownership.",
    practicalScenario:
      "Capture a request in HTTP history, send it to Repeater, establish a baseline, then change a single query, path, header, cookie, or JSON value. Restore the baseline between tests.",
    burpDemo: [
      "Send a safe lab request to Repeater.",
      "Rename the tab and send the unchanged baseline.",
      "Change one authorized test parameter and resend.",
      "Compare status code, response length, key headers, and returned object ownership.",
      "Save the request and response pair as report evidence.",
    ],
    requestExample: [
      "GET /api/orders/101 HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Cookie: session=LAB_USER_A_SESSION",
      "Accept: application/json",
    ],
    labs: [
      "Test an Academy IDOR lab using its supplied accounts.",
      "Change a JSON field in a local API and document server validation.",
      "Compare authenticated, unauthenticated, and lower-privilege responses in an access-control lab.",
    ],
    cheatSheet: [
      "Always capture and label a baseline.",
      "Change one variable at a time.",
      "A 200 status alone does not prove access; inspect the body and ownership.",
      "Use Inspector for structured editing and raw view for exact bytes.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "intruder",
    phase: "Phase 6",
    title: "Intruder",
    level: "Intermediate",
    description: "Automate bounded request variations in authorized labs.",
    coverage: ["Sniper", "Battering Ram", "Pitchfork", "Cluster Bomb", "Payloads", "Brute force basics"],
    theory:
      "Intruder inserts payloads into marked positions. Sniper tests positions one at a time, Battering Ram uses one payload in every position, Pitchfork advances multiple lists in parallel, and Cluster Bomb tries combinations. Payload processing and result filters help manage encoded values and response differences.",
    importance:
      "It automates small, repeatable test sets for input validation, identifier discovery, and lab credential testing while preserving each response for comparison.",
    realWorldExample:
      "A tester uses a short Academy-provided username list and password list against a deliberately vulnerable authentication lab, then sorts by response length to find the supplied lab account.",
    practicalScenario:
      "Use only the payload lists supplied by a lab. Mark one parameter, limit request rate, select the correct attack type, and stop as soon as the lab objective is met.",
    burpDemo: [
      "Send the lab request to Intruder and clear automatic payload markers.",
      "Mark only the intended parameter or parameters.",
      "Choose Sniper for one position or Pitchfork for paired test data.",
      "Load a tiny lab-provided list and set conservative resource controls.",
      "Compare status, length, redirects, and a known response phrase.",
    ],
    requestExample: [
      "POST /login HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Content-Type: application/x-www-form-urlencoded",
      "",
      "username=§carlos§&password=§LAB_PASSWORD§",
    ],
    labs: [
      "Use Sniper with five harmless values against an Academy input lab.",
      "Compare Pitchfork and Cluster Bomb request counts using two lists of three lab values.",
      "Complete an Academy brute-force lab using only its supplied credentials and limits.",
    ],
    cheatSheet: [
      "Sniper: one payload set, one position at a time.",
      "Battering Ram: same payload in all positions.",
      "Pitchfork: paired payload rows.",
      "Cluster Bomb: every payload combination.",
      "Rate-limit, minimize payloads, and stay inside explicit authorization.",
    ],
  }),
  buildModule({
    slug: "decoder",
    phase: "Phase 7",
    title: "Decoder",
    level: "Beginner",
    description: "Transform common web encodings and inspect token structure.",
    coverage: ["URL encoding", "Base64", "Hex", "JWT decoding"],
    theory:
      "Decoder converts data between plain text, URL encoding, Base64, hexadecimal, and other representations. A JWT can be split into Base64URL-encoded header, payload, and signature; decoding reveals claims but does not validate the signature.",
    importance:
      "Web traffic frequently encodes parameters, cookies, binary values, and tokens. Correct decoding prevents false assumptions about what the application actually processes.",
    realWorldExample:
      "A tester copies a lab JWT into Decoder, decodes its header and payload, identifies the alg, sub, role, iat, and exp claims, then uses JWT Editor to verify signing behavior in the authorized lab.",
    practicalScenario:
      "Encode the harmless string role=user&name=Cyber Hub as URL, Base64, and hex. Then decode a sample token from jwt.io documentation or an Academy JWT lab without treating decoded claims as trusted.",
    burpDemo: [
      "Open Decoder and paste a harmless sample value.",
      "Apply URL encoding and note reserved-character changes.",
      "Encode and decode Base64 and hexadecimal values.",
      "Split a lab JWT on periods and Base64URL-decode the first two sections.",
      "Confirm that decoding is not decryption and does not prove signature validity.",
    ],
    requestExample: [
      "GET /search?q=Cyber%20Hub HTTP/1.1",
      "Host: example.com",
      "Authorization: Bearer eyJhbGciOi...LAB_TOKEN...signature",
    ],
    labs: [
      "Build an encoding table for one harmless string.",
      "Decode a lab JWT and identify standard and application-specific claims.",
      "Find double URL encoding in an Academy traversal lab request.",
    ],
    cheatSheet: [
      "%20 is a URL-encoded space; %2F is a slash.",
      "Base64 is reversible encoding, not encryption.",
      "Hex represents bytes using 0-9 and a-f.",
      "JWT header and payload are readable; security depends on correct signature validation.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "comparer",
    phase: "Phase 8",
    title: "Comparer",
    level: "Beginner",
    description: "Diff requests and responses to isolate meaningful changes.",
    coverage: ["Compare requests", "Compare responses", "Diff analysis"],
    theory:
      "Comparer highlights byte-level or word-level differences between two values. It is useful when responses look similar but differ in tokens, permissions, error text, content length, or returned records.",
    importance:
      "Structured comparison helps separate security-relevant behavior from timestamps, CSRF tokens, request IDs, advertisements, and other dynamic noise.",
    realWorldExample:
      "A tester compares an admin endpoint response as a low-privilege lab user and as the supplied administrator, then identifies exactly which fields and controls differ.",
    practicalScenario:
      "Send two authorized responses from Repeater to Comparer. Start with word comparison, then use byte comparison for encoded or binary differences. Explain each changed region before drawing a conclusion.",
    burpDemo: [
      "Capture two baseline requests or responses.",
      "Send each item to Comparer from its context menu.",
      "Run Words comparison for readable HTTP messages.",
      "Run Bytes comparison when whitespace or encoding matters.",
      "Classify differences as dynamic noise, expected authorization, or a potential finding.",
    ],
    requestExample: [
      "HTTP/1.1 200 OK",
      "Content-Type: application/json",
      "",
      "{\"user\":\"student\",\"role\":\"user\",\"adminPanel\":false}",
    ],
    labs: [
      "Compare logged-in and logged-out responses in an Academy lab.",
      "Compare two user profiles and identify dynamic fields.",
      "Compare success and failure login responses without automating guesses.",
    ],
    cheatSheet: [
      "Words comparison suits HTML, JSON, headers, and text.",
      "Bytes comparison suits exact encoding and binary differences.",
      "Normalize timestamps and request IDs mentally before conclusions.",
      "A difference is evidence to investigate, not automatically a vulnerability.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "logger",
    phase: "Phase 9",
    title: "Logger",
    level: "Intermediate",
    description: "Record, search, and filter traffic generated across Burp tools.",
    coverage: ["Logger usage", "Capturing requests", "Filtering"],
    theory:
      "Logger records HTTP traffic from Burp tools and extensions, including the source tool, time, host, method, status, and request or response details. Filters and search make it possible to isolate a test sequence.",
    importance:
      "It helps troubleshoot why a scan, extension, macro, or Repeater workflow behaved unexpectedly and provides a chronological audit trail.",
    realWorldExample:
      "A tester filters Logger to an Academy lab host and the Repeater tool, then confirms that a JWT extension changed the Authorization header before the request left Burp.",
    practicalScenario:
      "Generate one request from Proxy, one from Repeater, and one harmless Intruder request. Filter Logger by host and tool, inspect each message, and export only non-sensitive lab evidence.",
    burpDemo: [
      "Open Logger and clear irrelevant display filters.",
      "Send traffic from Proxy and Repeater to a safe lab host.",
      "Filter by host, method, status, or Burp tool.",
      "Search for a known header such as X-Lab-Trace.",
      "Review whether extensions modified messages and redact secrets before sharing logs.",
    ],
    requestExample: [
      "GET /anything HTTP/1.1",
      "Host: httpbin.org",
      "X-Lab-Trace: cyberhub-logger-01",
      "Accept: application/json",
    ],
    labs: [
      "Create a three-request timeline using Proxy and Repeater.",
      "Filter to one host and one status code.",
      "Locate a custom lab header and explain which tool added it.",
    ],
    cheatSheet: [
      "HTTP history focuses on proxied browser traffic; Logger can show multiple Burp tools.",
      "Filter first, then search message contents.",
      "Extension-generated traffic can be investigated in Logger.",
      "Redact cookies, tokens, and personal data before exporting evidence.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "extensions",
    phase: "Phase 10",
    title: "Extensions",
    level: "Intermediate",
    description: "Extend Burp carefully through the BApp Store and trusted tooling.",
    coverage: ["BApp Store", "JWT Editor", "Autorize", "Active Scan++", "Turbo Intruder", "Collaborator Everywhere"],
    theory:
      "Extensions add analysis, automation, insertion points, editors, or reporting features to Burp. The BApp Store provides reviewed listings, but testers still need to understand permissions, maintenance status, output quality, and data handling.",
    importance:
      "Extensions can accelerate repetitive work, but they may modify traffic, produce false positives, send external interactions, consume resources, or expose assessment data if used carelessly.",
    realWorldExample:
      "In an authorized Academy JWT lab, JWT Editor displays token fields and helps generate a lab test key. Autorize can compare low-privilege behavior, while Collaborator Everywhere is suitable only when OAST is expressly allowed.",
    practicalScenario:
      "Install one extension from the BApp Store, read its documentation, review Logger traffic, use it only against an Academy lab, and uninstall or disable it when the exercise ends.",
    burpDemo: [
      "Open Extensions > BApp Store and review description, author, rating, and requirements.",
      "Install JWT Editor or another relevant lab extension.",
      "Inspect its new tabs, settings, and message-editor behavior.",
      "Run one controlled action against an Academy lab and verify output manually.",
      "Check Logger for extension-generated traffic and disable unused extensions.",
    ],
    requestExample: [
      "GET /my-account HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Authorization: Bearer LAB_JWT",
      "Cookie: session=LAB_SESSION_VALUE",
    ],
    labs: [
      "Install JWT Editor and inspect a lab token without changing it.",
      "Use Autorize only in an Academy access-control lab and manually verify one result.",
      "Review Active Scan++, Turbo Intruder, and Collaborator Everywhere safety implications without running them on public targets.",
    ],
    cheatSheet: [
      "Treat extension output as a lead requiring manual validation.",
      "Check Logger for hidden or unexpected extension traffic.",
      "Turbo Intruder can create high request volume; use strict limits in labs.",
      "OAST extensions require explicit permission for external callbacks.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "scope",
    phase: "Phase 11",
    title: "Scope",
    level: "Beginner",
    description: "Translate written authorization into precise Burp scope rules.",
    coverage: ["In Scope", "Out of Scope", "Target filtering"],
    theory:
      "Scope is a set of protocol, host, port, and path rules used by Burp tools and filters. In-scope assets are authorized for the stated activity; out-of-scope assets, third parties, and excluded functions must not be tested.",
    importance:
      "Scope control is both a technical safety mechanism and a legal requirement. Incorrect wildcards or host rules can direct testing at unrelated systems.",
    realWorldExample:
      "An assessment permits https://staging.example.test/app/* but excludes /payments and all production hosts. The tester encodes those boundaries in Burp and verifies them before using any automated feature.",
    practicalScenario:
      "Add one Academy lab hostname to scope, leave shared Academy domains and analytics out of scope, then configure HTTP history and Site map to show only in-scope traffic.",
    burpDemo: [
      "Read the lab or engagement scope before configuring Burp.",
      "Add the exact scheme, host, port, and path rule.",
      "Test the rule against allowed and excluded sample URLs.",
      "Enable out-of-scope request warnings or restrictions where available.",
      "Apply in-scope filters to Target, HTTP history, Logger, and scanning tools.",
    ],
    requestExample: [
      "GET /app/profile HTTP/1.1",
      "Host: staging.example.test",
      "Cookie: session=AUTHORIZED_TEST_SESSION",
    ],
    labs: [
      "Create exact-host, subdomain, and path-specific sample scope rules.",
      "Prove that an excluded /payments path is not selected by a lab rule.",
      "Filter a mixed HTTP history to one Academy lab host.",
    ],
    cheatSheet: [
      "Written rules of engagement are the source of truth.",
      "Match scheme, host, port, and path deliberately.",
      "A broad wildcard can include unrelated systems.",
      "Scope filters reduce noise but do not replace tester judgment.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "http-history",
    phase: "Phase 12",
    title: "HTTP History",
    level: "Beginner",
    description: "Review proxy traffic, filter noise, and discover application endpoints.",
    coverage: ["Request history", "Filtering", "Finding endpoints"],
    theory:
      "HTTP history records messages that pass through Burp Proxy even when interception is off. Each row provides host, method, URL, status, length, MIME type, extension, title, TLS, and notes, with full request and response panes.",
    importance:
      "History becomes a searchable record of the user's application journey and often reveals APIs, redirects, hidden form actions, background requests, and authentication transitions.",
    realWorldExample:
      "Browsing a local Juice Shop instance reveals /rest/products/search, /api/Users, and image resources. Filtering out static content leaves the security-relevant JSON endpoints.",
    practicalScenario:
      "Browse an Academy lab with Intercept off, filter to in-scope traffic, hide images and fonts, identify all POST and JSON requests, and send one candidate endpoint to Repeater.",
    burpDemo: [
      "Clear old lab traffic or create a clean project.",
      "Browse one complete user workflow with Intercept off.",
      "Filter by in-scope, method, status, MIME type, extension, or search term.",
      "Add notes and highlights to security-relevant requests.",
      "Send selected requests to Repeater or Intruder for bounded follow-up.",
    ],
    requestExample: [
      "GET /rest/products/search?q=apple HTTP/1.1",
      "Host: 127.0.0.1:3000",
      "Accept: application/json",
      "Referer: http://127.0.0.1:3000/",
    ],
    labs: [
      "Capture a login-to-logout workflow in a lab and mark each state transition.",
      "Find every JSON endpoint and record its method and parameters.",
      "Create filters that hide static assets without hiding API responses.",
    ],
    cheatSheet: [
      "Traffic is recorded while Intercept is off.",
      "Filter by scope, method, status, MIME type, extension, and search text.",
      "Use notes and highlights to preserve analyst context.",
      "HTTP history is not the same as Logger or WebSocket history.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "websocket-history",
    phase: "Phase 13",
    title: "WebSocket History",
    level: "Intermediate",
    description: "Inspect and test bidirectional WebSocket messages safely.",
    coverage: ["WebSocket messages", "WebSocket testing basics"],
    theory:
      "A WebSocket begins with an HTTP Upgrade handshake and then carries bidirectional messages over a persistent connection. Burp records client-to-server and server-to-client messages, supports interception, and can send messages to Repeater where supported.",
    importance:
      "WebSocket applications may enforce authentication, authorization, origin, and input validation differently from ordinary HTTP endpoints.",
    realWorldExample:
      "In an Academy WebSocket lab, a chat page upgrades to a socket and sends JSON messages. A tester verifies whether the server validates message content and session ownership.",
    practicalScenario:
      "Open an Academy WebSocket lab, identify the 101 Switching Protocols handshake in HTTP history, send a supplied chat message, then inspect both directions in WebSocket history.",
    burpDemo: [
      "Find the HTTP Upgrade request and 101 response.",
      "Open Proxy > WebSockets history and filter to the lab host.",
      "Identify client-to-server and server-to-client message directions.",
      "Intercept one harmless lab message, change a display string, and forward it.",
      "Check whether reconnecting, logging out, or changing sessions affects authorization.",
    ],
    requestExample: [
      "GET /chat HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Upgrade: websocket",
      "Connection: Upgrade",
      "Sec-WebSocket-Version: 13",
      "Sec-WebSocket-Key: LAB_GENERATED_KEY",
    ],
    labs: [
      "Map an Academy WebSocket handshake and message flow.",
      "Modify one harmless chat message and compare the server response.",
      "Test session termination behavior using only lab-provided accounts.",
    ],
    cheatSheet: [
      "The opening handshake uses HTTP; later frames are WebSocket messages.",
      "101 Switching Protocols confirms the upgrade.",
      "Test authentication, authorization, origin handling, and input validation.",
      "Record message direction, opcode, length, and content.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "session-handling",
    phase: "Phase 14",
    title: "Session Handling",
    level: "Advanced",
    description: "Manage cookies and authentication state in repeatable test workflows.",
    coverage: ["Cookies", "Session handling rules", "Authentication testing"],
    theory:
      "Burp's cookie jar stores cookies observed in traffic. Session handling rules can add, update, or replace session material and run macros before selected tools send requests. Rules have scope and tool conditions that must be tightly controlled.",
    importance:
      "Long tests fail when sessions expire, CSRF tokens rotate, or tools send stale credentials. Reliable session handling keeps authorized workflows consistent and exposes session invalidation flaws.",
    realWorldExample:
      "An authenticated Academy lab rotates a CSRF token on each form load. A macro fetches the form and a session rule updates the token before Repeater or Scanner sends the next lab request.",
    practicalScenario:
      "Use a lab account, inspect Set-Cookie attributes, watch the cookie jar update, log out, and verify whether the old cookie remains usable. Configure automation only inside the single lab host.",
    burpDemo: [
      "Capture login and identify Set-Cookie, CSRF token, and redirects.",
      "Open project settings and inspect the cookie jar.",
      "Create a narrow session handling rule for one lab host and one Burp tool.",
      "Test the rule manually and inspect Logger for each action.",
      "Verify logout invalidation and remove the rule when the exercise ends.",
    ],
    requestExample: [
      "GET /my-account HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Cookie: session=LAB_SESSION_VALUE",
      "X-CSRF-Token: LAB_ROTATING_TOKEN",
    ],
    labs: [
      "Record cookie flags and lifecycle in an Academy authentication lab.",
      "Verify session behavior before and after logout.",
      "Create a narrow lab-only rule that updates one harmless cookie value.",
    ],
    cheatSheet: [
      "Cookie jar stores observed cookies; rules decide how tools use them.",
      "Limit every rule by URL scope and Burp tool.",
      "Session handling can update cookies and invoke macros.",
      "Validate logout, timeout, rotation, fixation, and parallel-session behavior.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "macros",
    phase: "Phase 15",
    title: "Macros",
    level: "Advanced",
    description: "Automate prerequisite requests, login refresh, and CSRF workflows.",
    coverage: ["Macros", "Session automation", "CSRF workflows"],
    theory:
      "A macro replays one or more recorded requests before another Burp action. Burp can extract a token or cookie from a macro response and place it into the current request through a session handling rule.",
    importance:
      "Macros make stateful testing repeatable when forms require fresh CSRF tokens, sessions expire, or a workflow must visit prerequisite pages in order.",
    realWorldExample:
      "Before each authorized test request, a macro loads /login, extracts a hidden CSRF field, submits supplied lab credentials, and updates the session cookie used by Repeater.",
    practicalScenario:
      "Record an Academy login sequence, configure parameter handling for its CSRF value, connect the macro to a rule scoped only to Repeater and the lab host, then verify behavior in Logger.",
    burpDemo: [
      "Capture the complete prerequisite sequence in HTTP history.",
      "Create a macro and select requests in the correct order.",
      "Configure extraction of a fresh CSRF token or session cookie.",
      "Attach the macro to a narrowly scoped session handling rule.",
      "Test the macro, inspect each response, and confirm failure is visible rather than silently ignored.",
    ],
    requestExample: [
      "POST /login HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Content-Type: application/x-www-form-urlencoded",
      "",
      "csrf=LAB_EXTRACTED_TOKEN&username=wiener&password=peter",
    ],
    labs: [
      "Record and replay a two-step form workflow in an Academy lab.",
      "Extract a rotating CSRF token and confirm that a stale token fails.",
      "Use Logger to troubleshoot a deliberately misordered macro, then fix it.",
    ],
    cheatSheet: [
      "Macro: recorded prerequisite requests.",
      "Session rule: decides when the macro runs and how results update traffic.",
      "Record redirects and token-producing requests in the correct order.",
      "Test failure paths and keep scope narrow.",
      safeTargets,
    ],
  }),
  buildModule({
    slug: "collaborator",
    phase: "Phase 16",
    title: "Burp Collaborator",
    level: "Advanced",
    description: "Understand OAST for SSRF and other blind vulnerability classes.",
    coverage: ["OAST", "SSRF", "Blind vulnerabilities", "DNS interactions"],
    theory:
      "Out-of-band application security testing uses a unique Collaborator domain to detect server-side DNS, HTTP, SMTP, or other interactions that are not visible in the application's immediate response. Each payload is correlated with polled interactions.",
    importance:
      "Some SSRF, command injection, XXE, and other server-side flaws produce no useful response. OAST can supply evidence that a backend attempted an external interaction.",
    realWorldExample:
      "In a PortSwigger blind SSRF lab, a stock-check function receives a unique Collaborator URL. A DNS or HTTP interaction proves that the lab server resolved or contacted the supplied domain.",
    practicalScenario:
      "Use only a Collaborator-enabled Academy lab or an engagement where external callbacks are explicitly permitted. Generate a unique payload, place it in the single intended lab parameter, poll, and correlate interaction time and protocol.",
    burpDemo: [
      "Open Burp Collaborator client and copy a unique payload.",
      "Insert it into the authorized Academy lab parameter.",
      "Send one request and poll for interactions.",
      "Inspect DNS and HTTP details, correlation ID, timestamp, and source metadata.",
      "Regenerate payloads per test and avoid embedding customer secrets in callback paths.",
    ],
    requestExample: [
      "POST /product/stock HTTP/1.1",
      "Host: LAB-ID.web-security-academy.net",
      "Content-Type: application/x-www-form-urlencoded",
      "",
      "stockApi=http://UNIQUE-ID.oastify.com/stock-check",
    ],
    labs: [
      "Complete a PortSwigger Academy blind SSRF Collaborator lab.",
      "Differentiate DNS-only and HTTP interactions in the lab evidence.",
      "Write a finding note that distinguishes interaction proof from impact proof.",
    ],
    cheatSheet: [
      "OAST detects interactions outside the normal response channel.",
      "Unique payloads correlate one test with one interaction.",
      "DNS proves resolution; HTTP provides richer request evidence.",
      "External callbacks require explicit authorization and careful data handling.",
      safeTargets,
    ],
  }),
];

export const burpModuleMap = Object.fromEntries(
  burpModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, BurpModule>;

const interviewConcepts = burpModules.flatMap((moduleItem) =>
  moduleItem.coverage.map((concept) => ({
    concept,
    moduleTitle: moduleItem.title,
    explanation: moduleItem.theory,
    importance: moduleItem.importance,
  })),
);

const interviewPrompts = [
  {
    prefix: "What is",
    answer: (item: (typeof interviewConcepts)[number]) =>
      `${item.concept} belongs to the ${item.moduleTitle} workflow. ${item.explanation}`,
  },
  {
    prefix: "Why is it important to understand",
    answer: (item: (typeof interviewConcepts)[number]) => item.importance,
  },
];

export const burpInterviewQuestions: QuestionAnswer[] = interviewConcepts
  .flatMap((item) =>
    interviewPrompts.map((prompt) => ({
      question: `${prompt.prefix} ${item.concept}?`,
      answer: prompt.answer(item),
    })),
  )
  .slice(0, 110);

export type BurpLab = {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  objective: string;
  target: string;
  workflow: string[];
  evidence: string;
};

export const burpLabs: BurpLab[] = [
  ["Capture login request", "Beginner", "Identify the complete authentication request.", "PortSwigger Academy authentication lab", ["Open the lab in Burp Browser.", "Turn Intercept on before submitting supplied credentials.", "Label method, path, headers, cookies, body, and CSRF value."], "Annotated request and response with secrets redacted."],
  ["Modify parameters", "Beginner", "Observe server-side handling when one safe value changes.", "httpbin.org/anything or an Academy lab", ["Capture a baseline request.", "Send it to Repeater.", "Change one harmless query or body value and compare responses."], "Baseline and modified response comparison."],
  ["Cookie manipulation", "Intermediate", "Understand cookie trust and session behavior.", "Academy authentication lab", ["Record Set-Cookie attributes.", "Change only the supplied lab cookie in Repeater.", "Test logout invalidation and restore the baseline."], "Cookie lifecycle table and response evidence."],
  ["IDOR testing", "Intermediate", "Validate object-level authorization using lab accounts.", "Academy access-control lab", ["Capture user A object request.", "Change only the lab object identifier while keeping user A's session.", "Confirm whether user B data is exposed and stop after proof."], "Two redacted requests showing ownership and authorization result."],
  ["Access control testing", "Intermediate", "Compare unauthenticated, user, and administrator behavior.", "Academy access-control lab", ["Capture the same endpoint in each supplied role.", "Replay controlled variants in Repeater.", "Compare status, body, and server-side action."], "Role-versus-action matrix."],
  ["JWT testing", "Intermediate", "Inspect claims and validate server-side signature enforcement.", "Academy JWT lab", ["Decode the lab token.", "Record alg, kid, sub, role, iat, and exp.", "Follow only the lab's intended JWT test and verify the result manually."], "Original and lab-modified token structure with response evidence."],
  ["File upload testing", "Intermediate", "Test content, extension, storage, and retrieval controls safely.", "Academy file-upload lab", ["Upload the harmless lab file first.", "Inspect multipart boundaries, filename, and content type.", "Follow the lab objective without uploading destructive content elsewhere."], "Upload request, storage path, and validation response."],
  ["CORS testing", "Intermediate", "Check whether cross-origin trust is overly broad.", "Academy CORS lab", ["Add a lab Origin header in Repeater.", "Test a supplied trusted and untrusted origin.", "Inspect ACAO and credential headers and complete the lab proof."], "Origin test matrix with response headers."],
  ["API testing", "Intermediate", "Map and test an authorized JSON API workflow.", "Local OWASP Juice Shop", ["Filter HTTP history to JSON traffic.", "Inventory endpoints, methods, IDs, and auth headers.", "Test one authorization or validation control with a local account."], "API endpoint table and one validated control result."],
  ["SSRF testing", "Advanced", "Detect a controlled server-side request.", "Academy SSRF or blind SSRF lab", ["Identify the lab URL parameter.", "Use the lab's internal target or a unique Collaborator payload.", "Record immediate or OAST evidence and stop after proof."], "Request plus internal response or correlated interaction."],
  ["Brute force lab", "Intermediate", "Understand bounded credential testing and response analysis.", "Academy brute-force lab", ["Use only the lists supplied by the lab.", "Configure Intruder positions and conservative resource settings.", "Sort results and stop once the lab objective is reached."], "Intruder setup and one distinguishing response."],
  ["Hidden endpoint discovery", "Intermediate", "Find application routes from observed content.", "Academy information-disclosure lab or local Juice Shop", ["Review site map, JavaScript, and HTTP history.", "Search for route-like strings and API prefixes.", "Request only discovered paths allowed by the lab."], "Endpoint inventory with discovery source."],
  ["WebSocket testing", "Advanced", "Inspect authorization and validation on socket messages.", "Academy WebSocket lab", ["Capture the HTTP Upgrade handshake.", "Record both message directions.", "Modify one lab message and compare the server result."], "Handshake, message pair, and authorization conclusion."],
].map(([title, level, objective, target, workflow, evidence]) => ({
  title: title as string,
  level: level as BurpLab["level"],
  objective: objective as string,
  target: target as string,
  workflow: workflow as string[],
  evidence: evidence as string,
}));
