import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { IntroSection } from "@/components/sections/intro-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { ProjectsFeatured } from "@/components/sections/projects-featured";
import { ServicesPreview } from "@/components/sections/services-preview";
import { CTASection } from "@/components/sections/cta-section";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <IntroSection />
        <ExpertiseSection />
        <ProjectsFeatured />
        <ServicesPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
