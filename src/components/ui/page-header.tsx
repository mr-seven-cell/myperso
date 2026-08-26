import Image from "next/image";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeaderProps) {
  const hasImage = Boolean(image);

  return (
    <section className="pt-24 pb-8 sm:pt-32 sm:pb-12">
      <div className="container-tight">
        <div
          className={cn(
            "grid items-center gap-10 lg:gap-16",
            hasImage && "lg:grid-cols-[280px_1fr] xl:grid-cols-[320px_1fr]"
          )}
        >
          {hasImage ? (
            <Reveal>
              <div className="overflow-hidden rounded-xl border border-border">
                <Image
                  src={image!}
                  alt={imageAlt ?? title}
                  width={640}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </Reveal>
          ) : null}

          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
