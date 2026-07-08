export type InterviewQuestion = {
  role: string;
  question: string;
  shortAnswer: string;
};

export const interviewQuestions: InterviewQuestion[] = [
  {
    role: "VAPT",
    question: "What is the difference between vulnerability assessment and penetration testing?",
    shortAnswer:
      "Vulnerability assessment identifies and prioritizes weaknesses. Penetration testing safely validates exploitability and business impact.",
  },
  {
    role: "VAPT",
    question: "Why is the OSI model useful for security testing?",
    shortAnswer:
      "It helps map issues to layers, such as physical access, switching, routing, transport ports, TLS, sessions, and application behavior.",
  },
  {
    role: "Networking",
    question: "What is the difference between TCP and UDP?",
    shortAnswer:
      "TCP is connection-oriented and reliable. UDP is connectionless, faster, and commonly used where speed matters more than guaranteed delivery.",
  },
  {
    role: "Networking",
    question: "What is DNS?",
    shortAnswer:
      "DNS translates domain names into IP addresses and is important for browsing, email routing, recon, and incident investigations.",
  },
  {
    role: "SOC",
    question: "What is alert triage?",
    shortAnswer:
      "Alert triage is the process of reviewing security alerts, checking evidence, removing false positives, and escalating real incidents.",
  },
  {
    role: "Cloud Security",
    question: "What does least privilege mean?",
    shortAnswer:
      "Users, services, and systems should have only the permissions required to perform their job, nothing extra.",
  },
  {
    role: "DFIR",
    question: "Why is chain of custody important?",
    shortAnswer:
      "It proves evidence was collected, handled, stored, and transferred in a reliable and traceable way.",
  },
  {
    role: "Web Security",
    question: "What is IDOR?",
    shortAnswer:
      "Insecure Direct Object Reference happens when an application exposes objects by ID and fails to verify whether the user is allowed to access them.",
  },
];
