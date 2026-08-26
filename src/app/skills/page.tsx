import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { skillGroups, currentlyLearning } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technologies, tools and capabilities.",
};

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Skills"
          title="Technologies & capabilities."
          description="The tools, technologies and skills I use to build digital products."
        />

        <section className="py-12 sm:py-16">
          <div className="container-tight">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, i) => (
                <Reveal key={group.id} delay={0.05 * i}>
                  <div className="card h-full">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <group.icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-base font-bold">{group.title}</h3>
                    </div>
                    <p className="mt-2 text-sm text-muted">{group.description}</p>
                    <ul className="mt-4 space-y-1.5">
                      {group.skills.map((skill) => (
                        <li key={skill} className="flex items-center gap-2 text-sm text-muted">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Currently Learning */}
            <Reveal className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Currently Learning
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {currentlyLearning.map((item) => (
                  <span
                    key={item.name}
                    className="rounded-lg border border-border bg-elevated px-3 py-2 text-sm"
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="ml-1.5 text-muted">— {item.note}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
