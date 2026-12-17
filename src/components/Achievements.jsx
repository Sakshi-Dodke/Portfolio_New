import { useState } from "react";
import PhotoCarousel from "./PhotoCarousel";

export default function Achievements({ items = [], config = {} }) {
  const initialCount = config.initialVisibleCount || 2;
  const [expanded, setExpanded] = useState(false);

  if (!items.length) return null;

  const visible = expanded ? items : items.slice(0, initialCount);

  return (
    <section id="achievements" className="card section-card" aria-labelledby="heading-achievements">
      <div className="section-header">
        <h2 id="heading-achievements" className="section-title">
          Achievements
        </h2>
      </div>

      <PhotoCarousel
        label="Achievements photos"
        slides={items.map((a) => ({
          photo: a.photo,
          alt: a.photoAlt,
          caption: a.title
        }))}
      />

      <div className="stack-list">
        {visible.map((item, idx) => (
          <article key={`${item.title}-${idx}`} className="item-card award-card">
            <div className="item-title-row">
              <h3 className="item-title">{item.title}</h3>
              {item.date && <span className="badge">{item.date}</span>}
            </div>
            {item.issuer && <p className="item-subtitle">{item.issuer}</p>}
            {item.description && <p className="award-desc">{item.description}</p>}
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
            {expanded ? "Show fewer" : "View more"}
          </button>
        </div>
      )}
    </section>
  );
}
