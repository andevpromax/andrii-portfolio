import { Section } from "@/components/layout/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <Section id="contact">
      <h2
        id="contact-heading"
        className="text-sm font-bold uppercase tracking-widest text-accent lg:sr-only"
      >
        Contact
      </h2>

      <div className="mt-4 lg:mt-0">
        <p className="max-w-md text-text-secondary leading-relaxed">
          I&apos;m always open to new opportunities, collaborations, or just a
          friendly chat about web development. Feel free to reach out.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-block rounded-full border border-accent px-6 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-background focus-visible:bg-accent focus-visible:text-background"
        >
          Say Hello
        </a>

        <div className="mt-8">
          <SocialLinks />
        </div>
      </div>
    </Section>
  );
}
