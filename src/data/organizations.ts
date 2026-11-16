import type { Slide } from "../components/Carousel"
export interface OrganizationExperience {
  id: string
  title: string
  role: string
  period: string
  organization: string
  description: string
  photos: Slide[]
}
const photos = (prefix: string, count: number, title: string): Slide[] =>
  Array.from({ length: count }, (_, index) => ({
    src: `/images/gallery/organization/${prefix}${index + 1}.jpeg`,
    alt: `${title} — activity photo ${index + 1}`,
    caption: `${title} — Moment ${index + 1}`,
  }))
export const organizations: OrganizationExperience[] = [
  {
    id: "kmti",
    title: "KMTI",
    role: "Entrepreneurship Division Member",
    period: "2023–2024",
    organization:
      "Keluarga Mahasiswa Teknologi Informasi, Universitas Muhammadiyah Yogyakarta",
    description:
      "Served as a member of the Entrepreneurship Division at KMTI (Information Technology Student Association), Universitas Muhammadiyah Yogyakarta. Contributed to the planning and execution of divisional activities, supported team coordination, and collaborated with fellow members to carry out organizational programs.",
    photos: photos("kmti", 4, "KMTI"),
  },
  {
    id: "mataf",
    title: "MATAF UMY 2023",
    role: "Secretariat Division Member",
    period: "2023",
    organization:
      "Student Orientation Event, Universitas Muhammadiyah Yogyakarta",
    description:
      "Served as a member of the Secretariat Division for MATAF UMY 2023, supporting event administration, documentation, and coordination of secretarial tasks to facilitate the preparation and execution of the student orientation program.",
    photos: photos("mataf", 6, "MATAF UMY 2023"),
  },
  {
    id: "portek",
    title: "PORTEK 2023",
    role: "First Aid Team Member (P3K)",
    period: "2023",
    organization: "Faculty of Engineering, Universitas Muhammadiyah Yogyakarta",
    description:
      "Participated as a member of the First Aid Team (P3K) during PORTEK 2023, a faculty-wide sports event. Supported first-aid readiness and helped ensure that basic medical assistance was available throughout the event.",
    photos: photos("portek", 4, "PORTEK 2023"),
  },
]
