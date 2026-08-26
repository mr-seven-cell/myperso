import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Professional development and design services.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Services"
          title="What I can help with."
          description="Professional development and design services tailored to your needs."
        />

        <section className="py-12 sm:py-16">
          <div className="container-tight">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={0.04 * i}>
                  <div className="card h-full">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <service.icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                    {service.deliverables.length > 0 && (
                      <ul className="mt-3 space-y-1">
                        {service.deliverables.slice(0, 3).map((d) => (
                          <li key={d} className="flex items-start gap-2 text-xs text-subtle">
                            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-divider py-16 sm:py-20">
          <div className="container-tight">
            <SectionHeading
              eyebrow="Get Started"
              title="Ready to build something?"
              description="Let's discuss your project and how I can help."
            />
            <Reveal className="mt-6">
              <Button href="/contact" variant="primary" size="lg">
                Get in touch
              </Button>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
