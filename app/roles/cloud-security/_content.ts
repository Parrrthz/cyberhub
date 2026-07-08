export type QuestionAnswer = {
  question: string;
  answer: string;
};

export type CloudModule = {
  slug: string;
  phase: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  coverage: string[];
  theory: string;
  importance: string;
  realWorldExample: string;
  cloudScenario: string;
  commands: string[];
  tools: string[];
  architecture: string[];
  misconfigurations: string[];
  detection: string[];
  lab: string[];
  interviewQuestions: QuestionAnswer[];
  cheatSheet: string[];
};

type CloudSeed = Omit<
  CloudModule,
  "phase" | "description" | "lab" | "interviewQuestions" | "cheatSheet"
> & {
  labGoal: string;
};

function createCloudModule(seed: CloudSeed, index: number): CloudModule {
  return {
    ...seed,
    phase: `Phase ${index + 1}`,
    description: seed.theory,
    lab: [
      "Use only a personal training account, provider sandbox, or local emulator with synthetic data and a strict budget alert.",
      seed.labGoal,
      "Capture the effective policy, configuration, and audit event; then record the risky condition, evidence, impact, least-privilege fix, validation step, and rollback plan.",
    ],
    interviewQuestions: [
      {
        question: `What is the security objective of ${seed.title}?`,
        answer: `${seed.importance} A strong answer also identifies the control owner under the service-specific shared-responsibility model.`,
      },
      {
        question: `How would you review ${seed.title} in a cloud assessment?`,
        answer: `Inventory the resource and trust boundaries, inspect effective configuration and identity permissions, review audit evidence, test only within authorization, and validate remediation. Key checks include ${seed.coverage.slice(0, 4).join(", ")}.`,
      },
      {
        question: `How can a SOC detect a problem involving ${seed.title}?`,
        answer: `Centralize control-plane and data-plane logs, preserve actor and resource context, and alert on high-risk changes. ${seed.detection[0]}`,
      },
    ],
    cheatSheet: [
      ...seed.coverage,
      "Start with identities, resource inventory, trust boundaries, data sensitivity, internet exposure, and logging coverage.",
      "Prefer short-lived credentials, least privilege, private access, encryption, immutable logs, and tested recovery.",
      "A successful API response proves access, not authorization correctness; compare it with intended policy and business ownership.",
      "Use synthetic resources and read-only discovery first. Never weaken a production control to demonstrate risk.",
    ],
  };
}

const seeds: CloudSeed[] = [
  {
    slug: "fundamentals",
    title: "Cloud Security Fundamentals",
    level: "Beginner",
    coverage: ["Cloud computing", "IaaS", "PaaS", "SaaS", "Public cloud", "Private cloud", "Hybrid cloud", "Multi-cloud", "AWS, Azure, and GCP"],
    theory: "Cloud computing delivers on-demand infrastructure, platforms, and software through provider-managed services. Security work begins by identifying the service model, deployment model, data, identities, network paths, provider controls, and customer-owned configuration for every workload.",
    importance: "Cloud speed and API-driven administration can amplify both good controls and mistakes. A clear service inventory and ownership model prevents unmonitored assets, unmanaged identities, exposed data, and assumptions that the provider secures customer configuration.",
    realWorldExample: "A company runs customer APIs on AWS, workforce identity in Microsoft Entra ID, analytics in Google Cloud, and a SaaS CRM. One incident may cross four control planes, so ownership, logs, identities, and data flows must be mapped together.",
    cloudScenario: "A newly acquired business uploads regulated exports to an object-storage bucket. The security review identifies the data owner, region, encryption key, access policy, public-access controls, retention, logs, and incident contact before migration.",
    commands: ["aws sts get-caller-identity", "az account show --output table", "gcloud config list account project"],
    tools: ["AWS Management Console and CLI", "Azure portal and CLI", "Google Cloud console and gcloud", "Cloud asset inventory", "Architecture decision records"],
    architecture: ["Users and administrators", "Identity provider", "Cloud control plane", "IaaS / PaaS / SaaS workloads", "Central security and logging account"],
    misconfigurations: ["Unknown accounts or subscriptions", "Long-lived owner credentials", "No data classification", "Public services without business need", "Audit logs disabled or fragmented"],
    detection: ["Alert when new accounts, subscriptions, projects, regions, or root-level credentials appear outside the approved provisioning workflow.", "Compare cloud inventory with CMDB and billing data to find shadow resources.", "Track logging, encryption, backup, and public-exposure coverage as measurable controls."],
    labGoal: "Create an inventory for three synthetic workloads and classify each service model, customer responsibility, data sensitivity, identity path, exposure, logs, and recovery requirement.",
  },
  {
    slug: "cloud-architecture",
    title: "Cloud Architecture",
    level: "Beginner",
    coverage: ["Regions", "Availability zones", "Edge locations", "High availability", "Scalability", "Load balancers", "Fault tolerance"],
    theory: "Cloud architecture places workloads across regions, availability zones, networks, edge services, and managed platforms. High availability keeps a service running through expected failures; fault tolerance aims to continue with little or no interruption, while scalability changes capacity with demand.",
    importance: "Security controls must survive the same failures as the workload. Centralized dependencies, unprotected failover paths, cross-region data copies, and forgotten edge endpoints can undermine confidentiality, integrity, and availability.",
    realWorldExample: "An internet application uses a global DNS service, CDN and WAF, regional load balancer, application instances in two zones, a multi-zone database, and a separate logging account with immutable retention.",
    cloudScenario: "A zonal outage triggers failover, but the standby security group permits administration from the internet. Architecture review catches the drift before a real outage exposes the management port.",
    commands: ["aws ec2 describe-regions --query 'Regions[].RegionName'", "az account list-locations --output table", "gcloud compute regions list"],
    tools: ["Cloud architecture diagrams", "AWS Well-Architected Tool", "Azure Architecture Center", "Google Cloud Architecture Framework", "Infrastructure as code scanners"],
    architecture: ["DNS and edge protection", "Regional load balancer", "Zone A application", "Zone B application", "Multi-zone data tier", "Cross-account logs and backups"],
    misconfigurations: ["Single-zone critical service", "Failover path missing WAF or authentication", "Cross-region replicas with weaker access", "Public origin bypassing the CDN", "Backups stored with the workload credentials"],
    detection: ["Monitor changes to load balancers, listeners, DNS, routes, replication, and failover configuration.", "Test whether origin services are reachable around edge controls.", "Continuously compare primary and recovery environments for security-control parity."],
    labGoal: "Draw a two-zone web architecture, mark every trust boundary and failure mode, then design secure logging, backup, failover, and origin-access controls.",
  },
  {
    slug: "shared-responsibility",
    title: "Shared Responsibility Model",
    level: "Beginner",
    coverage: ["Security of the cloud", "Security in the cloud", "Provider duties", "Customer duties", "IaaS responsibilities", "PaaS responsibilities", "SaaS responsibilities"],
    theory: "Cloud providers secure the underlying facilities and service infrastructure, while customers remain responsible for their data, identities, access decisions, configurations, and workloads to degrees that vary by service. The exact boundary must be checked per provider and service, not memorized as one universal chart.",
    importance: "Incidents often begin in the gap between assumed and actual ownership. Knowing who patches the guest OS, configures network rules, protects credentials, enables logs, and restores data is essential for assurance and response.",
    realWorldExample: "For a virtual machine, the provider operates physical facilities and virtualization while the customer typically patches the guest OS, secures applications, manages identities, and configures network controls. A managed SaaS service shifts more operations to the provider but not customer data governance or access decisions.",
    cloudScenario: "A team assumes the provider backs up a managed database indefinitely. A destructive account action reveals that retention and recovery testing were customer configuration responsibilities.",
    commands: ["aws sts get-caller-identity", "az role assignment list --all --output table", "gcloud projects get-iam-policy PROJECT_ID --format=json"],
    tools: ["Provider service documentation", "Responsibility assignment matrix", "Control register", "Cloud security posture management", "Audit evidence repository"],
    architecture: ["Provider: facilities and foundational infrastructure", "Shared: managed service controls", "Customer: identity and configuration", "Customer: applications and data", "Governance: evidence and accountability"],
    misconfigurations: ["Unassigned patch ownership", "Backups assumed but untested", "Provider logs available but not enabled", "Customer-managed keys without recovery", "SaaS administrators outside identity governance"],
    detection: ["Map every required control to a named owner, evidence source, review frequency, and escalation path.", "Alert when customer-configurable security services or logs are disabled.", "Review provider notices and service changes against the control register."],
    labGoal: "Build a responsibility matrix for one VM, one managed database, and one SaaS application; include identity, patching, encryption, logging, backup, vulnerability management, and incident response.",
  },
  {
    slug: "iam",
    title: "Identity and Access Management",
    level: "Intermediate",
    coverage: ["Users", "Groups", "Roles", "Policies", "Least privilege", "MFA", "Temporary credentials", "Service accounts", "Permission boundaries"],
    theory: "Cloud IAM connects authenticated principals to authorized actions on resources through policies, roles, conditions, boundaries, and organizational controls. Human and workload identities should use federation and short-lived credentials instead of shared or embedded secrets.",
    importance: "Identity is a primary cloud security boundary. Excessive permissions, stale access keys, risky role trust, unmanaged service accounts, and missing MFA can turn one credential leak into broad control-plane compromise.",
    realWorldExample: "A deployment workload receives a short-lived role limited to publishing one application version, while administrators federate through the corporate identity provider with MFA and time-bound privileged access.",
    cloudScenario: "A CI role can create access keys and pass an administrator role to a compute service. The review traces this permission chain and removes the escalation path without breaking deployment.",
    commands: ["aws iam get-account-authorization-details", "az role assignment list --all --include-inherited --output table", "gcloud projects get-iam-policy PROJECT_ID --format=json", "kubectl auth can-i --list"],
    tools: ["AWS IAM Access Analyzer", "Microsoft Entra ID and Azure RBAC", "Google Cloud IAM Policy Analyzer", "CloudTrail / Activity Log / Audit Logs", "CIEM tools"],
    architecture: ["Corporate identity provider", "Federated human role", "Workload identity", "Policy evaluation", "Protected cloud resource", "Central audit trail"],
    misconfigurations: ["Wildcard administrative policies", "Long-lived access keys", "Cross-account trust without conditions", "Unused privileged accounts", "Service-account keys in repositories", "Pass-role privilege escalation"],
    detection: ["Alert on policy attachment, trust-policy changes, access-key creation, failed MFA, unusual role assumption, and privilege escalation paths.", "Review last-used data and remove stale grants through an owner-approved process.", "Analyze effective permissions, not only directly attached policies."],
    labGoal: "Review a synthetic IAM policy containing wildcard actions and risky role passing, then produce a least-privilege replacement and test matrix.",
  },
  {
    slug: "authentication-authorization",
    title: "Authentication and Authorization",
    level: "Intermediate",
    coverage: ["MFA", "SSO", "Federation", "Identity providers", "RBAC", "ABAC", "OAuth 2.0", "Conditional access"],
    theory: "Authentication proves an identity; authorization decides what that identity may do. Cloud environments combine SSO and federation with MFA, role-based or attribute-based controls, OAuth grants, workload identity, and conditional policies.",
    importance: "Strong authentication cannot compensate for excessive authorization, and precise roles cannot protect a stolen session without resilient authentication and session controls. Both layers require logs and lifecycle governance.",
    realWorldExample: "An engineer signs in through the enterprise IdP, completes phishing-resistant MFA, receives a short-lived cloud role based on team attributes, and must activate production privileges through an approved time-bound workflow.",
    cloudScenario: "A stolen OAuth refresh token continues to access a SaaS API after a password reset. Responders revoke sessions and grants, investigate consent, rotate affected credentials, and review token telemetry.",
    commands: ["aws sts get-caller-identity", "az ad signed-in-user show", "az role assignment list --assignee USER_OBJECT_ID --output table", "gcloud auth list"],
    tools: ["Microsoft Entra ID", "AWS IAM Identity Center", "Google Cloud Identity", "OAuth/OIDC debugger in a lab", "Privileged identity management"],
    architecture: ["User or workload", "Identity provider", "MFA and conditional access", "Token or role session", "Policy decision", "Cloud resource"],
    misconfigurations: ["Legacy authentication", "Weak recovery methods", "Overbroad OAuth consent", "Long session lifetime", "Roles based on unmanaged attributes", "No separation of admin identities"],
    detection: ["Correlate sign-in risk, MFA method changes, consent grants, token use, role activation, impossible travel, and resource access.", "Alert when privileged sessions originate from unmanaged devices or unfamiliar networks.", "Revoke sessions and grants during containment; password reset alone may be insufficient."],
    labGoal: "Model an OIDC sign-in and map authentication, token issuance, authorization, session revocation, logs, and failure cases without using real credentials.",
  },
  {
    slug: "storage-security",
    title: "Storage Security",
    level: "Intermediate",
    coverage: ["Object storage", "Block storage", "File storage", "Public buckets", "Encryption", "Access control", "Backups", "Data classification"],
    theory: "Cloud storage security combines data classification, identity and resource policies, network paths, encryption, versioning, retention, backups, access logging, and lifecycle controls across object, block, and file services.",
    importance: "Storage frequently contains high-value data and backups. Public exposure, broad cross-account access, weak deletion protection, unlogged reads, or shared credentials can create large confidentiality and recovery failures.",
    realWorldExample: "A private object bucket uses account-level public-access blocking, a policy requiring TLS, workload identity, provider-managed or customer-managed encryption, versioning, retention, data events, and a separate recovery account.",
    cloudScenario: "A bucket is not technically public, but an external vendor role can list and read every object. Effective-access analysis reveals the exposure that a simple public flag misses.",
    commands: ["aws s3api get-public-access-block --bucket lab-bucket", "aws s3api get-bucket-policy-status --bucket lab-bucket", "az storage account show --name LAB_ACCOUNT --resource-group LAB_RG", "gcloud storage buckets describe gs://LAB_BUCKET"],
    tools: ["AWS S3 Access Analyzer", "Microsoft Defender for Storage", "Google Security Command Center", "Data classification and DLP", "Cloud audit logs"],
    architecture: ["Data producer", "Private storage endpoint", "Object / block / file store", "Encryption key", "Audit-log destination", "Isolated backup account"],
    misconfigurations: ["Public or anonymous access", "Broad cross-account principals", "No versioning or retention", "Unencrypted sensitive data", "Backups controlled by production identity", "Data-access logs disabled"],
    detection: ["Alert on public-policy changes, anonymous access, unusual bulk reads, encryption changes, retention changes, and deletion bursts.", "Review both identity policies and resource policies to calculate effective access.", "Detect access from new principals, regions, networks, and user agents."],
    labGoal: "Inspect a synthetic object-storage policy, identify public and cross-account exposure, and design private endpoint, logging, encryption, versioning, and recovery controls.",
  },
  {
    slug: "compute-security",
    title: "Compute Security",
    level: "Intermediate",
    coverage: ["Virtual machines", "Instances", "Hardening", "Patching", "Metadata services", "Instance roles", "Secure images", "Endpoint protection"],
    theory: "Compute security protects machine images, guest operating systems, instance identity, metadata access, disks, management channels, boot integrity, patches, endpoint telemetry, and lifecycle automation.",
    importance: "A vulnerable service or exposed management port can provide workload access; an overprivileged instance role can then expand impact into the cloud control plane. Host and cloud evidence must be investigated together.",
    realWorldExample: "A hardened image pipeline scans packages, signs images, removes secrets, requires an approved instance profile, enables endpoint telemetry, blocks direct SSH, and replaces rather than manually repairs drifted instances.",
    cloudScenario: "An application-side SSRF flaw reaches an instance metadata endpoint and obtains temporary credentials. The role is overprivileged, so responders must contain both the host and the cloud session.",
    commands: ["aws ec2 describe-instances --query 'Reservations[].Instances[].{Id:InstanceId,Profile:IamInstanceProfile.Arn}'", "az vm list --show-details --output table", "gcloud compute instances list"],
    tools: ["Image builders", "Cloud vulnerability management", "EDR", "Systems management service", "Cloud audit and flow logs"],
    architecture: ["Approved image pipeline", "Private compute subnet", "Workload identity", "Metadata protection", "Management service", "Endpoint and cloud logs"],
    misconfigurations: ["Internet-exposed SSH or RDP", "Metadata protections disabled", "Overprivileged instance role", "Secrets baked into images", "Unpatched immutable image", "Missing endpoint telemetry"],
    detection: ["Correlate metadata access, credential use from a new source, instance-role API activity, process telemetry, and network flows.", "Alert on public IP attachment, management-port exposure, image changes, and instance-profile changes.", "Track patch and agent coverage by image version and workload owner."],
    labGoal: "Threat-model a web VM with metadata access, then document hardening, role reduction, private administration, patching, detection, and containment controls.",
  },
  {
    slug: "network-security",
    title: "Cloud Network Security",
    level: "Intermediate",
    coverage: ["VPC and VNet", "Subnets", "Security groups", "NSGs", "NACLs", "VPN", "Bastion hosts", "Private endpoints", "DNS"],
    theory: "Cloud network security uses virtual networks, routing, stateful workload controls, subnet controls, private endpoints, DNS, inspection, ingress and egress paths, and hybrid connectivity to constrain communication.",
    importance: "Network controls reduce reachable attack surface and limit movement, but they do not replace identity or application authorization. Effective paths depend on routes, multiple policy layers, peering, load balancers, and service-specific behavior.",
    realWorldExample: "An application receives internet traffic only through a WAF and load balancer; workloads use private subnets, databases accept traffic only from the app identity or tier, and administration uses an audited management service.",
    cloudScenario: "A security group permits TCP 22 from 0.0.0.0/0. Flow logs show constant scanning even though host authentication blocks access; the exposure is removed and the rule-creation path is investigated.",
    commands: ["aws ec2 describe-security-groups", "aws ec2 describe-route-tables", "az network nsg rule list --resource-group LAB_RG --nsg-name LAB_NSG --output table", "gcloud compute firewall-rules list"],
    tools: ["VPC flow logs", "AWS Network Access Analyzer", "Azure Network Watcher", "Google Cloud Connectivity Tests", "Cloud firewall and DNS logs"],
    architecture: ["Internet and edge controls", "Public ingress subnet", "Private application subnet", "Restricted data subnet", "Private service endpoint", "Central inspection and logs"],
    misconfigurations: ["0.0.0.0/0 or ::/0 management access", "Flat networks", "Unrestricted egress", "Peering without route review", "Public service endpoints", "DNS logs missing"],
    detection: ["Alert on broad allow rules, public IP attachment, new peering, route changes, flow-log disablement, and unusual denied or accepted traffic.", "Analyze reachability across routes, stateful controls, subnet controls, and service policies.", "Baseline egress destinations and investigate rare administrative protocols."],
    labGoal: "Review a three-tier network policy, remove broad ingress, constrain egress, add private endpoints and flow logs, and prove intended and denied paths in a diagram.",
  },
  {
    slug: "encryption",
    title: "Encryption and Key Management",
    level: "Intermediate",
    coverage: ["Encryption at rest", "Encryption in transit", "KMS", "Secrets management", "Certificates", "HSM", "Key rotation", "Envelope encryption"],
    theory: "Cloud encryption protects data with service encryption, TLS, managed key services, certificates, secrets managers, and sometimes hardware security modules. Key policy, identity access, rotation, recovery, and auditability matter as much as the algorithm.",
    importance: "Encryption can limit exposure and satisfy control requirements, but broad decrypt rights, exported keys, unmanaged certificates, or plaintext application logs can negate it. Losing a customer-managed key can also become an availability incident.",
    realWorldExample: "An application retrieves a database credential through workload identity, uses TLS to connect, encrypts records with a managed key, logs decrypt events, and separates key administration from data use.",
    cloudScenario: "A developer has both object-read and KMS-decrypt rights across production. The review splits duties and scopes decrypt conditions to the intended service and encryption context.",
    commands: ["aws kms list-keys", "aws kms get-key-policy --key-id LAB_KEY --policy-name default", "az keyvault show --name LAB_VAULT", "gcloud kms keys list --keyring=LAB_RING --location=global", "gcloud secrets list"],
    tools: ["AWS KMS and Secrets Manager", "Azure Key Vault", "Google Cloud KMS and Secret Manager", "Certificate manager", "HSM service"],
    architecture: ["Workload identity", "Secrets manager", "Data-encryption key", "KMS or HSM root key", "TLS endpoint", "Key and secret audit logs"],
    misconfigurations: ["Secrets in code or images", "Broad decrypt permissions", "Publicly trusted certificate on an unintended endpoint", "No key recovery plan", "Disabled rotation", "Sensitive plaintext in logs"],
    detection: ["Alert on key-policy changes, key disablement or deletion scheduling, secret reads at unusual volume, certificate changes, and decrypt use by new principals.", "Scan repositories, images, logs, and build artifacts for secrets using approved tools.", "Test recovery and rotation without exposing key material."],
    labGoal: "Design an envelope-encryption and secrets flow, then review a synthetic key policy for excessive administration and decrypt access.",
  },
  {
    slug: "logging-monitoring",
    title: "Cloud Logging and Monitoring",
    level: "Intermediate",
    coverage: ["Audit logs", "Access logs", "Activity logs", "Cloud logging", "Alerting", "Detections", "Retention", "Time synchronization"],
    theory: "Cloud monitoring combines control-plane audit trails, identity logs, data-access events, network flows, workload logs, configuration history, findings, metrics, and alerts in a protected central destination.",
    importance: "Cloud attacks can happen through legitimate APIs and short-lived resources. Without complete, timely, immutable logs, responders cannot identify the actor, source, action, affected resource, policy result, or scope.",
    realWorldExample: "Organization-level trails stream to a dedicated security account, storage has retention and deletion protection, SIEM rules enrich identities and resources, and coverage monitoring detects silent accounts or projects.",
    cloudScenario: "An attacker disables a project audit sink after using a stolen credential. A separate organization-level log records the sink change and triggers containment before local evidence disappears.",
    commands: ["aws cloudtrail lookup-events --max-results 20", "az monitor activity-log list --max-events 20 --output table", "gcloud logging read 'timestamp>\"2026-06-28T00:00:00Z\"' --limit=20"],
    tools: ["AWS CloudTrail and CloudWatch", "Azure Monitor and Microsoft Sentinel", "Google Cloud Logging and Security Command Center", "SIEM", "Cloud asset and configuration history"],
    architecture: ["Accounts, subscriptions, and projects", "Audit and data events", "Protected central log store", "SIEM and detections", "Case management", "Retention and evidence export"],
    misconfigurations: ["Single-account logs", "Data events omitted", "Short retention", "Security admins can delete evidence", "No coverage alarms", "Resource context not enriched"],
    detection: ["Alert on trail or sink changes, logging disablement, retention reduction, deletion, high-risk IAM changes, and first-seen administrative APIs.", "Monitor expected log volume and freshness per account, region, subscription, and project.", "Preserve original event IDs and timestamps when exporting evidence."],
    labGoal: "Analyze synthetic AWS, Azure, and GCP audit events for one identity compromise and build a normalized timeline without discarding provider-specific fields.",
  },
  {
    slug: "incident-response",
    title: "Cloud Incident Response",
    level: "Advanced",
    coverage: ["Preparation", "Detection", "Analysis", "Containment", "Eradication", "Recovery", "Account compromise", "Credential theft", "Storage exposure"],
    theory: "Cloud incident response combines identity containment, control-plane investigation, workload evidence, resource snapshots, log preservation, scope across organizations, and recovery through trusted automation. Actions must account for ephemeral assets and shared responsibility.",
    importance: "Deleting a compromised resource too early can destroy evidence, while disabling the wrong shared identity can cause an outage. Prepared roles, immutable logs, clean-room access, and tested playbooks make containment safer and faster.",
    realWorldExample: "For a leaked access key, responders preserve audit logs, identify sessions and actions, disable or revoke access, inspect created identities and persistence, scope data access, rotate dependent secrets, and recover from trusted configuration.",
    cloudScenario: "A privileged federated session creates a new role, changes a bucket policy, and reads sensitive objects. The team correlates IdP and cloud logs, contains both sessions, preserves evidence, restores policy, and notifies the data owner.",
    commands: ["aws cloudtrail lookup-events --lookup-attributes AttributeKey=Username,AttributeValue=LAB_USER", "az monitor activity-log list --caller LAB_USER --output json", "gcloud logging read 'protoPayload.authenticationInfo.principalEmail=\"analyst@example.test\"' --format=json"],
    tools: ["Provider audit logs", "Identity provider logs", "Cloud forensic snapshots", "SIEM and case management", "Infrastructure as code", "Secrets and key services"],
    architecture: ["Compromised identity or workload", "Cloud control plane", "Protected evidence account", "Clean-room responder role", "Containment automation", "Trusted recovery pipeline"],
    misconfigurations: ["No emergency access", "Responders depend on compromised identity", "Logs deletable by workload admins", "No organization-wide inventory", "Secrets cannot be rotated safely", "Recovery templates are untrusted"],
    detection: ["Correlate IdP sessions with API source, user agent, role chain, resource changes, and data access.", "Hunt for persistence: new credentials, roles, trust changes, policies, functions, scheduled jobs, keys, and log tampering.", "Validate containment by checking active sessions, alternate credentials, and repeated API activity."],
    labGoal: "Respond to a synthetic credential-theft timeline: declare scope, preserve evidence, choose containment order, hunt persistence, assess data access, and define recovery criteria.",
  },
  {
    slug: "containers-docker",
    title: "Containers and Docker Security",
    level: "Intermediate",
    coverage: ["Images", "Containers", "Registries", "Secrets", "Docker hardening", "Image scanning", "Runtime controls", "Supply chain"],
    theory: "Container security covers source, dependencies, build runners, images, signatures, registries, runtime privileges, host boundaries, secrets, networking, logging, and patch or rebuild workflows.",
    importance: "Small images are not automatically safe. Embedded secrets, vulnerable packages, privileged mode, mounted host sockets, mutable tags, and untrusted build inputs can compromise both workloads and hosts.",
    realWorldExample: "A pipeline builds from a pinned minimal base, scans dependencies, creates an SBOM, signs the digest, stores it in a private registry, and runs it as a non-root user with a read-only filesystem and restricted capabilities.",
    cloudScenario: "A web container mounts the Docker socket for convenience. Application compromise now exposes host-level container control, turning one web flaw into broader workload access.",
    commands: ["docker image inspect LAB_IMAGE", "docker history --no-trunc LAB_IMAGE", "docker ps --no-trunc", "docker scout cves LAB_IMAGE", "trivy image LAB_IMAGE"],
    tools: ["Docker", "Trivy or Docker Scout", "SBOM tooling", "Container registry scanning", "Runtime security platform"],
    architecture: ["Source and dependencies", "Isolated build runner", "Signed image and SBOM", "Private registry", "Restricted runtime", "Runtime and audit telemetry"],
    misconfigurations: ["Privileged container", "Docker socket mounted", "Root user", "Secrets in layers", "Mutable latest tag", "Untrusted base image", "Excess Linux capabilities"],
    detection: ["Alert on privileged starts, host-path or socket mounts, unexpected shells, sensitive file access, new outbound connections, and unsigned images.", "Scan images continuously and prioritize reachable vulnerabilities and exposed secrets.", "Correlate registry pull, orchestrator deployment, runtime process, and cloud identity."],
    labGoal: "Inspect a deliberately weak local image, find secret and privilege risks without running untrusted code, then write a hardened Dockerfile and deployment checklist.",
  },
  {
    slug: "kubernetes",
    title: "Kubernetes Security",
    level: "Advanced",
    coverage: ["Pods", "Namespaces", "RBAC", "Secrets", "Network policies", "Admission control", "Cluster security", "Workload identity"],
    theory: "Kubernetes security spans the API server, identities, RBAC, admission, pod security, secrets, network policies, nodes, etcd, images, namespaces, audit logs, and cloud integrations. Namespaces organize resources but are not a complete security boundary.",
    importance: "A broad service account, privileged pod, exposed dashboard, missing network policy, or unsafe admission path can enable cluster-wide impact. Kubernetes and cloud IAM permissions must be reviewed together.",
    realWorldExample: "A namespace uses default-deny network policies, dedicated service accounts, minimal RBAC, workload identity, restricted pod security, signed images, resource limits, and centralized audit and runtime telemetry.",
    cloudScenario: "A compromised pod reads its projected token and lists secrets because its service account has wildcard RBAC. The cloud workload identity also permits object-storage access, expanding scope beyond the cluster.",
    commands: ["kubectl auth can-i --list", "kubectl get pods -A -o wide", "kubectl get rolebindings,clusterrolebindings -A", "kubectl get networkpolicy -A", "kubectl get pods -A -o jsonpath='{range .items[*]}{.metadata.namespace}{\"/\"}{.metadata.name}{\"  \"}{.spec.serviceAccountName}{\"\\n\"}{end}'"],
    tools: ["kubectl", "Kubernetes audit logs", "Policy engines", "Image scanner", "Runtime security", "Managed cluster security posture tools"],
    architecture: ["Developer and CI identity", "API server and admission", "Namespace and RBAC", "Pod and service account", "Network policy", "Cloud workload identity and logs"],
    misconfigurations: ["cluster-admin bindings", "Privileged pods", "Host path mounts", "Default service account reuse", "No network policy", "Secrets exposed in manifests", "Public control plane"],
    detection: ["Alert on privileged workload creation, exec sessions, secret reads, RBAC escalation, admission changes, new cluster-admin bindings, and audit disablement.", "Correlate Kubernetes user or service account with cloud workload identity and provider API activity.", "Review effective authorization with impersonation only in an authorized lab."],
    labGoal: "Use a local training cluster to audit RBAC, pod security, service accounts, and network policies, then document a least-privilege remediation plan.",
  },
  {
    slug: "api-security",
    title: "Cloud API Security",
    level: "Intermediate",
    coverage: ["API gateway", "Authentication", "Authorization", "Rate limiting", "API keys", "JWT", "Cloud API risks", "Observability"],
    theory: "Cloud APIs require authenticated identities, object- and function-level authorization, schema validation, rate controls, secret management, private integrations, safe error handling, and request-level observability at gateway and application layers.",
    importance: "An API gateway can enforce useful controls but cannot infer business ownership. Valid tokens, API keys, or private network access do not replace per-object and per-action authorization in the service.",
    realWorldExample: "A gateway validates issuer, audience, expiry, method and route policy; the backend independently verifies tenant and object ownership, and logs a correlation ID without recording tokens or sensitive bodies.",
    cloudScenario: "A user changes `/accounts/1042` to `/accounts/1043`. The gateway accepts the valid JWT, but the service fails to check ownership, causing cloud-hosted IDOR despite strong authentication.",
    commands: ["curl -i https://api.example.test/health", "curl -i -H 'Authorization: Bearer REDACTED_LAB_TOKEN' https://api.example.test/v1/profile", "aws apigateway get-rest-apis", "az apim api list --resource-group LAB_RG --service-name LAB_APIM --output table"],
    tools: ["Burp Suite", "Postman or curl", "Cloud API gateway", "WAF", "Application and gateway logs", "Schema and dependency scanners"],
    architecture: ["Client", "Identity provider", "WAF and API gateway", "Authorization-aware service", "Private data store", "Correlated security logs"],
    misconfigurations: ["API key treated as user authorization", "JWT signature or audience mistakes", "Missing object checks", "Open management endpoint", "No rate limit", "Sensitive request logging"],
    detection: ["Alert on repeated authorization failures, object-ID enumeration, token anomalies, unusual routes, high error rates, and management API changes.", "Correlate gateway request ID with identity, application authorization decision, data access, and cloud audit logs.", "Exclude secrets and tokens from logs while retaining useful claims and correlation identifiers."],
    labGoal: "Test a deliberately vulnerable local API through a lab gateway for object authorization, JWT claims, rate limiting, and logging; record only safe proof and synthetic data.",
  },
  {
    slug: "aws",
    title: "AWS Security",
    level: "Intermediate",
    coverage: ["IAM", "EC2", "S3", "VPC", "Security groups", "CloudTrail", "CloudWatch", "KMS", "Lambda"],
    theory: "AWS security combines Organizations and accounts, IAM identities and roles, service resource policies, network controls, encryption, CloudTrail, configuration history, findings, and workload telemetry. Effective permissions can span identity, resource, boundary, session, and organization policies.",
    importance: "AWS services expose powerful APIs and service-specific policy models. Central account governance, least-privilege roles, organization trails, public-access controls, and delegated security services reduce blast radius and improve visibility.",
    realWorldExample: "A multi-account landing zone separates workloads, security logs, and backups. Administrators federate, SCPs constrain risky actions, CloudTrail is organization-wide, S3 public access is blocked, and findings flow to a security account.",
    cloudScenario: "A Lambda execution role has `s3:*` on every bucket. Application command injection could use its temporary credentials, so the team narrows permissions to one prefix and monitors anomalous API use.",
    commands: ["aws sts get-caller-identity", "aws iam get-account-summary", "aws ec2 describe-security-groups", "aws s3api list-buckets", "aws cloudtrail describe-trails", "aws kms list-keys", "aws lambda list-functions"],
    tools: ["IAM Access Analyzer", "AWS Config", "Security Hub", "GuardDuty", "CloudTrail and CloudWatch", "Inspector", "Macie"],
    architecture: ["AWS Organizations", "Federated identity", "Workload accounts", "Security and logging account", "Backup account", "Guardrails and delegated services"],
    misconfigurations: ["Root access keys", "Wildcard IAM", "Public S3", "Open security groups", "Trail gaps", "Overprivileged Lambda role", "KMS policy bypass"],
    detection: ["Prioritize root use, access-key creation, role trust changes, public bucket or security-group changes, trail changes, unusual region use, and anomalous data access.", "Use organization-level visibility and enrich account, role session, source, user agent, and resource tags.", "Review both identity and resource policies when validating exposure."],
    labGoal: "Analyze a synthetic AWS account export containing IAM, S3, EC2, CloudTrail, KMS, and Lambda findings; rank risk and write read-only validation steps.",
  },
  {
    slug: "azure",
    title: "Azure Security",
    level: "Intermediate",
    coverage: ["Microsoft Entra ID", "Azure RBAC", "Virtual Machines", "Storage Accounts", "NSG", "Key Vault", "Azure Monitor", "Defender for Cloud"],
    theory: "Azure security connects Microsoft Entra identities, management groups, subscriptions, resource groups, Azure RBAC, resource configuration, network controls, Key Vault, Azure Monitor, policy, and Defender for Cloud. Directory and Azure resource roles are related but distinct control planes.",
    importance: "Tenant-wide identity and subscription-level permissions can create broad impact. Conditional access, privileged activation, management-group policy, diagnostic settings, private access, and centralized monitoring provide layered control.",
    realWorldExample: "Users authenticate through Microsoft Entra ID, activate privileged Azure roles temporarily, subscriptions inherit policy from management groups, storage blocks public access, Key Vault uses RBAC and private endpoints, and activity logs reach a central workspace.",
    cloudScenario: "A user is not a Global Administrator but has Owner on a subscription and can assign resource roles. The assessment distinguishes directory privilege from Azure resource privilege and fixes the actual escalation path.",
    commands: ["az account show --output table", "az role assignment list --all --include-inherited --output table", "az storage account list --output table", "az network nsg list --output table", "az monitor activity-log list --max-events 20 --output table", "az keyvault list --output table"],
    tools: ["Microsoft Entra ID", "Azure Policy", "Defender for Cloud", "Azure Monitor", "Microsoft Sentinel", "Network Watcher"],
    architecture: ["Microsoft Entra tenant", "Management groups", "Subscriptions and resource groups", "Private workloads", "Central Log Analytics workspace", "Defender for Cloud and Sentinel"],
    misconfigurations: ["Permanent Owner assignments", "Public storage", "Open NSG", "Key Vault public access", "Diagnostic settings absent", "Weak conditional access", "Managed identity overprivilege"],
    detection: ["Alert on role assignments, credential changes, risky sign-ins, NSG and public-access changes, Key Vault policy changes, and diagnostic-setting deletion.", "Correlate Entra sign-ins with Azure Activity Log and resource data-plane logs.", "Review inherited RBAC and deny assignments, not just direct grants."],
    labGoal: "Review a synthetic Azure tenant and subscription snapshot for identity, RBAC, Storage, NSG, Key Vault, monitoring, and Defender findings, then prioritize remediation.",
  },
  {
    slug: "gcp",
    title: "Google Cloud Security",
    level: "Intermediate",
    coverage: ["Cloud IAM", "Compute Engine", "Cloud Storage", "VPC", "Cloud Logging", "Service accounts", "Secret Manager", "Organization policy"],
    theory: "Google Cloud security uses organizations, folders, projects, Cloud IAM, service accounts and workload identity, VPC controls, Cloud Audit Logs, organization policies, encryption and secrets services, and Security Command Center.",
    importance: "Project-level autonomy and inherited policies can hide broad access. Long-lived service-account keys, primitive roles, public storage, permissive firewalls, and logging exclusions are common high-value review areas.",
    realWorldExample: "An organization uses folders for environments, group-based IAM, workload identity instead of service-account keys, organization policies, private services, centralized audit sinks, and Security Command Center findings.",
    cloudScenario: "A CI service-account key is committed to a repository. Audit logs show use from a new network, so responders disable the key, inspect token and API activity, rotate dependent secrets, and migrate to workload identity federation.",
    commands: ["gcloud auth list", "gcloud projects get-iam-policy PROJECT_ID --format=json", "gcloud compute firewall-rules list", "gcloud storage buckets list", "gcloud logging sinks list", "gcloud iam service-accounts keys list --iam-account=LAB_SA"],
    tools: ["Security Command Center", "Cloud Asset Inventory", "Cloud Logging", "IAM Policy Analyzer", "Organization Policy Service", "Secret Manager"],
    architecture: ["Google Cloud organization", "Folders and projects", "Federated users and workloads", "VPC and services", "Central audit sink", "Security Command Center"],
    misconfigurations: ["Primitive Owner or Editor roles", "User-managed service-account keys", "allUsers storage access", "0.0.0.0/0 firewall", "Audit-log exclusions", "Secrets in instance metadata"],
    detection: ["Alert on IAM policy changes, service-account key creation, public members, firewall exposure, sink or exclusion changes, and unusual service-account use.", "Use organization-level asset and log views to find inherited access and silent projects.", "Correlate principal email, delegation chain, caller IP, user agent, method, and resource."],
    labGoal: "Analyze synthetic GCP IAM, service-account key, Storage, VPC firewall, logging sink, and Secret Manager configurations and produce a prioritized hardening plan.",
  },
  {
    slug: "cloud-threats",
    title: "Cloud Threats and Misconfigurations",
    level: "Advanced",
    coverage: ["Public buckets", "Excessive permissions", "Exposed secrets", "Weak IAM", "SSRF and metadata", "Misconfigured security groups", "Credential leakage", "Supply-chain risk"],
    theory: "Cloud threats commonly combine an initial weakness such as leaked credentials, vulnerable workloads, unsafe dependencies, or public exposure with control-plane discovery, privilege escalation, persistence, data access, and defense evasion through legitimate APIs.",
    importance: "Cloud incidents are rarely one isolated setting. Defenders must reason about attack paths across identity, workload, metadata, storage, CI/CD, organization hierarchy, logs, and recovery systems.",
    realWorldExample: "A repository leak exposes a CI credential; the principal assumes a deployment role, changes a serverless function, reads a secret, and accesses storage. Each action looks like a valid API call unless identity, source, sequence, and ownership are correlated.",
    cloudScenario: "An SSRF flaw reaches metadata, but the workload role is narrowly scoped and metadata protections are enforced. Layered controls convert a potentially broad compromise into a contained application incident.",
    commands: ["git grep -n -E 'AKIA[0-9A-Z]{16}|BEGIN (RSA |EC )?PRIVATE KEY'", "trivy fs --scanners vuln,secret,misconfig .", "aws accessanalyzer list-findings --analyzer-arn LAB_ANALYZER_ARN", "az security assessment list --output table", "gcloud scc findings list ORGANIZATION_ID --limit=20"],
    tools: ["Cloud security posture management", "CIEM", "Secret scanner", "Dependency and image scanner", "Provider threat detection", "Attack-path analysis"],
    architecture: ["Source and CI/CD", "Workload and metadata", "Cloud identity", "Control plane", "Data and secrets", "Detection, containment, and recovery"],
    misconfigurations: ["Public data", "Privilege-escalation chains", "Long-lived leaked secrets", "Metadata reachable from unsafe code", "Internet-exposed management", "Unsigned build artifacts", "Logs controlled by workload admins"],
    detection: ["Correlate secret exposure, first-seen identity use, role assumption, policy changes, metadata access, data reads, and log tampering as one attack path.", "Continuously calculate effective external and privilege access rather than scanning isolated settings.", "Prioritize reachable, exploitable paths to sensitive data and recovery systems."],
    labGoal: "Build an attack-path graph from a synthetic repository leak through CI, role assumption, serverless persistence, secret access, and object reads; add preventive and detective controls at every edge.",
  },
];

export const cloudModules = seeds.map(createCloudModule);

export const cloudModuleMap = Object.fromEntries(
  cloudModules.map((moduleItem) => [moduleItem.slug, moduleItem]),
) as Record<string, CloudModule>;

const questionTemplates = [
  (moduleItem: CloudModule) => ({ question: `Define ${moduleItem.title} in one practical sentence.`, answer: moduleItem.theory }),
  (moduleItem: CloudModule) => ({ question: `Why does ${moduleItem.title} matter to a VAPT assessor?`, answer: `${moduleItem.importance} Validate only authorized resources and record minimally invasive evidence.` }),
  (moduleItem: CloudModule) => ({ question: `What is a common ${moduleItem.title} misconfiguration?`, answer: `${moduleItem.misconfigurations[0]}. Confirm effective access and business ownership before assigning severity.` }),
  (moduleItem: CloudModule) => ({ question: `How should a SOC monitor ${moduleItem.title}?`, answer: moduleItem.detection[0] }),
  (moduleItem: CloudModule) => ({ question: `Which evidence supports a ${moduleItem.title} review?`, answer: `Use configuration history, effective permissions, provider audit events, identity logs, network or data-access telemetry, and ownership records. Relevant tools include ${moduleItem.tools.slice(0, 3).join(", ")}.` }),
  (moduleItem: CloudModule) => ({ question: `How would you remediate risk in ${moduleItem.title}?`, answer: `Remove unnecessary exposure, enforce least privilege and short-lived identity, protect data and logs, validate from the intended trust path, monitor for recurrence, and document rollback. Address ${moduleItem.misconfigurations.slice(0, 3).join(", ")}.` }),
];

export const cloudInterviewQuestions: QuestionAnswer[] = [
  {
    question: "What is the difference between security of the cloud and security in the cloud?",
    answer: "The provider secures foundational cloud infrastructure and managed service components, while the customer secures its data, identities, workloads, access decisions, and configurations to a degree that varies by service.",
  },
  {
    question: "What is the first step in a cloud security assessment?",
    answer: "Confirm authorization and scope, then inventory organizations, accounts, subscriptions, projects, regions, identities, workloads, data, network paths, logs, and named owners before testing controls.",
  },
  ...cloudModules.flatMap((moduleItem) =>
    questionTemplates.map((template) => template(moduleItem)),
  ),
].slice(0, 110);

export type CloudLab = {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  objective: string;
  evidence: string[];
  workflow: string[];
  deliverable: string;
};

export const cloudLabs: CloudLab[] = [
  { title: "IAM Least-Privilege Review", level: "Beginner", objective: "Find wildcard access and an escalation path in synthetic AWS, Azure, and GCP policies.", evidence: ["Sanitized policies", "Role trust and assignments", "Resource inventory"], workflow: ["Map principals to effective actions.", "Identify unused and privilege-changing permissions.", "Write narrower policies and validation tests."], deliverable: "An access matrix, attack path, revised policy, and test plan." },
  { title: "Public Bucket Investigation", level: "Beginner", objective: "Distinguish public, cross-account, and authenticated exposure without uploading sensitive data.", evidence: ["Synthetic bucket policy", "Public-access settings", "Data-access events"], workflow: ["Classify the data and intended users.", "Calculate effective access.", "Review reads, preserve evidence, and design private access."], deliverable: "Exposure finding, impact statement, timeline, and remediation." },
  { title: "Security Group and NSG Audit", level: "Beginner", objective: "Review broad ingress, egress, and management exposure across providers.", evidence: ["Security-group export", "NSG rules", "Firewall and route data"], workflow: ["Map each rule to an owner and workload.", "Identify reachable management and database paths.", "Replace broad rules and specify flow-log validation."], deliverable: "Reachability diagram and prioritized rule-change plan." },
  { title: "Cloud Logging Coverage", level: "Intermediate", objective: "Find audit blind spots and design protected central collection.", evidence: ["Trail, diagnostic-setting, and sink exports", "Retention settings", "Sample control-plane events"], workflow: ["Measure account and region coverage.", "Review data events, retention, and deletion rights.", "Create coverage and tamper alerts."], deliverable: "Coverage matrix, architecture diagram, and three detections." },
  { title: "Secrets Exposure Response", level: "Intermediate", objective: "Respond to a synthetic key committed to a repository.", evidence: ["Redacted commit history", "Identity last-used data", "Provider audit events"], workflow: ["Preserve evidence without printing the secret.", "Disable and rotate safely.", "Scope use, persistence, and dependent systems."], deliverable: "Containment timeline, scope, root cause, and migration to workload identity." },
  { title: "Docker Hardening", level: "Intermediate", objective: "Review a local training image for secret, package, user, and runtime risks.", evidence: ["Dockerfile", "Image metadata", "Scanner results"], workflow: ["Inspect without executing untrusted content.", "Prioritize reachable risks.", "Create a non-root, minimal, signed-image design."], deliverable: "Hardened Dockerfile checklist and risk comparison." },
  { title: "Kubernetes Authorization", level: "Advanced", objective: "Identify excessive RBAC and unsafe pod settings in a local lab cluster.", evidence: ["RBAC manifests", "Pod specifications", "Audit events"], workflow: ["Map subjects, roles, and bindings.", "Review service accounts and pod privileges.", "Apply least privilege and default-deny design."], deliverable: "RBAC graph, risky paths, fixed manifests, and verification commands." },
  { title: "Cloud Incident Response", level: "Advanced", objective: "Investigate a synthetic federated-session compromise across identity, storage, and serverless services.", evidence: ["IdP sign-ins", "Cloud audit events", "Configuration history", "Data-access logs"], workflow: ["Build the session and API timeline.", "Preserve logs and identify persistence.", "Contain identity and resources, then define recovery criteria."], deliverable: "Incident report with facts, scope, containment, gaps, and recovery validation." },
  { title: "Multi-Cloud Misconfiguration Hunt", level: "Advanced", objective: "Prioritize realistic findings across AWS, Azure, and GCP by attack path and business impact.", evidence: ["Asset inventory", "IAM and network exports", "Storage and logging settings"], workflow: ["Normalize ownership and sensitivity.", "Connect identity, exposure, data, and logging weaknesses.", "Rank reachable paths and compensating controls."], deliverable: "Top-ten risk register with evidence and phased remediation." },
  { title: "API Gateway Security", level: "Intermediate", objective: "Test a local API for authentication, object authorization, rate limiting, and useful logging.", evidence: ["Synthetic API specification", "Lab JWT claims", "Gateway and application logs"], workflow: ["Map methods and trust boundaries.", "Test valid and invalid identity and object cases.", "Correlate gateway and application decisions."], deliverable: "Safe test record, authorization matrix, detections, and fixes." },
];
