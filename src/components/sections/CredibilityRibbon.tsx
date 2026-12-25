const RECOGNITIONS = [
  {
    index: "01",
    title: "StartupTN Top 100 Finalist",
    detail: "StartupTN · State Recognition",
  },
  {
    index: "02",
    title: "2× National Hackathon Winner",
    detail: "National Engineering Competitions",
  },
  {
    index: "03",
    title: "Wadhwani Young Technocrats 3.0 Winner",
    detail: "Wadhwani Foundation",
  },
  {
    index: "04",
    title: "CTL Ideathon Winner",
    detail: "Innovation & Ideation",
  },
] as const;

export function CredibilityRibbon() {
  return (
    <section className="credibility-ribbon stone-section" aria-label="Verified recognitions">
      <div className="credibility-ribbon__fade" aria-hidden="true" />
      <div className="credibility-ribbon__inner">
        <div className="credibility-ribbon__glass">
          <div className="credibility-ribbon__header">
            <span className="section-eyebrow">Recognition &amp; Milestones</span>
            <span className="credibility-ribbon__rule" aria-hidden="true" />
          </div>
          <ol className="credibility-ribbon__grid">
            {RECOGNITIONS.map((item) => (
              <li className="credibility-ribbon__item" key={item.index}>
                <span className="credibility-ribbon__index" aria-hidden="true">
                  {item.index}
                </span>
                <h2 className="credibility-ribbon__title">{item.title}</h2>
                <p className="credibility-ribbon__detail">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
