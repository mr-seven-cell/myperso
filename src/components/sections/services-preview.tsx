import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

const preview = services.slice(0, 6);

export function ServicesPreview() {
  return (
    <section className="section-divider py-20 sm:py-28">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Services"
          title="What I can help with."
          description="Professional development and design services tailored to your needs."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((service, i) => (
            <Reveal key={service.title} delay={0.05 * i}>
              <div className="card h-full">
                <h3 className="font-display text-base font-bold">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            View all services <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
