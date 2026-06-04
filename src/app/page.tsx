import { Sidebar } from "@/components/layout/Sidebar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";

export default function Home() {
  return (
    <div className="mx-auto max-w-screen-xl lg:flex lg:justify-between lg:gap-4">
      <CursorSpotlight />
      <Sidebar />

      <main id="main-content" className="px-6 pb-24 md:px-12 lg:w-1/2 lg:py-24 lg:px-16 xl:px-24">
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
    </div>
  );
}
