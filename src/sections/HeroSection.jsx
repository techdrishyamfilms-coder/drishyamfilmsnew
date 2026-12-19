import { useEffect, useRef, useState } from "react";
import { slides, sliderVideos } from "../data/homeData";
import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";
import pinkLogo from "../assets/logo/pink.png";

export default function HeroSection({ activeSlide, setActiveSlide }) {
  const start = useRef(null);
  const hero = slides[activeSlide];
  const [mediaReady, setMediaReady] = useState(false);
  const [mediaPlaying, setMediaPlaying] = useState(false);
  const activeVideo = sliderVideos[activeSlide];
  useEffect(() => {
    setMediaReady(false);
    setMediaPlaying(false);
  }, [activeSlide, activeVideo]);
  const move = (step) => setActiveSlide(value => (value + step + slides.length) % slides.length);
  return (
    <section id="top" className="hero" aria-label="Featured films" aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={event => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
      }}>
      <div className={`hero-asset-loader${mediaReady ? " is-hidden" : ""}`} aria-hidden={mediaReady}>
        <img src={pinkLogo} alt="" />
      </div>
      {activeVideo ? (
        <video key={sliderVideos[activeSlide]} className="hero-media"
          src={activeVideo} autoPlay loop muted playsInline preload="auto"
          data-loader-media="critical"
          onCanPlay={() => setMediaReady(true)} onLoadedData={() => setMediaReady(true)}
          onPlaying={() => setMediaPlaying(true)}
          aria-hidden="true" />
      ) : (
        <img className="hero-media" src={hero.image} alt="" onLoad={() => setMediaReady(true)} aria-hidden="true" />
      )}
      {hero.title !== "SIYA" && (
        <p className={`hero-tagline${mediaPlaying ? " is-visible" : ""}`}>Stories with Soul</p>
      )}
      <div className="hero-wash" />
      <div className="hero-film-caption">
        <span>{hero.title}</span>
      </div>
      <TicketButton as="a" className="hero-credit discover" href={`/film-details/${hero.slug}`}>
        <span className="ticket-label">Watch Trailer</span><Arrow />
      </TicketButton>
      <div className="hero-carousel-controls" aria-label="Choose a film">
        <button type="button" className="hero-carousel-arrow" aria-label="Previous film" onClick={() => move(-1)}>
          <span aria-hidden="true">&#8592;</span>
        </button>
        <div className="hero-carousel-dots">
          {slides.map((slide, index) => (
            <button key={slide.title} type="button"
              className={index === activeSlide ? "is-active" : ""}
              aria-label={`Show ${slide.title}`}
              aria-pressed={index === activeSlide}
              title={slide.title}
              onClick={() => setActiveSlide(index)}>
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className="hero-carousel-arrow" aria-label="Next film" onClick={() => move(1)}>
          <span aria-hidden="true">&#8594;</span>
        </button>
      </div>
      <span className="hero-carousel-status" aria-live="polite" aria-atomic="true">
        {hero.title}, film {activeSlide + 1} of {slides.length}
      </span>
    </section>
  );
}
