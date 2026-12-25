import Image from "next/image";

import type { Project } from "@/types/portfolio";

export function ProjectMediaGallery({ project }: { project: Project }) {
  const orderLabel = String(project.order).padStart(2, "0");
  const allMedia = [...project.images, ...project.additionalMedia];

  return (
    <section className="cs-section cs-section--alt" aria-labelledby="media-heading">
      <div className="cs-container">
        <div className="cs-section-head">
          <span className="cs-eyebrow">04 · Project Media</span>
          <h2 id="media-heading" className="cs-heading">
            Visual Documentation &amp; Artifacts
          </h2>
        </div>

        {allMedia.length > 0 ? (
          <div className="cs-media-grid">
            {allMedia.map((item) => (
              <figure key={item.path} className="cs-media-item">
                <div className="cs-media-item__frame">
                  <Image
                    src={item.path}
                    alt={item.label}
                    fill
                    sizes="(max-width: 900px) 100vw, 48vw"
                    className="cs-media-item__img"
                  />
                </div>
                <figcaption className="cs-media-item__caption">{item.label}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="cs-media-empty">
            <div className="cs-media-empty__art" aria-hidden="true">
              <div className="wave-card__geo-grid" />
              <div className="wave-card__geo-ring" />
              <span className="cs-media-empty__num">{orderLabel}</span>
            </div>
            <div className="cs-media-empty__copy">
              <h3>Screenshots &amp; Live Media Pending Release</h3>
              <p>
                {project.name} is currently in <strong>{project.status}</strong>. Genuine
                screenshots and demonstration recordings will be populated directly from{" "}
                <code>public/projects/</code> once finalized.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
