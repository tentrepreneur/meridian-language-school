import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { ArrowRightIcon, ClockIcon, GlobeIcon, MailIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { contactDetails, inquiryFlow } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Low-pressure contact options for students who want to explore personalized 1-to-1 English learning.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="A premium next step, without pressure."
        description="Tell us about your goals and communication needs. We reply with a tailored, human response rather than automated sales messaging."
      />

      <section className="pt-10 sm:pt-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
            <Reveal className="rounded-3xl border border-border bg-surface p-8" delay={40}>
              <div className="media-frame aspect-[4/3]">
                <Image
                  src="/images/method-structured.png"
                  alt="Calm premium workspace prepared for a thoughtful admissions conversation"
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="media-image"
                />
              </div>

              <h2 className="mt-6 text-2xl text-brand">Direct contact</h2>
              <dl className="mt-6 space-y-5 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-5 w-5 text-brand" />
                  <div>
                    <dt className="font-semibold text-muted">Email</dt>
                    <dd className="mt-1 text-foreground">{contactDetails.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GlobeIcon className="mt-0.5 h-5 w-5 text-brand" />
                  <div>
                    <dt className="font-semibold text-muted">Timezone coverage</dt>
                    <dd className="mt-1 text-foreground">{contactDetails.timezone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 text-brand" />
                  <div>
                    <dt className="font-semibold text-muted">Response time</dt>
                    <dd className="mt-1 text-foreground">{contactDetails.responseTime}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 rounded-2xl border border-border bg-background p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Note for launch
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  Replace this placeholder email with your final admissions inbox when ready.
                </p>
              </div>
            </Reveal>

            <Reveal className="rounded-3xl border border-border bg-surface p-8" delay={120}>
              <h2 className="text-2xl text-brand">Optional inquiry form</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                Keep this simple. It should support a thoughtful first conversation, not function as
                a hard funnel.
              </p>

              <form className="mt-6 grid gap-4" action="#" method="post">
                <label className="grid gap-1 text-sm">
                  <span className="font-semibold text-muted">Name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    className="rounded-xl border border-border bg-background px-3 py-2.5"
                    placeholder="Your full name"
                  />
                </label>

                <label className="grid gap-1 text-sm">
                  <span className="font-semibold text-muted">Email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="rounded-xl border border-border bg-background px-3 py-2.5"
                    placeholder="you@example.com"
                  />
                </label>

                <label className="grid gap-1 text-sm">
                  <span className="font-semibold text-muted">Current level</span>
                  <select
                    name="level"
                    className="rounded-xl border border-border bg-background px-3 py-2.5"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    <option>Intermediate</option>
                    <option>Upper-intermediate</option>
                    <option>Advanced</option>
                    <option>Near-native</option>
                  </select>
                </label>

                <label className="grid gap-1 text-sm">
                  <span className="font-semibold text-muted">What would you like to improve?</span>
                  <textarea
                    name="goals"
                    rows={5}
                    className="rounded-xl border border-border bg-background px-3 py-2.5"
                    placeholder="Tell us about your speaking goals, interests, and preferred lesson style."
                  />
                </label>

                <button type="submit" className="btn-primary group mt-2 px-6 py-2.5 text-sm">
                  Send Inquiry
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </form>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-border bg-surface-strong p-8 sm:p-10" delay={40}>
            <h2 className="text-3xl text-brand">What happens next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {inquiryFlow.map((step, idx) => (
                <Reveal key={step} delay={90 + idx * 70} variant="up">
                  <article className="card-pop rounded-2xl border border-border bg-surface p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      Stage {idx + 1}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90 sm:text-base">{step}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-6 pt-12 sm:pb-10 sm:pt-16">
        <Container>
          <Reveal className="rounded-3xl border border-brand/20 bg-brand p-8 text-white sm:p-10" delay={40}>
            <h2 className="text-3xl sm:text-4xl">Prefer to explore first?</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              You can review our methodology and teacher profiles before contacting us.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/teaching-method" className="btn-light px-6 py-3 text-sm">
                Explore the Method
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/teachers" className="btn-outline-light px-6 py-3 text-sm">
                Meet Teachers
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
