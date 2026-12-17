import ExpandableCard from "./ExpandableCard";
import PhotoCarousel from "./PhotoCarousel";

export default function Community({ items = [] }) {
  if (!items.length) return null;

  return (
    <section id="community" className="card section-card" aria-labelledby="heading-community">
      <div className="section-header">
        <h2 id="heading-community" className="section-title">
          Community work
        </h2>
      </div>

      <PhotoCarousel
        label="Community work photos"
        slides={items.map((c) => ({
          photo: c.photo,
          alt: c.photoAlt,
          caption: `${c.role} — ${c.organization}`
        }))}
      />

      <div className="stack-list">
        {items.map((item, idx) => (
          <ExpandableCard
            key={`${item.organization}-${idx}`}
            title={item.role}
            subtitle={item.organization}
            meta={item.dates}
            bullets={item.description}
            expandedByDefault={item.expandedByDefault}
          />
        ))}
      </div>
    </section>
  );
}
