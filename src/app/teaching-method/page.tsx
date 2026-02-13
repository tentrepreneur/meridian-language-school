import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { ArrowRightIcon, BookIcon, PathIcon, SparkIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import {
  adaptiveLessonExamples,
  comparisonRows,
  learningJourney,
  methodPillars,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Teaching Method",
  description:
    "A structured, professor-informed methodology that adapts to each learner through personalized, activity-based 1-to-1 teaching.",
};

const methodIcons = [BookIcon, PathIcon, SparkIcon, BookIcon];

export default function TeachingMethodPage() {
  return (
    <>
      <PageHeader
        eyebrow="Teaching Method"
        title="A specific methodology, not generic conversation practice."
        description="Our approach combines academic structure with adaptive delivery. Students receive clear progression while lessons remain human, interest-led, and responsive in real time."
        actions={
          <>
            <Link href="/contact" className="btn-primary group px-6 py-3 text-sm">
              Start a Conversation
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link href="/teachers" className="btn-secondary px-6 py-3 text-sm">
              Meet the Teaching Team
            </Link>
          </>
        }
      />

      <section className="pt-12 sm:pt-16">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal delay={40} variant="left">
              <div className="media-frame aspect-[3/2]">
                <Image
                  src="/images/method-structured.png"
                  alt="Structured lesson planning materials and guided methodology"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="media-image"
                />
              </div>
            </Reveal>

            <Reveal delay={120} variant="right">
              <div className="media-frame aspect-[3/2]">
                <Image
                  src="/images/teachers-faculty.png"
                  alt="Teacher explaining communication strategy during a one-to-one coaching session"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="media-image"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {methodPillars.map((pillar, idx) => {
              const Icon = methodIcons[idx];
              return (
                <Reveal key={pillar.title} delay={60 + idx * 70} variant="up">
                  <article className="hover-lift card-pop h-full rounded-2xl border border-border bg-surface p-6">
                    <div className="inline-flex rounded-xl border border-border bg-background p-2.5 text-brand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 text-2xl text-brand">{pillar.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-surface-strong p-8 sm:p-10" delay={40} variant="up">
            <h2 className="text-3xl text-brand sm:text-4xl">Method sequence at a glance</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              Personalization is guided by structure. Every learner experiences the same framework,
              adapted to individual goals.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {learningJourney.map((step, idx) => (
                <Reveal key={step.stage} delay={80 + idx * 60} variant="up">
                  <article className="card-pop rounded-2xl border border-border bg-surface p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      Step {step.stage}
                    </p>
                    <h3 className="mt-2 text-xl text-brand">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{step.description}</p>
                    <div
                      className="mt-4 h-1 rounded-full bg-brand/20"
                      style={{ width: `${32 + idx * 11}px` }}
                      aria-hidden="true"
                    />
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-surface p-8 sm:p-10" delay={40} variant="up">
            <h2 className="text-3xl text-brand">Adaptive lesson design in practice</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              Sessions can vary significantly by student profile while still following the same
              pedagogical logic.
            </p>

            <div className="mt-6 media-frame aspect-[4/3] md:aspect-[16/9]">
              <Image
                src="/images/hero-home.png"
                alt="Adaptive one-to-one communication coaching in a premium online session"
                fill
                quality={95}
                sizes="100vw"
                className="media-image"
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {adaptiveLessonExamples.map((example, idx) => (
                <Reveal key={example} delay={90 + idx * 60} variant="up">
                  <article className="card-pop rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {example}
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal delay={40} variant="up">
            <h2 className="text-3xl text-brand sm:text-4xl">How this differs from textbook models</h2>
          </Reveal>

          <Reveal className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface" delay={120} variant="up">
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="bg-surface-strong text-brand">
                  <th className="border-b border-border px-4 py-3 font-semibold sm:px-6">Area</th>
                  <th className="border-b border-border px-4 py-3 font-semibold sm:px-6">
                    Traditional Classroom
                  </th>
                  <th className="border-b border-border px-4 py-3 font-semibold sm:px-6">
                    Meridian Method
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.area} className="align-top">
                    <td className="border-b border-border px-4 py-4 font-semibold text-brand sm:px-6">
                      {row.area}
                    </td>
                    <td className="border-b border-border px-4 py-4 text-foreground/90 sm:px-6">
                      {row.traditional}
                    </td>
                    <td className="border-b border-border px-4 py-4 text-foreground/90 sm:px-6">
                      {row.school}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      <section className="pb-6 pt-12 sm:pb-10 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-brand/20 bg-brand p-8 text-white sm:p-10" delay={40} variant="up">
            <h2 className="text-3xl sm:text-4xl">Academic credibility, practical delivery</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg">
              The method was co-developed with professor-level input, then tuned for practical
              one-to-one sessions. The result is rigorous without becoming rigid.
            </p>
            <Link href="/contact" className="btn-light mt-7 px-6 py-3 text-sm">
              Discuss Your Learning Goals
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
