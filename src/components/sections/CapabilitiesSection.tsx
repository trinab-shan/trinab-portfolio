"use client";

import {
  siFastapi,
  siGo,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siPytorch,
  siReact,
  siRust,
  siTypescript,
} from "simple-icons";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

type BrandIcon = { title: string; path: string };
type ToolkitNode = { name: string; icon?: BrandIcon };
type ToolkitCategory = {
  id: string;
  title: string;
  description: string;
  primary: ToolkitNode[];
  supporting: string[];
};

const toolkitCategories: ToolkitCategory[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Models, data and computer vision",
    primary: [{ name: "Python", icon: siPython }, { name: "PyTorch", icon: siPytorch }, { name: "Computer Vision" }],
    supporting: ["Machine Learning", "Deep Learning", "ResNet50"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Services and the systems around them",
    primary: [{ name: "FastAPI", icon: siFastapi }, { name: "REST APIs" }, { name: "Node.js", icon: siNodedotjs }, { name: "Go", icon: siGo }],
    supporting: ["SQLite", "API Architecture"],
  },
  {
    id: "security",
    title: "Security Engineering",
    description: "Reliability, privacy and trust boundaries",
    primary: [{ name: "Cryptography" }, { name: "Secrets Management" }, { name: "Rust", icon: siRust }],
    supporting: ["Secure API Design"],
  },
  {
    id: "frontend",
    title: "Frontend & Development",
    description: "Interfaces and developer workflows",
    primary: [{ name: "React", icon: siReact }, { name: "Next.js", icon: siNextdotjs }, { name: "TypeScript", icon: siTypescript }],
    supporting: ["Tailwind CSS", "Git", "Docker"],
  },
];

const primaryPositions = [
  { x: 18, y: 22 },
  { x: 82, y: 24 },
  { x: 18, y: 77 },
] as const;
const supportingPositions = [
  { x: 82, y: 75 },
  { x: 50, y: 8 },
  { x: 50, y: 92 },
] as const;

function TechnologyLogo({ icon }: { icon: BrandIcon }) {
  return (
    <svg className="toolkit-map__logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

function NetworkMap({ category, reduceMotion, onInteraction }: { category: ToolkitCategory; reduceMotion: boolean; onInteraction: () => void }) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const primaryLayout = category.id === "backend"
    ? [{ x: 20, y: 25 }, { x: 80, y: 25 }, { x: 20, y: 75 }, { x: 80, y: 75 }]
    : category.id === "security"
      ? [{ x: 18, y: 22 }, { x: 82, y: 22 }, { x: 50, y: 82 }]
      : primaryPositions;
  const supportingLayout = category.id === "backend"
    ? [{ x: 50, y: 9 }, { x: 50, y: 91 }]
    : category.id === "security"
      ? [{ x: 50, y: 9 }]
      : supportingPositions;
  const nodes = [
    ...category.primary.map((node, index) => ({ ...node, type: "primary" as const, point: primaryLayout[index] })),
    ...category.supporting.map((name, index) => ({ name, icon: undefined, type: "supporting" as const, point: supportingLayout[index] })),
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="toolkit-map__scene"
        key={category.id}
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
        transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg className="toolkit-map__connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {nodes.map((node, index) => {
            const isHovered = hoveredNode === node.name;
            return (
              <g key={node.name}>
                <motion.path
                  d={`M 50 50 L ${node.point.x} ${node.point.y}`}
                  className={`toolkit-map__line${isHovered ? " is-highlighted" : ""}`}
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0.25 }}
                  animate={{ pathLength: 1, opacity: isHovered ? 0.95 : 0.55 }}
                  transition={{ duration: reduceMotion ? 0 : 0.52, delay: reduceMotion ? 0 : index * 0.055, ease: [0.22, 1, 0.36, 1] }}
                />
                {!reduceMotion ? (
                  <motion.circle
                    className="toolkit-map__pulse"
                    r="0.65"
                    initial={{ cx: 50, cy: 50 }}
                    animate={{ cx: [50, node.point.x], cy: [50, node.point.y] }}
                    transition={{ duration: 2.8 + (index % 3) * 0.5, delay: index * 0.25, repeat: Infinity, ease: "linear" }}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>

        <div className="toolkit-map__center" aria-hidden="true">
          <strong>{category.title}</strong>
        </div>

        {nodes.map((node) => (
          <button
            key={node.name}
            type="button"
            className={`toolkit-map__node toolkit-map__node--${node.type}${hoveredNode === node.name ? " is-highlighted" : ""}`}
            style={{ left: `${node.point.x}%`, top: `${node.point.y}%` }}
            onPointerEnter={() => { if (!reduceMotion) setHoveredNode(node.name); onInteraction(); }}
            onPointerLeave={(event) => {
              event.currentTarget.style.removeProperty("--pull-x");
              event.currentTarget.style.removeProperty("--pull-y");
              if (!reduceMotion) setHoveredNode(null);
            }}
            onPointerMove={(event) => {
              if (reduceMotion || event.pointerType !== "mouse") return;
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--pull-x", `${(event.clientX - (rect.left + rect.width / 2)) * 0.08}px`);
              event.currentTarget.style.setProperty("--pull-y", `${(event.clientY - (rect.top + rect.height / 2)) * 0.08}px`);
            }}
            aria-label={node.name}
          >
            {node.icon ? <TechnologyLogo icon={node.icon} /> : null}
            <span>{node.name}</span>
          </button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

function ChapterConnector({ reduceMotion }: { reduceMotion: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start 92%", "start 62%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return <motion.div ref={rootRef} className="toolkit-chapter-connector" aria-hidden="true" style={reduceMotion ? undefined : { scaleX }} />;
}

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.38 });
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const activeCategory = toolkitCategories[activeIndex];

  useEffect(() => {
    if (!isInView || stopped || reduceMotion || !window.matchMedia("(min-width: 768px)").matches) return;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % toolkitCategories.length), 5000);
    return () => window.clearInterval(timer);
  }, [isInView, reduceMotion, stopped]);

  const selectCategory = (index: number) => {
    setStopped(true);
    setActiveIndex(index);
  };

  return (
    <section ref={sectionRef} id="capabilities" className="capabilities-section" aria-labelledby="capabilities-heading">
      <ChapterConnector reduceMotion={Boolean(reduceMotion)} />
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

        <div className="toolkit-system" onFocusCapture={() => setStopped(true)}>
          <div className="toolkit-selector" role="tablist" aria-label="Engineering toolkit categories" aria-orientation="vertical">
            {toolkitCategories.map((category, index) => (
              <button
                className={`toolkit-selector__item${activeIndex === index ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="toolkit-network-map"
                tabIndex={activeIndex === index ? 0 : -1}
                key={category.id}
                onClick={() => selectCategory(index)}
                onPointerEnter={() => setStopped(true)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                  event.preventDefault();
                  const direction = event.key === "ArrowDown" ? 1 : -1;
                  const nextIndex = (index + direction + toolkitCategories.length) % toolkitCategories.length;
                  selectCategory(nextIndex);
                  document.getElementById(`toolkit-category-${nextIndex}`)?.focus();
                }}
                id={`toolkit-category-${index}`}
              >
                <span className="toolkit-selector__title">{category.title}</span>
                <span className="toolkit-selector__description">{category.description}</span>
                <span className="toolkit-selector__progress" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="toolkit-network" id="toolkit-network-map" role="tabpanel" aria-labelledby={`toolkit-category-${activeIndex}`}>
            <NetworkMap category={activeCategory} reduceMotion={Boolean(reduceMotion)} onInteraction={() => setStopped(true)} />
          </div>
        </div>

        <div className="toolkit-mobile-list">
          {toolkitCategories.map((category, index) => (
            <details className="toolkit-mobile-category" key={category.id} open={activeIndex === index}>
              <summary onClick={(event) => { event.preventDefault(); selectCategory(index); }}>
                <span>{category.title}</span>
                <small>{category.description}</small>
              </summary>
              <div className="toolkit-mobile-category__cluster">
                {[...category.primary, ...category.supporting.map((name): ToolkitNode => ({ name }))].map((node) => (
                  <span key={node.name}>{node.icon ? <TechnologyLogo icon={node.icon} /> : null}{node.name}</span>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
