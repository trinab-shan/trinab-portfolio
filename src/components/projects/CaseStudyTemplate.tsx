import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { RepositoryPanel } from "@/components/projects/RepositoryPanel";
import { VisualStage } from "@/components/projects/VisualStage";
import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

export function CaseStudyTemplate({ project }: { project: Project }) {
  const story = caseStudies[project.slug];
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <header className="case-opening">
        <div className="case-container">
          <Link href="/#projects" className="case-back"><ArrowLeft size={17} aria-hidden="true" /> Back to All Projects</Link>
          <div className="case-opening__layout">
            <div className="case-opening__copy">
              <div className="case-opening__meta">
                <span className="case-status">{project.status}</span>
                <span className="case-kicker">{String(project.order).padStart(2, "0")} · {project.domains.join(" / ")}</span>
              </div>
              <h1 className={`case-opening__title${project.slug === "ift" || project.slug === "baghewala-digital-twin" ? " case-opening__title--unbroken" : ""}`}>{project.name}</h1>
              <p className="case-opening__subtitle">{project.title}</p>
              <p className="case-opening__description">{project.shortDescription}</p>
              {project.liveDemoUrl ? (
                <div className="case-opening__links">
                  <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                    Live project <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </div>
            <RepositoryPanel project={project} />
          </div>
        </div>
      </header>

      <VisualStage project={project} />

      <section className="case-story" aria-labelledby="case-story-title">
        <div className="case-container">
          <header className="case-story__header">
            <span className="case-kicker">Project Details</span>
            <h2 id="case-story-title">The thinking behind the system.</h2>
          </header>
          <div className="case-story__layout">
            <nav className="case-index" aria-label="Case study sections">
              <span>IN THIS PROJECT</span>
              {story.map((section, index) => (
                <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>
              ))}
            </nav>
            <div className="case-story__sections">
              {story.map((section, index) => (
                <article className="case-story__section" id={section.id} key={section.id}>
                  <span className="case-story__number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="case-kicker">{section.title}</span>
                    <h3>{section.title}</h3>
                    {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.items?.length ? (section.ordered ? <ol>{section.items.map((item) => <li key={item}>{item}</li>)}</ol> : <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav className="case-next" aria-label="Next project">
        <Link href={nextProject.caseStudyPath}>
          <span className="case-kicker">Next project · {String(nextProject.order).padStart(2, "0")}</span>
          <span className="case-next__name">{nextProject.name}</span>
          <ArrowUpRight className="case-next__arrow" size={32} strokeWidth={1.5} aria-hidden="true" />
          <span className="case-next__line" aria-hidden="true" />
        </Link>
      </nav>
    </>
  );
}
