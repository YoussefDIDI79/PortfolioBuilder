import { useAOS } from "@/hooks/use-aos";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { ExpertiseSection } from "@/components/expertise-section";
import { TeamSection } from "@/components/team-section";
import { ProjectsSection } from "@/components/projects-section";
import { ProcessSection } from "@/components/process-section";
import { TechnologiesSection } from "@/components/technologies-section";
import { WhyChooseSection } from "@/components/why-choose-section";
import { FAQSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  useAOS();

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ExpertiseSection />
      <TeamSection />
      <ProjectsSection />
      <ProcessSection />
      <TechnologiesSection />
      <WhyChooseSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
