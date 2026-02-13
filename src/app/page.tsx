import type { Metadata } from "next";
import type { ReactElement, SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import {
  ArrowRightIcon,
  BookIcon,
  PathIcon,
  ShieldIcon,
  SparkIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  adaptiveLessonExamples,
  contactDetails,
  heroHighlights,
  learnerProfile,
  learningJourney,
  siteName,
  siteTagline,
  trustSignals,
  type TrustIcon,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Home",
  description:
    "A premium, school-first online English environment for advanced speakers seeking natural fluency and confidence.",
};

const trustIconMap: Record<TrustIcon, (props: SVGProps<SVGSVGElement>) => ReactElement> = {
  shield: ShieldIcon,
  path: PathIcon,
  book: BookIcon,
  spark: SparkIcon,
};

export default function HomePage() {
  return (
    <>
      <section className="pt-8 sm:pt-12">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
            <Reveal
              className="rounded-3xl border border-border bg-surface px-8 py-10 shadow-[0_24px_56px_rgba(30,52,74,0.12)] sm:px-12 sm:py-14"
              delay={20}
              variant="left"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Premium Online English Institute
              </p>
              <h1 className="mt-5 max-w-4xl text-balance text-4xl leading-[1.08] text-brand sm:text-6xl">
                Fluency that sounds natural in real conversation.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/90">
                {siteName} serves mid-to-advanced learners who want confidence, nuance, and
                expressive speaking. Teaching is structured, personalized, and delivered one-to-one
                by TEFL-qualified educators.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/teaching-method" className="btn-primary group px-6 py-3 text-sm">
                  Explore the Method
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link href="/contact" className="btn-secondary px-6 py-3 text-sm">
                  Start a Conversation
                </Link>
              </div>
            </Reveal>

            <Reveal className="space-y-4" delay={130} variant="right">
              <div className="media-frame aspect-[16/11]">
                <Image
                  src="/images/hero-home.png"
                  alt="Student and teacher in a premium online one-to-one English lesson"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="media-image"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {heroHighlights.map((item) => (
                  <div key={item.label} className="card-pop rounded-2xl border border-border bg-surface p-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.label}</p>
                    <p className="mt-1.5 text-lg text-brand">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-brand/20 bg-brand/5 p-4">
                <p className="text-sm leading-relaxed text-foreground/90">{siteTagline}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="pt-14 sm:pt-18">
        <Container>
          <Reveal delay={20} variant="up">
            <h2 className="text-3xl text-brand sm:text-4xl">Who the school is for</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              Learners from the Chinese market and beyond who already know English, but want
              communication that sounds confident, natural, and personal.
            </p>
          </Reveal>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {learnerProfile.map((item, idx) => (
              <Reveal key={item} delay={90 + idx * 70} variant="scale">
                <article className="hover-lift card-pop h-full rounded-2xl border border-border bg-surface p-6">
                  <div className="pulse-dot h-2.5 w-2.5 rounded-full bg-brand" />
                  <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base">{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-14 sm:pt-18">
        <Container>
          <Reveal delay={20}>
            <h2 className="text-3xl text-brand sm:text-4xl">Trust and credibility, made explicit</h2>
          </Reveal>

          <Reveal delay={90} className="mt-7 media-frame aspect-[4/3] md:aspect-[16/9]" variant="scale">
            <Image
              src="/images/contact-low-pressure.png"
              alt="Structured lesson planning and one-to-one consultation materials"
              fill
              quality={95}
              sizes="100vw"
              className="media-image"
            />
          </Reveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {trustSignals.map((signal, idx) => {
              const Icon = trustIconMap[signal.icon];
              return (
                <Reveal key={signal.title} delay={120 + idx * 70} variant="up">
                  <article className="hover-lift card-pop h-full rounded-2xl border border-border bg-surface p-6">
                    <div className="inline-flex rounded-xl border border-border bg-background p-2.5 text-brand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-2xl text-brand">{signal.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                      {signal.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pt-14 sm:pt-18">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-surface p-8 sm:p-10" delay={20} variant="up">
            <h2 className="text-3xl text-brand sm:text-4xl">How progress is built</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              The method is simple to understand at first glance and rigorous in delivery.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {learningJourney.map((step, idx) => (
                <Reveal key={step.stage} delay={80 + idx * 60} variant="up">
                  <article className="card-pop rounded-2xl border border-border bg-background p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      Step {step.stage}
                    </p>
                    <h3 className="mt-2 text-xl text-brand">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{step.description}</p>
                    <div
                      className="mt-4 h-1 rounded-full bg-brand/20"
                      style={{ width: `${36 + idx * 10}px` }}
                      aria-hidden="true"
                    />
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pt-14 sm:pt-18">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-surface-strong p-8 sm:p-10" delay={20} variant="up">
            <h2 className="text-3xl text-brand">How lessons work in the MVP</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              Lessons are held on external platforms such as Zoom. This MVP prioritizes teaching
              quality, clear explanation, and premium presentation over platform complexity.
            </p>

            <div className="mt-6 media-frame aspect-[4/3] md:aspect-[16/9]">
              <Image
                src="/images/method-structured.png"
                alt="Structured online lesson planning and guided one-to-one delivery"
                fill
                quality={95}
                sizes="100vw"
                className="media-image"
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {adaptiveLessonExamples.map((example, idx) => (
                <Reveal key={example} delay={80 + idx * 60} variant="up">
                  <article className="card-pop rounded-2xl border border-border bg-surface p-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {example}
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-6 pt-14 sm:pb-10 sm:pt-18">
        <Container>
          <Reveal
            className="rounded-3xl border border-brand/20 bg-brand px-8 py-10 text-white sm:px-10"
            delay={20}
            variant="up"
          >
            <h2 className="text-3xl sm:text-4xl">Ready for a serious, personalized approach?</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Contact the school for a low-pressure discussion about your goals and preferred
              learning style.
            </p>
            <p className="mt-3 text-sm text-white/80">
              {contactDetails.email} • {contactDetails.responseTime}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-light group px-6 py-3 text-sm">
                View Contact Options
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link href="/teachers" className="btn-outline-light px-6 py-3 text-sm">
                Meet the Teachers
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
