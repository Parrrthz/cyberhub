export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type ApiModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  explanation: string;
  importance: string;
  realWorldExample: string;
  practicalScenario: string;
  requestExample: string[];
  responseExample: string[];
  burpDemo: string[];
  postmanDemo: string[];
  curlCommands: string[];
  commonMistakes: string[];
  securityImpact: string;
  remediation: string[];
  labs: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
};

type ApiSeed = {
  slug: string;
  title: string;
  level: ApiModule["level"];
  coverage: string[];
  explanation: string;
  importance: string;
  example: string;
  testIdea: string;
  method?: string;
  path?: string;
  body?: string[];
  response?: string[];
  curl?: string[];
  mistakes?: string[];
  impact: string;
  remediation: string[];
};

const authorizationNotice =
  "Use only OWASP crAPI, VAmPI, Juice Shop running locally, PortSwigger Web Security Academy, httpbin.org for harmless echo requests, or an API you are explicitly authorized to test.";

function createApiModule(seed: ApiSeed, index: number): ApiModule {
  const method = seed.method ?? "GET";
  const path = seed.path ?? "/api/v1/users/101";
  const body = seed.body ?? [];
  const response = seed.response ?? [
    "HTTP/1.1 200 OK",
    "Content-Type: application/json",
    "Cache-Control: no-store",
    "",
    '{"id":101,"name":"Lab User","role":"user"}',
  ];
  const request = [
    `${method} ${path} HTTP/1.1`,
    "Host: api.example.test",
    "Accept: application/json",
    "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.LAB_REDACTED.signature",
    ...(body.length > 0 ? ["Content-Type: application/json", "", ...body] : []),
  ];

  return {
    slug: seed.slug,
    phase: `Phase ${index + 1}`,
    title: seed.title,
    level: seed.level,
    description: seed.explanation,
    coverage: seed.coverage,
    explanation: seed.explanation,
    importance: seed.importance,
    realWorldExample: seed.example,
    practicalScenario: `${seed.testIdea} Start with a valid low-privilege lab request, save the baseline, change one variable, compare the complete response and server-side state, then restore the lab data.`,
    requestExample: request,
    responseExample: response,
    burpDemo: [
      "Proxy the authorized lab client or import the request into Burp.",
      "Find the request in HTTP history and send a clean baseline to Repeater.",
      `${seed.testIdea} Change only the intended method, identifier, header, token, or JSON field.`,
      "Compare status, headers, response schema, object ownership, and actual server-side state.",
      "Save redacted request and response evidence; use Intruder only for a small, rate-limited lab data set.",
    ],
    postmanDemo: [
      "Create a collection and a lab environment with base_url and token variables.",
      `Create a ${method} request for {{base_url}}${path} and select the correct body type.`,
      "Set Accept, Content-Type when needed, and Bearer authorization without hard-coding secrets in a shared collection.",
      "Send the baseline, inspect status, headers, timing, JSON, and save a safe example response.",
      "Duplicate the request for the negative test and add a test assertion for expected authorization behavior.",
    ],
    curlCommands: seed.curl ?? [
      `curl -i -X ${method} "http://127.0.0.1:8888${path}" -H "Accept: application/json" -H "Authorization: Bearer $LAB_TOKEN"${body.length > 0 ? ` -H "Content-Type: application/json" -d '${body.join("")}'` : ""}`,
      `curl -s "http://127.0.0.1:8888${path}" -H "Authorization: Bearer $LAB_TOKEN" | jq`,
    ],
    commonMistakes: seed.mistakes ?? [
      "Changing several variables at once and losing the cause of the result.",
      "Treating a different status code or response length as proof without checking the body and server-side state.",
      "Hard-coding real tokens in collections, command history, screenshots, or reports.",
      "Testing production, third-party, or undocumented hosts without explicit authorization.",
    ],
    securityImpact: seed.impact,
    remediation: seed.remediation,
    labs: [
      `Reproduce the baseline ${method} request in Postman, Burp Repeater, and curl.`,
      seed.testIdea,
      "Write a short finding note containing expected behavior, actual behavior, impact, redacted evidence, and remediation.",
    ],
    interviewQuestions: [
      {
        question: `What is ${seed.title} in API testing?`,
        answer: seed.explanation,
      },
      {
        question: `How would you test ${seed.title} safely?`,
        answer: `${seed.testIdea} Use a local vulnerable API or an explicitly authorized target, preserve a baseline, and change one variable per request.`,
      },
      {
        question: `What is the security impact related to ${seed.title}?`,
        answer: seed.impact,
      },
    ],
    cheatSheet: [
      ...seed.coverage,
      `Baseline: ${method} ${path}`,
      "Test authentication and authorization separately.",
      "Compare status, headers, JSON schema, data ownership, and server-side state.",
      authorizationNotice,
    ],
  };
}

const apiSeeds: ApiSeed[] = [
  {
    slug: "api-basics",
    title: "API Basics",
    level: "Beginner",
    coverage: ["What is an API", "Why APIs are used", "Web API vs Mobile API", "Frontend-backend communication", "API Gateway basics"],
    explanation: "An API is a defined contract that lets software exchange requests and responses. Web and mobile clients commonly call backend APIs through an API gateway that can route requests, verify identity, enforce quotas, and add observability.",
    importance: "Modern applications expose business actions and data through APIs, so testers must understand the contract, trust boundaries, data flow, and controls before assessing security.",
    example: "A mobile banking app calls POST /api/v1/transfers through a gateway; the backend validates the token, ownership, transfer limits, and destination before changing state.",
    testIdea: "Map the client-to-gateway-to-service flow in a local crAPI instance and record which layer returns each header and error.",
    path: "/api/v1/profile",
    impact: "An exposed or poorly controlled API can leak data, allow unauthorized business actions, or provide direct access to backend services.",
    remediation: ["Document trust boundaries and data owners.", "Centralize gateway controls without relying on them as the only authorization layer.", "Enforce authentication, authorization, validation, rate limits, and logging in the responsible services."],
  },
  {
    slug: "rest-api",
    title: "REST API",
    level: "Beginner",
    coverage: ["REST principles", "Resources", "Endpoints", "HTTP methods", "Status codes", "Statelessness"],
    explanation: "REST models application data as resources addressed by URLs and manipulated through standard HTTP semantics. A stateless server evaluates each request with all required authentication and context.",
    importance: "Resource naming, methods, status codes, and stateless authorization determine how clients interact with an API and where security controls must be enforced.",
    example: "A shop uses GET /api/orders/101 to read an order and PATCH /api/orders/101 to update an allowed field; both requests independently validate the caller and object ownership.",
    testIdea: "Exercise GET, POST, PUT, PATCH, and DELETE against disposable local lab resources and verify method, idempotency, status, and authorization behavior.",
    path: "/api/v1/orders/101",
    impact: "Incorrect method handling or missing per-request authorization can expose records or permit unauthorized state changes.",
    remediation: ["Use consistent resource contracts and correct status codes.", "Authorize every request regardless of client state.", "Allow only required methods and validate all state transitions."],
  },
  {
    slug: "soap-api",
    title: "SOAP API",
    level: "Intermediate",
    coverage: ["What is SOAP", "XML-based communication", "WSDL basics", "SOAP vs REST"],
    explanation: "SOAP is an XML messaging protocol with an envelope, optional headers, and body. WSDL describes operations, message types, bindings, and service locations; SOAP commonly appears in enterprise integrations.",
    importance: "SOAP parsers, WSDL exposure, complex XML schemas, and legacy authentication create a different attack surface from JSON REST APIs.",
    example: "An enterprise billing service publishes a WSDL for GetInvoice and accepts a SOAP envelope containing an invoice ID and authentication header.",
    testIdea: "Import a local SOAP lab WSDL, enumerate operations, send a valid envelope, then test schema rejection and authorization with lab identifiers.",
    method: "POST",
    path: "/soap/InvoiceService",
    body: ["<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\"><soap:Body><GetInvoice><id>101</id></GetInvoice></soap:Body></soap:Envelope>"],
    response: ["HTTP/1.1 200 OK", "Content-Type: text/xml", "", "<soap:Envelope><soap:Body><GetInvoiceResponse><status>paid</status></GetInvoiceResponse></soap:Body></soap:Envelope>"],
    impact: "Weak XML parsing and operation authorization can lead to data exposure, XXE, request smuggling between services, or unauthorized business operations.",
    remediation: ["Disable external entity resolution and DTD processing.", "Restrict WSDL exposure where appropriate.", "Validate schemas and authorize every SOAP operation and object."],
  },
  {
    slug: "json",
    title: "JSON",
    level: "Beginner",
    coverage: ["JSON structure", "Objects", "Arrays", "Key-value pairs", "JSON security issues"],
    explanation: "JSON represents structured data using objects, arrays, strings, numbers, booleans, and null. APIs must validate field types, allowed properties, nesting, size, and duplicate-key behavior.",
    importance: "A syntactically valid JSON body can still contain unauthorized fields, type confusion, deeply nested data, duplicate keys, or values that violate business rules.",
    example: "A profile API accepts {\"displayName\":\"Asha\"} but should reject an extra role field and an object where a string is expected.",
    testIdea: "Send valid, missing, extra, wrong-type, duplicate-key, and nested JSON variants to a local lab endpoint and record parser and validation behavior.",
    method: "PATCH",
    path: "/api/v1/profile",
    body: ['{"displayName":"Asha","notifications":true}'],
    impact: "Unsafe deserialization or missing schema validation can alter protected fields, crash services, bypass logic, or expose implementation details.",
    remediation: ["Apply strict request schemas and reject unknown properties.", "Set body size and nesting limits.", "Use consistent duplicate-key handling and safe deserializers."],
  },
  {
    slug: "xml",
    title: "XML",
    level: "Intermediate",
    coverage: ["XML structure", "XML parsing", "XXE basics"],
    explanation: "XML uses elements, attributes, namespaces, and optional document type declarations. XXE occurs when a parser resolves attacker-controlled external entities.",
    importance: "XML remains common in SOAP, SAML, file imports, and integrations; unsafe parser defaults can expose files or trigger server-side requests.",
    example: "A local document-conversion API receives XML invoices. The secure parser rejects DOCTYPE declarations and validates the document against an expected schema.",
    testIdea: "Use a deliberately vulnerable local XXE lab to compare normal XML, malformed XML, and the lab-provided external-entity payload without targeting real files or services.",
    method: "POST",
    path: "/api/v1/invoices/import",
    body: ["<invoice><id>101</id><amount>49.00</amount></invoice>"],
    response: ["HTTP/1.1 201 Created", "Content-Type: application/json", "", '{"invoiceId":101,"status":"imported"}'],
    impact: "XXE can disclose local files, reach internal services, create denial of service, or leak data through out-of-band interactions.",
    remediation: ["Disable DTDs and external entity resolution.", "Use hardened, current XML libraries.", "Validate schemas, limit size and depth, and isolate parsers from sensitive networks."],
  },
  {
    slug: "endpoints",
    title: "Endpoints",
    level: "Beginner",
    coverage: ["What is an endpoint", "Public endpoints", "Private endpoints", "Hidden endpoints", "Endpoint discovery"],
    explanation: "An endpoint is a method and path combination that exposes an API operation. Public, authenticated, administrative, legacy, mobile, and hidden endpoints can have different controls.",
    importance: "Security testing cannot be complete until the authorized attack surface is mapped across versions, hosts, methods, documentation, traffic, and client code.",
    example: "A web client uses /api/v2/profile while an old mobile bundle reveals /api/v1/admin/export, which must still enforce authentication and authorization even if it is undocumented.",
    testIdea: "Build an endpoint inventory from OpenAPI, Postman collections, Burp history, JavaScript, and local mobile traffic; request only paths inside the lab scope.",
    path: "/api/v2/profile",
    impact: "Forgotten or hidden endpoints may expose weaker validation, legacy data, debug functions, or administrative operations.",
    remediation: ["Maintain a complete API inventory and ownership record.", "Retire obsolete versions and endpoints.", "Apply identical security controls to documented and undocumented routes."],
  },
  {
    slug: "parameters",
    title: "Parameters",
    level: "Beginner",
    coverage: ["Path parameters", "Query parameters", "Body parameters", "Header parameters", "Parameter tampering"],
    explanation: "APIs receive input through paths, query strings, headers, cookies, and bodies. The server must validate each value and must not trust client-controlled ownership, price, role, or routing fields.",
    importance: "Parameter tampering is the foundation of many authorization, injection, business-logic, and mass-assignment tests.",
    example: "GET /api/orders/101?include=items combines a path ID and query option, while X-Tenant-ID is a header that must be derived or validated server-side.",
    testIdea: "Change one path, query, header, and JSON parameter at a time in Repeater and classify validation, authorization, and business-rule responses.",
    path: "/api/v1/orders/101?include=items",
    impact: "Trusted client parameters can enable cross-tenant access, price changes, injection, workflow bypass, or unauthorized data selection.",
    remediation: ["Use allowlists, types, ranges, and canonicalization.", "Derive sensitive context from trusted server-side identity.", "Enforce ownership and business rules after parsing."],
  },
  {
    slug: "http-methods",
    title: "HTTP Methods",
    level: "Beginner",
    coverage: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "Method misuse"],
    explanation: "HTTP methods communicate intended semantics: read, create, replace, partially update, delete, inspect capabilities, or retrieve headers. Security must not depend on the client choosing the expected method.",
    importance: "Alternative methods can reach forgotten handlers, bypass middleware, expose metadata, or perform unauthorized state changes.",
    example: "A profile route blocks DELETE for users but accidentally accepts X-HTTP-Method-Override: DELETE through a proxy integration.",
    testIdea: "Create a method matrix for one disposable local resource and verify status, Allow headers, authorization, idempotency, and server-side state.",
    method: "OPTIONS",
    path: "/api/v1/orders/101",
    response: ["HTTP/1.1 204 No Content", "Allow: GET, PATCH, DELETE", "Access-Control-Allow-Methods: GET, PATCH", ""],
    impact: "Method confusion can bypass authorization, reveal capabilities, or permit unintended creation, modification, and deletion.",
    remediation: ["Implement an explicit method allowlist per route.", "Apply authentication and authorization consistently before every handler.", "Reject unsupported override headers unless strictly required."],
  },
  {
    slug: "request-response",
    title: "Request & Response",
    level: "Beginner",
    coverage: ["Request line", "Headers", "Body", "Status line", "Response headers", "Response body"],
    explanation: "An API request contains method, target, headers, and optional body; the response contains status, headers, and optional representation. Security evidence depends on reading all parts together.",
    importance: "Tokens, content types, caching rules, identifiers, error details, and leaked fields may appear outside the most obvious JSON body.",
    example: "A 403 response correctly denies access, but a verbose JSON body still reveals an internal record and stack trace, creating a separate exposure.",
    testIdea: "Annotate every line of a local API request and response, then compare success, validation failure, authentication failure, and authorization failure.",
    path: "/api/v1/orders/101",
    impact: "Misleading status codes, verbose errors, weak headers, or sensitive response fields can leak data and confuse clients and monitoring.",
    remediation: ["Use consistent status and error schemas.", "Return only fields required by the caller.", "Set safe caching, content-type, and transport headers."],
  },
  {
    slug: "authentication",
    title: "Authentication",
    level: "Intermediate",
    coverage: ["Login flow", "Session-based auth", "Token-based auth", "MFA basics"],
    explanation: "Authentication establishes who a caller is using credentials, sessions, tokens, certificates, or multiple factors. It must cover login, issuance, rotation, recovery, logout, and failure handling.",
    importance: "Every protected API action depends on trustworthy identity; flaws can allow account takeover or persistent unauthorized access.",
    example: "A banking API validates password and OTP, issues a short-lived access token and protected refresh token, then invalidates sessions after a security-sensitive reset.",
    testIdea: "Map a local lab login flow and test invalid credentials, missing token, expired token, logout, recovery, and MFA step ordering with supplied accounts.",
    method: "POST",
    path: "/api/v1/auth/login",
    body: ['{"email":"student@example.test","password":"LAB_PASSWORD"}'],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "Cache-Control: no-store", "", '{"accessToken":"eyJ...LAB...","expiresIn":900,"mfaRequired":true}'],
    impact: "Authentication flaws can cause account takeover, session persistence, credential stuffing success, or bypass of stronger verification steps.",
    remediation: ["Use proven identity libraries and MFA for sensitive risk.", "Apply generic errors, throttling, secure recovery, rotation, and revocation.", "Store passwords with a modern adaptive hash."],
  },
  {
    slug: "authorization",
    title: "Authorization",
    level: "Intermediate",
    coverage: ["Role-based access", "Permission checks", "Object-level authorization", "Function-level authorization"],
    explanation: "Authorization decides whether an authenticated identity may perform an action on a specific object. Role checks, permissions, tenant boundaries, ownership, and workflow state must be enforced server-side.",
    importance: "Valid authentication does not grant universal access; APIs must authorize every object and function on every request.",
    example: "A support agent may read tickets in the assigned tenant but cannot change billing settings or retrieve a ticket owned by another tenant.",
    testIdea: "Create a subject-object-action matrix using two lab users and one admin, then replay identical requests under each approved role.",
    path: "/api/v1/tenants/acme/tickets/101",
    impact: "Broken authorization exposes other users' data, administrative functions, cross-tenant records, and unauthorized state changes.",
    remediation: ["Centralize deny-by-default policy enforcement.", "Authorize subject, object, action, tenant, and state.", "Add negative authorization tests for every endpoint."],
  },
  {
    slug: "api-keys",
    title: "API Keys",
    level: "Intermediate",
    coverage: ["API key usage", "API key leakage", "Key rotation", "Key restrictions"],
    explanation: "An API key identifies a calling application or project, but often does not identify an end user. Keys must be treated as secrets, scoped, restricted, monitored, and rotated.",
    importance: "Keys are frequently embedded in source, mobile apps, URLs, logs, and client-side code where attackers can recover and abuse them.",
    example: "A maps key is restricted to approved origins and APIs, while a server integration key is stored in a secret manager and limited by service and environment.",
    testIdea: "Inspect a local lab client, collection, logs, and request URLs for a supplied test key; verify restrictions and rotation without using discovered real credentials.",
    path: "/api/v1/weather?city=Delhi&api_key=LAB_KEY",
    impact: "Leaked unrestricted keys can consume quotas, create cost, expose data, or invoke privileged service operations.",
    remediation: ["Keep keys out of URLs, repositories, and public clients.", "Restrict by API, environment, origin or network where appropriate.", "Rotate, revoke, monitor, and alert on anomalous use."],
  },
  {
    slug: "bearer-token",
    title: "Bearer Token",
    level: "Intermediate",
    coverage: ["Authorization header", "Token replay", "Token leakage"],
    explanation: "A bearer token grants access to whoever possesses it and is normally sent as Authorization: Bearer <token>. Transport, storage, lifetime, audience, scope, and revocation determine its risk.",
    importance: "Because possession is sufficient, leakage through logs, URLs, storage, screenshots, or insecure transport can immediately become unauthorized access.",
    example: "A short-lived access token is sent only over HTTPS, scoped to read orders, held in protected client storage, and never placed in a query string.",
    testIdea: "With lab tokens, compare missing, malformed, expired, wrong-audience, revoked, and replayed token behavior; redact every token in evidence.",
    path: "/api/v1/orders",
    impact: "Token theft or weak validation can enable account impersonation, data access, and persistent API abuse.",
    remediation: ["Require TLS and validate issuer, audience, scope, expiry, and signature.", "Use short lifetimes and secure rotation or revocation.", "Prevent tokens from entering URLs and logs."],
  },
  {
    slug: "jwt",
    title: "JWT",
    level: "Intermediate",
    coverage: ["Header", "Payload", "Signature", "alg none basics", "Weak secret basics", "Expiration", "Token validation"],
    explanation: "A JWT commonly contains a Base64URL header, claims payload, and cryptographic signature. Decoding is not validation; the server must pin acceptable algorithms and validate signature and claims.",
    importance: "Algorithm confusion, none acceptance, weak HMAC secrets, unsafe key lookup, and missing expiry or audience checks can turn edited claims into trusted identity.",
    example: "An API accepts only RS256 from a trusted issuer, retrieves keys from a pinned source, and validates exp, nbf, iss, aud, subject, and required scopes.",
    testIdea: "Decode a lab JWT, document claims, then follow an Academy or local JWT lab to test only its intended validation weakness.",
    path: "/api/v1/admin/reports",
    impact: "Broken JWT validation can allow impersonation, privilege escalation, long-lived access, or cross-service token reuse.",
    remediation: ["Use maintained JWT libraries and an algorithm allowlist.", "Validate signature, issuer, audience, time claims, and scopes.", "Use strong managed keys and safe key rotation."],
  },
  {
    slug: "oauth2",
    title: "OAuth 2.0",
    level: "Advanced",
    coverage: ["Authorization code flow", "Client ID", "Client secret", "Redirect URI", "Scope", "OAuth misconfiguration basics"],
    explanation: "OAuth 2.0 delegates authorization. In the authorization code flow, a client sends the user to an authorization server and exchanges a short-lived code for tokens; PKCE protects public clients.",
    importance: "Loose redirect validation, missing state or PKCE, excessive scopes, token leakage, and client confusion can expose accounts and delegated permissions.",
    example: "A mobile client uses authorization code with PKCE, an exact registered redirect URI, state, minimal scopes, and no embedded client secret.",
    testIdea: "Diagram a local OAuth lab flow, then test exact redirect matching, state binding, PKCE enforcement, scope consent, and code reuse using lab accounts.",
    path: "/oauth/authorize?response_type=code&client_id=lab-client&redirect_uri=https%3A%2F%2Fclient.example.test%2Fcallback&scope=profile&state=LAB_STATE",
    response: ["HTTP/1.1 302 Found", "Location: https://client.example.test/callback?code=LAB_CODE&state=LAB_STATE", "Cache-Control: no-store", ""],
    impact: "OAuth misconfiguration can cause authorization-code theft, account linking attacks, token leakage, or excessive delegated access.",
    remediation: ["Use exact redirect allowlists, state, nonce where applicable, and PKCE.", "Apply least-privilege scopes and clear consent.", "Bind and expire codes, protect tokens, and validate clients correctly."],
  },
  {
    slug: "postman",
    title: "Postman",
    level: "Beginner",
    coverage: ["Collections", "Environments", "Variables", "Authorization tab", "Testing APIs"],
    explanation: "Postman organizes API requests in collections, separates environment values through variables, supports authentication helpers, and can run assertions and workflows.",
    importance: "A disciplined collection provides repeatable baselines, shared documentation, negative tests, and evidence without repeatedly rebuilding requests.",
    example: "A collection stores {{base_url}} and a secret-type {{access_token}}, runs login in a pre-request flow, and asserts that an unauthorized user receives 403 without sensitive fields.",
    testIdea: "Build a local lab collection with environment variables, Bearer authorization, GET and POST requests, a status assertion, and one negative authorization test.",
    method: "POST",
    path: "/api/v1/orders",
    body: ['{"productId":7,"quantity":1}'],
    impact: "Carelessly shared collections can leak tokens, credentials, internal hosts, customer data, and unsafe scripts.",
    remediation: ["Use secret variables and sanitized examples.", "Keep environments separated and never commit active tokens.", "Review scripts and collection exports before sharing."],
  },
  {
    slug: "burp-api-testing",
    title: "Burp Suite for API Testing",
    level: "Intermediate",
    coverage: ["Capturing API requests", "Repeater", "Intruder", "Testing tokens", "Testing IDOR", "Testing rate limits"],
    explanation: "Burp captures API traffic from browsers and clients, maps endpoints, and supports controlled request editing in Repeater, bounded variations in Intruder, comparison, token inspection, and evidence collection.",
    importance: "Raw-message control reveals what the server trusts independently of client UI validation and makes authorization and input tests reproducible.",
    example: "A tester captures a Juice Shop JSON request, sends it to Repeater, switches between two supplied lab tokens, and verifies object-level authorization.",
    testIdea: "Proxy a local API client, scope the host, filter JSON traffic, send a baseline to Repeater, and test one identifier, token, and rate-limit condition.",
    path: "/api/v1/orders/101",
    impact: "Poorly controlled API testing can alter data or generate excessive traffic; correctly used Burp can safely validate high-impact authorization and logic flaws.",
    remediation: ["Define exact scope and sensitive endpoints before testing.", "Use low request rates and disposable lab data.", "Manually validate every automated result."],
  },
  {
    slug: "curl-api-testing",
    title: "Curl for API Testing",
    level: "Beginner",
    coverage: ["GET request", "POST JSON", "Headers", "Authorization header", "Cookies"],
    explanation: "curl is a command-line HTTP client that can send methods, headers, cookies, JSON bodies, files, and TLS options while displaying raw response details.",
    importance: "Curl produces portable, scriptable reproduction steps and helps separate API behavior from browser or Postman configuration.",
    example: "A report includes a redacted curl command that reproduces an authorization failure against a lab endpoint with one token and object ID.",
    testIdea: "Recreate GET, POST JSON, custom-header, Bearer-token, and cookie requests against httpbin.org or a local API and compare with Postman.",
    method: "POST",
    path: "/anything",
    body: ['{"name":"CyberHub","lab":true}'],
    curl: ["curl -i https://httpbin.org/get", "curl -i https://httpbin.org/anything -H \"Content-Type: application/json\" -d '{\"name\":\"CyberHub\"}'", "curl -i http://127.0.0.1:8888/api/v1/profile -H \"Authorization: Bearer $LAB_TOKEN\" -b \"session=$LAB_SESSION\""],
    impact: "Unredacted commands can leak secrets through shell history, process lists, documentation, and support channels.",
    remediation: ["Use environment variables or protected files for secrets.", "Redact reproduction commands and disable unnecessary verbose output.", "Quote URLs and JSON carefully and validate TLS normally."],
  },
  {
    slug: "rate-limiting",
    title: "Rate Limiting",
    level: "Intermediate",
    coverage: ["What is a rate limit", "OTP brute force", "Login brute force", "Bypass basics", "Testing methodology"],
    explanation: "Rate limiting controls how frequently an identity, account, client, IP, device, or operation may act during a time window. Sensitive workflows need limits tied to meaningful server-side dimensions.",
    importance: "Without effective limits, attackers can automate credential guesses, OTP attempts, enumeration, scraping, expensive operations, and resource exhaustion.",
    example: "An OTP endpoint permits five failed attempts per transaction and account, returns 429 with Retry-After, invalidates the challenge, and alerts on distributed anomalies.",
    testIdea: "Send a small number of lab requests at an agreed rate, record headers and counters, and test whether harmless header changes improperly reset the same account-level limit.",
    method: "POST",
    path: "/api/v1/auth/verify-otp",
    body: ['{"transactionId":"LAB-101","otp":"000000"}'],
    response: ["HTTP/1.1 429 Too Many Requests", "Content-Type: application/json", "Retry-After: 60", "", '{"error":"too_many_attempts","retryAfter":60}'],
    impact: "Missing or bypassable limits enable account takeover attempts, abuse, cost amplification, data harvesting, and denial of service.",
    remediation: ["Rate-limit by account, operation, token, device, and network risk as appropriate.", "Use progressive delay, lock or challenge controls, monitoring, and clear 429 responses.", "Do not trust spoofable client headers as the only key."],
  },
  {
    slug: "broken-authentication",
    title: "Broken Authentication",
    level: "Advanced",
    coverage: ["Weak login", "Token issues", "Missing MFA", "Session issues"],
    explanation: "Broken authentication covers weaknesses in login, token issuance and validation, MFA, recovery, session rotation, logout, and credential protection that let an attacker impersonate a user.",
    importance: "Authentication is the root of API identity; a bypass or reusable stolen session undermines every downstream permission check.",
    example: "A password reset API verifies a predictable code but does not bind it to the account or expire it, allowing the wrong user session to complete the reset.",
    testIdea: "Use supplied lab accounts to test generic errors, throttling, token expiry, session rotation, logout invalidation, recovery binding, and MFA sequence enforcement.",
    method: "POST",
    path: "/api/v1/auth/reset/verify",
    body: ['{"email":"student@example.test","code":"LAB_CODE"}'],
    impact: "Attackers may take over accounts, persist after logout or password change, or bypass MFA and recovery controls.",
    remediation: ["Use established authentication frameworks.", "Bind and expire challenges, rotate sessions, and revoke on security events.", "Apply MFA, throttling, generic errors, and anomaly monitoring."],
  },
  {
    slug: "broken-authorization",
    title: "Broken Authorization",
    level: "Advanced",
    coverage: ["Access control failures", "Horizontal privilege escalation", "Vertical privilege escalation"],
    explanation: "Broken authorization occurs when an authenticated caller can access another peer's object, cross a tenant boundary, or invoke a higher-privilege function.",
    importance: "Authorization failures are common in APIs because clients directly submit object IDs, roles, tenant context, and function paths.",
    example: "A normal user changes /api/users/me/export to /api/admin/users/export and the backend checks only that a token exists, not the required permission.",
    testIdea: "Build a role and object matrix with two users and one admin in a local lab, then test horizontal and vertical denials using identical requests.",
    path: "/api/v1/admin/users/export",
    impact: "Broken authorization can expose all customer data, enable cross-tenant modification, or grant administrative control.",
    remediation: ["Use deny-by-default server-side policy enforcement.", "Check role, permission, object ownership, tenant, and workflow state.", "Continuously test negative access-control cases."],
  },
  {
    slug: "idor",
    title: "IDOR in APIs",
    level: "Intermediate",
    coverage: ["Object IDs", "User IDs", "Order IDs", "File IDs", "Testing methodology", "Impact", "Remediation"],
    explanation: "IDOR occurs when changing a client-controlled identifier gives access to an object without a correct ownership or permission check. IDs may be numeric, UUIDs, filenames, or nested references.",
    importance: "APIs expose identifiers directly, and unguessable IDs reduce discovery but do not replace authorization.",
    example: "User A requests GET /api/files/7f... using their valid token and receives a file owned by User B because the server looks up the ID without checking ownership.",
    testIdea: "Capture User A's valid object request, substitute a lab-owned User B object identifier, and stop after the minimum read-only proof.",
    path: "/api/v1/orders/102",
    impact: "IDOR can expose or modify other users' profiles, orders, files, messages, payments, and regulated personal data.",
    remediation: ["Authorize every object access against the current subject and tenant.", "Use indirect identifiers only as defense in depth.", "Add negative tests using another user's valid object ID."],
  },
  {
    slug: "mass-assignment",
    title: "Mass Assignment",
    level: "Advanced",
    coverage: ["Extra JSON fields", "Role manipulation", "isAdmin true example", "Testing methodology"],
    explanation: "Mass assignment occurs when a framework binds client JSON directly to a model and permits fields the caller should never control, such as role, credit, ownerId, status, or isAdmin.",
    importance: "Hidden fields can still be submitted directly even when the normal client never displays them.",
    example: "A profile update expects displayName but also accepts {\"isAdmin\":true}, causing privilege escalation in a deliberately vulnerable lab.",
    testIdea: "Compare documented request fields with response fields and safely add one lab-only protected property such as role or isAdmin in Repeater.",
    method: "PATCH",
    path: "/api/v1/profile",
    body: ['{"displayName":"Lab User","isAdmin":true}'],
    impact: "Attackers may escalate privileges, change ownership, alter balances or workflow status, and bypass business controls.",
    remediation: ["Use explicit input DTOs and allowlisted writable fields.", "Reject unknown properties and keep sensitive state server-controlled.", "Perform authorization and business validation after mapping."],
  },
  {
    slug: "excessive-data-exposure",
    title: "Excessive Data Exposure",
    level: "Intermediate",
    coverage: ["Sensitive fields in responses", "PII leakage", "Token leakage", "Debug data leakage"],
    explanation: "Excessive data exposure occurs when an API serializes more fields than the caller needs and relies on the client to hide sensitive values.",
    importance: "Attackers consume raw responses, so UI filtering cannot protect PII, tokens, internal identifiers, debug values, or privileged attributes.",
    example: "A public profile response displays only a name but the JSON also contains email, phone, passwordHash, resetToken, and internal risk score.",
    testIdea: "Compare raw local lab responses with the visible client and classify every field by purpose, sensitivity, caller role, and minimum necessity.",
    path: "/api/v1/users/101/public-profile",
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"id":101,"displayName":"Lab User","email":"private@example.test","resetToken":"LEAKED_LAB_TOKEN","debug":{"node":"api-2"}}'],
    impact: "Responses may leak PII, credentials, reset material, financial data, internal architecture, and fields that enable further attacks.",
    remediation: ["Use response DTOs and field allowlists per role and use case.", "Classify data and minimize every response.", "Prevent secrets and debug data from entering serializers or logs."],
  },
  {
    slug: "bola",
    title: "BOLA",
    level: "Advanced",
    coverage: ["Broken Object Level Authorization", "Object ownership checks", "Real examples"],
    explanation: "BOLA is the API-focused term for missing or incorrect authorization on a specific object requested by ID. The server authenticates the user but fails to verify access to that record.",
    importance: "BOLA is prevalent because APIs routinely expose object references in paths and bodies, and every operation needs an ownership or policy decision.",
    example: "A vehicle owner in local crAPI can retrieve another owner's vehicle service record by replacing the report ID.",
    testIdea: "Use two supplied lab users, collect one object ID per user, and test read and update operations through a subject-object-action matrix.",
    path: "/api/v1/vehicles/202/service-records/55",
    impact: "BOLA can expose or alter another user's data at scale and may cross customer or tenant boundaries.",
    remediation: ["Authorize the current subject against the resolved object for every operation.", "Apply tenant filters in data access and deny by default.", "Test positive and negative ownership cases continuously."],
  },
  {
    slug: "bfla",
    title: "BFLA",
    level: "Advanced",
    coverage: ["Broken Function Level Authorization", "Admin API access", "Role bypass"],
    explanation: "BFLA occurs when a caller can invoke a function intended for a different role, such as an administrative export, user deletion, approval, or configuration endpoint.",
    importance: "Hiding admin routes in the UI does not prevent direct API requests, method changes, or calls from a valid low-privilege token.",
    example: "A user token successfully calls POST /api/admin/coupons because the route verifies authentication but never checks the manage:coupons permission.",
    testIdea: "Inventory functions by role from docs and traffic, then replay one harmless admin lab action with a low-privilege token and verify that no state changes on denial.",
    method: "POST",
    path: "/api/v1/admin/coupons",
    body: ['{"code":"LAB10","discount":10}'],
    impact: "BFLA can grant administrative capabilities, mass data access, account changes, fraud, and service configuration control.",
    remediation: ["Require explicit function permissions at the server handler or policy layer.", "Deny by default and separate administrative surfaces where useful.", "Test every privileged route with lower roles and alternate methods."],
  },
  {
    slug: "ssrf",
    title: "SSRF in APIs",
    level: "Advanced",
    coverage: ["URL parameter testing", "Internal service access", "Cloud metadata basics", "Safe lab examples"],
    explanation: "SSRF occurs when a server fetches a caller-controlled URL without sufficient destination validation. The backend may reach internal services or metadata endpoints unavailable to the client.",
    importance: "API features such as webhooks, URL previews, imports, image fetchers, and stock checks often create server-side network access.",
    example: "A PortSwigger Academy stock-check lab fetches a supplied URL and can be tested against the exact internal lab address or Collaborator payload provided for the exercise.",
    testIdea: "Use a local or Academy SSRF lab to test an allowed URL, blocked scheme, redirect, and the lab-provided internal target; never probe real internal or cloud metadata services.",
    method: "POST",
    path: "/api/v1/url-preview",
    body: ['{"url":"http://collaborator-or-local-lab.example/preview"}'],
    impact: "SSRF can expose internal services, cloud credentials, sensitive metadata, or create a pivot into trusted networks.",
    remediation: ["Use a strict destination allowlist and resolve or validate addresses safely after redirects.", "Block private, loopback, link-local, and metadata ranges where not required.", "Isolate fetchers with egress controls and minimal privileges."],
  },
  {
    slug: "graphql",
    title: "GraphQL Basics",
    level: "Intermediate",
    coverage: ["Queries", "Mutations", "Introspection", "GraphQL security basics"],
    explanation: "GraphQL exposes a typed schema through queries and mutations, often at one endpoint. Clients choose fields, while resolvers must enforce authorization and input rules for every object and operation.",
    importance: "Nested selection, aliases, batching, introspection, resolver authorization, and query cost create testing needs beyond ordinary REST paths.",
    example: "A query requests the current user's orders, while an updateUserRole mutation must require an administrative permission regardless of whether introspection is enabled.",
    testIdea: "Use a local GraphQL lab to run a basic query, inspect permitted schema information, test field-level authorization with two roles, and observe depth or cost controls.",
    method: "POST",
    path: "/graphql",
    body: ['{"query":"query { me { id email orders { id total } } }"}'],
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"data":{"me":{"id":"101","email":"student@example.test","orders":[{"id":"501","total":49}]}}}'],
    impact: "Weak resolver authorization or query controls can leak fields, permit privileged mutations, and cause resource exhaustion.",
    remediation: ["Authorize in every resolver and minimize exposed fields.", "Use depth, complexity, batching, and rate controls.", "Protect schema details appropriately and return safe errors."],
  },
  {
    slug: "api-documentation",
    title: "API Documentation",
    level: "Beginner",
    coverage: ["Swagger", "OpenAPI", "Postman collection", "Reading docs for testing"],
    explanation: "OpenAPI and Swagger describe servers, paths, methods, parameters, schemas, responses, and security schemes. Postman collections provide executable examples and environment variables.",
    importance: "Documentation accelerates attack-surface mapping but may be incomplete, stale, overexposed, or reveal administrative and legacy operations.",
    example: "An OpenAPI file lists /api/v2/orders and Bearer authentication, while observed traffic reveals an undocumented /api/v1/orders/export route that still needs authorization.",
    testIdea: "Import an authorized local OpenAPI file into Postman and Burp, compare documented operations with observed traffic, and record discrepancies.",
    path: "/openapi.json",
    response: ["HTTP/1.1 200 OK", "Content-Type: application/json", "", '{"openapi":"3.0.3","paths":{"/api/v1/orders":{"get":{"security":[{"bearerAuth":[]}]}}}}'],
    impact: "Public or stale documentation can reveal sensitive operations, internal servers, schemas, and forgotten versions, though exposure alone is not always a vulnerability.",
    remediation: ["Publish the minimum appropriate documentation to the intended audience.", "Keep specifications synchronized with deployment.", "Remove secrets and internal-only server details and secure documentation endpoints."],
  },
  {
    slug: "methodology",
    title: "API Testing Methodology",
    level: "Advanced",
    coverage: ["Recon", "Endpoint discovery", "Authentication testing", "Authorization testing", "Input validation", "Rate limits", "Business logic", "Reporting"],
    explanation: "A complete API assessment moves from scope and inventory through contract analysis, identity flows, role and object matrices, input and abuse testing, business logic, evidence, remediation, and retesting.",
    importance: "A methodology prevents tunnel vision, unsafe testing, missed roles or versions, and findings that cannot be reproduced or explained.",
    example: "A consultant inventories a staging API from OpenAPI and traffic, maps three roles, tests object and function authorization, validates rate limits and workflows, then reports minimal proofs with fixes.",
    testIdea: "Perform a miniature assessment of local VAmPI or crAPI: define scope, inventory endpoints, map auth, test one control in each category, and produce a concise report.",
    path: "/api/v1/health",
    impact: "An incomplete or uncontrolled assessment can miss critical business risks, damage data, create noisy false positives, and produce unusable reports.",
    remediation: ["Use a repeatable checklist tailored to the API and business context.", "Coordinate sensitive tests and preserve clean baselines.", "Prioritize root-cause remediation and verify fixes with regression tests."],
  },
];

export const apiModules = apiSeeds.map(createApiModule);

export const apiModuleMap = Object.fromEntries(
  apiModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, ApiModule>;

const interviewConcepts = apiModules.flatMap((moduleItem) =>
  moduleItem.coverage.map((concept) => ({ concept, moduleItem })),
);

export const apiInterviewQuestions: QuestionAnswer[] = interviewConcepts
  .flatMap(({ concept, moduleItem }) => [
    {
      question: `What is ${concept} in the context of ${moduleItem.title}?`,
      answer: `${moduleItem.explanation} ${concept} should be evaluated as part of the documented contract and the server-side security controls.`,
    },
    {
      question: `How would you test ${concept} safely?`,
      answer: `${moduleItem.practicalScenario} Use only authorized lab identities and preserve a redacted baseline and result.`,
    },
  ])
  .slice(0, 110);

export type ApiLab = {
  title: string;
  level: ApiModule["level"];
  target: string;
  objective: string;
  workflow: string[];
  evidence: string;
};

export const apiLabs: ApiLab[] = [
  ["Capture API request", "Beginner", "httpbin.org or local Juice Shop", "Identify every part of a JSON API message.", ["Send a harmless request from the browser or Postman through Burp.", "Label method, path, headers, token location, body, status, and response fields.", "Redact all secret values."], "Annotated request and response."],
  ["Test GET, POST, PUT, and DELETE", "Beginner", "Disposable local API resources", "Build a method and state-change matrix.", ["Create disposable lab data.", "Send each documented method with the correct role.", "Record status, idempotency, response, and resulting server state."], "Method matrix and cleanup confirmation."],
  ["Test JWT", "Intermediate", "PortSwigger Academy JWT lab", "Understand claims and validation controls.", ["Decode the supplied lab token.", "Record algorithm, issuer, audience, subject, role, and time claims.", "Follow only the intended Academy test and verify the result manually."], "Redacted original and test token plus responses."],
  ["Test IDOR", "Intermediate", "VAmPI or an Academy access-control lab", "Check object ownership with two lab users.", ["Capture User A's valid object request.", "Replace only the object ID with User B's supplied lab object.", "Stop after the minimum read-only proof."], "Subject-object-action evidence pair."],
  ["Test BOLA", "Intermediate", "Local OWASP crAPI", "Test object-level authorization across API operations.", ["Create one object for each lab user.", "Test read and update with the other user's ID.", "Record ownership, expected denial, actual result, and state."], "BOLA matrix and redacted messages."],
  ["Test BFLA", "Advanced", "Local vulnerable API", "Verify function permissions by role.", ["Inventory one user and one admin operation.", "Replay the harmless admin operation with a user token.", "Confirm denial and that state did not change."], "Role-function matrix."],
  ["Test Mass Assignment", "Advanced", "Local VAmPI or crAPI", "Find writable fields outside the intended input model.", ["Capture a normal update request.", "Compare response and documentation fields.", "Add one lab-only protected field such as role and verify server state."], "Baseline, extra-field request, and state result."],
  ["Test Rate Limiting", "Intermediate", "Local authentication lab", "Measure a sensitive endpoint's bounded attempt control.", ["Agree a small request limit.", "Send controlled failed lab attempts.", "Record 429 behavior, Retry-After, account counters, and reset conditions."], "Timing and response table."],
  ["Test Excessive Data Exposure", "Intermediate", "Local Juice Shop or crAPI", "Compare raw JSON with required client data.", ["Capture a profile or list response.", "Classify every field by sensitivity and need.", "Check whether another role receives the same excess fields."], "Field exposure table."],
  ["Test SSRF", "Advanced", "PortSwigger Academy SSRF lab", "Prove one controlled server-side fetch.", ["Capture the lab URL-fetch request.", "Use only the supplied internal target or unique Collaborator value.", "Record the minimum interaction proof and stop."], "Request and internal or OAST evidence."],
  ["Test GraphQL basics", "Intermediate", "Local GraphQL security lab", "Inspect queries, mutations, schema, and field authorization.", ["Run a simple me query.", "Inspect permitted schema information.", "Test one field or mutation using a lower lab role and observe cost controls."], "Query, variables, response, and role conclusion."],
  ["Postman lab", "Beginner", "Local API", "Create a reusable and sanitized API collection.", ["Create base_url and secret token variables.", "Add baseline and negative requests.", "Add status and JSON field assertions, then export without secrets."], "Sanitized collection and test results."],
  ["Burp Repeater lab", "Beginner", "Local Juice Shop", "Perform controlled manual request comparison.", ["Capture one JSON request.", "Send it to Repeater and label the baseline.", "Change one parameter and compare status, body, and server state."], "Repeater request-response pair."],
  ["Curl lab", "Beginner", "httpbin.org and local API", "Reproduce API calls from the command line.", ["Send GET and POST JSON to httpbin.", "Use a lab token from an environment variable against the local API.", "Capture headers, pretty-print JSON, and sanitize command history."], "Four redacted curl commands and outputs."],
].map(([title, level, target, objective, workflow, evidence]) => ({
  title: title as string,
  level: level as ApiLab["level"],
  target: target as string,
  objective: objective as string,
  workflow: workflow as string[],
  evidence: evidence as string,
}));

export { authorizationNotice };
