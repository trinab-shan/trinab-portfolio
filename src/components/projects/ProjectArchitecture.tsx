import type { Project } from "@/types/portfolio";

export function ProjectArchitecture({ project }: { project: Project }) {
  return (
    <section className="cs-section cs-section--alt" aria-labelledby="architecture-heading">
      <div className="cs-container">
        <div className="cs-section-head">
          <span className="cs-eyebrow">02 · Technical Architecture</span>
          <h2 id="architecture-heading" className="cs-heading">
            System Structure &amp; Engineering Layers
          </h2>
        </div>

        <div className="cs-arch-grid">
          {project.architectureNodes.map((node) => (
            <article key={node.layer} className="cs-arch-card">
              <span className="cs-arch-card__layer">{node.layer}</span>
              <h3 className="cs-arch-card__title">{node.title}</h3>
              <p className="cs-arch-card__detail">{node.detail}</p>
            </article>
          ))}
        </div>

        <div className="cs-buckets-grid">
          <div className="cs-bucket-card">
            <span className="cs-bucket-card__label cs-bucket-card__label--gold">Implemented</span>
            <ul>
              {project.featureBuckets.implemented.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cs-bucket-card">
            <span className="cs-bucket-card__label">In Development</span>
            <ul>
              {project.featureBuckets.inDevelopment.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cs-bucket-card">
            <span className="cs-bucket-card__label cs-bucket-card__label--muted">Planned</span>
            <ul>
              {project.featureBuckets.planned.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
