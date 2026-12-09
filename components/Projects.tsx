"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { ENTER, revealDelay } from "@/lib/motion";

const projects = [
  {
    status: "Complete",
    year: "2026",
    title: "CloudGuard — AI Agent for Azure Governance",
    description:
      "An LLM-powered agent that audits Azure governance using read-only Resource Graph queries, RAG over Microsoft documentation and LLM tool calling, then drafts change requests behind a human approval gate. 86.9% pass rate across 99 evaluation runs, with zero hallucinated resource IDs.",
    tags: ["Python", "LLM Tool Calling", "RAG", "Azure Resource Graph", "Docker", "Kubernetes"],
    imageLabel: "CloudGuard architecture diagram",
    image: "/images/cloudguard-architecture.png",
    accent: "blue" as const,
    githubUrl: "https://github.com/BSA-99/cloudguard",
  },
  {
    status: "Complete",
    year: "2026",
    title: "AI Fraud Detection and Transaction Monitoring Engine",
    description:
      "Combines an XGBoost classifier with automated velocity rules to approve, review or block card transactions, served through a FastAPI REST API with a Streamlit dashboard on Azure Container Apps. Cut false positives from 1,542 to 16 at 84.7% recall.",
    tags: ["Python", "XGBoost", "FastAPI", "Streamlit", "Docker"],
    imageLabel: "Fraud dashboard screenshot",
    image: "/images/fraud-dashboard.png",
    imagePosition: "15% 20%",
    accent: "orange" as const,
    githubUrl: "https://github.com/BSA-99/fraud-detection-engine",
  },
  {
    status: "Complete",
    year: "2025",
    title: "GlossBERT Word Sense Disambiguation",
    description:
      "A word sense disambiguation model built on GlossBERT, using contextual embeddings to resolve ambiguous word meanings against dictionary definitions — 70% accuracy on SemEval 2007, up from 49% for plain BERT.",
    tags: ["NLP", "BERT", "PyTorch"],
    imageLabel: "GlossBERT demo screenshot",
    image: "/images/glossbert-demo.png",
    accent: "blue" as const,
    githubUrl: "https://github.com/BSA-99/word-sense-disambiguation",
  },
  {
    status: "Live",
    year: "2026",
    title: "Portfolio Website",
    description:
      "This site — a responsive developer portfolio built with component-based React and Next.js, animated with Framer Motion and deployed on Vercel.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    imageLabel: "Portfolio home page screenshot",
    image: "/images/portfolio-home.png",
    imagePosition: "50% 0%",
    accent: "orange" as const,
    githubUrl: "https://github.com/BSA-99/Bhavpreet-portfolio",
  },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 px-6 py-16 sm:px-10 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 max-w-[62ch] lg:mb-12">
          <p className="mb-4 font-body text-label font-medium uppercase text-muted">
            03 / Projects
          </p>
          <h2 className="mb-5 max-w-[22ch] font-display text-title font-bold">
            Things I&apos;ve shipped.
          </h2>
          <p className="font-body text-lead text-muted">
            AI agents, machine learning services and web applications —
            designed, built, tested and deployed end to end.
          </p>
        </header>

        {/* Even split now that nothing anchors the bottom of the grid —
            two cards, equal width, so neither visibly overhangs the
            other. */}
        <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...ENTER, delay: revealDelay(i) }}
            >
              <ProjectCard
                {...project}
                isActive={activeIndex === i}
                onToggle={() => setActiveIndex(activeIndex === i ? null : i)}
                onClose={() => setActiveIndex(null)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[190] bg-text/70 backdrop-blur-sm"
        />
      )}
    </section>
  );
}
