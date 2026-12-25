import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

type CapabilityPillar = {
  index: string;
  title: string;
  summary: string;
  skills: readonly string[];
  projectIds: readonly string[];
};

const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
  {
    index: "01",
    title: "AI & Computer Vision",
    summary:
      "Designing classification, segmentation, and explainable modeling pipelines grounded in calibrated evaluation.",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Brain MRI Analysis",
      "Image Classification",
      "Explainable AI",
    ],
    projectIds: ["01-nexera", "04-baghewala-twin"],
  },
  {
    index: "02",
    title: "Backend & APIs",
    summary:
      "Building typed service layers, REST brokers, validation boundaries, and structured persistence engines.",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "TypeScript",
      "Node.js",
      "Database Integration",
    ],
    projectIds: ["02-open-locker", "03-ift-platform", "05-open-plate"],
  },
  {
    index: "03",
    title: "Security & Cryptography",
    summary:
      "Implementing secrets workflows, Ed25519 audit signing, request abuse controls, and server-only data boundaries.",
    skills: [
      "Secrets Management",
      "Cryptographic Systems",
      "Ed25519",
      "API Security",
      "Secure Backend Architecture",
    ],
    projectIds: ["02-open-locker", "03-ift-platform", "06-certiwipe"],
  },
  {
    index: "04",
    title: "Full-Stack & Engineering",
    summary:
      "Connecting modern React and Next.js interfaces with containerized workflows and automated test baselines.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Docker",
      "Automated Testing",
      "Software Architecture",
    ],
    projectIds: ["01-nexera", "02-open-locker", "03-ift-platform", "05-open-plate"],
  },
] as const;

const projectLookup = new Map<string, Project>(projects.map((p) => [p.id, p]));

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="capabilities-section"
      aria-labelledby="capabilities-heading"
    >
      <div className="capabilities-section__atmosphere" aria-hidden="true" />
      <div className="phase4-container">
        <header className="phase4-header phase4-header--dark">
          <div>
            <span className="phase4-eyebrow">Engineering Pillars · 01–04</span>
            <h2 id="capabilities-heading" className="phase4-title phase4-title--light">
              Capabilities &amp; Technical Focus
            </h2>
          </div>
          <p className="phase4-intro phase4-intro--light">
            Core technical areas applied across ongoing research prototypes, secrets
            infrastructure, institutional platforms, and cryptographic tooling.
          </p>
        </header>

        <div className="capabilities-grid">
          {CAPABILITY_PILLARS.map((pillar) => (
            <article key={pillar.index} className="capability-card">
              <div className="capability-card__head">
                <span className="capability-card__index">{pillar.index}</span>
                <span className="capability-card__rule" aria-hidden="true" />
              </div>

              <h3 className="capability-card__title">{pillar.title}</h3>
              <p className="capability-card__summary">{pillar.summary}</p>

              <ul className="capability-card__skills" aria-label={`${pillar.title} skills`}>
                {pillar.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>

              <div className="capability-card__projects">
                <span className="capability-card__projects-label">Applied in</span>
                <div className="capability-card__project-refs">
                  {pillar.projectIds.map((id) => {
                    const project = projectLookup.get(id);
                    if (!project) return null;
                    return (
                      <a key={id} href="#projects" className="capability-project-ref">
                        <span>{String(project.order).padStart(2, "0")}</span> {project.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
