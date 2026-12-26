const focusAreas = [
  {
    number: "01",
    title: "Intelligent Systems",
    description: "AI and computer vision applications that connect models to useful software.",
  },
  {
    number: "02",
    title: "Secure Infrastructure",
    description: "Handling secrets and sensitive information with care, using sound cryptography.",
  },
  {
    number: "03",
    title: "Backend Architecture",
    description: "APIs and modular services with clear boundaries that stay easy to maintain.",
  },
  {
    number: "04",
    title: "Applied Engineering",
    description: "Turning technical questions into working products through experiment and collaboration.",
  },
] as const;

export function EngineeringFocus() {
  return (
    <section className="engineering-focus focus-section" aria-labelledby="engineering-focus-heading">
      <div className="chapter-shell focus-layout">
        <header className="focus-sticky">
          <span className="chapter-index">05 / Direction</span>
          <h2 id="engineering-focus-heading" className="focus-title">WHAT I BUILD TOWARDS</h2>
        </header>

        <div className="focus-sequence">
          {focusAreas.map((area) => (
            <article className="focus-item" key={area.number}>
              <span className="focus-item__number" aria-hidden="true">{area.number}</span>
              <div>
                <h3 className="focus-item__title">{area.title}</h3>
                <p className="focus-item__description">{area.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
