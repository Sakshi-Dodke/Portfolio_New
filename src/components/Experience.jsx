import ExpandableCard from "./ExpandableCard";

export default function Experience({ items = [] }) {
  if (!items.length) return null;

  return (
    <section id="experience" className="card section-card" aria-labelledby="heading-experience">
      <div className="section-header">
        <h2 id="heading-experience" className="section-title">
          Where I&apos;ve worked
        </h2>
      </div>
      <div className="stack-list">
        {items.map((job, idx) => (
          <ExpandableCard
            key={`${job.company}-${idx}`}
            title={job.role}
            badge={job.type}
            subtitle={job.company}
            meta={[job.dates, job.location].filter(Boolean).join(" • ")}
            bullets={job.bullets}
            expandedByDefault={job.expandedByDefault}
          />
        ))}
      </div>
    </section>
  );
}
