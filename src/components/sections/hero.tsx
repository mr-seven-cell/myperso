"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100dvh] items-center border-b border-border">
      {/* Subtle background accent */}
      <div
        aria-hidden
        className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[120px] dark:bg-accent/[0.03]"
      />

      <div className="container-tight relative py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          {/* Content */}
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {profile.availability}
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              I build digital
              <br />
              products that{" "}
              <span className="text-accent">matter</span>.
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {profile.heroIntro}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href="/projects" variant="primary" size="lg">
                View My Work
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Let&apos;s Talk
              </Button>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7, ease }}
              className="mt-10 flex items-center gap-4 border-t border-border pt-6 text-sm text-muted"
            >
              <a href={`mailto:${profile.email}`} className="transition-colors hover:text-foreground">
                {profile.email}
              </a>
              <span className="h-3.5 w-px bg-border" aria-hidden />
              <span>{profile.location}</span>
            </motion.div>
          </div>

          {/* Profile image */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/profile.jpeg"
                  alt={`${profile.fullName} — ${profile.roles[0]}`}
                  width={600}
                  height={800}
                  sizes="340px"
                  priority
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              {/* Info card */}
              <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-elevated px-4 py-3 shadow-lg">
                <p className="font-display text-sm font-bold">{profile.shortName}</p>
                <p className="text-xs text-muted">{profile.location}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
