export default function Toolkit({ items = [] }) {
  if (!items.length) return null;

  return (
    <section id="toolkit" className="card section-card" aria-labelledby="heading-toolkit">
      <div className="section-header">
        <h2 id="heading-toolkit" className="section-title">
          Everyday toolkit
        </h2>
      </div>
      <div className="marquee" aria-label="Technologies and tools">
        <div className="marquee-track">
          {[false, true].map((isDuplicate, batchIdx) =>
            items.map((tool, idx) => (
              <div
                key={`${batchIdx}-${tool.name}-${idx}`}
                className="tool-pill"
                aria-hidden={isDuplicate || undefined}
              >
                {tool.icon && (
                  <img
                    src={tool.icon}
                    alt=""
                    width="17"
                    height="17"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <span>{tool.name}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
