import type { Slide } from "../components/Carousel"
export const zendoProject = {
  title: "Zendo",
  website: "https://zendo.co.id/",
  description:
    "Zendo is an on-demand mobile service platform designed to connect users with transportation, delivery, shopping, and everyday services. The application aims to simplify service access through an intuitive and user-friendly mobile experience.",
  contribution:
    "Contributed to the UI/UX design of Zendo's mobile application, focusing on creating intuitive interfaces and improving the overall user experience. The design process involved developing user flows, wireframes, high-fidelity interfaces, and interactive prototypes using Figma to support a seamless mobile service experience.",
  skills: [
    "UI/UX Design",
    "Figma",
    "User Flows",
    "Wireframing",
    "High-fidelity Design",
    "Prototyping",
  ],
}
export const zendoScreens: Slide[] = Array.from({ length: 7 }, (_, index) => ({
  src: `/images/gallery/internship/zendo${index + 1}.png`,
  alt: `Zendo mobile application — UI/UX design screenshot ${index + 1}`,
  caption: `Zendo — Mobile design ${index + 1}`,
}))
