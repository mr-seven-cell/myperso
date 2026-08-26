import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="section-divider py-20 sm:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface px-8 py-16 text-center sm:px-16 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Let&apos;s build something
            </p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Have an idea?
              <br />
              Let&apos;s make it real.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
              Whether it&apos;s a website, a web application, or a digital product — I&apos;d love to hear about it.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" variant="primary" size="lg">
                Get in touch
              </Button>
              <Button href="/cv" variant="secondary" size="lg">
                View CV
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
