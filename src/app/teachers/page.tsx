import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { ArrowRightIcon, SparkIcon, UserGroupIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { matchingSteps, teacherProfiles } from "@/content/site";

export const metadata: Metadata = {
  title: "Teachers",
  description:
    "Meet our TEFL-qualified teachers and learn how student-teacher matching supports confidence and natural communication.",
};

export default function TeachersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Teachers"
        title="A faculty model, not a personality-led brand."
        description="Every teacher is presented with equal weight and works within the same methodology. Students are matched by goals, conversation style, and shared interests."
        actions={
          <>
            <Link href="/contact" className="btn-primary group px-6 py-3 text-sm">
              Start a Conversation
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link href="/teaching-method" className="btn-secondary px-6 py-3 text-sm">
              View Teaching Method
            </Link>
          </>
        }
      />

      <section className="pt-10 sm:pt-14">
        <Container>
          <Reveal delay={30} variant="up">
            <div className="media-frame aspect-[4/3] md:aspect-[16/9]">
              <Image
                src="/images/teachers-faculty.png"
                alt="Teacher-led premium communication coaching in a professional environment"
                fill
                priority
                quality={95}
                sizes="100vw"
                className="media-image"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pt-10 sm:pt-14">
        <Container>
          <Reveal className="rounded-2xl border border-border bg-surface px-6 py-5 sm:px-8" delay={40} variant="up">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="inline-flex rounded-xl border border-border bg-background p-2.5 text-brand">
                <UserGroupIcon className="h-5 w-5" />
              </div>
              <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                All profiles are shown equally to reinforce a school-first model. There is no single
                &quot;face&quot; of the company.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pt-10 sm:pt-14">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teacherProfiles.map((teacher, idx) => (
              <Reveal key={teacher.name} delay={50 + idx * 55} variant="scale">
                <article className="hover-lift card-pop flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    TEFL Qualified
                  </p>
                  <h2 className="mt-2 text-2xl text-brand">{teacher.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {teacher.background}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Teaching strengths
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {teacher.strengths.map((strength) => (
                        <li
                          key={strength}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs sm:text-sm"
                        >
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Conversation areas
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {teacher.interests.map((interest) => (
                        <li
                          key={interest}
                          className="rounded-full border border-border bg-surface-strong px-3 py-1 text-xs sm:text-sm"
                        >
                          {interest}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-surface-strong p-8 sm:p-10" delay={40} variant="up">
            <h2 className="text-3xl text-brand sm:text-4xl">How matching works</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              Matching is based on communication goals, personality fit, and topic compatibility.
              The aim is the strongest possible learning relationship.
            </p>

            <div className="mt-6 media-frame aspect-[4/3] md:aspect-[16/9]">
              <Image
                src="/images/hero-home.png"
                alt="Professional one-to-one discussion environment used to match student-teacher fit"
                fill
                quality={95}
                sizes="100vw"
                className="media-image"
              />
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {matchingSteps.map((step, idx) => (
                <Reveal key={step.title} delay={90 + idx * 70} variant="up">
                  <article className="card-pop rounded-2xl border border-border bg-surface p-5">
                    <div className="inline-flex rounded-lg border border-border bg-background p-2 text-brand">
                      <SparkIcon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-xl text-brand">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{step.description}</p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      Phase {idx + 1}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-6 pt-12 sm:pb-10 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-brand/20 bg-brand p-8 text-white sm:p-10" delay={40} variant="up">
            <h2 className="text-3xl sm:text-4xl">Find the right teacher relationship</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Share your communication goals and we will guide you to the teacher profile that fits
              your learning style.
            </p>
            <Link href="/contact" className="btn-light mt-7 px-6 py-3 text-sm">
              Start Matching Discussion
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
