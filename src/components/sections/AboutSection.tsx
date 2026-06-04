import { Section } from "@/components/layout/Section";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <Section id="about">
      <h2
        id="about-heading"
        className="text-sm font-bold uppercase tracking-widest text-accent lg:sr-only"
      >
        About
      </h2>
      <div className="mt-4 space-y-4 text-text-secondary leading-relaxed lg:mt-0">
        {profile.about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
