import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { CertificateVault } from "@/components/sections/CertificateVault";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { CredibilityRibbon } from "@/components/sections/CredibilityRibbon";
import { Hero } from "@/components/sections/Hero";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CredibilityRibbon />
        <ProjectsShowcase />
        <CapabilitiesSection />
        <CertificateVault />
        <AboutSection />
        <ContactFooter />
      </main>
    </>
  );
}
