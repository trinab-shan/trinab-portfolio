import type { Project } from "@/types/portfolio";

export function CaseStudyOverview({ project }: { project: Project }) {
  return (
    <section className="cs-section" aria-labelledby="overview-heading">
      <div className="cs-container cs-overview-grid">
        <div className="cs-overview-main">
          <span className="cs-eyebrow">01 · Overview</span>
          <h2 id="overview-heading" className="cs-heading">
            Problem, Context &amp; Intended Outcome
          </h2>
          <p className="cs-body-text">{project.fullDescription}</p>

          <dl className="cs-overview-specs">
            <div className="cs-spec-block">
              <dt>Problem Addressed</dt>
              <dd>{project.problem}</dd>
            </div>
            <div className="cs-spec-block">
              <dt>Why It Matters</dt>
              <dd>{project.whyItMatters}</dd>
            </div>
            <div className="cs-spec-block">
              <dt>Intended Outcome</dt>
              <dd>{project.intendedOutcome}</dd>
            </div>
          </dl>
        </div>

        <aside className="cs-role-card" aria-label="Role and contribution">
          <span className="cs-eyebrow">My Role &amp; Contribution</span>
          <h3 className="cs-role-card__title">{project.role}</h3>

          <div className="cs-role-card__section">
            <span className="cs-role-card__label">Domains</span>
            <ul className="cs-role-card__tags">
              {project.domains.map((domain) => (
                <li key={domain}>{domain}</li>
              ))}
            </ul>
          </div>

          <div className="cs-role-card__section">
            <span className="cs-role-card__label">Scope &amp; Honest Framing</span>
            <ul className="cs-role-card__notes">
              {project.scopeNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
