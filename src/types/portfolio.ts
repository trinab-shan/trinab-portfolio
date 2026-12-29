export type ProjectMedia = {
  label: string;
  path: string;
  width?: number;
  height?: number;
};

export type ProjectStatus =
  | "In Development"
  | "Prototype"
  | "Working Prototype"
  | "SIH Prototype"
  | "Proof of Concept"
  | "Active Development"
  | "Completed";

export type ArchitectureNode = {
  layer: string;
  title: string;
  detail: string;
};

export type FeatureBuckets = {
  implemented: readonly string[];
  inDevelopment: readonly string[];
  planned: readonly string[];
};

export type Project = {
  id: string;
  order: number;
  slug: string;
  name: string;
  title: string;
  status: ProjectStatus;
  shortDescription: string;
  homeDescription: string;
  description: string;
  problem: string;
  whyItMatters: string;
  intendedOutcome: string;
  fullDescription: string;
  role: string;
  domains: readonly string[];
  technologyStack: readonly string[];
  technologies: readonly string[];
  keyFeatures: readonly string[];
  architectureNodes: readonly ArchitectureNode[];
  featureBuckets: FeatureBuckets;
  repositories: readonly {
    label: string;
    url: string;
  }[];
  githubUrl: string | null;
  images: readonly ProjectMedia[];
  caseStudyImage?: ProjectMedia;
  coverImage: string | null;
  additionalMedia: readonly ProjectMedia[];
  caseStudyPath: `/work/${string}`;
  liveDemoUrl: string | null;
  scopeNotes: readonly string[];
  verificationNotes: readonly string[];
};
