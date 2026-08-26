import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { certificates } from "@/data/certificates";
import { achievements } from "@/data/achievements";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.fullName} — ${profile.roles.join(", ")}.`,
};

const milestones = [
  { period: "2023 — 2026", label: "Digital Developer, Designer & Founder", company: "Self-Employed / Freelance" },
  { period: "2023 — 2025", label: "Built & developed KAMVA", company: "Marketplace platform for Cameroon" },
  { period: "2022 — 2023", label: "Certificate in General Science", company: "Government Bilingual High School Bamessin" },
  { period: "2019 — 2022", label: "GCE Advanced Level — General Science", company: "Government Bilingual High School Bamessin" },
  { period: "2016 — 2019", label: "GCE Ordinary Level", company: "Bamessin Presbyterian School" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="About"
          title="Maangeh Sam Emmanuel"
          description="A young Cameroonian developer, designer, creative founder and music lover — building products, designing interfaces and running small digital experiments."
          image="/images/about-square.jpeg"
          imageAlt="Sam Emmanuel — portrait"
        />

        {/* Story + Timeline */}
        <section className="py-16 sm:py-24">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2">
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Story
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    A developer building from a place of real{" "}
                    <span className="text-accent">necessity</span>.
                  </h2>
                  {profile.aboutStory.map((paragraph, i) => (
                    <p key={i} className={`text-base leading-relaxed text-muted ${i === 0 ? "mt-5" : "mt-4"}`}>
                      {paragraph}
                    </p>
                  ))}
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    My work today spans software development, UI/UX design, product
                    building, experimentation and entrepreneurship — each discipline
                    connected by the same goal: building things that work, look good
                    and matter.
                  </p>
                </Reveal>
              </div>

              <div className="lg:col-span-3">
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Journey
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    From a small town to building products.
                  </h2>
                </Reveal>
                <div className="relative mt-8 space-y-0 border-l border-border">
                  {milestones.map((m, i) => (
                    <Reveal key={i} delay={0.05 * i}>
                      <div className="relative pl-8 pb-8 last:pb-0">
                        <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
                        <p className="text-xs font-medium uppercase tracking-wider text-subtle">
                          {m.period}
                        </p>
                        <h3 className="mt-1 font-display text-sm font-bold">{m.label}</h3>
                        <p className="mt-0.5 text-sm text-muted">{m.company}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Image gallery */}
        <section className="section-divider py-16 sm:py-20">
          <div className="container-tight">
            <Reveal>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                <div className="col-span-2 overflow-hidden rounded-xl">
                  <Image
                    src="/images/about-square.jpeg"
                    alt="Sam Emmanuel — portrait"
                    width={1024}
                    height={1024}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 512px"
                    className="h-48 w-full object-cover object-center transition-transform duration-300 hover:scale-105 sm:h-72"
                  />
                </div>
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/about-1.jpeg"
                    alt="Sam Emmanuel — building"
                    width={600}
                    height={800}
                    sizes="(max-width: 768px) 50vw, 256px"
                    className="h-48 w-full object-cover object-center transition-transform duration-300 hover:scale-105 sm:h-72"
                  />
                </div>
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/about-2.jpeg"
                    alt="Sam Emmanuel — creative"
                    width={600}
                    height={800}
                    sizes="(max-width: 768px) 50vw, 256px"
                    className="h-48 w-full object-cover object-center transition-transform duration-300 hover:scale-105 sm:h-72"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Education + Achievements */}
        <section className="section-divider py-16 sm:py-24">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Education
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {education.degree}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    {education.institution} · {education.status}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {education.description}
                  </p>
                </Reveal>

                {certificates.length > 0 ? (
                  <div className="mt-10">
                    <Reveal>
                      <h3 className="font-display text-base font-bold">Certificates</h3>
                      <ul className="mt-4 space-y-3">
                        {certificates.map((cert) => (
                          <li key={cert.name} className="flex items-start gap-3 rounded-xl border border-border bg-elevated p-4">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <div>
                              <p className="text-sm font-medium">{cert.name}</p>
                              <p className="text-xs text-muted">{cert.summary}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                ) : null}
              </div>

              <div>
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Achievements
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    Notable achievements
                  </h2>
                </Reveal>
                <div className="mt-6 space-y-4">
                  {achievements.map((a, i) => (
                    <Reveal key={i} delay={0.05 * i}>
                      <div className="card">
                        <p className="text-xs font-medium uppercase tracking-wider text-subtle">{a.year}</p>
                        <h3 className="mt-1 font-display text-sm font-bold">{a.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{a.description}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
