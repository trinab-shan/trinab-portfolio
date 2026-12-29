import type { Project } from "@/types/portfolio";

const projectRecords = [
  {
    id: "01-nexera",
    order: 1,
    slug: "nexera",
    name: "NEXERA.ai",
    title: "Multimodal Brain MRI Analysis & 3D Visualization Platform",
    status: "Working Prototype",
    shortDescription:
      "An integrated AI-powered brain MRI analysis platform combining deep-learning-based tumour classification, lesion segmentation, explainable AI and interactive 3D brain visualization. Designed as a clinical decision-support and medical education platform, it brings the complete MRI analysis workflow into a unified application.",
    homeDescription:
      "An integrated AI-powered brain MRI analysis platform combining deep-learning-based tumour classification, lesion segmentation, explainable AI and interactive 3D brain visualization. Designed as a clinical decision-support and medical education platform, it brings the complete MRI analysis workflow into a unified application.",
    description:
      "A research and medical-education prototype for brain MRI classification, suspected-lesion segmentation, explainability, and 3D visualization.",
    problem:
      "Brain MRI interpretation requires combining multi-class tumor screening, pixel-level lesion localization, calibrated uncertainty, and spatial 3D context within a single transparent research interface.",
    whyItMatters:
      "Raw classification scores without spatial localization or calibrated confidence make model outputs difficult to inspect in medical-education and clinical decision-support research.",
    intendedOutcome:
      "Provide an interpretable, calibrated research and medical-education prototype—strictly framed as decision support rather than hospital-deployed or regulated clinical software.",
    fullDescription:
      "NEXERA.ai combines four-class brain MRI classification with pixel-level suspected-lesion segmentation, calibrated confidence outputs, Grad-CAM++ explainability, and interactive 3D brain reconstruction. The project is framed as clinical decision support and medical education—not a deployed or regulated clinical product.",
    role: "Co-Leader / Lead AI/ML Architect & Technical Lead",
    domains: ["AI/ML", "Deep Learning", "Computer Vision", "Full Stack"],
    technologyStack: ["PyTorch", "Python", "FastAPI", "React", "Computer Vision", "Grad-CAM++"],
    technologies: ["PyTorch", "Python", "FastAPI", "React", "Computer Vision", "Grad-CAM++"],
    keyFeatures: [
      "Four-class classification: Glioma, Meningioma, Pituitary Adenoma, and No Tumor.",
      "Pixel-level suspected-lesion segmentation with reported Dice 0.8280 and IoU 0.7349.",
      "Patient-wise Figshare split, with reported 98.0% classification accuracy and 98.78% accuracy on confidence-gated outputs at 98.3% coverage.",
      "Temperature-scaled probability calibration, confidence gating, and Grad-CAM++ explanations.",
      "Interactive 3D/WebXR brain reconstruction for spatial visualization.",
    ],
    architectureNodes: [
      {
        layer: "01 · Classification & Segmentation",
        title: "Deep Learning MRI Pipeline",
        detail:
          "Four-class tumor classification (Glioma, Meningioma, Pituitary Adenoma, No Tumor) paired with pixel-level suspected-lesion segmentation.",
      },
      {
        layer: "02 · Calibration & Explainability",
        title: "Confidence Gating & Grad-CAM++",
        detail:
          "Temperature-scaled probability calibration, confidence gating, and Grad-CAM++ visual explanations for inspecting model focus.",
      },
      {
        layer: "03 · Spatial Layer",
        title: "Three.js & WebXR Reconstruction",
        detail:
          "Interactive 3D/WebXR brain reconstruction for spatial exploration in medical-education contexts.",
      },
    ],
    featureBuckets: {
      implemented: [
        "Four-class brain MRI classification prototype (Glioma, Meningioma, Pituitary Adenoma, No Tumor).",
        "Pixel-level suspected-lesion segmentation, temperature-scaled calibration, and Grad-CAM++ explanations.",
        "Interactive 3D/WebXR spatial brain visualization prototype.",
      ],
      inDevelopment: [],
      planned: [
        "DICOM/NIfTI parsing and quantized ONNX inference.",
        "Monte Carlo uncertainty bounds and structured PDF reporting.",
      ],
    },
    githubUrl: "https://github.com/trinab-shan/NEXERA.ai",
    repositories: [],
    images: [{ label: "NEXERA.ai project overview", path: "/projects/01-nexera/NEXERA.ai.png?v=2" }],
    caseStudyImage: { label: "NEXERA.ai product", path: "/projects/01-nexera/Product.png?v=2", width: 1558, height: 822 },
    coverImage: "/projects/01-nexera/NEXERA.ai.png?v=2",
    additionalMedia: [],
    caseStudyPath: "/work/nexera",
    liveDemoUrl: null,
    scopeNotes: [],
    verificationNotes: [],
  },
  {
    id: "02-open-locker",
    order: 2,
    slug: "open-locker",
    name: "Open Locker",
    title: "Unified Multi-Cloud Secrets Management Platform",
    status: "Active Development",
    shortDescription:
      "A provider-agnostic secrets management platform designed to unify secure access to credentials across multiple cloud providers. Built around OpenBao, it introduces a type-safe SDK and provider abstraction layer, with AWS Secrets Manager integration and an extensible backend architecture.",
    homeDescription:
      "A provider-agnostic secrets management platform designed to unify secure access to credentials across multiple cloud providers. Built around OpenBao, it introduces a type-safe SDK and provider abstraction layer, with AWS Secrets Manager integration and an extensible backend architecture.",
    description:
      "A multi-part secrets-management project combining a typed TypeScript SDK, an OpenBao-backed FastAPI broker, and a Dockerized dashboard platform.",
    problem:
      "Teams working across OpenBao and cloud secret stores need a unified, strongly typed SDK and REST broker to standardize versioned KV reads, error handling, and service integration.",
    whyItMatters:
      "Inconsistent secret-access patterns across languages and cloud providers increase integration friction and risk misconfigured error handling.",
    intendedOutcome:
      "Deliver a cohesive TypeScript SDK, OpenAPI-documented FastAPI broker, and Dockerized multi-cloud management interface.",
    fullDescription:
      "Open Locker brings together a strongly typed TypeScript SDK, a Python/FastAPI broker for OpenBao with OpenAPI documentation, and a Dockerized platform integrating OpenBao, AWS Secrets Manager SDK v3, and a React/MUI dashboard. The portfolio should distinguish individual implementation work from team-owned staging or production infrastructure.",
    role: "Core Implementation & Backend / SDK Developer",
    domains: ["Backend Engineering", "Cloud Security", "SDK Development"],
    technologyStack: ["TypeScript", "OpenBao", "AWS", "Node.js", "Docker"],
    technologies: ["TypeScript", "OpenBao", "AWS", "Node.js", "Docker"],
    keyFeatures: [
      "Typed TypeScript SDK with generics, versioned KV v1/v2 reads, and a custom error hierarchy.",
      "Python/FastAPI OpenBao broker with OpenAPI/Swagger documentation.",
      "Dockerized platform integrating OpenBao, AWS Secrets Manager SDK v3, and a React/MUI dashboard.",
    ],
    architectureNodes: [
      {
        layer: "01 · Client SDK",
        title: "@openlocker/sdk (TypeScript)",
        detail:
          "Strongly typed TypeScript SDK with generics, versioned KV v1/v2 reads, and a custom error hierarchy.",
      },
      {
        layer: "02 · REST Broker",
        title: "Python 3.13 & FastAPI",
        detail:
          "OpenBao-backed REST broker exposing OpenAPI/Swagger-documented secret operations.",
      },
      {
        layer: "03 · Vault & Cloud Storage",
        title: "OpenBao, AWS Secrets Manager & React/MUI",
        detail:
          "Dockerized platform connecting OpenBao and AWS Secrets Manager SDK v3 with a React/MUI dashboard.",
      },
    ],
    featureBuckets: {
      implemented: [
        "Typed TypeScript SDK (@openlocker/sdk) supporting versioned KV v1/v2 reads and custom errors.",
        "Python/FastAPI OpenBao broker with OpenAPI/Swagger documentation.",
        "Dockerized React/MUI dashboard integrating OpenBao and AWS Secrets Manager SDK v3.",
      ],
      inDevelopment: [
        "Consolidating individual SDK and broker contributions across repositories.",
      ],
      planned: [
        "Multi-provider control plane and HMAC-chained audit log.",
        "Scoped JWT RBAC, lease TTLs, and memory-only CLI injector.",
      ],
    },
    repositories: [
      { label: "Open_Locker", url: "https://github.com/trinab-shan/Open_Locker" },
      { label: "Open-Locker-Service", url: "https://github.com/trinab-shan/Open_Locker" },
    ],
    githubUrl: "https://github.com/trinab-shan/Open_Locker",
    images: [{ label: "Open Locker project overview", path: "/projects/02-open-locker/Open Locker.png?v=2" }],
    caseStudyImage: { label: "Open Locker project overview", path: "/projects/02-open-locker/Open Locker.png?v=2", width: 1672, height: 941 },
    coverImage: "/projects/02-open-locker/Open Locker.png?v=2",
    additionalMedia: [],
    caseStudyPath: "/work/open-locker",
    liveDemoUrl: null,
    scopeNotes: [],
    verificationNotes: [],
  },
  {
    id: "03-ift-platform",
    order: 3,
    slug: "ift",
    name: "Institute of Film Technology (IFT)",
    title: "Institutional Website & Digital Admissions Experience",
    status: "In Development",
    shortDescription:
      "A cinematic, responsive institutional website designed to showcase the Institute of Film Technology, its filmmaking disciplines, courses and learning opportunities. The project emphasizes frontend engineering, immersive interactions and a polished digital experience, supported by a lightweight backend for storing preliminary applications and contact enquiries.",
    homeDescription:
      "A cinematic, responsive institutional website designed to showcase the Institute of Film Technology, its filmmaking disciplines, courses and learning opportunities. The project emphasizes frontend engineering, immersive interactions and a polished digital experience, supported by a lightweight backend for storing preliminary applications and contact enquiries.",
    description:
      "An institutional web and preliminary-enquiry platform with server-side data access, layered request protections, and an automated local QA baseline.",
    problem:
      "Institutional enquiry workflows require strict server-side validation, bot and rate-limit protection, and reliable transactional notifications without exposing database credentials to the client.",
    whyItMatters:
      "Public admissions and enquiry endpoints are frequent targets for spam and automated abuse when validation and rate limiting are left solely to client-side forms.",
    intendedOutcome:
      "Establish a secure server-only enquiry architecture with automated test coverage as the foundation for future admissions capabilities.",
    fullDescription:
      "The IFT platform uses a Next.js App Router stack with server-only Supabase access, Zod validation, bot protection, rate limiting, and transactional notifications.",
    role: "Frontend Developer & Full-Stack Architecture Developer",
    domains: ["Frontend Engineering", "UI/UX", "Web Development"],
    technologyStack: ["Next.js", "React", "TypeScript", "Tailwind", "GSAP", "Supabase"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "GSAP", "Supabase"],
    keyFeatures: [
      "App Router application with strict TypeScript and a server-only Supabase PostgreSQL layer.",
      "Layered enquiry validation and abuse controls using Zod, Cloudflare Turnstile, and Upstash Redis.",
      "Resend transactional notifications and a reported local QA baseline of 140 passing tests.",
      "Isolated mocks keep external provider tests separate from production services.",
    ],
    architectureNodes: [
      {
        layer: "01 · Frontend & Motion",
        title: "Next.js 16.5 App Router & React 19.3",
        detail:
          "Strict TypeScript institutional web interface styled with Tailwind CSS v4, GSAP, and Motion.",
      },
      {
        layer: "02 · Abuse & Validation Gate",
        title: "Zod, Cloudflare Turnstile & Upstash Redis",
        detail:
          "Layered request validation, bot verification, and Redis-backed rate limiting on preliminary enquiry submissions.",
      },
      {
        layer: "03 · Data & Notifications",
        title: "Server-Only Supabase & Resend",
        detail:
          "Server-isolated PostgreSQL persistence via Supabase paired with Resend transactional notifications and Vitest QA.",
      },
    ],
    featureBuckets: {
      implemented: [
        "Preliminary enquiry workflow with strict TypeScript and server-only Supabase PostgreSQL access.",
        "Zod schema validation, Cloudflare Turnstile bot protection, Upstash Redis rate limiting, and Resend notifications.",
        "Local QA baseline reported at 140 passing Vitest tests and 87.11% statement coverage.",
      ],
      inDevelopment: [
        "Preparing the platform beyond local QA/backend milestone freezes toward full institutional readiness.",
      ],
      planned: [
        "Full applicant accounts and broader admissions/ERP workflows.",
        "PostgreSQL RLS policies, SHA-256 idempotency, Playwright E2E CI, and signed zero-account enquiry lookups.",
      ],
    },
    githubUrl: "https://github.com/trinab-shan/Cineatelier",
    repositories: [],
    images: [{ label: "Institute of Film Technology platform overview", path: "/projects/03-ift-platform/IFT.png?v=2" }],
    caseStudyImage: { label: "Institute of Film Technology platform overview", path: "/projects/03-ift-platform/IFT.png?v=2", width: 1302, height: 863 },
    coverImage: "/projects/03-ift-platform/IFT.png?v=2",
    additionalMedia: [],
    caseStudyPath: "/work/ift",
    liveDemoUrl: null,
    scopeNotes: [],
    verificationNotes: [],
  },
  {
    id: "04-baghewala-twin",
    order: 4,
    slug: "baghewala-digital-twin",
    name: "Baghewala Field Digital Twin",
    title: "Well-to-Surface Optimization for Heavy Oil Operations",
    status: "SIH Prototype",
    shortDescription:
      "A physics-informed digital twin prototype for optimizing Cyclic Steam Stimulation and Sucker Rod Pump operations in heavy-oil wells. It integrates thermal, production, pump-performance and failure-risk models with constrained optimization, multi-well monitoring and interactive 3D well visualization.",
    homeDescription:
      "A physics-informed digital twin prototype for optimizing Cyclic Steam Stimulation and Sucker Rod Pump operations in heavy-oil wells. It integrates thermal, production, pump-performance and failure-risk models with constrained optimization, multi-well monitoring and interactive 3D well visualization.",
    description:
      "A prototype well-to-surface modeling pipeline connecting thermal, production, pump-mechanics, failure-classification, and constrained-optimization models.",
    problem:
      "Heavy-oil Cyclic Steam Stimulation and Sucker Rod Pump operations involve coupled thermal, inflow, mechanical, and failure behaviors that are difficult to analyze in isolated models.",
    whyItMatters:
      "Optimizing steam injection or pump parameters in isolation can overlook downstream mechanical stress and failure modes across well operations.",
    intendedOutcome:
      "Demonstrate a coupled five-stage prototype modeling chain on a 52-well synthetic SCADA-ready data architecture.",
    fullDescription:
      "The Baghewala Field Digital Twin concept links five models for Cyclic Steam Stimulation and Sucker Rod Pump operations: thermal behavior, inflow performance, pump mechanics, dynamometer load-card failure classification, and constrained joint optimization. Its 52-well SCADA-ready data architecture uses synthetic prototype records and simplified physics approximations.",
    role: "Systems & Machine Learning Modeling Developer",
    domains: ["Applied ML", "Physics-Based Modelling", "Optimization"],
    technologyStack: ["Python", "Streamlit", "Machine Learning", "Physics Modelling", "Optimization"],
    technologies: ["Python", "Streamlit", "Machine Learning", "Physics Modelling", "Optimization"],
    keyFeatures: [
      "Five-stage model chain spanning thermal behavior, production, SRP mechanics, failure classification, and constrained optimization.",
      "Prototype SCADA-ready data architecture structured around 52 wells.",
      "Designed around CSS and SRP heavy-oil operational variables.",
    ],
    architectureNodes: [
      {
        layer: "01 · Subsurface & Inflow",
        title: "Thermal & Production Models",
        detail:
          "Coupled thermal behavior and inflow performance approximations for Cyclic Steam Stimulation (CSS) heavy-oil operations.",
      },
      {
        layer: "02 · Artificial Lift & Diagnostics",
        title: "SRP Mechanics & CNN Failure Classifier",
        detail:
          "Sucker Rod Pump mechanics modeling paired with CNN-based dynamometer load-card failure classification.",
      },
      {
        layer: "03 · Joint Optimization & Data",
        title: "Constrained Optimizer & 52-Well SCADA Schema",
        detail:
          "Constrained joint optimization operating over synthetic 52-well SCADA-ready prototype records.",
      },
    ],
    featureBuckets: {
      implemented: [
        "Five-stage coupled prototype modeling chain (thermal, production, SRP mechanics, CNN failure classification, constrained optimization).",
        "SCADA-ready prototype data architecture structured around 52 synthetic well records.",
      ],
      inDevelopment: [
        "Refining model coupling and validation against structured engineering constraints.",
      ],
      planned: [
        "NSGA-II/Bayesian multi-objective optimization and CNN saliency maps.",
        "FastAPI and React Three Fiber interactive viewer.",
      ],
    },
    githubUrl: "https://github.com/trinab-shan/Oil_Field_Digital_Twin",
    repositories: [],
    images: [{ label: "Baghewala Digital Twin project overview", path: "/projects/04-baghewala-twin/Baghewala Digital Twin.png?v=2" }],
    caseStudyImage: { label: "Baghewala Digital Twin project overview", path: "/projects/04-baghewala-twin/Baghewala Digital Twin.png?v=2", width: 1315, height: 677 },
    coverImage: "/projects/04-baghewala-twin/Baghewala Digital Twin.png?v=2",
    additionalMedia: [],
    caseStudyPath: "/work/baghewala-digital-twin",
    liveDemoUrl: null,
    scopeNotes: [],
    verificationNotes: [],
  },
  {
    id: "05-open-plate",
    order: 5,
    slug: "open-plate",
    name: "Open Plate",
    title: "Universal File Naming API & Developer Platform",
    status: "Completed",
    shortDescription:
      "A developer-focused file-naming platform that transforms human-readable file descriptions into standardized, structured and traceable filenames. It combines a versioned REST API, automated naming logic, persistent SQLite storage and a React-based interface into a complete, reusable application.",
    homeDescription:
      "A developer-focused file-naming platform that transforms human-readable file descriptions into standardized, structured and traceable filenames. It combines a versioned REST API, automated naming logic, persistent SQLite storage and a React-based interface into a complete, reusable application.",
    description:
      "A developer tool that turns descriptions into structured, traceable filenames and persists them through versioned API endpoints.",
    problem:
      "Ad-hoc file naming across teams breaks traceability; Open Plate enforces a deterministic grammar and persists naming records via a versioned API.",
    whyItMatters:
      "Consistent naming conventions reduce asset-discovery friction and enforce structural metadata across collaborative engineering repositories.",
    intendedOutcome:
      "Provide a lightweight, testable REST service and web UI for generating and persisting standardized filenames.",
    fullDescription:
      "Open Plate standardizes raw descriptions into a deterministic filename grammar—platform, place, persona, purpose, language, and date—then persists results through versioned API endpoints. The Node.js/Express TypeScript service uses SQLite, a React/Vite interface, automated API tests, and a Codespaces devcontainer setup.",
    role: "Full-Stack Developer & System Designer",
    domains: ["Full-Stack Engineering", "API Development", "Database"],
    technologyStack: ["TypeScript", "Node.js", "Express", "React", "SQLite"],
    technologies: ["TypeScript", "Node.js", "Express", "React", "SQLite"],
    keyFeatures: [
      "Transforms descriptions into a structured <platform>_<place>_<persona>_<purpose>_<lang>_<date>.<ext> filename.",
      "Versioned /api/v1 endpoints with SQLite persistence.",
      "Jest/Supertest API coverage and deterministic Codespaces devcontainer configuration.",
    ],
    architectureNodes: [
      {
        layer: "01 · Frontend Interface",
        title: "React & Vite Client",
        detail:
          "Interactive web interface for entering descriptive inputs and inspecting standardized filename outputs.",
      },
      {
        layer: "02 · Versioned REST API",
        title: "Node.js 22, Express & TypeScript",
        detail:
          "Versioned /api/v1 endpoints enforcing deterministic <platform>_<place>_<persona>_<purpose>_<lang>_<date>.<ext> grammar.",
      },
      {
        layer: "03 · Persistence & Testing",
        title: "better-sqlite3, Jest & Supertest",
        detail:
          "Local SQLite persistence paired with automated Jest/Supertest API tests and a GitHub Codespaces devcontainer.",
      },
    ],
    featureBuckets: {
      implemented: [
        "Deterministic filename grammar transformation (<platform>_<place>_<persona>_<purpose>_<lang>_<date>.<ext>).",
        "Versioned /api/v1 Express/TypeScript endpoints with better-sqlite3 persistence.",
        "Jest/Supertest API test suite and Codespaces devcontainer setup.",
      ],
      inDevelopment: [
        "Expanding developer ergonomics and repository documentation.",
      ],
      planned: [
        "Configurable JSON/YAML grammars and batch-folder CLI.",
        "SHA-256 fingerprints, OpenAPI 3.1 documentation, and SQLite FTS5 search.",
      ],
    },
    repositories: [{ label: "dapa_open_plate", url: "https://github.com/trinab-shan/dapa_open_plate" }],
    githubUrl: "https://github.com/trinab-shan/dapa_open_plate",
    images: [{ label: "Open Plate project overview", path: "/projects/05-open-plate/OpenPlate.png?v=2" }],
    caseStudyImage: { label: "Open Plate project overview", path: "/projects/05-open-plate/OpenPlate.png?v=2", width: 946, height: 558 },
    coverImage: "/projects/05-open-plate/OpenPlate.png?v=2",
    additionalMedia: [],
    caseStudyPath: "/work/open-plate",
    liveDemoUrl: null,
    scopeNotes: [],
    verificationNotes: [],
  },
  {
    id: "06-certiwipe",
    order: 6,
    slug: "certiwipe",
    name: "CertiWipe",
    title: "Secure Data Erasure with Cryptographic Audit Trails",
    status: "Proof of Concept",
    shortDescription:
      "A Windows desktop data-sanitization utility designed to securely erase sensitive files and generate cryptographically verifiable certificates of erasure. It combines an Electron interface with a Python processing backend, Microsoft Sysinternals SDelete and Ed25519 digital signatures to establish a verifiable audit trail.",
    homeDescription:
      "A Windows desktop data-sanitization utility designed to securely erase sensitive files and generate cryptographically verifiable certificates of erasure. It combines an Electron interface with a Python processing backend, Microsoft Sysinternals SDelete and Ed25519 digital signatures to establish a verifiable audit trail.",
    description:
      "A Windows desktop utility combining an Electron interface, Python workflow, secure-delete integration, and signed PDF reporting.",
    problem:
      "Local data-sanitization workflows often lack verifiable audit records; CertiWipe pairs overwrite execution with an Ed25519-signed PDF report.",
    whyItMatters:
      "Without tamper-evident cryptographic signing, deletion logs cannot easily be verified after sanitization operations finish.",
    intendedOutcome:
      "Combine an accessible Windows desktop workflow with Ed25519-signed PDF audit certificates that accurately reflect the executed operation.",
    fullDescription:
      "CertiWipe is a hybrid Electron/Python utility that invokes Microsoft Sysinternals sdelete64 for overwrite operations and produces a ReportLab PDF certificate signed with an installation-unique Ed25519 keypair for files, folders, and drive free space.",
    role: "Creator & Systems Developer",
    domains: ["Cybersecurity", "Systems Engineering", "Cryptography"],
    technologyStack: ["Electron", "Python", "SDelete", "Ed25519", "ReportLab"],
    technologies: ["Electron", "Python", "SDelete", "Ed25519", "ReportLab"],
    keyFeatures: [
      "Electron desktop application with a Python-backed workflow and Windows executable packaging.",
      "Integrates Microsoft Sysinternals sdelete64 for multi-pass DoD 5220.22-M overwrite operations on files, folders, and drive free space.",
      "Generates a PDF report signed using an installation-unique Ed25519 keypair.",
    ],
    architectureNodes: [
      {
        layer: "01 · Desktop Shell",
        title: "Electron & Electron Builder",
        detail:
          "Windows desktop interface packaged via Electron Builder and bridged to Python via python-shell.",
      },
      {
        layer: "02 · Sanitization Engine",
        title: "Python & Sysinternals sdelete64",
        detail:
          "Invokes Microsoft Sysinternals sdelete64 for multi-pass overwrite operations on files, folders, and drive free space.",
      },
      {
        layer: "03 · Cryptographic Audit",
        title: "ReportLab & Ed25519 Signing",
        detail:
          "Generates ReportLab PDF audit reports signed with an installation-unique Ed25519 keypair using Python cryptography.",
      },
    ],
    featureBuckets: {
      implemented: [
        "Hybrid Electron/Python desktop utility packaged for Windows.",
        "Integration with Microsoft Sysinternals sdelete64 for files, folders, and drive free space.",
        "ReportLab PDF certificate generation signed with an installation-unique Ed25519 keypair.",
      ],
      inDevelopment: [
        "Ensuring certificate wording accurately reflects the selected operation and storage-hardware constraints.",
      ],
      planned: [
        "Built-in PDF verifier and QR payload.",
        "NIST SP 800-88 mode, cross-platform backends, and hardened Electron IPC.",
      ],
    },
    repositories: [{ label: "CertiWipe", url: "https://github.com/trinab-shan/CertiWipe" }],
    githubUrl: "https://github.com/trinab-shan/CertiWipe",
    images: [{ label: "CertiWipe project overview", path: "/projects/06-certiwipe/CertiWipe.png?v=2" }],
    caseStudyImage: { label: "CertiWipe project overview", path: "/projects/06-certiwipe/CertiWipe.png?v=2", width: 1435, height: 691 },
    coverImage: "/projects/06-certiwipe/CertiWipe.png?v=2",
    additionalMedia: [],
    caseStudyPath: "/work/certiwipe",
    liveDemoUrl: null,
    scopeNotes: [],
    verificationNotes: [],
  },
] as const satisfies readonly Project[];

export const projects = projectRecords;
