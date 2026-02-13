import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <section className="pt-8 sm:pt-12">
      <Container>
        <Reveal className="max-w-4xl" delay={20}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
          <h1 className="mt-4 text-balance text-4xl leading-[1.08] text-brand sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/90">{description}</p>
        </Reveal>
        {actions ? (
          <Reveal className="mt-7 flex flex-wrap gap-3" delay={120}>
            {actions}
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
