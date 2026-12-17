import { useState } from "react";
import { resolveAssetUrl } from "../utils/assetUrl";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";

export default function Projects({ items = [], config = {} }) {
  const initialCount = config.initialVisibleCount || 4;
  const [expanded, setExpanded] = useState(false);

  if (!items.length) return null;

  const visible = expanded ? items : items.slice(0, initialCount);

  return (
    <section id="projects" className="card section-card" aria-labelledby="heading-projects">
      <div className="section-header">
        <h2 id="heading-projects" className="section-title">
          Things I&apos;ve built
        </h2>
      </div>

      <div className="projects-grid">
        {visible.map((proj, idx) => (
          <article key={`${proj.title}-${idx}`} className="project-card">
            <img
              className="project-thumb"
              src={resolveAssetUrl(proj.screenshot)}
              alt={proj.screenshotAlt || proj.title}
              loading="lazy"
              decoding="async"
              width="800"
              height="450"
            />
            <div className="project-body">
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.description}</p>

              {proj.tags?.length > 0 && (
                <div className="tag-row">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="project-links">
                {proj.githubUrl && (
                  <a
                    className="project-link"
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon />
                    <span>GitHub</span>
                  </a>
                )}
                {proj.demoUrl && (
                  <a
                    className="project-link"
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLinkIcon />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {items.length > initialCount && (
        <div className="section-more-wrap">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Show fewer projects" : config.moreLinkText || "View more projects"}
          </button>
        </div>
      )}
    </section>
  );
}
