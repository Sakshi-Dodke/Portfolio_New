import ExpandableCard from "./ExpandableCard";

export default function Education({ items = [] }) {
  if (!items.length) return null;

  return (
    <section id="education" className="card section-card" aria-labelledby="heading-education">
      <div className="section-header">
        <h2 id="heading-education" className="section-title">
          Education
        </h2>
      </div>
      <div className="stack-list">
        {items.map((edu, idx) => (
          <ExpandableCard
            key={`${edu.college}-${idx}`}
            title={edu.college}
            badge={edu.grade}
            subtitle={edu.degree}
            meta={[edu.dates, edu.location].filter(Boolean).join(" • ")}
            bullets={edu.highlights}
            expandedByDefault={edu.expandedByDefault}
          />
        ))}
      </div>
    </section>
  );
}
