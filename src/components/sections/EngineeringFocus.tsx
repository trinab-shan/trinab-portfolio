"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

import { projects } from "@/data/projects";

const nexeraProject = projects.find((p) => p.slug === "nexera");
const openLockerProject = projects.find((p) => p.slug === "open-locker");

export function EngineeringFocus() {
  const prefersReducedMotion = useReducedMotion();

  const blockMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="engineering-focus"
      className="p1-focus"
      aria-labelledby="engineering-focus-heading"
    >
      <div className="p1-container">
        <header className="p1-focus__header">
          <span className="p1-eyebrow p1-eyebrow--on-dark">04 · Engineering Focus</span>
          <h2 id="engineering-focus-heading" className="p1-focus__heading">
            Where Ideas Become <em>Engineering.</em>
          </h2>
        </header>

        <div className="p1-focus__blocks">
          {/* Block I: DataParts.ai */}
          <motion.article className="p1-focus-block" {...blockMotion(0)}>
            <div className="p1-focus-block__meta">
              <span className="p1-focus-block__numeral" aria-hidden="true">
                I
              </span>
              <h3 className="p1-focus-block__title">DataParts.ai</h3>
              <p className="p1-focus-block__tagline">
                Practical AI/ML and software development.
              </p>
              <p className="p1-focus-block__role">Hands-on learning &amp; contribution</p>
            </div>

            <div className="p1-focus-block__content">
              <p className="p1-focus-block__copy">
                At DataParts.ai I have been involved in AI/ML and software development, learning
                through real implementation work. That meant processing datasets, working on models
                and turning ideas into working software, and seeing how engineering decisions behave
                outside a classroom.
              </p>
              <ul className="p1-focus-block__points">
                <li>Practical engineering</li>
                <li>Dataset and model processing</li>
                <li>Software implementation</li>
                <li>Learning through real development work</li>
              </ul>
            </div>
          </motion.article>

          {/* Block II: NEXERA (Mirrored) */}
          <motion.article
            className="p1-focus-block p1-focus-block--mirrored"
            {...blockMotion(0.05)}
          >
            <div className="p1-focus-block__meta">
              <span className="p1-focus-block__numeral" aria-hidden="true">
                II
              </span>
              <h3 className="p1-focus-block__title">NEXERA</h3>
              <p className="p1-focus-block__tagline">
                AI-powered brain MRI clinical decision-support prototype.
              </p>
              <p className="p1-focus-block__role">Lead AI/ML Architect &amp; Tech Lead</p>
            </div>

            <div className="p1-focus-block__content">
              <p className="p1-focus-block__copy">
                NEXERA is a prototype that explores how AI can support clinical decisions from brain
                MRI scans. I led its AI/ML architecture and technical direction, from handling the
                dataset and developing the model to shaping how results are presented in a
                clinical-style report.
              </p>
              <ul className="p1-focus-block__points">
                <li>Brain MRI processing</li>
                <li>AI-based brain tumour classification</li>
                <li>Model development</li>
                <li>Dataset handling</li>
                <li>Clinical-style reporting</li>
                <li>Explainable AI direction</li>
              </ul>
              {nexeraProject ? (
                <Link href={nexeraProject.caseStudyPath} className="p1-focus-block__link">
                  <span>Explore NEXERA prototype case study</span>
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </motion.article>

          {/* Block III: Secure systems engineering */}
          <motion.article className="p1-focus-block" {...blockMotion(0.1)}>
            <div className="p1-focus-block__meta">
              <span className="p1-focus-block__numeral" aria-hidden="true">
                III
              </span>
              <h3 className="p1-focus-block__title">Secure systems engineering</h3>
              <p className="p1-focus-block__tagline">
                The direction I am growing in: secure and dependable software infrastructure.
              </p>
            </div>

            <div className="p1-focus-block__content">
              <p className="p1-focus-block__copy">
                The more I built, the more I cared about whether software can be trusted. My work
                here centres on enterprise secrets management: making secrets handling
                provider-agnostic, integrating OpenBao, applying cryptography properly, and
                designing backend architecture that stays secure and reliable.
              </p>
              <ul className="p1-focus-block__points">
                <li>Enterprise secrets management</li>
                <li>Provider-agnostic secret management</li>
                <li>OpenBao integration</li>
                <li>Cryptography</li>
                <li>Secure backend architecture</li>
                <li>Reliable software infrastructure</li>
              </ul>

              {openLockerProject ? (
                <div className="p1-focus-examples" aria-label="Open Locker project examples">
                  {openLockerProject.repositories[0] ? (
                    <a
                      href={openLockerProject.repositories[0].url}
                      target="_blank"
                      rel="noreferrer"
                      className="p1-focus-example-row"
                    >
                      <span className="p1-focus-example-row__name">Open Locker SDK</span>
                      <span className="p1-focus-example-row__desc">
                        Typed TypeScript SDK with generics, versioned KV v1/v2 reads, and a custom
                        error hierarchy.
                      </span>
                      <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  ) : null}
                  {openLockerProject.repositories[1] ? (
                    <a
                      href={openLockerProject.repositories[1].url}
                      target="_blank"
                      rel="noreferrer"
                      className="p1-focus-example-row"
                    >
                      <span className="p1-focus-example-row__name">Secrets Management Vault</span>
                      <span className="p1-focus-example-row__desc">
                        Python/FastAPI OpenBao broker and Dockerized vault integration for
                        multi-cloud secret workflows.
                      </span>
                      <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}

              <p className="p1-focus-block__honesty">
                Container orchestration, gateways and load balancing are on my learning roadmap, and
                I treat them that way.
              </p>
            </div>
          </motion.article>
        </div>

        <div className="p1-focus__cue-wrap">
          <a href="#projects" className="p1-focus__cue">
            <span>Next: selected engineering projects</span>
            <ArrowDown size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
