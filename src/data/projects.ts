import type { Slide } from "../components/Carousel"
const images = import.meta.glob("../imports/image*.png", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>
const screen = (number: number, caption: string): Slide => ({
  src: images[`../imports/image-${number}.png`],
  alt: caption,
  caption,
})
export interface Project {
  liveUrl?: string
  id: string
  title: string
  category: string
  description: string
  role: string
  tech: string[]
  features: string[]
  screens: Slide[]
  context: string
  approach: string
}
export const projects: Project[] = [
  {
    id: "01",
    liveUrl: "https://e-poinsmandakuras.com/",
    title: "E-Poin SMANDA Kuras",
    category: "SCHOOL MANAGEMENT / FULL-STACK",
    description:
      "A connected workspace for student point management, from recording violations to preparing monthly reports.",
    role: "System Analysis · UI/UX · Full-Stack Development",
    tech: ["React", "Vite", "Laravel", "PHP", "MySQL"],
    features: [
      "Student point management",
      "Admin and Duty Teacher roles",
      "Violation logging",
      "Monthly reports",
      "Teacher account registration",
    ],
    screens: [
      screen(1, "E-Poin — Landing page"),
      screen(8, "E-Poin — Admin dashboard"),
      screen(3, "E-Poin — Duty teacher dashboard"),
      screen(4, "E-Poin — Reports"),
      screen(2, "E-Poin — System information"),
      screen(9, "E-Poin — Mobile landing"),
      screen(10, "E-Poin — Mobile view 2"),
      screen(11, "E-Poin — Mobile view 3"),
      screen(12, "E-Poin — Mobile view 4"),
      screen(13, "E-Poin — Mobile view 5"),
    ],
    context:
      "Student point management involves different responsibilities for administrators and duty teachers, along with accessible violation records and recurring reports.",
    approach:
      "The application connects role-based interfaces, violation logging, teacher registration, and monthly reporting through a React frontend and Laravel backend with MySQL.",
  },
  {
    id: "02",
    liveUrl: "https://perpusbernasbetuah.com/",
    title: "SMAN Bernas Binsus Library System",
    category: "LIBRARY SYSTEM / FULL-STACK",
    description:
      "A digital library workflow connecting book discovery, borrowing, visit records, and reporting.",
    role: "System Analysis · UI/UX · Full-Stack Development",
    tech: ["Laravel", "PHP", "MySQL"],
    features: [
      "Book search",
      "Borrowing management",
      "Barcode scanning",
      "Visit recording",
      "PDF reports",
    ],
    screens: [
      screen(14, "Library — Landing page"),
      screen(15, "Library — Book catalog"),
      screen(16, "Library — Login"),
      screen(17, "Library — Dashboard"),
      screen(18, "Library — Book management"),
      screen(19, "Library — Member management"),
      screen(20, "Library — Borrowing"),
      screen(21, "Library — Reports"),
      screen(22, "Library — Sanctions"),
      screen(23, "Library — Visit recording"),
    ],
    context:
      "A school library needs an organized way to connect its catalog, borrowing records, and daily visits.",
    approach:
      "A Laravel and MySQL application brings book search, barcode scanning, borrowing management, visit recording, and PDF reporting into a single workflow.",
  },
  {
    id: "03",
    title: "Kopi Desa POS",
    category: "POINT OF SALE / UI/UX DESIGN",
    description:
      "An interface design for the coffee shop cashier workflow, from order entry to payment and transaction history.",
    role: "UI/UX Design",
    tech: ["Figma", "Prototyping"],
    features: [
      "Order input",
      "Payment interfaces",
      "Transaction history",
      "Sales dashboard",
    ],
    screens: [
      screen(35, "Kopi Desa — Dashboard"),
      screen(34, "Kopi Desa — Login"),
      screen(36, "Kopi Desa — Order input"),
      screen(37, "Kopi Desa — Menu detail"),
      screen(38, "Kopi Desa — Order validation"),
      screen(45, "Kopi Desa — Menu information"),
      screen(39, "Kopi Desa — Transaction search"),
      screen(40, "Kopi Desa — Receipt"),
      screen(41, "Kopi Desa — Payment options"),
      screen(42, "Kopi Desa — Card payment"),
      screen(43, "Kopi Desa — Cash payment"),
      screen(44, "Kopi Desa — QRIS payment"),
    ],
    context:
      "A local coffee shop cashier interface needs a clear path between taking orders and completing payment.",
    approach:
      "The design covers the cashier journey through order input, payment methods, transaction records, and a sales dashboard. This is a UI/UX design project.",
  },
]
