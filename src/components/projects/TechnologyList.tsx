import type { Project } from "@/types/portfolio";

export function TechnologyList({ project }: { project: Project }) {
  return (
    <section className="cs-section" aria-labelledby="technologies-heading">
      <div className="cs-container cs-tech-layout">
        <div>
          <span className="cs-eyebrow">03 · Technologies</span>
          <h2 id="technologies-heading" className="cs-heading">
            Verified Stack &amp; Domains
          </h2>
          <p className="cs-body-text">
            Technologies and architectural components referenced in the project brief and active
            repositories.
          </p>
        </div>

        <div className="cs-tech-panel">
          <ul className="cs-tech-list" aria-label={`${project.name} technology stack`}>
            {project.technologyStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
