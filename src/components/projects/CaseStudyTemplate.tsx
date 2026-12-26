import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

type StorySection = {
  id: string;
  label: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
};

function buildStory(project: Project): StorySection[] {
  const sections: StorySection[] = [
    { id: "context", label: "Context", title: "Project overview", paragraphs: [project.fullDescription] },
    { id: "problem", label: "Problem", title: "The problem", paragraphs: [project.problem] },
    { id: "why-it-matters", label: "Context", title: "Why it matters", paragraphs: [project.whyItMatters] },
    { id: "intended-outcome", label: "Outcome", title: "Intended outcome", paragraphs: [project.intendedOutcome] },
    { id: "role", label: "Role", title: "Role and domains", paragraphs: [project.role, project.domains.join(" · ")] },
    { id: "architecture", label: "Structure", title: "System structure", items: project.architectureNodes.map((node) => `${node.layer}: ${node.title}. ${node.detail}`) },
    { id: "implemented", label: "Implemented", title: "Implemented", items: project.featureBuckets.implemented },
    { id: "in-development", label: "In development", title: "In development", items: project.featureBuckets.inDevelopment },
    { id: "planned", label: "Planned", title: "Planned", items: project.featureBuckets.planned },
    { id: "scope", label: "Scope", title: "Scope and framing", items: project.scopeNotes },
    { id: "verification", label: "Verification", title: "Verification notes", items: project.verificationNotes },
  ];

  return sections.filter((section) =>
    Boolean(section.paragraphs?.some((item) => item.trim()) || section.items?.some((item) => item.trim())),
  );
}

function SignalComposition({ project }: { project: Project }) {
  const number = String(project.order).padStart(2, "0");
  return (
    <div className={`case-signal case-signal--${project.order}`} aria-label={`${project.name} technology signal composition`}>
      <svg className="case-signal__drawing" viewBox="0 0 1000 520" role="img" aria-label={`${number} gold signal lines for ${project.name}`}>
        <path className="case-signal__line case-signal__line--a" d="M0 375H190L290 275H490L570 355H760L845 270H1000" />
        <path className="case-signal__line case-signal__line--b" d="M0 128H120L220 228H380L485 123H660L755 218H1000" />
        <path className="case-signal__line case-signal__line--c" d="M0 460H320L390 390H610L690 310H1000" />
        <circle className="case-signal__pulse" r="5" cx="0" cy="0">
          <animateMotion dur="8s" repeatCount="indefinite" path="M0 375H190L290 275H490L570 355H760L845 270H1000" />
        </circle>
        <circle className="case-signal__ring" cx="500" cy="260" r="112" />
        <circle className="case-signal__ring case-signal__ring--outer" cx="500" cy="260" r="178" />
      </svg>
      <span className="case-signal__number" aria-hidden="true">{number}</span>
      <div className="case-signal__techs" aria-label="Project technologies">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <span className="case-signal__caption">{project.name} / SYSTEM SIGNAL</span>
    </div>
  );
}

function VisualStage({ project }: { project: Project }) {
  const media = [...project.images, ...project.additionalMedia];
  return (
    <section className="case-visual" aria-label={`${project.name} visual stage`}>
      <div className="case-visual__surface">
        <div className="case-visual__inner">
          <span className="case-kicker">02 / Visual stage</span>
          {media.length ? (
            <div className="case-visual__gallery">
              {media.map((item, index) => (
                <figure key={`${item.path}-${index}`}>
                  <div className="case-visual__image">
                    <Image src={item.path} alt={item.label} fill sizes="(max-width: 760px) 100vw, 72vw" />
                  </div>
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          ) : <SignalComposition project={project} />}
        </div>
      </div>
    </section>
  );
}

export function CaseStudyTemplate({ project }: { project: Project }) {
  const story = buildStory(project);
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <header className="case-opening">
        <div className="case-container">
          <Link href="/#projects" className="case-back"><ArrowLeft size={17} aria-hidden="true" /> Back to All Projects</Link>
          <div className="case-opening__meta">
            <span className="case-status">{project.status}</span>
            <span className="case-kicker">01 / {String(project.order).padStart(2, "0")} · {project.domains.join(" / ")}</span>
          </div>
          <h1 className="case-opening__title">{project.name}</h1>
          <p className="case-opening__subtitle">{project.title}</p>
          <p className="case-opening__description">{project.shortDescription}</p>
          <div className="case-opening__tech" aria-label={`${project.name} technologies`}>
            <span>TECHNOLOGIES</span>
            <ul>{project.technologyStack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </div>
          {project.repositories.length ? (
            <div className="case-opening__links">
              {project.repositories.map((repository) => (
                <a key={repository.url} href={repository.url} target="_blank" rel="noreferrer">{repository.label}<ArrowUpRight size={16} aria-hidden="true" /></a>
              ))}
              {project.liveDemoUrl ? <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">Live project<ArrowUpRight size={16} aria-hidden="true" /></a> : null}
            </div>
          ) : null}
        </div>
      </header>

      <VisualStage project={project} />

      <section className="case-story" aria-labelledby="case-story-title">
        <div className="case-container">
          <header className="case-story__header">
            <span className="case-kicker">03 / Story</span>
            <h2 id="case-story-title">The thinking behind the system.</h2>
          </header>
          <div className="case-story__layout">
            <nav className="case-index" aria-label="Case study sections">
              <span>IN THIS PROJECT</span>
              {story.map((section, index) => (
                <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.label}</a>
              ))}
            </nav>
            <div className="case-story__sections">
              {story.map((section, index) => (
                <article className="case-story__section" id={section.id} key={section.id}>
                  <span className="case-story__number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="case-kicker">{section.label}</span>
                    <h3>{section.title}</h3>
                    {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.items?.length ? <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav className="case-next" aria-label="Next project">
        <Link href={nextProject.caseStudyPath}>
          <span className="case-kicker">04 / Next project · {String(nextProject.order).padStart(2, "0")}</span>
          <span className="case-next__name">{nextProject.name}</span>
          <ArrowUpRight className="case-next__arrow" size={32} strokeWidth={1.5} aria-hidden="true" />
          <span className="case-next__line" aria-hidden="true" />
        </Link>
      </nav>
    </>
  );
}
