import type { QuestionAnswer } from "./_content";

const topics = [
  "Red Team Fundamentals", "Red Team Methodology", "Reconnaissance", "Enumeration", "Initial Access", "Safe Exploitation and Validation", "Privilege Escalation", "Lateral Movement", "Persistence", "Command and Control Concepts", "Evasion and Operational Security", "Active Directory Attack Paths", "Cloud Red Teaming", "Web Application Attack Concepts", "Network Assessment Concepts", "MITRE ATT&CK for Red Team", "Reporting and Purple Teaming",
];

const templates = [
  (topic: string) => ({ question: `Define ${topic} in a professional engagement.`, answer: `${topic} must support an approved objective through a bounded, documented, and minimally invasive procedure. Its value comes from measurable control outcomes, not unrestricted access.` }),
  (topic: string) => ({ question: `Why is ${topic} important?`, answer: `${topic} can reveal whether prevention, telemetry, analytics, investigation, response, and recovery work together against a realistic but controlled hypothesis.` }),
  (topic: string) => ({ question: `How do you scope ${topic} safely?`, answer: "Name the exact assets, test identities, techniques, time window, data limits, prohibited actions, source infrastructure, communication path, stop conditions, cleanup, and evidence required before execution." }),
  (topic: string) => ({ question: `Which tools support ${topic}?`, answer: "Use the least invasive approved tool that produces sufficient evidence. Record its version, configuration, operator, target, time, output, limitations, and cleanup; tool capability never expands authorization." }),
  (topic: string) => ({ question: `What should defenders learn from ${topic}?`, answer: "Compare operator ground truth with prevention, collected telemetry, analytic behavior, analyst pivots, escalation, containment, and recovery. Document gaps without exposing sensitive defensive details unnecessarily." }),
  (topic: string) => ({ question: `What belongs in a ${topic} finding?`, answer: "Include objective, scope, preconditions, safe procedure, timestamps, evidence, observed controls, business impact, limitations, detection opportunities, recommendation, cleanup, owner, and retest criteria." }),
  (topic: string) => ({ question: `What is a common professional mistake in ${topic}?`, answer: "A common mistake is allowing tool output or technical curiosity to drive activity beyond the objective. Pause at ambiguity, prove only what is necessary, and preserve safety, evidence, communication, and cleanup discipline." }),
];

export const redTeamInterviewQuestions: QuestionAnswer[] = [
  { question: "What is the difference between a Red Team and a penetration test?", answer: "A penetration test commonly focuses on identifying and validating vulnerabilities in a defined system. A Red Team exercise is objective-driven adversary simulation across people, process, and technology, with emphasis on end-to-end prevention, detection, investigation, and response outcomes." },
  { question: "What should happen when activity approaches an unclear scope boundary?", answer: "Pause the activity, preserve the operator log, contact the exercise controller through the agreed channel, and resume only after written clarification. Ambiguity is not authorization." },
  ...topics.flatMap((topic) => templates.map((template) => template(topic))),
].slice(0, 110);
