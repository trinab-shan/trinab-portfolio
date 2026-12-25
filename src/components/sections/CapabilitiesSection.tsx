import { TechIcon, type TechIconName } from "@/components/ui/TechIcon";

type SkillTier = "Actively used" | "Developing";

type SkillItem = {
  name: string;
  icon: TechIconName;
  tier: SkillTier;
};

type SkillCategory = {
  letter: "A" | "B" | "C";
  id: string;
  title: string;
  description: string;
  surface: "ivory" | "mid-brown" | "brown";
  items: readonly SkillItem[];
};

const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    letter: "A",
    id: "skills-ai-ml",
    title: "AI & Machine Learning",
    description: "Preparing data, developing models and turning them into something that works.",
    surface: "ivory",
    items: [
      { name: "Python", icon: "python", tier: "Actively used" },
      { name: "Machine Learning", icon: "ml", tier: "Actively used" },
      { name: "Deep Learning", icon: "dl", tier: "Actively used" },
      { name: "PyTorch", icon: "pytorch", tier: "Developing" },
      { name: "TensorFlow / Keras", icon: "tensorflow", tier: "Developing" },
      { name: "ResNet50", icon: "resnet", tier: "Developing" },
      { name: "Model Development", icon: "model", tier: "Actively used" },
      { name: "Dataset Processing", icon: "dataset", tier: "Actively used" },
    ],
  },
  {
    letter: "B",
    id: "skills-backend",
    title: "Backend & Software Engineering",
    description: "Designing the APIs and applications that make models and ideas usable.",
    surface: "mid-brown",
    items: [
      { name: "FastAPI", icon: "fastapi", tier: "Actively used" },
      { name: "REST API Development", icon: "rest", tier: "Actively used" },
      { name: "TypeScript", icon: "typescript", tier: "Actively used" },
      { name: "React", icon: "react", tier: "Actively used" },
      { name: "Next.js", icon: "nextjs", tier: "Actively used" },
      { name: "Node.js / Express", icon: "nodejs", tier: "Actively used" },
      { name: "SQLite", icon: "sqlite", tier: "Actively used" },
      { name: "API Architecture", icon: "api-arch", tier: "Actively used" },
    ],
  },
  {
    letter: "C",
    id: "skills-security",
    title: "Security & Infrastructure",
    description: "Learning to build systems that protect secrets and keep services dependable.",
    surface: "brown",
    items: [
      { name: "Cryptography", icon: "cryptography", tier: "Actively used" },
      { name: "Secrets Management", icon: "secrets", tier: "Actively used" },
      { name: "OpenBao", icon: "openbao", tier: "Actively used" },
      { name: "Secure API Design", icon: "secure-api", tier: "Actively used" },
      { name: "Docker", icon: "docker", tier: "Actively used" },
      { name: "Kubernetes", icon: "kubernetes", tier: "Developing" },
      { name: "CI/CD", icon: "githubactions", tier: "Developing" },
      { name: "Reverse Proxies", icon: "reverse-proxy", tier: "Developing" },
      { name: "API Gateways", icon: "api-gateway", tier: "Developing" },
      { name: "Load Balancing", icon: "load-balancing", tier: "Developing" },
    ],
  },
] as const;

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="p1-skills"
      aria-labelledby="capabilities-heading"
    >
      <div className="p1-skills__transition-top" aria-hidden="true" />
      <div className="p1-container">
        <header className="p1-skills__header">
          <div>
            <span className="p1-eyebrow p1-eyebrow--on-cream">03 · Capabilities</span>
            <h2 id="capabilities-heading" className="p1-skills__heading">
              What I know and <em>build.</em>
            </h2>
          </div>

          <div className="p1-skills__legend" aria-label="Skill proficiency tiers">
            <span className="p1-skills__legend-item">
              <span className="p1-tier-dot p1-tier-dot--active" aria-hidden="true" />
              <span>Actively used — appears in real project work</span>
            </span>
            <span className="p1-skills__legend-item">
              <span className="p1-tier-dot p1-tier-dot--developing" aria-hidden="true" />
              <span>Developing — building proficiency</span>
            </span>
          </div>
        </header>

        <div className="p1-skills__panels">
          {SKILL_CATEGORIES.map((category) => (
            <section
              key={category.letter}
              aria-labelledby={category.id}
              className={`p1-skill-panel p1-skill-panel--${category.surface}`}
            >
              <div className="p1-skill-panel__head">
                <span className="p1-skill-panel__letter" aria-hidden="true">
                  {category.letter}
                </span>
                <div className="p1-skill-panel__copy">
                  <h3 id={category.id} className="p1-skill-panel__title">
                    {category.title}
                  </h3>
                  <p className="p1-skill-panel__desc">{category.description}</p>
                </div>
              </div>

              <ul className="p1-skill-grid">
                {category.items.map((item) => {
                  const isActivelyUsed = item.tier === "Actively used";
                  return (
                    <li
                      key={item.name}
                      className="p1-skill-tile"
                      tabIndex={0}
                    >
                      <div className="p1-skill-tile__top">
                        <span className="p1-skill-tile__icon">
                          <TechIcon name={item.icon} size={22} />
                        </span>
                        <span className="p1-skill-tile__tier">
                          <span
                            className={`p1-tier-dot ${
                              isActivelyUsed ? "p1-tier-dot--active" : "p1-tier-dot--developing"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.tier}</span>
                        </span>
                      </div>
                      <span className="p1-skill-tile__name">{item.name}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
