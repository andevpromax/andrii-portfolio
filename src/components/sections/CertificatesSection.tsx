import { Section } from "@/components/layout/Section";
import { ExternalLinkIcon } from "@/components/ui/ExternalLinkIcon";
import { certificates } from "@/data/certificates";

export function CertificatesSection() {
  return (
    <Section id="certificates">
      <h2
        id="certificates-heading"
        className="text-sm font-bold uppercase tracking-widest text-accent lg:sr-only"
      >
        Certificates
      </h2>

      <ol className="mt-4 space-y-8 lg:mt-0" role="list">
        {certificates.map((cert) => (
          <li
            key={cert.title}
            className="group relative grid gap-2 sm:grid-cols-[80px_1fr] sm:gap-6"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-text-muted sm:pt-0.5">
              {cert.date}
            </span>

            <div>
              <h3 className="font-medium leading-snug text-text-primary">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-accent focus-visible:text-accent"
                  >
                    {cert.title}
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-white">{cert.title}</span>
                )}
              </h3>
              <p className="mt-1 text-sm text-text-secondary">{cert.issuer}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
