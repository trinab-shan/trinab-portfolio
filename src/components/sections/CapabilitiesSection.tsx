import { siFastapi, siNextdotjs, siNodedotjs, siPython, siPytorch, siReact, siTypescript } from "simple-icons";

type BrandIcon = { title: string; path: string };
type ToolkitItem = { name: string; icon?: BrandIcon };

const toolkitRows: {
  title: string;
  description: string;
  primary: ToolkitItem[];
  supporting: string[];
}[] = [
  {
    title: "AI & Machine Learning",
    description: "Models, data and computer vision",
    primary: [
      { name: "Python", icon: siPython },
      { name: "PyTorch", icon: siPytorch },
      { name: "Computer Vision" },
    ],
    supporting: ["Machine Learning", "Deep Learning", "ResNet50"],
  },
  {
    title: "Backend Engineering",
    description: "Services and the systems around them",
    primary: [
      { name: "FastAPI", icon: siFastapi },
      { name: "REST APIs" },
      { name: "Node.js", icon: siNodedotjs },
    ],
    supporting: ["SQLite", "API Architecture"],
  },
  {
    title: "Security Engineering",
    description: "Reliability, privacy and trust boundaries",
    primary: [{ name: "Cryptography" }, { name: "Secrets Management" }],
    supporting: ["Secure API Design"],
  },
  {
    title: "Frontend & Development",
    description: "Interfaces and developer workflows",
    primary: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
    ],
    supporting: ["Tailwind CSS", "Git", "Docker"],
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="capabilities-section" aria-labelledby="capabilities-heading">
      <div className="chapter-shell">
        <header className="toolkit-header">
          <div>
            <span className="chapter-index">04 / Toolkit</span>
            <h2 id="capabilities-heading" className="toolkit-title">THE ENGINEERING TOOLKIT</h2>
          </div>
          <p className="toolkit-intro">
            Technologies I have applied across projects, strengthened through implementation and continue to explore.
          </p>
        </header>

        <div className="toolkit-list">
          {toolkitRows.map((row, index) => (
            <article className="toolkit-row" key={row.title} tabIndex={0}>
              <div className="toolkit-row__heading-wrap">
                <h3 className="toolkit-row__heading">{row.title}</h3>
                <p className="toolkit-row__description">{row.description}</p>
              </div>
              <div className="toolkit-row__content">
                <div className="toolkit-row__primary" aria-label={`${row.title} primary technologies`}>
                  {row.primary.map((tool) => (
                    <span className="toolkit-primary" key={tool.name}>
                      {tool.icon ? (
                        <svg className="toolkit-primary__logo" viewBox="0 0 24 24" role="img" aria-label={`${tool.name} logo`}>
                          <path d={tool.icon.path} />
                        </svg>
                      ) : null}
                      <span>{tool.name}</span>
                    </span>
                  ))}
                </div>
                <div className="toolkit-row__supporting" aria-label={`${row.title} supporting concepts`}>
                  {row.supporting.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
              <span className="sr-only">Row {String(index + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
