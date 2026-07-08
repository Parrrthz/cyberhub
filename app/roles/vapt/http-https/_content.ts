export type HttpTopic = {
  title: string;
  simpleExplanation: string;
  importance: string;
  realWorldExample: string;
  practicalScenario: string;
  devToolsDemo: string[];
  burpRelevance: string;
  vaptRelevance: string;
  socRelevance: string;
  commands: string[];
  practicalLab: string[];
  interviewQuestions: { question: string; answer: string }[];
  cheatSheet: string[];
  summary: string;
};

export type HttpModule = {
  slug: string;
  phase: string;
  title: string;
  dashboardTitle: string;
  icon: string;
  level: string;
  description: string;
  topics: HttpTopic[];
};

const baseCommands = [
  "curl -I https://example.com",
  "curl -v https://example.com",
  "curl -X GET https://example.com",
];

const topic = (
  title: string,
  simpleExplanation: string,
  importance: string,
  realWorldExample: string,
  practicalScenario: string,
  commands: string[] = baseCommands,
): HttpTopic => ({
  title,
  simpleExplanation,
  importance,
  realWorldExample,
  practicalScenario,
  devToolsDemo: [
    "Open DevTools with F12 or Ctrl+Shift+I.",
    "Go to the Network tab and enable Preserve log if testing login or redirects.",
    "Reload the page, click a request, and inspect Headers, Cookies, Payload, Preview, Response, and Timing.",
    "Write down the request method, URL, status code, request headers, response headers, and any security observation.",
  ],
  burpRelevance:
    "Burp Proxy lets testers capture, inspect, replay, and modify this traffic in an authorized lab. It is useful for seeing what the browser sends and whether the server validates changes safely.",
  vaptRelevance:
    "This is core VAPT knowledge because most web vulnerabilities appear as unsafe requests, weak headers, insecure cookies, broken authorization, bad caching, or TLS mistakes.",
  socRelevance:
    "SOC analysts use this knowledge to interpret web logs, proxy alerts, WAF events, suspicious status codes, authentication failures, token misuse, and certificate issues.",
  commands,
  practicalLab: [
    "Use a safe public site, your own local app, or an authorized lab.",
    "Capture the browser request in DevTools Network tab.",
    "Repeat the same request with curl where safe.",
    "Write one VAPT note and one SOC investigation note from the evidence.",
  ],
  interviewQuestions: [
    {
      question: `What is ${title}?`,
      answer: simpleExplanation,
    },
    {
      question: `Why does ${title} matter in web security testing?`,
      answer: importance,
    },
  ],
  cheatSheet: [
    title,
    "Inspect request and response in DevTools Network tab.",
    "Check headers, cookies, payload, status code, and response body.",
    "Use curl for repeatable command-line verification.",
    "Use Burp only on authorized targets.",
  ],
  summary: `${title} should be learned through browser evidence, curl output, and authorized proxy testing so the concept becomes practical for VAPT and SOC work.`,
});

export const httpModules: HttpModule[] = [
  {
    slug: "http-basics",
    phase: "Phase 1",
    title: "HTTP Basics",
    dashboardTitle: "HTTP Basics",
    icon: "🌐",
    level: "Beginner",
    description:
      "Learn HTTP, stateless communication, request-response flow, and version basics.",
    topics: [
      topic("What is HTTP?", "HTTP is the application-layer protocol browsers and servers use to exchange web requests and responses.", "It is the foundation for web testing because forms, APIs, pages, cookies, and headers all travel through HTTP.", "A browser sends an HTTP request to load a login page and receives HTML, CSS, JavaScript, and images.", "Capture the first document request in DevTools and identify method, path, status, and headers."),
      topic("Client-server communication", "HTTP uses a client-server model where a browser or tool sends requests and a server returns responses.", "It helps testers separate what the browser controls from what the server must enforce.", "A mobile app calls an API server to fetch profile data.", "Compare browser requests with curl requests to see what is client-supplied."),
      topic("Stateless protocol", "HTTP is stateless, meaning each request is independent unless state is added with cookies, tokens, or sessions.", "Understanding statelessness explains why cookies, sessions, and tokens exist.", "A site uses a session cookie so the server recognizes the same logged-in user.", "Remove a lab cookie and reload to observe session behavior."),
      topic("Request-response model", "The request-response model is the cycle of sending a request and receiving a response with status, headers, and body.", "Most vulnerabilities are tested by changing request parts and observing response changes.", "Submitting a search form sends a request and receives filtered results.", "Inspect a search request and identify query parameters and response status."),
      topic("HTTP versions basics", "HTTP versions include HTTP/1.1, HTTP/2, and HTTP/3 with different performance and transport behavior.", "Version differences affect multiplexing, headers, proxy behavior, and debugging.", "Modern browsers often use HTTP/2 or HTTP/3 for large websites.", "Check the Protocol column in DevTools Network tab."),
    ],
  },
  {
    slug: "https-basics",
    phase: "Phase 2",
    title: "HTTPS Basics",
    dashboardTitle: "HTTPS Basics",
    icon: "🔒",
    level: "Beginner",
    description:
      "Understand HTTPS, encryption, integrity, authentication, and why HTTPS matters.",
    topics: [
      topic("What is HTTPS?", "HTTPS is HTTP protected by TLS encryption and certificate validation.", "It protects users from passive sniffing and many tampering attacks.", "A banking site uses HTTPS so credentials are encrypted in transit.", "Open the Security tab and inspect the connection details.", ["curl -v https://example.com", "openssl s_client -connect example.com:443"]),
      topic("HTTP vs HTTPS", "HTTP sends data without TLS while HTTPS encrypts and authenticates the connection.", "Login, cookies, and tokens must not travel over plain HTTP.", "A browser marks plain HTTP forms as not secure.", "Compare http:// and https:// behavior on a safe test site."),
      topic("Encryption", "Encryption protects data confidentiality while it travels between client and server.", "It reduces exposure of credentials, cookies, tokens, and private content.", "A password in an HTTPS login request is encrypted on the network path.", "Use DevTools to see the request but remember network observers see encrypted TLS records."),
      topic("Integrity", "Integrity means traffic cannot be modified unnoticed during transit.", "It prevents attackers from injecting or changing content on the wire.", "TLS helps prevent a script from being silently replaced during transport.", "Review certificate and protocol details in browser Security panel."),
      topic("Authentication", "TLS certificate validation helps the browser confirm the server identity.", "It reduces phishing and machine-in-the-middle risk when users heed certificate warnings.", "A valid certificate proves the site controls the domain name.", "Inspect certificate subject, issuer, and validity dates."),
      topic("Why HTTPS matters in security testing", "HTTPS affects proxy setup, certificate trust, mixed content, secure cookies, HSTS, and evidence collection.", "VAPT testers must know how to inspect encrypted traffic legally using browser DevTools or authorized Burp proxy certificates.", "Burp can intercept HTTPS in a lab after installing its CA certificate.", "Capture an authorized HTTPS request in Burp and compare it with DevTools."),
    ],
  },
  {
    slug: "url-structure",
    phase: "Phase 3",
    title: "URL Structure",
    dashboardTitle: "URL Structure",
    icon: "🔗",
    level: "Core",
    description:
      "Break down scheme, domain, subdomain, path, query string, fragment, parameters, and encoding.",
    topics: [
      topic("Scheme", "The scheme tells the browser which protocol to use, such as http or https.", "Scheme controls transport security and browser behavior.", "https://example.com uses HTTPS over TLS.", "Inspect request URL and note the scheme."),
      topic("Domain", "The domain is the human-readable site name resolved by DNS.", "Domains define trust boundaries, certificate scope, and cookie behavior.", "example.com is a domain.", "Compare cookie Domain attributes with the request domain."),
      topic("Subdomain", "A subdomain is a child name under a domain, such as api.example.com.", "Subdomains often host separate apps and may have different security posture.", "login.example.com and api.example.com may share or isolate cookies.", "Inspect requests to multiple subdomains on a real site."),
      topic("Path", "The path identifies a resource or endpoint on the server.", "Path manipulation can reveal routing, access control, and API behavior.", "/api/users/123 is a path.", "Change only safe lab paths and compare 200, 403, and 404 responses."),
      topic("Query string", "The query string carries key-value parameters after a question mark.", "Queries often influence search, filters, redirects, and IDs.", "/search?q=test sends q as a parameter.", "Inspect query parameters in DevTools Headers tab."),
      topic("Fragment", "The fragment after # is handled by the browser and usually not sent to the server.", "Fragments matter in client-side routing and token leakage analysis.", "/docs#install scrolls to an install section.", "Confirm in DevTools that fragments are not in the HTTP request path."),
      topic("Parameters", "Parameters are client-supplied values in URLs, forms, headers, cookies, or JSON bodies.", "They are common injection and access control testing points.", "id=101 may select a user or order.", "Identify all parameters in a captured request."),
      topic("URL encoding", "URL encoding represents unsafe characters using percent encoding.", "Encoding affects filters, routing, payloads, and interpretation by servers.", "A space becomes %20 or + depending on context.", "Encode and decode safe sample values in a lab.", ["curl \"https://example.com/search?q=test%20value\""]),
    ],
  },
  {
    slug: "http-methods",
    phase: "Phase 4",
    title: "HTTP Methods",
    dashboardTitle: "HTTP Methods",
    icon: "📨",
    level: "Core",
    description:
      "Learn methods and method misuse during security testing.",
    topics: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE", "Method misuse in security testing"].map((name) =>
      topic(
        name,
        `${name} is an HTTP method or method-related testing concept used to describe the intended action for a request.`,
        `${name} matters because servers must enforce authorization and validation regardless of the method clients choose.`,
        `A real API may use ${name} for reading, creating, updating, deleting, probing, or debugging resources.`,
        `Capture a request, change only safe method behavior in an authorized lab, and observe status codes such as 200, 403, 405, or 501.`,
        ["curl -X GET https://example.com", "curl -X POST https://example.com/login", "curl -X OPTIONS https://example.com"],
      ),
    ),
  },
  {
    slug: "requests-responses",
    phase: "Phase 5",
    title: "Requests & Responses",
    dashboardTitle: "Requests & Responses",
    icon: "📥",
    level: "Core",
    description:
      "Understand request lines, headers, bodies, response status lines, headers, and bodies.",
    topics: ["Request line", "Headers", "Body", "Response status line", "Response headers", "Response body"].map((name) =>
      topic(
        name,
        `${name} is a structural part of HTTP traffic that tells the server or client what is being requested or returned.`,
        `${name} helps testers locate parameters, authentication material, content type, caching behavior, and evidence.`,
        `A login POST request contains a path, headers, and a body, then receives status, headers, and a response body.`,
        `Open DevTools Network, click a request, and inspect where ${name.toLowerCase()} appears.`,
      ),
    ),
  },
  {
    slug: "headers",
    phase: "Phase 6",
    title: "Headers",
    dashboardTitle: "Headers",
    icon: "🧾",
    level: "Core",
    description:
      "Inspect request headers, response headers, CORS headers, proxy headers, and security headers.",
    topics: ["Host", "User-Agent", "Cookie", "Authorization", "Content-Type", "Accept", "Origin", "Referer", "X-Forwarded-For", "Security headers"].map((name) =>
      topic(
        name,
        `${name} is an HTTP header or header group that carries metadata about the request, response, identity, content, origin, proxy path, or browser security policy.`,
        `${name} matters because headers often control routing, authentication, content parsing, CORS, caching, and browser protections.`,
        `A real request may include ${name} while loading an API, logging in, or passing through a proxy.`,
        `Inspect ${name} in DevTools Headers tab and compare it with a curl request.`,
        ["curl -I https://example.com", "curl -H \"Authorization: Bearer token_here\" https://example.com/api/user"],
      ),
    ),
  },
  {
    slug: "status-codes",
    phase: "Phase 7",
    title: "Status Codes",
    dashboardTitle: "Status Codes",
    icon: "🔢",
    level: "Core",
    description:
      "Understand response classes and common status codes used during testing.",
    topics: ["1xx", "2xx", "3xx", "4xx", "5xx", "200", "201", "204", "301", "302", "304", "400", "401", "403", "404", "405", "429", "500", "502", "503"].map((name) =>
      topic(
        name,
        `${name} is an HTTP status code or status-code family that communicates the result of a request.`,
        `${name} helps testers and analysts understand success, redirects, client errors, authentication failures, authorization failures, rate limits, and server problems.`,
        `A login endpoint may return 200 for success, 401 for invalid credentials, 403 for blocked access, or 429 for rate limiting.`,
        `Sort DevTools Network requests by Status and explain each code during a real workflow.`,
      ),
    ),
  },
  {
    slug: "cookies",
    phase: "Phase 8",
    title: "Cookies",
    dashboardTitle: "Cookies",
    icon: "🍪",
    level: "Security",
    description:
      "Learn cookie basics, session cookies, persistent cookies, flags, SameSite, and cookie risks.",
    topics: ["Cookie basics", "Session cookies", "Persistent cookies", "Secure flag", "HttpOnly flag", "SameSite", "Cookie security issues"].map((name) =>
      topic(
        name,
        `${name} describes how browsers store and send cookie state to matching sites.`,
        `${name} matters because cookies often carry session IDs and security flags that protect accounts.`,
        `A logged-in website sends Set-Cookie and the browser later sends Cookie on matching requests.`,
        `Open Application > Cookies and inspect name, value, domain, path, expiry, Secure, HttpOnly, and SameSite.`,
      ),
    ),
  },
  {
    slug: "sessions",
    phase: "Phase 9",
    title: "Sessions",
    dashboardTitle: "Sessions",
    icon: "🧠",
    level: "Security",
    description:
      "Understand session IDs, server-side state, fixation, hijacking basics, and logout behavior.",
    topics: ["Session ID", "Server-side session", "Session fixation basics", "Session hijacking basics", "Logout behavior"].map((name) =>
      topic(
        name,
        `${name} is part of how web apps maintain authenticated state across stateless HTTP requests.`,
        `${name} matters because session mistakes can cause account takeover, stale access, or weak logout behavior.`,
        `After login, a server links a browser cookie to a server-side session record.`,
        `Capture login and logout flows, then check whether cookies and server responses change correctly.`,
      ),
    ),
  },
  {
    slug: "authentication-headers",
    phase: "Phase 10",
    title: "Authentication Headers",
    dashboardTitle: "Authentication Headers",
    icon: "🔑",
    level: "Security",
    description:
      "Learn Basic Auth, Bearer tokens, JWTs, and API keys in headers.",
    topics: ["Basic Auth", "Bearer Token", "JWT", "API Keys"].map((name) =>
      topic(
        name,
        `${name} is an authentication mechanism commonly carried in HTTP headers.`,
        `${name} matters because leaked, weak, expired, or poorly validated credentials can expose accounts and APIs.`,
        `An API request may send Authorization: Bearer token_here.`,
        `Inspect Authorization headers in DevTools or Burp using only authorized lab tokens.`,
        ["curl -H \"Authorization: Bearer token_here\" https://example.com/api/user"],
      ),
    ),
  },
  {
    slug: "authorization-headers",
    phase: "Phase 11",
    title: "Authorization Headers",
    dashboardTitle: "Authorization Headers",
    icon: "🛡️",
    level: "Security",
    description:
      "Separate authentication from authorization and connect headers to access control and IDOR testing.",
    topics: ["Authorization vs Authentication", "Access control", "Role-based access", "IDOR relevance"].map((name) =>
      topic(
        name,
        `${name} explains how identity, tokens, roles, and resource permissions affect HTTP access decisions.`,
        `${name} matters because authenticated users must still be blocked from unauthorized resources.`,
        `A user token may be valid but still forbidden from viewing another user's invoice.`,
        `Compare requests from two lab users and verify whether the server enforces access control.`,
      ),
    ),
  },
  {
    slug: "content-types",
    phase: "Phase 12",
    title: "Content Types",
    dashboardTitle: "Content Types",
    icon: "📦",
    level: "Core",
    description:
      "Understand JSON, form encoding, multipart uploads, HTML, plain text, XML, and content-type misuse.",
    topics: ["application/json", "application/x-www-form-urlencoded", "multipart/form-data", "text/html", "text/plain", "XML", "Content-Type misuse"].map((name) =>
      topic(
        name,
        `${name} describes how request or response bodies should be interpreted.`,
        `${name} matters because parsers, validation, uploads, APIs, and security filters behave differently by content type.`,
        `A JSON API expects Content-Type: application/json while a login form may use form-urlencoded.`,
        `Inspect Content-Type and Accept headers in DevTools and repeat a safe request with curl.`,
        ["curl -H \"Content-Type: application/json\" -d \"{\\\"email\\\":\\\"test@example.com\\\"}\" https://example.com/login"],
      ),
    ),
  },
  {
    slug: "encoding",
    phase: "Phase 13",
    title: "Encoding",
    dashboardTitle: "Encoding",
    icon: "🔁",
    level: "Core",
    description:
      "Learn URL encoding, Base64, HTML encoding, JSON escaping, and security relevance.",
    topics: ["URL encoding", "Base64", "HTML encoding", "JSON escaping", "Security relevance"].map((name) =>
      topic(
        name,
        `${name} is a way to represent data safely or compactly in URLs, headers, HTML, JSON, or tokens.`,
        `${name} matters because encoding changes how input is parsed, displayed, filtered, logged, and tested.`,
        `A space may become %20 in a URL, while quotes in JSON must be escaped.`,
        `Inspect encoded parameters in DevTools and decode only harmless lab examples.`,
      ),
    ),
  },
  {
    slug: "caching",
    phase: "Phase 14",
    title: "Caching",
    dashboardTitle: "Caching",
    icon: "⚡",
    level: "Core",
    description:
      "Understand cache headers and sensitive data caching risk.",
    topics: ["Cache-Control", "Pragma", "Expires", "ETag", "Sensitive data caching risk"].map((name) =>
      topic(
        name,
        `${name} is related to browser, proxy, or CDN caching behavior.`,
        `${name} matters because sensitive data should not be stored or reused in unsafe caches.`,
        `A profile page should usually avoid caching private account data in shared caches.`,
        `Inspect response headers and reload behavior in DevTools Network tab.`,
      ),
    ),
  },
  {
    slug: "tls-ssl",
    phase: "Phase 15",
    title: "TLS & SSL",
    dashboardTitle: "TLS & SSL",
    icon: "🔐",
    level: "Security",
    description:
      "Learn TLS handshake, certificates, keys, cipher suites, validation, and downgrade basics.",
    topics: ["TLS handshake", "Certificates", "Public/private keys", "Cipher suites", "Certificate validation", "HTTPS downgrade basics"].map((name) =>
      topic(
        name,
        `${name} is part of how HTTPS protects HTTP traffic with TLS.`,
        `${name} matters because weak TLS, invalid certificates, or downgrade paths can expose users to interception or trust failures.`,
        `A browser performs TLS negotiation before sending an HTTPS request.`,
        `Use the browser Security tab and openssl s_client to inspect TLS details.`,
        ["openssl s_client -connect example.com:443", "curl -v https://example.com"],
      ),
    ),
  },
  {
    slug: "certificates",
    phase: "Phase 16",
    title: "Certificates",
    dashboardTitle: "Certificates",
    icon: "📜",
    level: "Security",
    description:
      "Understand CA trust, self-signed certificates, chains, expiry, and certificate errors.",
    topics: ["CA", "Self-signed certificate", "Certificate chain", "Expired certificate", "Common certificate errors"].map((name) =>
      topic(
        name,
        `${name} is a certificate concept that affects browser trust and HTTPS validation.`,
        `${name} matters because certificate problems can break trust, hide interception, or cause users to ignore warnings.`,
        `A trusted CA signs a certificate that browsers can validate for a domain.`,
        `Inspect certificate issuer, subject, SAN, validity period, and chain in the browser.`,
        ["openssl s_client -connect example.com:443"],
      ),
    ),
  },
  {
    slug: "http2-http3",
    phase: "Phase 17",
    title: "HTTP/2 & HTTP/3",
    dashboardTitle: "HTTP/2 & HTTP/3",
    icon: "🚀",
    level: "Advanced",
    description:
      "Understand multiplexing, QUIC basics, and security relevance.",
    topics: ["Basic difference", "Multiplexing", "QUIC basics", "Security relevance"].map((name) =>
      topic(
        name,
        `${name} explains how modern HTTP versions improve performance and change transport behavior.`,
        `${name} matters for debugging, proxy testing, WAF behavior, and understanding modern browser traffic.`,
        `A browser may load many resources over one HTTP/2 connection or use HTTP/3 over QUIC.`,
        `Enable Protocol column in DevTools Network and compare HTTP/1.1, h2, and h3 where available.`,
      ),
    ),
  },
  {
    slug: "websockets",
    phase: "Phase 18",
    title: "WebSockets",
    dashboardTitle: "WebSockets",
    icon: "🔌",
    level: "Advanced",
    description:
      "Learn WebSockets, HTTP upgrade, real-time apps, security basics, and Burp testing relevance.",
    topics: ["What are WebSockets?", "HTTP upgrade", "Real-time apps", "WebSocket security basics", "Burp testing relevance"].map((name) =>
      topic(
        name,
        `${name} is part of persistent browser-server communication for real-time web features.`,
        `${name} matters because WebSockets can carry authentication, authorization, chat, trading, notifications, and live application actions.`,
        `A chat app uses a WebSocket connection after an HTTP upgrade request.`,
        `Inspect WS requests in DevTools Network tab and view message frames in an authorized lab.`,
      ),
    ),
  },
  {
    slug: "interview-questions",
    phase: "Phase 19",
    title: "HTTP & HTTPS Interview Questions",
    dashboardTitle: "Interview Questions",
    icon: "❓",
    level: "Revision",
    description:
      "100+ HTTP and HTTPS interview questions with short practical answers.",
    topics: [],
  },
  {
    slug: "labs",
    phase: "Phase 20",
    title: "HTTP & HTTPS Labs",
    dashboardTitle: "Labs",
    icon: "🧪",
    level: "Practice",
    description:
      "Hands-on DevTools, curl, headers, cookies, TLS, Burp Proxy, API, and content-type labs.",
    topics: [],
  },
];

export const httpModuleMap = Object.fromEntries(
  httpModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, HttpModule>;

const questionTopics = [
  "HTTP",
  "HTTPS",
  "client-server communication",
  "stateless protocol",
  "request-response model",
  "HTTP versions",
  "URL scheme",
  "domain",
  "subdomain",
  "path",
  "query string",
  "fragment",
  "parameters",
  "URL encoding",
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "OPTIONS",
  "HEAD",
  "TRACE",
  "method misuse",
  "request line",
  "request headers",
  "request body",
  "response status line",
  "response headers",
  "response body",
  "Host header",
  "User-Agent",
  "Cookie header",
  "Authorization header",
  "Content-Type",
  "Accept",
  "Origin",
  "Referer",
  "X-Forwarded-For",
  "security headers",
  "1xx",
  "2xx",
  "3xx",
  "4xx",
  "5xx",
  "200",
  "201",
  "204",
  "301",
  "302",
  "304",
  "400",
  "401",
  "403",
  "404",
  "405",
  "429",
  "500",
  "502",
  "503",
  "cookies",
  "session cookies",
  "persistent cookies",
  "Secure flag",
  "HttpOnly flag",
  "SameSite",
  "session ID",
  "server-side session",
  "session fixation",
  "session hijacking",
  "logout behavior",
  "Basic Auth",
  "Bearer token",
  "JWT",
  "API keys",
  "authentication vs authorization",
  "access control",
  "RBAC",
  "IDOR",
  "application/json",
  "form-urlencoded",
  "multipart/form-data",
  "text/html",
  "text/plain",
  "XML",
  "content-type misuse",
  "Base64",
  "HTML encoding",
  "JSON escaping",
  "Cache-Control",
  "Pragma",
  "Expires",
  "ETag",
  "sensitive caching",
  "TLS handshake",
  "certificates",
  "public/private keys",
  "cipher suites",
  "certificate validation",
  "downgrade attacks",
  "CA",
  "self-signed certificate",
  "certificate chain",
  "expired certificate",
  "certificate errors",
  "HTTP/2",
  "HTTP/3",
  "multiplexing",
  "QUIC",
  "WebSockets",
  "HTTP upgrade",
  "real-time apps",
  "WebSocket security",
  "Burp Proxy",
  "DevTools Network tab",
  "curl",
  "openssl s_client",
  "CORS headers",
  "login requests",
  "API requests",
];

export const httpInterviewQuestions = questionTopics.map((item, index) => ({
  question: `${index + 1}. What should you know about ${item} in HTTP/HTTPS?`,
  answer:
    "Know the definition, where it appears in DevTools or Burp, how to verify it with curl or browser evidence, and why it matters for VAPT testing and SOC investigation.",
}));

export const httpLabs = [
  {
    title: "DevTools Request Inspection Lab",
    items: [
      "Open DevTools, go to Network, reload a page, and inspect the first document request.",
      "Record method, URL, status code, request headers, response headers, cookies, and timing.",
    ],
  },
  {
    title: "curl Request Lab",
    items: [
      "Run curl -I, curl -v, GET, POST, and header-based requests against a safe target.",
      "Compare curl output with the browser's Network tab.",
    ],
  },
  {
    title: "Header Manipulation Lab",
    items: [
      "Modify harmless headers in an authorized lab and observe server behavior.",
      "Compare Host, Origin, Referer, User-Agent, Accept, and Content-Type handling.",
    ],
  },
  {
    title: "Cookie Inspection Lab",
    items: [
      "Inspect Set-Cookie and Cookie headers.",
      "Check Secure, HttpOnly, SameSite, Domain, Path, and Expires attributes.",
    ],
  },
  {
    title: "Status Code Analysis Lab",
    items: [
      "Trigger safe 200, 301, 302, 401, 403, 404, 405, 429, and 500-style examples in a lab.",
      "Explain what each response means for testers and analysts.",
    ],
  },
  {
    title: "TLS Certificate Lab",
    items: [
      "Inspect a certificate in the browser Security tab.",
      "Run openssl s_client -connect example.com:443 and identify certificate chain details.",
    ],
  },
  {
    title: "Burp Proxy Capture Lab",
    items: [
      "Configure Burp with a browser in an authorized lab.",
      "Capture a login request, inspect headers, then forward safely without attacking real systems.",
    ],
  },
  {
    title: "API Request Observation Lab",
    items: [
      "Filter DevTools Network by Fetch/XHR.",
      "Inspect JSON payloads, Authorization headers, Content-Type, and response status codes.",
    ],
  },
  {
    title: "Authentication Header Lab",
    items: [
      "Inspect Basic, Bearer, JWT, or API key patterns in a practice app.",
      "Confirm tokens are not exposed in URLs or browser storage unnecessarily.",
    ],
  },
  {
    title: "Content-Type Testing Lab",
    items: [
      "Compare JSON, form-urlencoded, and multipart requests in a safe lab.",
      "Document how the server responds to expected and unexpected content types.",
    ],
  },
];
