export type CaseStudySection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  ordered?: boolean;
};

export const caseStudies: Readonly<Record<string, readonly CaseStudySection[]>> = {
  nexera: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "NEXERA.ai is an integrated AI-powered brain MRI analysis platform combining four-class tumour classification, suspected-lesion segmentation, confidence-aware predictions, Grad-CAM++ explainability and interactive 3D brain visualization. It brings AI-assisted image analysis and immersive anatomical exploration into a unified web application designed for clinical decision-support research and medical education.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Brain MRI interpretation requires detailed examination of multiple imaging slices, specialist expertise and the ability to identify, localize and understand abnormal tissue. Existing standalone AI approaches often address classification, segmentation or visualization independently, leaving users without a unified workflow to understand what the model predicts, where the suspected lesion is and how confident the prediction is.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "NEXERA.ai integrates deep-learning-based MRI classification, pixel-level lesion segmentation, confidence calibration and explainable AI into one application. It also provides interactive 3D brain reconstruction and AR/VR exploration, allowing users to examine spatial anatomy alongside AI-generated results while retaining human oversight.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Four-class MRI classification: Glioma, Meningioma, Pituitary Adenoma and No Tumor.",
        "Suspected-lesion segmentation with pixel-level overlays.",
        "Confidence-calibrated predictions and low-confidence gating.",
        "Grad-CAM++ heatmaps for model explainability.",
        "Structured, report-style analysis results.",
        "Interactive 3D brain reconstruction and exploration.",
        "AR/VR-based anatomical visualization.",
        "Integrated frontend and backend processing pipeline.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      ordered: true,
      items: [
        "MRI images are uploaded through the web application.",
        "The backend validates, resizes and normalizes the input.",
        "A trained PyTorch model predicts one of four categories.",
        "Temperature scaling calibrates prediction probabilities, and a confidence gate flags uncertain results.",
        "Segmentation identifies the suspected lesion region.",
        "Grad-CAM++ generates explainability heatmaps.",
        "Results are presented through a structured interface.",
        "The 3D module enables interactive brain exploration and supported AR/VR viewing.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      items: [
        "Python, PyTorch, FastAPI",
        "React, TypeScript, Vite",
        "Deep Learning, Computer Vision",
        "MRI Classification & Segmentation",
        "Grad-CAM++",
        "3D Visualization, WebXR / AR / VR",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      items: [
        "Integrated classification, segmentation and explainability instead of developing isolated AI tools.",
        "Used PyTorch to develop and evaluate the deep-learning pipeline.",
        "Introduced confidence calibration and a confidence gate to identify uncertain predictions.",
        "Adopted patient-wise dataset splitting to reduce data leakage during evaluation.",
        "Separated AI inference from frontend presentation through a FastAPI backend.",
        "Designed 3D visualization as an independent module integrated into the main analysis workflow.",
        "Maintained human oversight rather than treating AI predictions as confirmed diagnoses.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The integrated working prototype, including 2D AI analysis and 3D/AR-VR visualization, has been completed. On the held-out dataset, the reported classification accuracy is 98.0%, with segmentation Dice of 0.8280.",
        "The next development milestones include independent external validation, DICOM/NIfTI support, deployment preparation, security and privacy verification, clinical expert evaluation and a supervised institutional pilot.",
        "Important: This is a working prototype, not a clinically validated or approved medical device.",
      ],
    },
  ],
  "open-locker": [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "Open Locker is a provider-agnostic secrets management platform designed to simplify how applications securely access credentials across multiple infrastructure providers. Its architecture combines a unified TypeScript SDK, an OpenBao-backed secrets infrastructure, provider abstraction and an extensible backend API, with AWS Secrets Manager as the second integrated provider.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Modern applications frequently depend on multiple secrets providers, each with its own SDK, authentication mechanisms and retrieval workflows. Managing these integrations independently increases implementation complexity, maintenance overhead and vendor dependency while making it harder to maintain consistent security practices across applications.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "Open Locker introduces a centralized abstraction layer that allows applications to communicate through a common SDK instead of implementing provider-specific integrations. The SDK handles provider selection, authentication, health verification and secret retrieval, while the backend API is designed to provide a standardized access layer between applications and the underlying providers.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "OpenBao secrets management integration.",
        "AWS Secrets Manager integration.",
        "Provider-independent SDK architecture.",
        "Unified secret retrieval and listing.",
        "Type-safe TypeScript SDK.",
        "Provider authentication and health verification.",
        "Dockerized OpenBao deployment.",
        "Standardized backend REST API foundation.",
        "React-based enterprise dashboard foundation.",
        "Extensible architecture for additional providers.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      ordered: true,
      items: [
        "OpenBao and other supported secret providers are configured.",
        "Provider credentials and connection settings are maintained within the backend environment.",
        "Applications interact with the Open Locker interface.",
        "The SDK selects the appropriate provider implementation.",
        "The provider adapter handles authentication and communication.",
        "Secrets are retrieved through the corresponding provider.",
        "Standardized results are returned through the abstraction layer.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      items: [
        "Backend: Node.js, Express.js, TypeScript.",
        "SDK: TypeScript, Zod.",
        "Secrets Infrastructure: OpenBao.",
        "Cloud Integration: AWS Secrets Manager SDK v3.",
        "Frontend: React 19, TypeScript, Vite, Material UI.",
        "Infrastructure: Docker, Docker Compose.",
        "Version Control: Git, GitHub.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      items: [
        "Designed a provider abstraction layer to reduce vendor lock-in.",
        "Separated SDK responsibilities from backend API and frontend responsibilities.",
        "Implemented provider-specific adapters behind a unified interface.",
        "Used TypeScript for stronger typing and maintainable SDK development.",
        "Containerized OpenBao to provide a consistent development environment.",
        "Kept provider credentials and sensitive configuration outside the frontend.",
        "Structured the system to accommodate future cloud-provider integrations without redesigning the core SDK.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The foundational architecture is implemented, including OpenBao integration, AWS Secrets Manager integration, provider abstraction and the unified SDK. The React dashboard and backend REST API foundations are also established.",
        "The next milestones include completing backend API integration, connecting the frontend dashboard, implementing provider management, authentication, RBAC, audit logging, secret versioning and additional integrations such as Azure Key Vault and Google Secret Manager.",
        "The complete enterprise platform is still under development.",
      ],
    },
  ],
  ift: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "A modern institutional website developed for the Institute of Film Technology, designed to establish a professional digital presence for the institute and showcase its filmmaking disciplines, courses and learning opportunities. The project primarily demonstrates frontend engineering, responsive design and interactive web experiences, supported by a lightweight backend for preliminary application and contact enquiry storage.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Educational institutions need more than a basic informational website to communicate their identity and attract prospective students. Traditional institutional websites often lack engaging visual presentation, clear course discovery and a cohesive digital experience that reflects the creative nature of their educational programmes.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "Developed a cinematic, responsive web experience that combines modern visual design, structured institutional information and interactive frontend elements. The website organizes the institute's identity, courses and educational opportunities into a cohesive interface, with lightweight server-side functionality for collecting and storing preliminary application and contact information.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Cinematic institutional landing page.",
        "Structured course and filmmaking discipline presentation.",
        "Responsive layouts across different screen sizes.",
        "Interactive animations and transitions.",
        "Dedicated institutional information sections.",
        "Preliminary application submission.",
        "Contact enquiry submission.",
        "Database-backed enquiry storage.",
        "Server-side request validation and protection.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      ordered: true,
      items: [
        "Visitors access the institutional website.",
        "The frontend presents the institute, programmes and learning opportunities.",
        "Users navigate through the available course and institutional information.",
        "Interested visitors submit preliminary applications or contact enquiries.",
        "The frontend communicates with server-side API endpoints.",
        "Submitted information is validated and processed.",
        "The backend stores the relevant records in the database.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      items: [
        "Frontend: Next.js 16, React 19, TypeScript.",
        "Styling: Tailwind CSS 4.",
        "Animation: GSAP, Motion.",
        "Backend: Next.js Route Handlers.",
        "Database: Supabase PostgreSQL.",
        "Validation: Zod.",
        "Security: Cloudflare Turnstile, rate limiting.",
        "Notifications: Resend integration.",
        "Testing: Vitest.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      items: [
        "Prioritized frontend experience and visual identity as the primary engineering objective.",
        "Selected Next.js App Router for an integrated frontend and lightweight backend architecture.",
        "Used reusable React components to maintain consistency across pages.",
        "Integrated GSAP and Motion for interactive visual experiences.",
        "Kept database access and privileged credentials on the server side.",
        "Used server-side validation to handle preliminary application and contact submissions.",
        "Separated backend services, validation, database access and security modules for maintainability.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The primary website frontend and backend v1.0 foundation have been developed. The current backend supports preliminary application and contact enquiry workflows and has passed the documented local QA baseline.",
        "The next milestones focus on frontend refinement, content integration, production configuration, database persistence verification, security-service verification and end-to-end testing before public deployment.",
        "Scope note: This is not an applicant-management or full admissions platform, and the documented application flow does not include applicant accounts or sign-in.",
      ],
    },
  ],
  "baghewala-digital-twin": [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "A multi-well digital twin prototype developed for optimizing heavy-oil well operations through integrated physics-based modelling, machine learning and constrained optimization. The system combines thermal behaviour, production forecasting, sucker rod pump performance and failure-risk prediction into a unified simulation and visualization platform for Cyclic Steam Stimulation and Sucker Rod Pump operations.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Heavy-oil production involves interconnected thermal, reservoir, production and mechanical operating conditions. Changes in steam injection parameters and pump configurations can affect production efficiency and equipment performance. Evaluating these variables independently makes it difficult to understand their combined effects and identify feasible operating configurations.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "Developed a multi-model digital twin that connects simplified thermal, production, SRP performance and CNN-based failure-risk models with a constrained joint optimization engine. The platform allows users to select individual wells, explore operating scenarios, simulate changes and evaluate optimization recommendations through a unified dashboard.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Thermal behaviour modelling.",
        "Production modelling.",
        "Sucker Rod Pump performance simulation.",
        "CNN-based failure-risk classification.",
        "Constrained CSS and SRP joint optimizer.",
        "Multi-well field monitoring architecture.",
        "Individual well selection and simulation.",
        "Interactive 3D wellbore visualization.",
        "What-if operational scenario simulator.",
        "Model-generated optimization recommendations.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      ordered: true,
      items: [
        "Field and operating data are loaded into the data layer.",
        "The user selects an operational well.",
        "The system constructs the corresponding well digital twin state.",
        "The thermal model evaluates relevant thermal conditions.",
        "The production model estimates production behaviour.",
        "The SRP model evaluates pump performance.",
        "The failure-risk CNN evaluates potential mechanical anomalies.",
        "The optimizer searches for feasible CSS and SRP operating configurations.",
        "Results are presented through the dashboard and 3D visualization.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      items: [
        "Programming: Python.",
        "Dashboard: Streamlit.",
        "Modelling: Physics-based simulation.",
        "Machine Learning: CNN-based failure-risk classification.",
        "Engineering Models: Thermal, production and SRP performance.",
        "Optimization: Constrained joint CSS/SRP optimization.",
        "Data: CSV-based field and operational datasets.",
        "Visualization: Interactive schematic 3D wellbore.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      items: [
        "Separated physics, model inference, training and optimization into distinct modules.",
        "Used individual well parameters to support well-specific simulation.",
        "Combined physics-based approximations with machine-learning models instead of relying exclusively on data-driven predictions.",
        "Introduced a joint optimization layer to account for interactions between CSS and SRP configurations.",
        "Separated the 3D visualization layer from numerical model computation.",
        "Designed the data architecture to support future replacement of synthetic records with real field data.",
        "Kept the optimization process constrained rather than treating unrestricted parameter search as an operational recommendation.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The SIH prototype includes five modelling components, a multi-well field layer, an interactive dashboard, 3D well visualization and a what-if simulation workflow.",
        "The current implementation uses synthetic field records and simplified engineering models. Next steps include integrating real or anonymized SCADA and production data, improving model calibration, validating the physics-based assumptions, evaluating failure-risk predictions on real labelled data and strengthening optimization constraints.",
        "This is an engineering prototype, not a certified reservoir simulator or operational well-control system. The field records and 3D well representation are synthetic/schematic.",
      ],
    },
  ],
  "open-plate": [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "Open Plate is a universal file-naming platform that converts human-readable file descriptions into standardized, structured and traceable filenames. It combines deterministic naming logic, a versioned REST API, persistent SQLite storage and a React-based frontend into a reusable developer-focused application.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Inconsistent file-naming conventions across applications, teams and workflows make files harder to identify, organize, retrieve and process programmatically. Manually maintaining naming standards introduces inconsistency and creates additional work for developers and organizations handling large volumes of files.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "Built a centralized naming engine that processes user-submitted file descriptions and generates standardized filenames based on a structured naming convention. The platform exposes this functionality through a reusable REST API and a web interface, while storing generated naming records in SQLite for subsequent retrieval.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Deterministic filename generation.",
        "Standardized naming convention.",
        "Versioned REST API under /api/v1.",
        "React-based web interface.",
        "Persistent SQLite record storage.",
        "Unique identifiers for generated records.",
        "Historical record retrieval.",
        "Backend input validation.",
        "API health-check endpoint.",
        "Automated backend testing.",
        "GitHub Codespaces development support.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      ordered: true,
      items: [
        "A user submits file-naming information through the web interface or REST API.",
        "The Express backend receives and validates the request.",
        "The naming service processes the submitted information.",
        "The deterministic naming engine generates the standardized filename.",
        "The backend stores the naming record in SQLite.",
        "The API returns the generated filename and unique record identifier.",
        "Previously generated records can be retrieved through their identifiers.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      items: [
        "Backend: Node.js 22, TypeScript, Express.js.",
        "Database: SQLite, better-sqlite3.",
        "Frontend: React, TypeScript.",
        "Development: Vite.",
        "Testing: Jest, Supertest.",
        "Environment: GitHub Codespaces, VS Code.",
        "API: Versioned REST architecture.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      items: [
        "Implemented deterministic naming logic to ensure predictable outputs.",
        "Separated naming logic, API routing and database access into dedicated backend modules.",
        "Selected SQLite for lightweight persistent record storage.",
        "Introduced versioned API endpoints to support future compatibility.",
        "Built the frontend as an independent client communicating through the REST API.",
        "Used Jest and Supertest for automated backend testing.",
        "Configured GitHub Codespaces to simplify development environment setup.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The core application, including the naming service, REST API, SQLite persistence and React interface, has been implemented. The project includes automated backend tests and separate frontend/backend production build workflows.",
        "Potential next steps include stronger authentication and authorization, expanded naming-rule configuration, improved API documentation, production deployment, monitoring, database backup strategies and broader integration with external developer workflows.",
      ],
    },
  ],
  certiwipe: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "CertiWipe is a Windows desktop data-sanitization utility designed to securely erase sensitive information and generate digitally signed certificates documenting each operation. It combines an Electron-based desktop interface with a Python processing backend, Microsoft Sysinternals SDelete and Ed25519 cryptographic signatures to provide a verifiable record of data-erasure operations.",
      ],
    },
    {
      id: "the-problem",
      title: "The Problem",
      paragraphs: [
        "Standard file deletion does not necessarily remove the underlying data from storage, potentially leaving sensitive information recoverable through forensic techniques. Additionally, simply performing a deletion operation provides no structured, independently verifiable evidence that the sanitization process took place.",
      ],
    },
    {
      id: "the-solution",
      title: "The Solution",
      paragraphs: [
        "Developed a desktop application that integrates secure data-overwriting functionality with cryptographic certificate generation. The application uses Microsoft Sysinternals SDelete as its sanitization engine and generates PDF certificates containing digitally signed records using Ed25519, establishing an auditable connection between the application and its reported erasure operations.",
      ],
    },
    {
      id: "key-features",
      title: "Key Features",
      items: [
        "Secure file sanitization.",
        "Folder-level sanitization.",
        "Drive free-space sanitization.",
        "Microsoft Sysinternals SDelete integration.",
        "Three-pass overwrite workflow.",
        "Real-time operation status logs.",
        "PDF certificate generation.",
        "Ed25519 digital signatures.",
        "Automatic cryptographic key-pair generation.",
        "Windows desktop application.",
        "Electron-to-Python communication bridge.",
      ],
    },
    {
      id: "how-it-works",
      title: "How It Works",
      ordered: true,
      items: [
        "The user selects files, folders or drive free space for sanitization.",
        "The Electron interface communicates with the Python backend.",
        "The backend initiates the sanitization workflow using Microsoft SDelete.",
        "The application monitors the operation and provides status updates.",
        "Once the operation completes, the backend generates a PDF certificate.",
        "The certificate is digitally signed using an Ed25519 private key.",
        "The resulting certificate provides a verifiable record associated with the sanitization operation.",
      ],
    },
    {
      id: "technology",
      title: "Technology",
      items: [
        "Desktop Framework: Electron.",
        "Frontend: HTML5, CSS3, Bootstrap 5.",
        "Backend: Python.",
        "Communication: Node.js, python-shell.",
        "Sanitization Engine: Microsoft Sysinternals SDelete.",
        "PDF Generation: ReportLab.",
        "Cryptography: Python cryptography library.",
        "Digital Signatures: Ed25519.",
        "Packaging: Electron Builder.",
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      items: [
        "Selected Electron to provide a native Windows desktop experience using web technologies.",
        "Separated interface and processing responsibilities through an Electron-to-Python communication bridge.",
        "Integrated Microsoft Sysinternals SDelete rather than implementing a custom low-level disk sanitization engine.",
        "Introduced cryptographic signing to make generated certificates verifiable.",
        "Used Ed25519 for digital signatures.",
        "Implemented automatic key-pair generation for new installations.",
        "Designed the application around separate sanitization modes to support different data-erasure requirements.",
      ],
    },
    {
      id: "status-next-steps",
      title: "Status & Next Steps",
      paragraphs: [
        "The project has a functional proof-of-concept covering desktop interaction, sanitization workflows and signed PDF certificate generation.",
        "Future improvements include an integrated certificate-verification utility, configurable sanitization modes, enhanced key management, stronger verification of operation results and potential cross-platform support through platform-specific sanitization engines.",
        "Security distinction: A digital signature verifies the authenticity and integrity of the certificate, not independently that the underlying storage was forensically sanitized. Sanitization guarantees depend on the storage medium and actual execution conditions.",
      ],
    },
  ],
};
