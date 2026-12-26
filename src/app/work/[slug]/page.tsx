import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/layout/Navbar";
import { CaseStudyTemplate } from "@/components/projects/CaseStudyTemplate";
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
        <CaseStudyTemplate project={project} />
      </main>
      <ContactFooter />
    </>
  );
}
