import { ArrowLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ProjectStatus } from "@/components/projects/ProjectStatus";
import type { Project } from "@/types/portfolio";

export function CaseStudyHero({ project }: { project: Project }) {
  const orderLabel = String(project.order).padStart(2, "0");

  return (
    <header className="cs-hero">
      <div className="cs-hero__atmosphere" aria-hidden="true" />
      <div className="cs-container">
        <div className="cs-hero__top-bar">
          <Link href="/#projects" className="cs-back-link">
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
          <ProjectStatus status={project.status} />
        </div>

        <div className="cs-hero__grid">
          <div className="cs-hero__content">
            <div className="cs-hero__meta-row">
              <span className="cs-hero__num">{orderLabel}</span>
              <span className="cs-hero__domains">{project.domains.join(" · ")}</span>
            </div>

            <h1 className="cs-hero__title">{project.name}</h1>
            <p className="cs-hero__subtitle">{project.title}</p>
            <p className="cs-hero__summary">{project.shortDescription}</p>

            <div className="cs-hero__tech-summary">
              {project.technologies.slice(0, 6).map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="cs-hero__actions">
              {project.repositories.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-action-btn glass-action-btn--primary"
                >
                  <FolderGit2 size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    {project.repositories.length > 1 ? `GitHub · ${repo.label}` : "GitHub"}
                  </span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              ))}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-action-btn glass-action-btn--gold"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="cs-hero__visual">
            {project.images.length > 0 ? (
              <div className="cs-hero__image-wrap">
                <Image
                  src={project.images[0].path}
                  alt={project.images[0].label}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 48vw"
                  className="cs-hero__image"
                />
              </div>
            ) : (
              <div
                className={`cs-hero__placeholder wave-card__artwork--v${project.order}`}
                aria-label={`${project.name} abstract visual frame`}
              >
                <div className="wave-card__orb wave-card__orb--a" />
                <div className="wave-card__orb wave-card__orb--b" />
                <div className="wave-card__geo-ring" />
                <div className="wave-card__geo-grid" />
                <span className="cs-hero__placeholder-num">{orderLabel}</span>
                <div className="cs-hero__placeholder-footer">
                  <span>Media &amp; Screenshots Pending Release</span>
                  <span>{project.status}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
