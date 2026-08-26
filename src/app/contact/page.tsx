import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/ui/social-icon";
import { Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for projects, collaborations or just to say hello.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Contact"
          title="Get in touch."
          description="Have a project in mind or just want to say hello? I'd love to hear from you."
        />

        <section className="py-12 sm:py-16">
          <div className="container-tight">
            <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-12">
              <Reveal>
                <ContactForm />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="space-y-6">
                  <div className="card">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <a href="mailto:hello@myperso.site" className="text-sm text-muted transition-colors hover:text-foreground">
                          hello@myperso.site
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-muted">Buea, Cameroon</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-subtle">Social</p>
                    <div className="mt-3 flex items-center gap-3">
                      {socials.filter((s) => s.url).map((s) => (
                        <a
                          key={s.label}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:text-foreground"
                          aria-label={s.label}
                        >
                          <SocialIcon icon={s.icon} />
                        </a>
                      ))}
                      {socials.filter((s) => s.url).length === 0 && (
                        <p className="text-sm text-muted">Social links coming soon.</p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
