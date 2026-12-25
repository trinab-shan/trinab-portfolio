import { TechIcon, type TechIconName } from "@/components/ui/TechIcon";

type MarqueeItem = {
  name: string;
  icon: TechIconName;
};

const MARQUEE_ITEMS: readonly MarqueeItem[] = [
  { name: "Python", icon: "python" },
  { name: "PyTorch", icon: "pytorch" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Machine Learning", icon: "ml" },
  { name: "Deep Learning", icon: "dl" },
  { name: "Cryptography", icon: "cryptography" },
] as const;

const GROUP_REPEATS = [0, 1] as const;

function MarqueeGroup({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="tech-marquee__group" aria-hidden={hidden || undefined}>
      {GROUP_REPEATS.map((repeatIdx) =>
        MARQUEE_ITEMS.map((item) => (
          <li className="tech-marquee__item" key={`${repeatIdx}-${item.name}`}>
            <span className="tech-marquee__icon">
              <TechIcon name={item.icon} size={24} />
            </span>
            <span className="tech-marquee__label">{item.name}</span>
            <span className="tech-marquee__diamond" aria-hidden="true">
              ◆
            </span>
          </li>
        ))
      )}
    </ul>
  );
}

export function TechMarquee() {
  return (
    <div
      className="tech-marquee"
      role="region"
      aria-label="Core technologies and engineering disciplines"
    >
      <div className="tech-marquee__viewport">
        <div className="tech-marquee__track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>

      <ul className="tech-marquee__reduced" aria-label="Core technologies list">
        {MARQUEE_ITEMS.map((item) => (
          <li className="tech-marquee__item" key={item.name}>
            <span className="tech-marquee__icon">
              <TechIcon name={item.icon} size={22} />
            </span>
            <span className="tech-marquee__label">{item.name}</span>
            <span className="tech-marquee__diamond" aria-hidden="true">
              ◆
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
