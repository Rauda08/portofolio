export interface JourneyEntry {
  id: string
  role: string
  company: string
  dates: string
  overview?: string
  responsibilities: string[]
  tools: string[]
}
export const journey: JourneyEntry[] = [
  {
    id: "jababeka",
    role: "System Analyst Intern",
    company: "PT Grahabuana Cikarang (Jababeka Group)",
    dates: "September 2026 — Present",
    responsibilities: [
      "Requirement Gathering & Stakeholder Assessment",
      "Business Process & System Analysis",
      "BRD Documentation",
      "Functional Requirements & Business Rules",
      "Flowchart & Use Case Modeling",
      "UI Mockup & Interactive Prototyping",
      "User Acceptance Testing (UAT)",
      "Requirement Validation & Design Refinement",
    ],
    tools: [
      "Business Process Analysis",
      "BRD",
      "As-is / To-be",
      "Flowchart",
      "UML",
      "Figma",
    ],
  },
  {
    id: "wesclik",
    role: "UI/UX Designer Intern",
    company: "PT Wesclic Indonesia Neotech",
    dates: "April 2025 — July 2025",
    overview:
      "UI/UX design for Globy, a learning management system, and Zendo, an on-demand mobile service platform, during the internship at PT Wesclic Indonesia Neotech.",
    responsibilities: [
      "Design user flows and wireframes for Globy and Zendo.",
      "Develop high-fidelity interface designs and interactive prototypes.",
      "Collaborate with product and development teams.",
    ],
    tools: [
      "Figma",
      "User Flows",
      "Wireframing",
      "High-fidelity Design",
      "Prototyping",
    ],
  },
]
