import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { HackathonsSection } from "@/components/sections/HackathonsSection";
import { TeachingSection } from "@/components/sections/TeachingSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { BeyondSection } from "@/components/sections/BeyondSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Nav current="/" />
      <main id="content">
        <Hero />
        <AboutSection />
        <JourneyTimeline />
        <ProjectsSection />
        <ResearchSection />
        <HackathonsSection />
        <TeachingSection />
        <ExperienceSection />
        <BeyondSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
