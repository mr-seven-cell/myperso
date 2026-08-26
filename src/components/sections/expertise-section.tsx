import { Code2, Palette, Rocket, Briefcase } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const expertise = [
  {
    icon: Code2,
    title: "Software Development",
    description: "Building robust applications with modern technologies and clean architecture.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Designing intuitive interfaces that users love, from concept to prototype.",
  },
  {
    icon: Rocket,
    title: "Product Building",
    description: "Turning ideas into functional digital products that solve real problems.",
  },
  {
    icon: Briefcase,
    title: "Entrepreneurship",
    description: "Building businesses and digital ventures from the ground up.",
  },
];

export function ExpertiseSection() {
  return (
    <section className="section-divider py-20 sm:py-28">
      <div className="container-tight">
        <SectionHeading
          eyebrow="What I Do"
          title="Building across the full stack."
          description="From code to design, I create complete digital experiences."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <div className="card card-interactive h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-200 group-hover:bg-accent/15">
                  <item.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-display text-base font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
