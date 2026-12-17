import { useEffect, useState } from "react";

function createFallbackCells() {
  return Array.from({ length: 364 }, (_, i) => ({
    level: (i * 7 + (i % 5)) % 5 === 0 ? (i % 4) + 1 : 0,
    count: 0,
    date: ""
  }));
}

export default function GithubContributions({ github }) {
  const [cells, setCells] = useState([]);
  const [totalText, setTotalText] = useState("Loading contributions...");

  useEffect(() => {
    let active = true;

    async function loadContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            github.username
          )}?y=last`
        );
        if (!res.ok) throw new Error("Failed to fetch contributions");
        const json = await res.json();
        if (!active) return;

        const list = (json.contributions || []).slice(-371);
        const total =
          json.total && typeof json.total.lastYear === "number"
            ? `${json.total.lastYear.toLocaleString()} contributions in the last year`
            : "Recent GitHub contributions";

        setCells(list);
        setTotalText(total);
      } catch {
        if (!active) return;
        setCells(createFallbackCells());
        setTotalText(`View live contributions on github.com/${github.username}`);
      }
    }

    loadContributions();
    return () => {
      active = false;
    };
  }, [github.username]);

  const profileUrl = github.profileUrl || `https://github.com/${github.username}`;

  return (
    <section id="github" className="card section-card" aria-labelledby="heading-github">
      <div className="section-header section-header-split">
        <h2 id="heading-github" className="section-title">
          GitHub contributions
        </h2>
        <a
          className="section-meta-link"
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{github.username}
        </a>
      </div>

      <div className="heatmap-wrap">
        <div
          className="heatmap-grid"
          role="img"
          aria-label={`GitHub contribution heatmap for ${github.username}`}
        >
          {cells.map((day, idx) => (
            <div
              key={day.date || idx}
              className={`heat-cell level-${day.level}`}
              title={
                day.date
                  ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                  : undefined
              }
            />
          ))}
        </div>

        <div className="heatmap-footer">
          <span className="heatmap-total">{totalText}</span>
          <div className="heatmap-legend" aria-hidden="true">
            <span>Less</span>
            <span className="legend-cell level-0" />
            <span className="legend-cell level-1" />
            <span className="legend-cell level-2" />
            <span className="legend-cell level-3" />
            <span className="legend-cell level-4" />
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
