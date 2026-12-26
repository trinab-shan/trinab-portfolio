import {
  siDocker,
  siFastapi,
  siGit,
  siGo,
  siNextdotjs,
  siPython,
  siPytorch,
  siReact,
  siRust,
  siSqlite,
  siTypescript,
} from "simple-icons";
import { KeyRound } from "lucide-react";

const TECHNOLOGIES = [
  { name: "Python", icon: siPython },
  { name: "Go", icon: siGo },
  { name: "Rust", icon: siRust },
  { name: "PyTorch", icon: siPytorch },
  { name: "FastAPI", icon: siFastapi },
  { name: "React", icon: siReact },
  { name: "TypeScript", icon: siTypescript },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Docker", icon: siDocker },
  { name: "Git", icon: siGit },
  { name: "SQLite", icon: siSqlite },
  { name: "Cryptography", icon: null },
] as const;

function TechnologyItems() {
  return TECHNOLOGIES.map(({ name, icon }) => (
    <span className="technology-ticker__item" key={name}>
      {icon ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="technology-ticker__icon">
          <path d={icon.path} />
        </svg>
      ) : (
        <KeyRound className="technology-ticker__icon" aria-hidden="true" />
      )}
      <span>{name}</span>
    </span>
  ));
}

export function TechnologyTicker() {
  return (
    <div className="technology-ticker-shell" role="region" aria-label="Technology ticker">
      <ul className="sr-only">
        {TECHNOLOGIES.map(({ name }) => <li key={name}>{name}</li>)}
      </ul>
      <div className="technology-ticker-mask technology-ticker-mask--outside" aria-hidden="true">
        <div className="technology-ticker">
          <div className="technology-ticker__track">
            <div className="technology-ticker__group"><TechnologyItems /></div>
            <div className="technology-ticker__group"><TechnologyItems /></div>
          </div>
        </div>
      </div>
      <div className="technology-ticker-mask technology-ticker-mask--portrait" aria-hidden="true">
        <div className="technology-ticker technology-ticker--portrait">
          <div className="technology-ticker__track">
            <div className="technology-ticker__group"><TechnologyItems /></div>
            <div className="technology-ticker__group"><TechnologyItems /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
