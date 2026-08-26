import Link from "next/link";
import { navigation } from "@/data/navigation";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/ui/social-icon";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-tight py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-lg font-bold tracking-tight">
              myperso
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Software developer, UI/UX builder, and digital product creator based in Cameroon.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-foreground"
                  aria-label={s.label}
                >
                  <SocialIcon icon={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle">Navigation</h3>
            <ul className="mt-3 space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle">Explore</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/projects" className="text-sm text-muted transition-colors hover:text-foreground">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/skills" className="text-sm text-muted transition-colors hover:text-foreground">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/cv" className="text-sm text-muted transition-colors hover:text-foreground">
                  Download CV
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle">Contact</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="mailto:hello@myperso.site"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  hello@myperso.site
                </a>
              </li>
              <li>
                <span className="text-sm text-muted">Buea, Cameroon</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-subtle">
            &copy; {new Date().getFullYear()} myperso. All rights reserved.
          </p>
          <a
            href="#main"
            className="text-xs text-subtle transition-colors hover:text-foreground"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
