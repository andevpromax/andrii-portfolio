import type { Project } from "./types";

export const projects: Project[] = [
  {
    title: "DevPortfolio",
    description:
      "A modern personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features responsive design, smooth scrolling, and clean component architecture.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    github: "https://github.com/example/dev-portfolio",
    demo: "https://example.com",
  },
  {
    title: "TaskFlow",
    description:
      "A collaborative task management app with real-time updates, drag-and-drop organization, and team workspaces. Built for small teams that value simplicity.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSockets"],
    github: "https://github.com/example/taskflow",
  },
  {
    title: "WeatherLens",
    description:
      "A weather dashboard that visualizes forecast data with interactive charts and location-based recommendations. Focused on accessibility and mobile UX.",
    technologies: ["React", "Chart.js", "OpenWeather API", "Geolocation"],
    github: "https://github.com/example/weatherlens",
    demo: "https://example.com",
  },
];
