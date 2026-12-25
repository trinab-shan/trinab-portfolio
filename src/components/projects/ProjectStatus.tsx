import type { ProjectStatus as ProjectStatusType } from "@/types/portfolio";

export function ProjectStatus({
  status,
  className = "",
}: {
  status: ProjectStatusType;
  className?: string;
}) {
  return (
    <span className={`cs-status${className ? ` ${className}` : ""}`}>
      <span className="cs-status__dot" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
