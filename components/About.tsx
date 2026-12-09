import Image from "next/image";
import DotField from "@/components/DotField";

const facts = [
  { label: "EXPERIENCE", value: "12 months, Sobeys" },
  { label: "FOCUS", value: "Software · AI · Cloud" },
  { label: "AVAILABLE", value: "January 2027" },
];

const PORTRAIT_FEATHER =
  "radial-gradient(circle at 50% 44%, #000 58%, transparent 76%)";

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 px-3 py-3 sm:px-5 sm:py-5"
    >
      <div className="glass relative mx-auto max-w-[1200px] overflow-hidden px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <DotField tone="light" />

        <div className="relative z-[2] grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div
            className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-inner lg:mt-[0.4em] lg:max-w-none"
            style={{ boxShadow: "inset 0 0 0 1px var(--color-border-strong)" }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--color-accent-2) 16%, transparent) 0%, transparent 62%)",
              }}
            />
            <Image
              src="/bhavpreet-portrait-feathered.png"
              alt="Bhavpreet Singh Arneja"
              fill
              sizes="(max-width: 1024px) 380px, 420px"
              className="relative z-[2] object-cover object-top"
              style={{
                maskImage: PORTRAIT_FEATHER,
                WebkitMaskImage: PORTRAIT_FEATHER,
                maskSize: "130% 130%",
                WebkitMaskSize: "130% 130%",
                maskPosition: "center 20%",
                WebkitMaskPosition: "center 20%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
              /* The hero above is 90svh, so this portrait is the first
                 real image in the viewport and Next flags it as the LCP
                 element. Eager rather than lazy so it is not waiting on
                 the intersection observer to start fetching. */
              priority
            />
          </div>

          <div>
            <p className="mb-4 font-body text-label font-medium uppercase text-muted">
              01 / About
            </p>

            <h2 className="about-heading mb-6 font-display font-bold">
              Enterprise experience, and AI software I build end to end.
            </h2>

            <p className="about-body mb-4 font-body">
              I am a Computer Science student at St. Francis Xavier University,
              completing a Bachelor of Science with an Advanced Major in
              Computer Science (Co-op) and a Minor in Mathematics in December
              2026. I have completed three co-op terms at Sobeys, gaining 12
              months of enterprise technology experience in Azure cloud
              engineering, infrastructure automation, identity integration,
              CI/CD pipelines and cloud governance.
            </p>
            <p className="about-body mb-4 font-body">
              Beyond work, I build end-to-end software involving Generative AI,
              machine learning, REST APIs and modern web technologies —
              including an LLM-powered AI agent for Azure governance and an
              AI-powered fraud detection and transaction monitoring
              application.
            </p>
            <p className="about-body mb-9 font-body">
              I am currently seeking full-time opportunities in software, AI
              and cloud engineering, starting January 2027.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <div className="mb-2 font-body text-label font-medium uppercase text-muted">
                    {fact.label}
                  </div>
                  <div className="font-display text-[0.9375rem] font-bold leading-snug">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
