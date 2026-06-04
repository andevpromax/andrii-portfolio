import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { ExternalLinkIcon } from "@/components/ui/ExternalLinkIcon";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Section id="experience">
      <h2
        id="experience-heading"
        className="text-sm font-bold uppercase tracking-widest text-accent lg:sr-only"
      >
        Experience
      </h2>

      <ol className="group/list mt-4 space-y-12 lg:mt-0" role="list">
        {experience.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="group relative grid gap-4 rounded-lg p-4 -mx-4 pb-1 transition-all duration-200 hover:bg-surface/50 sm:grid-cols-[140px_1fr] sm:gap-8 group-has-[li:hover]/list:opacity-50 group-has-[li:hover]/list:blur-[1px] hover:!opacity-100 hover:!blur-none"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-text-muted sm:pt-1">
              {item.period}
            </span>

            <div>
              <h3 className="font-medium leading-snug text-text-primary group-hover:text-accent transition-colors">
                {item.role} ·{" "}
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:text-accent focus-visible:text-accent transition-colors"
                  >
                    {item.company}
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-white">{item.company}</span>
                )}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                {item.technologies.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
