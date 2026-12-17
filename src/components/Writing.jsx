import { resolveAssetUrl } from "../utils/assetUrl";

export default function Writing({ items = [] }) {
  if (!items.length) return null;

  return (
    <section id="writing" className="card section-card" aria-labelledby="heading-writing">
      <div className="section-header">
        <h2 id="heading-writing" className="section-title">
          Thoughts &amp; Writing
        </h2>
      </div>

      <div className="articles-list">
        {items.map((art, idx) => (
          <a
            key={`${art.title}-${idx}`}
            className="article-card"
            href={art.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {art.thumbnail && (
              <img
                className="article-thumb"
                src={resolveAssetUrl(art.thumbnail)}
                alt={art.thumbnailAlt || art.title}
                loading="lazy"
                decoding="async"
                width="400"
                height="260"
              />
            )}
            <div className="article-body">
              <h3 className="article-title">{art.title}</h3>
              {art.readTime && <div className="article-meta">{art.readTime}</div>}
              {art.tags?.length > 0 && (
                <div className="tag-row">
                  {art.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
