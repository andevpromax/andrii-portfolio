import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { ExternalLinkIcon } from "@/components/ui/ExternalLinkIcon";
import { projects } from "@/data/projects";

function GithubSmallIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projects">
      <h2
        id="projects-heading"
        className="text-sm font-bold uppercase tracking-widest text-accent lg:sr-only"
      >
        Projects
      </h2>

      <ul className="mt-4 space-y-8 lg:mt-0" role="list">
        {projects.map((project) => (
          <li
            key={project.title}
            className="group rounded-lg border border-border/50 bg-surface/40 p-5 transition-all hover:border-accent/30 hover:bg-surface/70"
          >
            <h3 className="font-medium text-white">{project.title}</h3>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {project.description}
            </p>

            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-accent focus-visible:text-accent"
                >
                  <GithubSmallIcon className="h-4 w-4" />
                  Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-accent focus-visible:text-accent"
                >
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
