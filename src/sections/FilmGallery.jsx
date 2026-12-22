import { useState } from "react";
import GalleryLightbox from "../components/GalleryLightbox";

export default function FilmGallery({
  filmName = "Siya",
  description = "A visual journey through the quiet resilience, raw emotion, and unforgettable moments of Siya.",
  images = [],
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);
  const previousIndex = (slideIndex - 1 + images.length) % images.length;
  const nextIndex = (slideIndex + 1) % images.length;
  // Keep one extra frame on each side ready for the carousel transition.
  const nearSlide = (index) => {
    const distance = Math.abs(index - slideIndex);
    return Math.min(distance, images.length - distance) <= 2;
  };
  const moveSlide = (step) => setSlideIndex((index) => (index + step + images.length) % images.length);

  return (
    <section
      className={`film-gallery film-gallery-single film-gallery-premium film-gallery--${filmName.toLowerCase().replace(/\s+/g, "-")}`}
      aria-labelledby="film-gallery-title"
    >
      <div className="film-gallery-premium-header">
        <h2 id="film-gallery-title">
         Window into <em>{filmName}</em>
        </h2>
        <p>{description}</p>
      </div>

      <div className="film-gallery-carousel" role="region" aria-roledescription="carousel" aria-label={`${filmName} gallery`}>
        {images.map((item, index) => (
          <figure
            className={`film-gallery-carousel-slide${index === slideIndex ? " is-active" : ""}${index === previousIndex ? " is-previous" : ""}${index === nextIndex ? " is-next" : ""}`}
            key={item.poster}
            aria-hidden={index !== slideIndex && index !== previousIndex && index !== nextIndex}
          >
            <button
              type="button"
              className="film-gallery-image-button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${filmName} image ${index + 1}`}
              tabIndex={index === slideIndex ? 0 : -1}
            >
              {nearSlide(index) && <img
                src={item.poster}
                alt={item.alt}
                loading="lazy"
                decoding="async"
              />}
            </button>
          </figure>
        ))}
        <div className="film-gallery-carousel-arrows">
          <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous image">&#8592;</button>
          <button type="button" onClick={() => moveSlide(1)} aria-label="Next image">&#8594;</button>
        </div>
        <span className="film-gallery-carousel-counter" aria-live="polite">{String(slideIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
      </div>

      {activeIndex !== null && (
        <GalleryLightbox
          items={images.map((image, index) => ({
            image: image.poster,
            alt: image.alt,
            title: filmName,
            category: image.category || `FILM STILL / ${String(index + 1).padStart(2, "0")}`,
          }))}
          initialIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}
