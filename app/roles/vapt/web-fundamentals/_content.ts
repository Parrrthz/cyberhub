export type WebTopic = {
  slug: string;
  title: string;
  theory: string;
  importance: string;
  realWorldExample: string;
  practicalScenario: string;
  browserDemo: string[];
  devToolsDemo: string[];
  vaptRelevance: string;
  socRelevance: string;
  commands: string[];
  practicalLab: string[];
  interviewQuestions: { question: string; answer: string }[];
  cheatSheet: string[];
  summary: string;
};

export type WebModule = {
  slug: string;
  phase: string;
  title: string;
  dashboardTitle: string;
  icon: string;
  level: string;
  description: string;
  topics: WebTopic[];
};

export const webTopicSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const webTopic = (
  title: string,
  theory: string,
  importance: string,
  realWorldExample: string,
  practicalScenario: string,
  commands: string[] = [],
): WebTopic => ({
  slug: webTopicSlug(title),
  title,
  theory,
  importance,
  realWorldExample,
  practicalScenario,
  browserDemo: [
    "Open a real website in Chrome, Edge, Firefox, or Brave.",
    "Use the address bar, reload button, page source, and visible page behavior to connect the concept to the browser.",
    "Repeat the same observation on a second website and compare what changes.",
  ],
  devToolsDemo: [
    "Open Developer Tools with F12 or Ctrl+Shift+I.",
    "Use the Elements, Console, Network, Application, and Security tabs where relevant.",
    "Reload the page with DevTools open and inspect requests, response headers, cookies, storage, and scripts.",
  ],
  vaptRelevance:
    "This topic helps VAPT testers understand application behavior, inspect client-side data, trace requests, identify misconfigurations, and explain web attack surface clearly.",
  socRelevance:
    "This topic helps SOC analysts interpret web alerts, browser artifacts, suspicious redirects, authentication events, HTTP evidence, and user activity during investigation.",
  commands:
    commands.length > 0
      ? commands
      : [
          "curl -I https://example.com",
          "curl -v https://example.com",
          "nslookup example.com",
        ],
  practicalLab: [
    "Open a safe public website or a local practice app.",
    "Inspect the page in DevTools and write down the observable evidence.",
    "Capture one request, one response header, and one security observation.",
    "Explain the finding in simple VAPT and SOC language.",
  ],
  interviewQuestions: [
    {
      question: `What is ${title}?`,
      answer: theory,
    },
    {
      question: `Why is ${title} important for web security?`,
      answer: importance,
    },
  ],
  cheatSheet: [
    title,
    importance,
    "Check Network tab for request and response evidence.",
    "Check Application tab for cookies, storage, sessions, and tokens.",
    "Always connect browser behavior to security impact.",
  ],
  summary: `${title} is a practical web fundamental. Learn the theory, inspect it in the browser, verify it in DevTools, and connect the observation to VAPT and SOC workflows.`,
});

export const webModules: WebModule[] = [
  {
    slug: "internet-working",
    phase: "Phase 1",
    title: "Internet Fundamentals",
    dashboardTitle: "How Internet Works",
    icon: "🌍",
    level: "Beginner",
    description:
      "Understand how browsers reach websites through IP addresses, domains, DNS, requests, and CDNs.",
    topics: [
      webTopic(
        "How Internet Works",
        "The internet is a global network of connected systems that exchange data using protocols such as IP, TCP, TLS, DNS, and HTTP.",
        "Every web test starts with understanding how the browser finds a host, connects to it, and receives content.",
        "When a user opens a shopping website, the browser resolves the domain, connects to a server, sends HTTP requests, and renders the response.",
        "Trace a website from domain lookup to first HTML response using browser DevTools and curl.",
      ),
      webTopic(
        "IP Address",
        "An IP address identifies a device or server on a network so traffic can be routed to it.",
        "IP addresses help testers map infrastructure, identify exposed services, and understand hosting boundaries.",
        "example.com resolves to one or more IP addresses that may belong to a cloud provider or CDN.",
        "Resolve a domain, compare IPv4 and IPv6 records, and note whether the site uses CDN IPs.",
        ["nslookup example.com", "dig example.com A", "ping example.com"],
      ),
      webTopic(
        "DNS Basics",
        "DNS translates human-readable domain names into IP addresses and other records.",
        "DNS mistakes can expose internal hosts, takeover risk, mail weaknesses, or unexpected third-party services.",
        "A company domain may have A, AAAA, MX, TXT, CNAME, and NS records.",
        "Use dig or nslookup to inspect records and then compare them with browser Network requests.",
        ["nslookup example.com", "dig example.com ANY", "host example.com"],
      ),
      webTopic(
        "Domain Name",
        "A domain name is a readable name used to reach a web service, such as example.com.",
        "Domains define trust boundaries, cookie scope, origin checks, and phishing risk.",
        "login.company.com and api.company.com may be different subdomains with different security controls.",
        "Observe how cookies and requests differ between a root domain and subdomain.",
      ),
      webTopic(
        "Browser Request Flow",
        "Browser request flow is the sequence from URL entry to DNS, TCP/TLS, HTTP request, response parsing, and rendering.",
        "This flow helps learners know where to inspect evidence when something fails or looks suspicious.",
        "A slow page may be delayed by DNS, TLS, server response, large scripts, or blocked resources.",
        "Open DevTools Network tab, reload a page, and explain each request in order.",
      ),
      webTopic(
        "CDN Basics",
        "A CDN caches and serves content from distributed edge locations closer to users.",
        "CDNs affect IP attribution, caching behavior, headers, WAF controls, and incident investigation.",
        "A website may serve images, JavaScript, and HTML through Cloudflare, Akamai, Fastly, or a cloud CDN.",
        "Inspect response headers for cache, CDN, and server clues.",
      ),
    ],
  },
  {
    slug: "client-server",
    phase: "Phase 2",
    title: "Client Server Architecture",
    dashboardTitle: "Client Server Architecture",
    icon: "🖥️",
    level: "Beginner",
    description:
      "Learn clients, servers, frontend, backend, APIs, and request-response behavior.",
    topics: [
      webTopic("What is Client", "A client is software that requests data or actions from a server, such as a browser or mobile app.", "Client behavior matters because attackers can modify client-side requests and inputs.", "A browser sends login credentials to a web server.", "Use DevTools to modify a request field and understand why server-side validation matters."),
      webTopic("What is Server", "A server receives requests, processes logic, accesses data, and returns responses.", "Server controls are the real enforcement point for authentication, authorization, and validation.", "An API server checks whether a user can view an invoice.", "Compare visible frontend controls with actual server responses."),
      webTopic("Frontend vs Backend", "Frontend runs in the browser while backend runs on the server or cloud environment.", "Security testers must know which controls are only cosmetic and which are enforced server-side.", "A disabled admin button in HTML is frontend; the API authorization check is backend.", "Remove a disabled attribute in DevTools and observe whether the server still blocks access."),
      webTopic("Request Response Model", "The request-response model describes how a client sends an HTTP request and receives an HTTP response.", "Most web vulnerabilities are visible as manipulated requests or unsafe responses.", "A form submission sends a POST request and receives a status code, headers, and body.", "Capture a request in DevTools and identify method, URL, headers, body, status, and response."),
      webTopic("API Basics", "An API exposes structured endpoints for applications to exchange data.", "APIs are common VAPT targets because authorization, validation, and rate limits are often flawed.", "A frontend calls /api/orders to load a user's orders.", "Use the Network tab to find API calls and inspect JSON responses.", ["curl -H \"Accept: application/json\" https://example.com/api"]),
    ],
  },
  {
    slug: "browser-architecture",
    phase: "Phase 3",
    title: "Browser Architecture",
    dashboardTitle: "Browser Architecture",
    icon: "🌐",
    level: "Core",
    description:
      "Understand browser components, rendering, JavaScript execution, storage, and DevTools.",
    topics: [
      webTopic("Browser Components", "Browsers include UI, networking, rendering, JavaScript, storage, security, and process isolation components.", "Knowing components helps testers know where behavior can be observed or abused.", "A browser separates page rendering, network requests, scripts, and storage.", "Open DevTools and identify where each component leaves evidence."),
      webTopic("Rendering Engine", "The rendering engine parses HTML and CSS and paints pixels on the screen.", "Rendering behavior affects DOM inspection, hidden elements, clickjacking, and visual security issues.", "Chrome uses Blink to render the DOM and CSSOM into a page.", "Inspect Elements and Computed styles for hidden or modified content."),
      webTopic("JavaScript Engine", "The JavaScript engine executes client-side JavaScript in the browser.", "Client-side scripts can expose endpoints, tokens, logic hints, and insecure validation.", "V8 executes JavaScript in Chrome-based browsers.", "Use Sources and Console to inspect script behavior safely."),
      webTopic("DOM", "The DOM is the browser's live object model of a webpage.", "DOM knowledge is essential for XSS, client-side validation, automation, and UI tampering tests.", "JavaScript changes the DOM after a user clicks a button.", "Change text or attributes in Elements and observe that it affects only your browser."),
      webTopic("Cookies Storage", "Browser storage includes cookies and other storage areas used to persist state.", "Storage often contains session IDs, preferences, tracking data, and sometimes risky tokens.", "A login session may be represented by a secure cookie.", "Open Application tab and inspect cookie names, flags, and expiry."),
      webTopic("Developer Tools", "Developer Tools are browser tools for inspecting page structure, requests, storage, console output, and security details.", "DevTools is a core workflow for web VAPT and troubleshooting.", "A tester uses Network and Application tabs to inspect a login flow.", "Reload a page with DevTools open and save one request as evidence."),
    ],
  },
  {
    slug: "google-request-flow",
    phase: "Phase 4",
    title: "What Happens When You Type google.com",
    dashboardTitle: "What Happens When You Type google.com",
    icon: "🔍",
    level: "Core",
    description:
      "Break down DNS, TCP, TLS, HTTP, and rendering in a real browser flow.",
    topics: [
      webTopic("DNS Resolution", "DNS resolution finds the IP address or service record for a domain.", "It is the first place to inspect domain, takeover, phishing, and infrastructure issues.", "google.com resolves through recursive DNS to CDN or service IPs.", "Compare DNS response with the remote address in DevTools Network."),
      webTopic("TCP Connection", "TCP establishes a reliable connection before HTTP data is exchanged for many web requests.", "Connection issues reveal firewall, routing, service, or availability problems.", "The browser connects to port 443 before sending HTTPS traffic.", "Use Network timing details to observe connection phases.", ["curl -v https://google.com"]),
      webTopic("TLS Handshake", "TLS negotiates encryption and validates certificates before HTTPS data is sent.", "TLS protects confidentiality and integrity and reveals certificate or protocol weaknesses.", "The browser validates the certificate for google.com.", "Open the Security tab and inspect certificate issuer, validity, and protocol."),
      webTopic("HTTP Request", "An HTTP request contains method, path, headers, cookies, and sometimes body data.", "VAPT testing often involves changing requests and checking server behavior.", "A browser sends GET / with headers like Host, User-Agent, and Cookie.", "Use Network tab to inspect request headers and query parameters."),
      webTopic("Browser Rendering", "Browser rendering converts HTML, CSS, JavaScript, images, and fonts into the visible page.", "Rendering helps explain DOM changes, resource loading, mixed content, and client-side vulnerabilities.", "The browser parses HTML, fetches resources, runs scripts, and paints the page.", "Use Performance and Network tabs to see render-blocking resources."),
    ],
  },
  {
    slug: "html-basics",
    phase: "Phase 5",
    title: "HTML Basics",
    dashboardTitle: "HTML Basics",
    icon: "🎨",
    level: "Beginner",
    description: "Learn HTML elements that commonly appear in web testing.",
    topics: [
      webTopic("HTML Structure", "HTML structure defines the document with elements such as html, head, body, headings, forms, links, and scripts.", "HTML reveals page behavior, hidden inputs, script references, and form targets.", "A login page contains a form, input fields, and a submit button.", "Inspect page source and Elements tab to compare raw HTML with live DOM."),
      webTopic("Forms", "Forms collect user input and submit it to a server endpoint.", "Forms are central to login, search, registration, upload, and injection testing.", "A contact form sends name, email, and message fields.", "Inspect form action, method, inputs, and CSRF fields."),
      webTopic("Input Fields", "Input fields collect values such as text, passwords, numbers, files, and hidden values.", "Input handling is a major source of validation and injection issues.", "A search input sends a query parameter to the server.", "Modify input values in DevTools and observe request changes."),
      webTopic("Buttons", "Buttons trigger form submissions, JavaScript events, or UI actions.", "Buttons may hide features, but true access control must be server-side.", "An admin button may call a privileged API.", "Enable or edit a disabled button in DevTools and verify server response."),
      webTopic("Tables", "Tables display structured data in rows and columns.", "Tables often expose identifiers, actions, and data relationships useful during testing.", "An orders table may show order IDs and user actions.", "Inspect row links and API calls generated by table actions."),
      webTopic("Links", "Links navigate users to pages or actions through href values.", "Links expose routes, parameters, redirects, and sometimes sensitive identifiers.", "A reset link may contain a token in the URL.", "Hover and inspect links for parameters and target behavior."),
      webTopic("Hidden Fields", "Hidden fields store values submitted with a form but not visibly shown.", "Hidden fields are client-controlled and must not be trusted for authorization or pricing.", "A checkout form may contain a hidden product ID or CSRF token.", "Change a hidden value locally and observe whether the server validates it."),
    ],
  },
  {
    slug: "css-basics",
    phase: "Phase 6",
    title: "CSS Basics",
    dashboardTitle: "CSS Basics",
    icon: "🎨",
    level: "Beginner",
    description: "Understand styling, layout, and UI visibility from a testing angle.",
    topics: ["Selectors", "Classes", "IDs", "Layout", "Flexbox", "Grid"].map((topic) =>
      webTopic(
        topic,
        `${topic} is a CSS concept used to target, identify, or arrange page elements.`,
        `${topic} helps testers inspect hidden UI, responsive layouts, click targets, and client-side controls.`,
        `A real website uses ${topic.toLowerCase()} to style forms, navigation, buttons, and dashboards.`,
        `Use DevTools Elements and Styles panels to change ${topic.toLowerCase()} and observe the page safely.`,
      ),
    ),
  },
  {
    slug: "javascript-basics",
    phase: "Phase 7",
    title: "JavaScript Basics",
    dashboardTitle: "JavaScript Basics",
    icon: "⚡",
    level: "Core",
    description:
      "Learn JavaScript concepts that affect browser behavior, APIs, JSON, and security testing.",
    topics: [
      webTopic("Variables", "Variables store values in JavaScript code.", "Variables can expose API URLs, feature flags, tokens, and client-side assumptions.", "A script stores currentUserRole before rendering a menu.", "Use Sources and Console to observe variables in a safe test page."),
      webTopic("Functions", "Functions group reusable JavaScript behavior.", "Functions may contain validation logic, API calls, or sensitive client-side workflows.", "A validateLogin function checks form fields before submit.", "Search scripts for function names related to auth, token, role, or API."),
      webTopic("Events", "Events react to clicks, input, loading, and other browser actions.", "Event handlers show how UI actions map to requests or DOM changes.", "Clicking a checkout button triggers JavaScript and an API request.", "Use Event Listeners in DevTools to inspect click handlers."),
      webTopic("DOM Manipulation", "DOM manipulation changes page structure or content using JavaScript.", "It is central to XSS, client-side rendering, and UI tampering concepts.", "A single-page app updates the page without a full reload.", "Change DOM nodes in Console and observe client-only impact."),
      webTopic("Fetch API", "Fetch API sends HTTP requests from JavaScript.", "Fetch calls reveal API endpoints, methods, headers, tokens, and JSON payloads.", "A dashboard fetches /api/profile after login.", "Filter Network tab by Fetch/XHR and inspect request and response.", ["fetch('/api/profile').then(r => r.json())"]),
      webTopic("JSON", "JSON is a structured data format commonly used by APIs.", "JSON is important for API testing, access control checks, and response analysis.", "An API returns user profile data as JSON.", "Open an API response in Network Preview and inspect keys and values."),
    ],
  },
  {
    slug: "cookies-sessions",
    phase: "Phase 8",
    title: "Cookies & Sessions",
    dashboardTitle: "Cookies & Sessions",
    icon: "🍪",
    level: "Core",
    description:
      "Inspect cookies, session IDs, and security flags used for web authentication state.",
    topics: [
      webTopic("Cookies", "Cookies are small name-value pairs stored by the browser and sent to matching sites.", "Cookies often carry session identifiers and must be protected with correct flags.", "A website sets a session cookie after login.", "Inspect cookie name, value, domain, path, expiry, Secure, HttpOnly, and SameSite."),
      webTopic("Sessions", "Sessions store user state on the server while the browser keeps a session identifier.", "Session design affects login security, logout, fixation, and hijacking risk.", "A server maps session ID abc123 to user account data.", "Log in, inspect cookies, log out, and see whether session state changes."),
      webTopic("Session IDs", "A session ID is a unique identifier that links a browser to a server-side session.", "Weak or exposed session IDs can lead to account takeover.", "A session cookie value changes after authentication.", "Check if the session ID rotates after login."),
      webTopic("Cookie Flags", "Cookie flags control browser behavior for security and scope.", "Missing flags can expose cookies to scripts, network interception, or cross-site requests.", "Secure, HttpOnly, and SameSite reduce common cookie risks.", "Inspect flags in Application tab and response Set-Cookie headers."),
      webTopic("Secure", "The Secure cookie flag tells browsers to send the cookie only over HTTPS.", "It prevents cookies from being sent over cleartext HTTP.", "A production session cookie should usually use Secure.", "Check Set-Cookie response headers for Secure."),
      webTopic("HttpOnly", "HttpOnly prevents JavaScript from reading a cookie.", "It reduces damage from XSS by protecting sensitive session cookies from script access.", "document.cookie should not reveal HttpOnly session cookies.", "Compare Application tab cookies with document.cookie output."),
      webTopic("SameSite", "SameSite controls whether cookies are sent on cross-site requests.", "It helps reduce CSRF risk when configured correctly.", "SameSite=Lax is common for session cookies; Strict is stronger but may affect UX.", "Inspect SameSite values and discuss CSRF impact."),
    ],
  },
  {
    slug: "storage",
    phase: "Phase 9",
    title: "Storage",
    dashboardTitle: "Local Storage & Session Storage",
    icon: "💾",
    level: "Core",
    description:
      "Understand browser storage and its security implications for tokens and client data.",
    topics: [
      webTopic("Local Storage", "Local Storage stores key-value data in the browser with no automatic expiry.", "Sensitive tokens in localStorage can be exposed by XSS and browser compromise.", "A frontend stores theme preferences or sometimes risky auth tokens.", "Inspect Application tab Local Storage and evaluate sensitivity."),
      webTopic("Session Storage", "Session Storage stores key-value data for the current browser tab session.", "It is less persistent than Local Storage but still script-accessible.", "A site stores temporary checkout state in sessionStorage.", "Open a new tab and compare whether values persist."),
      webTopic("IndexedDB Basics", "IndexedDB stores larger structured data in the browser.", "Modern apps may store cached records, offline data, or sensitive objects there.", "A mail or notes app caches data for offline use.", "Inspect IndexedDB in Application tab and identify stored object stores."),
    ],
  },
  {
    slug: "cors",
    phase: "Phase 10",
    title: "SOP & CORS",
    dashboardTitle: "CORS",
    icon: "🌍",
    level: "Security",
    description:
      "Learn Same Origin Policy, CORS headers, preflight requests, and common misconfigurations.",
    topics: [
      webTopic("Same Origin Policy", "Same Origin Policy restricts how scripts from one origin can read data from another origin.", "SOP is a key browser security boundary for protecting user data.", "A script on attacker.example cannot freely read banking.example responses.", "Use Console to understand cross-origin errors safely."),
      webTopic("CORS", "CORS is a controlled relaxation of Same Origin Policy using HTTP headers.", "Bad CORS can expose authenticated API data to untrusted origins.", "An API allows a trusted frontend origin to read JSON responses.", "Inspect Access-Control-Allow-Origin and credentials behavior in Network."),
      webTopic("Preflight Request", "A preflight is an OPTIONS request sent before certain cross-origin requests.", "It reveals allowed methods and headers and helps diagnose CORS policy.", "A JSON POST with custom headers may trigger OPTIONS first.", "Filter Network by OPTIONS and inspect preflight response headers."),
      webTopic("Access-Control-Allow-Origin", "Access-Control-Allow-Origin tells the browser which origin may read a response.", "Wildcard or reflected origins can create data exposure risk with credentials.", "An API returns Access-Control-Allow-Origin: https://app.example.com.", "Check whether the header is static, wildcard, or reflected."),
      webTopic("Common Misconfigurations", "Common CORS mistakes include wildcard with sensitive APIs, origin reflection, and credentials allowed too broadly.", "These mistakes can expose private API responses to malicious sites.", "A vulnerable API reflects any Origin header and allows credentials.", "Test only in authorized labs by changing Origin and reviewing response headers.", ["curl -H \"Origin: https://evil.example\" -I https://example.com"]),
    ],
  },
  {
    slug: "authentication",
    phase: "Phase 11",
    title: "Authentication",
    dashboardTitle: "Authentication",
    icon: "🔑",
    level: "Security",
    description:
      "Understand login, passwords, MFA, sessions, and authentication evidence in the browser.",
    topics: [
      webTopic("Login Flow", "Login flow verifies identity and establishes authenticated state.", "Weak login flows can allow account takeover, brute force, fixation, or token leakage.", "A user submits credentials and receives a session cookie.", "Capture login request and response in DevTools without exposing real passwords."),
      webTopic("Password Authentication", "Password authentication checks a secret against stored server-side credentials.", "It must be protected with rate limits, hashing, MFA, and secure transport.", "A login form sends username and password over HTTPS.", "Verify HTTPS and inspect whether passwords appear in URLs or logs."),
      webTopic("MFA Basics", "MFA requires an additional factor beyond password.", "MFA reduces account takeover but can be weakened by poor recovery or bypass logic.", "A site asks for an authenticator code after password verification.", "Map the requests before and after MFA in Network tab."),
      webTopic("Session Authentication", "Session authentication uses server-side session state and a browser cookie.", "Session handling affects logout, expiry, fixation, and hijacking risk.", "A session cookie keeps the user logged in across page loads.", "Check cookie rotation and logout invalidation behavior in a lab."),
    ],
  },
  {
    slug: "authorization",
    phase: "Phase 12",
    title: "Authorization",
    dashboardTitle: "Authorization",
    icon: "🛡️",
    level: "Security",
    description:
      "Learn roles, permissions, RBAC, and access control testing basics.",
    topics: [
      webTopic("Roles", "Roles group users by responsibility, such as user, manager, admin, or auditor.", "Role confusion can lead to privilege escalation.", "An admin role can manage users while a normal user cannot.", "Compare UI and API behavior across two lab accounts."),
      webTopic("Permissions", "Permissions are specific allowed actions such as read, create, update, or delete.", "Fine-grained permission mistakes lead to broken access control.", "A user may read an invoice but not delete it.", "Inspect API responses when changing IDs or actions in a lab."),
      webTopic("RBAC", "RBAC maps users to roles and roles to permissions.", "RBAC must be enforced server-side on every sensitive action.", "Managers can approve requests but employees cannot.", "Use Network tab to verify whether hidden UI actions are blocked server-side."),
      webTopic("Access Control", "Access control decides whether a user can access a resource or perform an action.", "Broken access control is one of the most common serious web risks.", "Changing /orders/100 to /orders/101 should not expose another user's order.", "Test ID changes only in authorized labs and document server responses."),
    ],
  },
  {
    slug: "jwt",
    phase: "Phase 13",
    title: "JWT Basics",
    dashboardTitle: "JWT Basics",
    icon: "🎟️",
    level: "Security",
    description:
      "Inspect JWT structure, claims, signatures, validation, and common risks.",
    topics: [
      webTopic("JWT Structure", "A JWT usually has header, payload, and signature sections separated by dots.", "Understanding structure helps testers inspect claims without confusing decoding with validation.", "A token looks like header.payload.signature.", "Paste a lab token into a safe decoder and inspect claims without using production secrets."),
      webTopic("Header", "The JWT header describes token type and signing algorithm.", "Unexpected algorithms or key handling mistakes can create validation risk.", "A header may say alg HS256 and typ JWT.", "Decode only a lab token and inspect algorithm values."),
      webTopic("Payload", "The payload contains claims such as subject, issuer, expiry, and roles.", "Claims influence authorization decisions and token lifetime.", "A payload may include sub, role, iat, and exp.", "Inspect whether sensitive data is stored in readable token claims."),
      webTopic("Signature", "The signature protects token integrity when the server validates it correctly.", "Changing payload without valid signature should be rejected.", "A server verifies the token before trusting claims.", "Modify a lab token claim and confirm the server rejects it."),
      webTopic("Token Validation", "Token validation checks signature, expiry, issuer, audience, and other constraints.", "Missing validation can allow forged, expired, or wrong-audience tokens.", "An API rejects expired tokens with 401.", "Compare valid and expired token responses in a lab."),
      webTopic("JWT Risks", "JWT risks include weak secrets, missing validation, long expiry, sensitive claims, storage exposure, and algorithm confusion.", "These risks can lead to account takeover or privilege escalation.", "A token stored in localStorage can be stolen by XSS.", "Inspect storage location and token lifetime in an authorized lab."),
    ],
  },
  {
    slug: "web-servers",
    phase: "Phase 14",
    title: "Web Servers",
    dashboardTitle: "Web Servers",
    icon: "🖥️",
    level: "Infrastructure",
    description:
      "Understand Apache, Nginx, IIS, reverse proxies, and load balancers.",
    topics: [
      webTopic("Apache", "Apache is a widely used web server with modules, virtual hosts, and .htaccess support.", "Apache misconfigurations can expose directories, weak headers, or unsafe methods.", "A PHP app may run behind Apache on Linux.", "Inspect Server headers and response behavior where visible."),
      webTopic("Nginx", "Nginx is a web server and reverse proxy commonly used for static content and upstream routing.", "Nginx config affects routing, headers, TLS, proxy behavior, and file exposure.", "A site uses Nginx to proxy requests to a Node.js app.", "Inspect response headers and path behavior through DevTools and curl."),
      webTopic("IIS", "IIS is Microsoft's web server commonly used in Windows environments.", "IIS knowledge helps testers understand ASP.NET apps, Windows auth, and server headers.", "An enterprise portal may run on IIS with ASP.NET.", "Check response headers and authentication behavior in a lab."),
      webTopic("Reverse Proxy", "A reverse proxy receives client requests and forwards them to backend services.", "Proxy headers and routing mistakes can affect access control, host validation, and logging.", "Nginx forwards /api requests to an internal service.", "Inspect X-Forwarded headers in lab responses when available."),
      webTopic("Load Balancer Basics", "A load balancer distributes traffic across multiple backend servers.", "Load balancers affect sessions, headers, TLS termination, and incident logs.", "A login app uses sticky sessions across backend nodes.", "Observe repeated requests and response headers for backend clues."),
    ],
  },
  {
    slug: "databases",
    phase: "Phase 15",
    title: "Databases Basics",
    dashboardTitle: "Databases Basics",
    icon: "🗄️",
    level: "Core",
    description:
      "Learn SQL, NoSQL, common databases, and why data storage matters for web security.",
    topics: [
      webTopic("SQL Database", "SQL databases store structured data in tables queried with SQL.", "SQL knowledge helps explain injection impact, data relationships, and authorization checks.", "A users table stores account records and password hashes.", "Inspect API responses and infer table-like relationships without attacking production."),
      webTopic("NoSQL Database", "NoSQL databases store data in flexible formats such as documents, key-value pairs, or graphs.", "NoSQL apps can have injection, access control, and data exposure risks too.", "A document database stores user profiles as JSON-like documents.", "Review JSON responses for object structure and identifiers."),
      webTopic("MySQL", "MySQL is a popular relational database used by many web applications.", "It is common in PHP, CMS, and business apps.", "WordPress commonly uses MySQL or MariaDB.", "Recognize MySQL-style error messages in labs."),
      webTopic("PostgreSQL", "PostgreSQL is a powerful relational database with strong SQL features.", "It is common in modern SaaS and cloud applications.", "A Django or Node app may use PostgreSQL for application data.", "Recognize PostgreSQL behavior in authorized labs."),
      webTopic("MongoDB Basics", "MongoDB is a document database that stores JSON-like documents.", "MongoDB exposure or query mistakes can leak large amounts of application data.", "An app stores profiles and settings as documents.", "Inspect JSON API responses and understand document-style data."),
    ],
  },
  {
    slug: "interview-questions",
    phase: "Phase 16",
    title: "Web Fundamentals Interview Questions",
    dashboardTitle: "Interview Questions",
    icon: "❓",
    level: "Revision",
    description:
      "100+ Web Fundamentals interview questions with short practical answers.",
    topics: [],
  },
  {
    slug: "labs",
    phase: "Phase 17",
    title: "Web Fundamentals Labs",
    dashboardTitle: "Labs",
    icon: "🧪",
    level: "Practice",
    description:
      "Hands-on browser, DevTools, cookies, CORS, JWT, authentication, and authorization labs.",
    topics: [],
  },
];

export const webModuleMap = Object.fromEntries(
  webModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, WebModule>;

const questionTopics = [
  "internet workflow",
  "IP address",
  "DNS",
  "domain name",
  "browser request flow",
  "CDN",
  "client",
  "server",
  "frontend",
  "backend",
  "request response model",
  "API",
  "browser components",
  "rendering engine",
  "JavaScript engine",
  "DOM",
  "cookies storage",
  "Developer Tools",
  "DNS resolution",
  "TCP connection",
  "TLS handshake",
  "HTTP request",
  "browser rendering",
  "HTML structure",
  "forms",
  "input fields",
  "buttons",
  "tables",
  "links",
  "hidden fields",
  "CSS selectors",
  "classes",
  "IDs",
  "layout",
  "flexbox",
  "grid",
  "JavaScript variables",
  "functions",
  "events",
  "DOM manipulation",
  "Fetch API",
  "JSON",
  "cookies",
  "sessions",
  "session IDs",
  "cookie flags",
  "Secure flag",
  "HttpOnly flag",
  "SameSite",
  "localStorage",
  "sessionStorage",
  "IndexedDB",
  "Same Origin Policy",
  "CORS",
  "preflight request",
  "Access-Control-Allow-Origin",
  "CORS misconfiguration",
  "login flow",
  "password authentication",
  "MFA",
  "session authentication",
  "roles",
  "permissions",
  "RBAC",
  "access control",
  "JWT structure",
  "JWT header",
  "JWT payload",
  "JWT signature",
  "token validation",
  "JWT risks",
  "Apache",
  "Nginx",
  "IIS",
  "reverse proxy",
  "load balancer",
  "SQL database",
  "NoSQL database",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Network tab",
  "Application tab",
  "Security tab",
  "Console tab",
  "Sources tab",
  "Set-Cookie",
  "response headers",
  "request headers",
  "status codes",
  "query parameters",
  "POST body",
  "JSON response",
  "CSRF token",
  "XSS impact",
  "IDOR",
  "server-side validation",
  "client-side validation",
  "origin",
  "site",
  "subdomain",
  "cache headers",
  "HSTS",
  "mixed content",
  "redirects",
  "CSP",
  "Referrer-Policy",
  "rate limiting",
  "logout",
  "token expiry",
  "privilege escalation",
  "broken access control",
  "DevTools workflow",
  "curl workflow",
];

export const webInterviewQuestions = questionTopics.map((topic, index) => ({
  question: `${index + 1}. What should you know about ${topic} in Web Fundamentals?`,
  answer: `You should know the definition, how it appears in a real browser or HTTP request, where to inspect it in DevTools, and how it affects VAPT testing, SOC investigation, and secure web application behavior.`,
}));

export const webLabs = [
  {
    title: "HTML Labs",
    items: [
      "Inspect a form action, method, visible inputs, and hidden fields.",
      "Modify a disabled field locally and confirm the server still validates input.",
      "Compare View Source with the live DOM in DevTools.",
    ],
  },
  {
    title: "JavaScript Labs",
    items: [
      "Find Fetch/XHR requests created by button clicks.",
      "Inspect JavaScript files for API paths and feature flags.",
      "Use Console only in a safe lab page to understand DOM changes.",
    ],
  },
  {
    title: "Cookie Labs",
    items: [
      "Inspect Secure, HttpOnly, SameSite, Domain, Path, and Expires attributes.",
      "Compare document.cookie with Application tab cookie visibility.",
      "Log out and confirm whether the session cookie changes or expires.",
    ],
  },
  {
    title: "CORS Labs",
    items: [
      "Inspect OPTIONS preflight requests in the Network tab.",
      "Review Access-Control-Allow-Origin and credentials behavior.",
      "Use curl in an authorized lab to compare Origin header responses.",
    ],
  },
  {
    title: "JWT Labs",
    items: [
      "Decode a lab JWT and identify header, payload, and signature.",
      "Check exp, iat, iss, aud, sub, and role claims.",
      "Modify a lab token and verify the server rejects invalid signatures.",
    ],
  },
  {
    title: "Authentication Labs",
    items: [
      "Map login request, response, cookie creation, and redirect.",
      "Check whether session ID rotates after login.",
      "Verify password is never sent in URL parameters.",
    ],
  },
  {
    title: "Authorization Labs",
    items: [
      "Use two lab accounts with different roles.",
      "Compare API responses when accessing each other's resources.",
      "Document allowed, denied, and broken access control behavior.",
    ],
  },
  {
    title: "Browser DevTools Labs",
    items: [
      "Capture a request and identify method, URL, headers, body, and status.",
      "Inspect localStorage, sessionStorage, IndexedDB, and cookies.",
      "Write a short VAPT note from one DevTools observation.",
    ],
  },
];
