export interface JourneyEntry {
  id: string
  role: string
  company: string
  dates: string
  overview: string
  responsibilities: string[]
  tools: string[]
}
export const journey: JourneyEntry[] = [
  {
    id: "jababeka",
    role: "System Analyst Intern",
    company: "PT Grahabuana Cikarang (Jababeka Group)",
    dates: "September 2026 — Present",
    overview:
      "Translating business needs into structured requirements and development-ready tasks.",
    responsibilities: [
      "Analyze business processes and identify functional requirements.",
      "Prepare Business Requirement Documents and document As-is and To-be processes.",
      "Create flowcharts, use case diagrams, and UI/UX mockups in Figma.",
      "Translate business requirements into development tasks.",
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
