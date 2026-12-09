"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ENTER, revealDelay } from "@/lib/motion";

type Category = {
  title: string;
  items: string[];
  accent: "orange" | "blue";
  /** Cells with a wash carry a tinted gradient so the bento is not
   *  five identical white boxes. */
  wash: boolean;
  span: string;
};

/* Grouped by standard resume/ATS categories rather than personal
   workflow groupings, so the section reads correctly whether a
   recruiter is scanning for cloud, backend, data, or ML keywords. */
const categories: Category[] = [
  {
    title: "Generative AI & AI Engineering",
    items: [
      "Generative AI",
      "LLMs",
      "AI Agents",
      "Prompt Engineering",
      "LLM Tool Calling",
      "RAG",
      "AI Orchestration",
      "LLM Evaluation",
      "Prompt-Injection Testing",
      "Intelligent Automation",
    ],
    accent: "blue",
    wash: false,
    span: "lg:col-span-2",
  },
  {
    title: "Programming Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "Kotlin", "SQL", "KQL", "PowerShell", "Bash"],
    accent: "orange",
    wash: true,
    span: "lg:col-span-2",
  },
  {
    title: "Cloud & Identity",
    items: [
      "Microsoft Azure",
      "Azure Policy",
      "Microsoft Entra ID",
      "Azure Key Vault",
      "Azure Monitor",
      "Azure Container Apps",
      "Azure Data Factory",
      "Azure RBAC",
      "Azure Databricks",
      "Google Cloud",
      "BigQuery",
      "Workload Identity Federation",
      "SCIM REST APIs",
    ],
    accent: "blue",
    wash: false,
    span: "lg:col-span-2",
  },
  {
    title: "Software, Web & DevOps",
    items: [
      "React",
      "Next.js",
      "FastAPI",
      "REST APIs",
      "Streamlit",
      "Tailwind CSS",
      "Azure DevOps",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Git / GitHub",
      "ARM Template Specs",
      "pytest",
      "ServiceNow",
      "Agile",
    ],
    accent: "orange",
    wash: true,
    span: "lg:col-span-3",
  },
  {
    title: "Machine Learning & Data Engineering",
    items: [
      "XGBoost",
      "PyTorch",
      "TensorFlow / Keras",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "PySpark",
      "Databricks",
      "Delta Lake",
      "ETL",
    ],
    accent: "blue",
    wash: false,
    span: "lg:col-span-3",
  },
];

const ACCENT_VAR: Record<string, string> = {
  orange: "var(--color-accent)",
  blue: "var(--color-accent-2)",
};

type Certification = {
  name: string;
  issuer: string;
  status: "earned" | "in-progress";
  /** Credly (or other public verification) link. Omitted rather than
   *  guessed until a real badge URL exists. */
  href?: string;
};

/* Years earned are left off rather than guessed — add them back once
   confirmed, ideally alongside a Credly link per credential. */
const certifications: Certification[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft · September 2024",
    status: "earned",
  },
  {
    name: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet · 2025",
    status: "earned",
  },
];

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 px-6 py-16 sm:px-10 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 max-w-[62ch] lg:mb-12">
          <p className="mb-4 font-body text-label font-medium uppercase text-muted">
            04 / Skills
          </p>
          <h2 className="mb-5 max-w-[22ch] font-display text-title font-bold">
            Skills and Tools
          </h2>
          <p className="font-body text-lead text-muted">
            Five areas, from AI engineering to the cloud and data platforms
            it runs on.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-6">
          {categories.map((category, i) => {
            const accent = ACCENT_VAR[category.accent];
            return (
              <motion.div
                key={category.title}
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ ...ENTER, delay: revealDelay(i % 3) }}
                className={`rule-cell glass glass-lift overflow-hidden px-7 pb-10 pt-9 sm:px-10 sm:pb-12 sm:pt-11 ${category.span}`}
              >
                {category.wash && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${accent} 16%, transparent) 0%, transparent 62%)`,
                    }}
                  />
                )}

                <div className="relative z-[2]">
                  <div
                    className="rule-draw mb-6 h-[3px] w-8 rounded-chip"
                    style={{ background: accent }}
                  />

                  <h3 className="mb-6 font-display text-heading font-bold">
                    {category.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <span key={tech} className="chip chip-neutral">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications used to be an unlabeled strip of text at the
            bottom of the section — easy to mistake for a stray footer
            note rather than a fifth category. It now gets the same
            heading and accent-rule treatment as Languages, Cloud and
            DevOps, and the rest, so it reads as part of the same list
            instead of an afterthought below it. */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ ...ENTER, delay: revealDelay(1) }}
          className="rule-cell glass glass-lift mt-6 overflow-hidden px-7 pb-10 pt-9 sm:mt-7 sm:px-10 sm:pb-12 sm:pt-11"
        >
          <div className="relative z-[2]">
            <div
              className="rule-draw mb-6 h-[3px] w-8 rounded-chip"
              style={{ background: "var(--color-accent-2)" }}
            />

            <h3 className="mb-6 font-display text-heading font-bold">
              Certifications
            </h3>

            <ul className="flex flex-col gap-5">
              {certifications.map((cert) => {
                const inProgress = cert.status === "in-progress";
                const name = (
                  <span className="font-display text-[0.9375rem] font-bold">
                    {cert.name}
                  </span>
                );

                return (
                  <li
                    key={cert.name}
                    className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${
                      inProgress ? "opacity-60" : ""
                    }`}
                  >
                    {cert.href ? (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-text"
                      >
                        {name}
                      </a>
                    ) : (
                      name
                    )}

                    <span className="font-body text-copy text-muted">
                      {cert.issuer}
                    </span>

                    {/* Distinct from the two held credentials by more
                        than the row's dimmed opacity — a pill with its
                        own label, so a screenshot or a skim of the page
                        can't mistake "studying for" as "holds". */}
                    {inProgress && (
                      <span className="chip chip-neutral">In progress</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
