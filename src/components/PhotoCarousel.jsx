import { useState } from "react";
import { resolveAssetUrl } from "../utils/assetUrl";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

export default function PhotoCarousel({ slides = [], label }) {
  const validSlides = slides.filter((s) => s.photo);
  const [index, setIndex] = useState(0);

  if (!validSlides.length) return null;

  const current = validSlides[index];
  const prev = () => setIndex((i) => (i - 1 + validSlides.length) % validSlides.length);
  const next = () => setIndex((i) => (i + 1) % validSlides.length);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <div className="carousel" aria-label={label}>
      <div className="carousel-stage" tabIndex={0} onKeyDown={handleKeyDown}>
        <img
          className="carousel-img"
          src={resolveAssetUrl(current.photo)}
          alt={current.alt || current.caption || ""}
          loading="lazy"
          decoding="async"
          width="800"
          height="450"
        />
        {current.caption && <div className="carousel-caption">{current.caption}</div>}

        {validSlides.length > 1 && (
          <>
            <button
              type="button"
              className="carousel-btn carousel-prev"
              aria-label="Previous photo"
              onClick={prev}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="carousel-btn carousel-next"
              aria-label="Next photo"
              onClick={next}
            >
              <ChevronRightIcon />
            </button>
          </>
        )}
      </div>

      {validSlides.length > 1 && (
        <div className="carousel-dots">
          {validSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              className="carousel-dot"
              aria-label={`Photo ${i + 1} of ${validSlides.length}`}
              aria-current={i === index ? "true" : "false"}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
