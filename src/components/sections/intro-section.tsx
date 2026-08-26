import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

export function IntroSection() {
  return (
    <section id="intro" className="py-20 sm:py-28">
      <div className="container-tight">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            About Me
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            {profile.homeIntro}
          </p>
          <div className="mt-8">
            <Button href="/about" variant="ghost">
              Read my full story &rarr;
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
