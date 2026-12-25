import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/layout/Navbar";
import { CaseStudyHero } from "@/components/projects/CaseStudyHero";
import { CaseStudyOverview } from "@/components/projects/CaseStudyOverview";
import { ProjectArchitecture } from "@/components/projects/ProjectArchitecture";
import { ProjectMediaGallery } from "@/components/projects/ProjectMediaGallery";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { projects } from "@/data/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Trinab Shan S",
    };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: project.caseStudyPath,
    },
    openGraph: {
      title: `${project.name} — Case Study | Trinab Shan S`,
      description: project.shortDescription,
      url: project.caseStudyPath,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="case-study-page">
        <CaseStudyHero project={project} />
        <CaseStudyOverview project={project} />
        <ProjectArchitecture project={project} />
        <TechnologyList project={project} />
        <ProjectMediaGallery project={project} />
        <ProjectNavigation project={project} />
      </main>
      <ContactFooter />
    </>
  );
}
