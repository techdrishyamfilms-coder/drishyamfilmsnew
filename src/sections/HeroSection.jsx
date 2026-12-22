import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { slides, sliderVideos } from "../data/homeData";
import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";

export default function HeroSection({ activeSlide, setActiveSlide, rotating }) {
  const start = useRef(null);
  const videoRef = useRef(null);
  const hero = slides[activeSlide];
  preload(hero.poster, { as: "image", fetchPriority: "high" });
  const [mediaPlaying, setMediaPlaying] = useState(false);
  const activeVideo = rotating ? hero.preview : sliderVideos[activeSlide];
  useEffect(() => {
    setMediaPlaying(false);
    const video = videoRef.current;
    let timer;
    let inView = true;
    const updatePlayback = () => {
      clearTimeout(timer);
      if (!inView || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch(() => {}); // The first frame stays visible if autoplay is blocked.
      if (rotating) {
        timer = setTimeout(() => setActiveSlide(index => (index + 1) % slides.length), 7000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video.parentElement);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, [activeVideo, rotating, setActiveSlide]);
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
      <video ref={videoRef} key={activeVideo} className="hero-media"
        poster={hero.poster} autoPlay loop muted playsInline preload="auto"
        onPlaying={() => setMediaPlaying(true)}
        aria-hidden="true">
        {rotating && <source media="(max-width: 768px)" src={hero.mobilePreview} type="video/mp4" />}
        <source src={activeVideo} type="video/mp4" />
      </video>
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
