import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectFilters } from "@/components/projects/project-filters";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of projects I've built or am currently building.",
};

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Projects"
          title="Selected work."
          description="Projects I've built or am currently building."
        />
        <section className="py-12 sm:py-16">
          <div className="container-tight">
            <ProjectFilters />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
