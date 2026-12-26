import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { CoffeeChapter } from "@/components/sections/CoffeeChapter";
import { CertificateVault } from "@/components/sections/CertificateVault";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { EngineeringFocus } from "@/components/sections/EngineeringFocus";
import { Hero } from "@/components/sections/Hero";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutSection />
        <CoffeeChapter className="coffee-chapter--projects">
          <ProjectsShowcase />
          <CapabilitiesSection />
        </CoffeeChapter>
        <EngineeringFocus />
        <CertificateVault />
        <CoffeeChapter className="coffee-chapter--contact">
          <ContactFooter />
        </CoffeeChapter>
      </main>
    </>
  );
}
