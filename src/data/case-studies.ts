export type CaseStudySection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
};

export const caseStudies: Readonly<Record<string, readonly CaseStudySection[]>> = {
  nexera: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "NEXERA.ai combines four-class brain MRI classification with pixel-level suspected-lesion segmentation, calibrated confidence outputs, Grad-CAM++ explainability, and interactive 3D brain reconstruction. The project is framed as clinical decision support and medical education—not a deployed or regulated clinical product.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Brain MRI interpretation requires combining multi-class tumor screening, pixel-level lesion localization, calibrated uncertainty, and spatial 3D context within a single transparent research interface.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "Provide an interpretable, calibrated research and medical-education prototype—strictly framed as decision support rather than hospital-deployed or regulated clinical software.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Four-class classification: Glioma, Meningioma, Pituitary Adenoma, and No Tumor.",
        "Pixel-level suspected-lesion segmentation with reported Dice 0.8280 and IoU 0.7349.",
        "Patient-wise Figshare split, with reported 98.0% classification accuracy and 98.78% accuracy on confidence-gated outputs at 98.3% coverage.",
        "Temperature-scaled probability calibration, confidence gating, and Grad-CAM++ explanations.",
        "Interactive 3D/WebXR brain reconstruction for spatial visualization.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      items: [
        "Four-class tumor classification (Glioma, Meningioma, Pituitary Adenoma, No Tumor) paired with pixel-level suspected-lesion segmentation.",
        "Temperature-scaled probability calibration, confidence gating, and Grad-CAM++ visual explanations for inspecting model focus.",
        "Interactive 3D/WebXR brain reconstruction for spatial exploration in medical-education contexts.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      paragraphs: ["Deep Learning, Computer Vision, Grad-CAM++, Three.js, WebXR."],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      paragraphs: [
        "Raw classification scores without spatial localization or calibrated confidence make model outputs difficult to inspect in medical-education and clinical decision-support research.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      items: [
        "DICOM/NIfTI parsing and quantized ONNX inference.",
        "Monte Carlo uncertainty bounds and structured PDF reporting.",
      ],
    },
  ],
  "open-plate": [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "Open Plate is a file naming platform I built for developers. You describe a file in ordinary words and it returns a standardised filename, then stores the record so it can be retrieved later.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Different people and applications name files in different ways. Those names become hard to identify, organise, search and process in code.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "I put one naming convention behind one service. A web form and a versioned REST API share the same logic, so a name is produced the same way wherever the request comes from.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Filename generation with a unique record ID",
        "Retrieval of earlier records by ID",
        "Versioned endpoints under `/api/v1`",
        "React interface with form-based generation and file upload",
        "Clear API error feedback",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      paragraphs: [
        "A request arrives from the interface or API, is validated, passes through the naming logic and is saved to SQLite. The response returns the filename and its ID. The convention is `platform_place_persona_purpose_language_date.ext`, with optional extras before the language. For example, `google chrome passwords.csv` becomes `dapa_gogl_chrm_pswd_usen_6811.csv`.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      paragraphs: [
        "Node.js 22, TypeScript, Express, SQLite (better-sqlite3), React, Vite, Jest, Supertest, GitHub Codespaces.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      paragraphs: [
        "I separated routing, naming logic and database access so each can change and be tested on its own. SQLite keeps setup light while still persisting records. A Codespaces configuration starts the whole project with one command.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The API, interface and persistence work as a development project. Before public use I would add authentication, access control, monitoring and database backups.",
      ],
    },
  ],
  ift: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "This is the website and preliminary-application backend for the Institute of Film Technology. It presents the institute, its filmmaking disciplines and learning opportunities, and takes applications and contact enquiries.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "The institute needed to present its programmes clearly and collect enquiries without exposing its database or inviting automated abuse.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "I paired an animated front end with server-side route handlers. The browser talks only to public API routes, while database access and secrets stay on the server. An application is a preliminary enquiry, not an admission, so no applicant accounts are needed.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Institute and discipline pages",
        "Preliminary application and contact forms",
        "Server-side validation",
        "Bot protection and rate limiting",
        "Email notification integration",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      paragraphs: [
        "A submission reaches a Next.js route handler, passes the security checks and Zod validation, and is processed by a service layer that handles storage in Supabase PostgreSQL and notifications through Resend.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      paragraphs: [
        "Next.js 16, React 19, TypeScript (strict), Tailwind CSS 4, GSAP, Motion, Supabase, Zod, Cloudflare Turnstile, Upstash-compatible Redis rate limiting, Resend, Vitest.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      paragraphs: [
        "I kept validators, services, database, security and notifications in separate server-only modules. Tests mock every external provider, so they never send real email or touch production data. The local QA baseline was 140 passing tests with about 87% statement coverage.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "Backend version 1.0 is approved for front-end integration. Next come live service verification, domain setup and end-to-end production testing.",
      ],
    },
  ],
  "baghewala-digital-twin": [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "A prototype that models heavy oil wells of the Baghewala field from surface to reservoir and suggests operating settings.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Cyclic steam stimulation (CSS) and sucker rod pump (SRP) settings affect each other. Tuning them separately makes it hard to judge production and failure risk together.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "I connected thermal, production, pump and failure-risk models into one twin for each well, with an optimiser that searches CSS and SRP settings jointly.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Field overview and well selector for 33 operational wells out of 52",
        "What-if simulator for CSS and SRP changes",
        "Joint optimisation of feasible settings",
        "Interactive 3D wellbore view",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      paragraphs: [
        "A selected well's parameters build its twin state. Thermal, production and SRP models run on it, a CNN assesses failure risk, and a constrained random-search optimiser proposes settings. The dashboard shows the results.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      paragraphs: [
        "Python, Streamlit, a convolutional neural network, constrained random search, physics-based approximations, 3D visualisation, NumPy, Pandas, SciPy, scikit-learn, XGBoost, Joblib, PyTorch, Pillow, Matplotlib, Plotly.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      paragraphs: [
        "I kept field data separate from model code so measured data can replace the prototype records without a redesign. The optimiser is deliberately light on dependencies, and the 3D view only visualises; it does not calculate.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The demonstration flow is complete and runs on synthetic field data. Moving to real use needs measured well data, engineering constraints and domain validation, especially labelled dynamometer cards for the failure model.",
      ],
    },
  ],
  certiwipe: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "CertiWipe is a Windows desktop utility I built to erase sensitive files and record proof of each operation in a signed PDF certificate.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Ordinary deletion removes the reference to a file but can leave its data recoverable, and it leaves no record that anything was destroyed.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "I combined an Electron interface with a Python backend that overwrites data using Microsoft Sysinternals SDelete and then issues an Ed25519-signed certificate.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "File, folder and drive free-space modes",
        "Three-pass overwrite",
        "Signed PDF certificate for every operation",
        "Live status log",
        "Key pair generated on first run",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      paragraphs: [
        "The interface passes the selected target to Python through python-shell. Python runs SDelete, reports progress, creates the certificate with ReportLab and signs it with the installation's private key.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      paragraphs: [
        "Electron, HTML, CSS, Bootstrap 5, Python, python-shell, SDelete, ReportLab, cryptography (Ed25519), Electron Builder.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      paragraphs: [
        "I used a proven wiping engine instead of writing my own. Electron handles the experience while Python handles system operations and cryptography. Signing makes later changes to a certificate detectable, as long as the private key stays protected.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "A working proof of concept for Windows. Planned: a built-in certificate verifier, selectable pass counts, a settings panel and macOS and Linux support. Overwriting is most dependable on magnetic drives; solid-state drives may need the device's own secure erase.",
      ],
    },
  ],
  "open-locker": [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "Open Locker is a secrets management platform I am building around OpenBao. Applications use one interface to reach secrets held by different providers.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Each secrets provider has its own SDK, authentication and workflow. Using several adds code, maintenance and vendor lock-in.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "I designed a provider abstraction layer and a type-safe SDK, so applications call Open Locker and it handles the provider behind it.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "OpenBao and AWS Secrets Manager integrations",
        "Unified retrieval and listing",
        "Health checks and authentication verification",
        "Dockerised OpenBao setup",
        "React dashboard and REST API foundations",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      paragraphs: [
        "The architecture runs from a React dashboard to an Express API, then to the SDK, which selects the provider. Provider credentials stay on the backend and never reach the browser.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      paragraphs: [
        "TypeScript, Node.js, Express, OpenBao, AWS SDK v3, Zod, React 19, Vite, Material UI, Axios, React Query, Docker Compose.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      paragraphs: [
        "I made the SDK the core layer so new providers can be added without changing the applications that use it. OpenBao, SDK, API and frontend are separate modules that can each be checked on their own.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The OpenBao environment, both provider integrations, the abstraction layer and the SDK are complete. The REST API and dashboard are in progress. Azure Key Vault, Google Secret Manager, access roles, audit logs and secret rotation are planned.",
      ],
    },
  ],
};
