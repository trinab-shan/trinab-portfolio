"use client";

import { ArrowUpRight } from "lucide-react";
import { siGithub } from "simple-icons";

import type { Project } from "@/types/portfolio";

function pointerPosition(event: React.PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
}

function RepositoryMark() {
  return (
    <svg className="repo-panel__github-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d={siGithub.path} />
    </svg>
  );
}

export function RepositoryPanel({ project }: { project: Project }) {
  const repositoryUrl = project.githubUrl ?? project.repositories[0]?.url ?? null;
  const repositoryPath = repositoryUrl ? new URL(repositoryUrl).pathname.replace(/^\//, "") : null;
  const technologies = project.technologyStack.slice(0, 4);

  if (repositoryUrl && repositoryPath) {
    return (
      <a
        className="repo-panel repo-panel--repository"
        href={repositoryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View source on GitHub: ${repositoryPath} (opens in a new tab)`}
        onPointerMove={pointerPosition}
      >
        <div className="repo-panel__content">
          <div className="repo-panel__topline">
            <span>PROJECT SOURCE</span>
            <ArrowUpRight className="repo-panel__arrow" size={30} strokeWidth={1.7} aria-hidden="true" />
          </div>
          <div className="repo-panel__identity">
            <RepositoryMark />
            <span>{repositoryPath}</span>
          </div>
          <span className="repo-panel__action">View source on GitHub</span>
          <div className="repo-panel__technologies" aria-label="Main technologies">
            {technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </div>
        <div className="repo-panel__logo-column" aria-hidden="true">
          <svg className="repo-panel__watermark" viewBox="0 0 24 24" focusable="false">
            <path d={siGithub.path} />
          </svg>
        </div>
      </a>
    );
  }

  return (
    <div className="repo-panel repo-panel--overview" onPointerMove={pointerPosition}>
      <div className="repo-panel__topline">
        <span>AT A GLANCE</span>
        <span className="repo-panel__status">{project.status}</span>
      </div>
      <strong className="repo-panel__overview-title">{project.name}</strong>
      <div className="repo-panel__categories" aria-label="Project categories">
        {project.domains.slice(0, 4).map((domain) => <span key={domain}>{domain}</span>)}
      </div>
      <div className="repo-panel__technologies" aria-label="Main technologies">
        {technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
    </div>
  );
}
