import {
  BrainCircuit,
  Cpu,
  Database,
  Globe,
  Layers,
  Network,
  Scale,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import {
  siDocker,
  siExpress,
  siFastapi,
  siGithubactions,
  siKeras,
  siKubernetes,
  siNextdotjs,
  siNodedotjs,
  siOpenbao,
  siPython,
  siPytorch,
  siReact,
  siSqlite,
  siTensorflow,
  siTypescript,
} from "simple-icons";

export type TechIconName =
  | "python"
  | "pytorch"
  | "fastapi"
  | "react"
  | "typescript"
  | "nextjs"
  | "tensorflow"
  | "keras"
  | "nodejs"
  | "express"
  | "sqlite"
  | "docker"
  | "kubernetes"
  | "githubactions"
  | "openbao"
  | "ml"
  | "dl"
  | "cryptography"
  | "resnet"
  | "model"
  | "dataset"
  | "rest"
  | "api-arch"
  | "secrets"
  | "secure-api"
  | "reverse-proxy"
  | "api-gateway"
  | "load-balancing";

const SIMPLE_ICON_MAP = {
  python: siPython,
  pytorch: siPytorch,
  fastapi: siFastapi,
  react: siReact,
  typescript: siTypescript,
  nextjs: siNextdotjs,
  tensorflow: siTensorflow,
  keras: siKeras,
  nodejs: siNodedotjs,
  express: siExpress,
  sqlite: siSqlite,
  docker: siDocker,
  kubernetes: siKubernetes,
  githubactions: siGithubactions,
  openbao: siOpenbao,
} as const;

export function TechIcon({
  name,
  size = 24,
  className = "",
}: {
  name: TechIconName;
  size?: number;
  className?: string;
}) {
  if (name in SIMPLE_ICON_MAP) {
    const icon = SIMPLE_ICON_MAP[name as keyof typeof SIMPLE_ICON_MAP];
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const lucideProps = {
    size,
    strokeWidth: 1.75,
    "aria-hidden": true as const,
    className,
  };

  switch (name) {
    case "ml":
      return <BrainCircuit {...lucideProps} />;
    case "dl":
      return <Layers {...lucideProps} />;
    case "cryptography":
      return <ShieldCheck {...lucideProps} />;
    case "resnet":
      return <Cpu {...lucideProps} />;
    case "model":
      return <Workflow {...lucideProps} />;
    case "dataset":
      return <Database {...lucideProps} />;
    case "rest":
      return <Globe {...lucideProps} />;
    case "api-arch":
      return <Network {...lucideProps} />;
    case "secrets":
      return <ShieldCheck {...lucideProps} />;
    case "secure-api":
      return <ShieldCheck {...lucideProps} />;
    case "reverse-proxy":
      return <Server {...lucideProps} />;
    case "api-gateway":
      return <Network {...lucideProps} />;
    case "load-balancing":
      return <Scale {...lucideProps} />;
  }
}
