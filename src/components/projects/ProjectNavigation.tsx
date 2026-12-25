import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import Link from "next/link";

import { projects } from "@/data/projects";
import type { Project } from "@/types/portfolio";

export function ProjectNavigation({ project }: { project: Project }) {
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <section className="cs-section cs-section--nav" aria-labelledby="status-nav-heading">
      <div className="cs-container">
        <div className="cs-status-box">
          <div>
            <span className="cs-eyebrow">05 · Current Status &amp; Future Direction</span>
            <h2 id="status-nav-heading" className="cs-heading">
              Development Stage: {project.status}
            </h2>
          </div>

          <div className="cs-status-box__notes">
            {project.verificationNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </div>

        <nav className="cs-project-nav" aria-label="Case study pagination">
          <Link href={prevProject.caseStudyPath} className="cs-nav-card">
            <span className="cs-nav-card__dir">
              <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
              <span>Previous Project · {String(prevProject.order).padStart(2, "0")}</span>
            </span>
            <span className="cs-nav-card__name">{prevProject.name}</span>
          </Link>

          <Link href="/#projects" className="cs-nav-card cs-nav-card--center">
            <LayoutGrid size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>All 06 Projects</span>
          </Link>

          <Link href={nextProject.caseStudyPath} className="cs-nav-card cs-nav-card--right">
            <span className="cs-nav-card__dir">
              <span>Next Project · {String(nextProject.order).padStart(2, "0")}</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="cs-nav-card__name">{nextProject.name}</span>
          </Link>
        </nav>
      </div>
    </section>
  );
}
