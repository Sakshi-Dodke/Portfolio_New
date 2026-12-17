import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

export default function ExpandableCard({
  title,
  badge,
  subtitle,
  meta,
  bullets = [],
  expandedByDefault = false
}) {
  const [expanded, setExpanded] = useState(Boolean(expandedByDefault));

  return (
    <article className="item-card">
      <button
        type="button"
        className="item-trigger"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <div className="item-main">
          <div className="item-title-row">
            <h3 className="item-title">{title}</h3>
            {badge && <span className="badge">{badge}</span>}
          </div>
          {subtitle && <p className="item-subtitle">{subtitle}</p>}
          {meta && <p className="item-meta">{meta}</p>}
        </div>
        <ChevronDownIcon />
      </button>

      {expanded && bullets.length > 0 && (
        <div className="item-panel">
          <ul className="bullet-list">
            {bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
