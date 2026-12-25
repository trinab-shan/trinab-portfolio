import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="about-section stone-section"
      aria-labelledby="about-heading"
    >
      <div className="phase4-container about-container">
        <header className="about-header">
          <span className="phase4-eyebrow phase4-eyebrow--cream">Profile &amp; Discipline</span>
          <h2 id="about-heading" className="about-title">
            {profile.name} — AI/ML Architect &amp; Software Developer
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead">
              I am a Computer Science and Engineering student specialising in Artificial
              Intelligence and Machine Learning at {profile.education.institution},{" "}
              {profile.location}.
            </p>
            <p>
              My focus is on building practical AI/ML systems, reliable backend infrastructure,
              and secure software. Rather than treating models or interfaces in isolation, I
              approach engineering through end-to-end implementation, disciplined validation, and
              building systems grounded in real-world problem constraints.
            </p>
            <p>
              Across my ongoing portfolio work, I have built prototypes and tools spanning medical
              imaging analysis, multi-cloud secrets management, institutional web security,
              industrial well-to-surface simulation, deterministic developer tooling, and
              cryptographic file sanitization.
            </p>
          </div>

          <aside className="about-panel" aria-label="Academic and engineering summary">
            <div className="about-panel__header">
              <span className="about-panel__eyebrow">Academic Foundation</span>
              <span className="about-panel__badge">Class of {profile.education.graduation}</span>
            </div>

            <dl className="about-panel__list">
              <div className="about-panel__row">
                <dt>Degree</dt>
                <dd>{profile.education.degree}</dd>
              </div>
              <div className="about-panel__row">
                <dt>Institution</dt>
                <dd>{profile.education.institution}</dd>
              </div>
              <div className="about-panel__row">
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="about-panel__row">
                <dt>Expected Graduation</dt>
                <dd>{profile.education.graduation}</dd>
              </div>
              <div className="about-panel__row">
                <dt>Core Focus</dt>
                <dd>AI/ML Systems · Backend Infrastructure · Applied Security</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
