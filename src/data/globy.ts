import type { Slide } from "../components/Carousel"
export const globyFigmaUrl =
  "https://www.figma.com/design/CyCWqJYarDEjAYurTxO4B2/GLOBY?node-id=2441-970"
export const globyScreens: Slide[] = Array.from({ length: 7 }, (_, index) => ({
  src: `/images/gallery/internship/wesclic${index + 1}.png`,
  alt:
    index === 0
      ? "Globy Learning Management System — login interface design"
      : index === 1
        ? "Globy Learning Management System — admin dashboard design"
        : `Globy — UI/UX design preview ${index + 1}`,
  caption:
    index === 0
      ? "Globy — Login"
      : index === 1
        ? "Globy — Admin dashboard"
        : `Globy — Design preview ${index + 1}`,
}))
