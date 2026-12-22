import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";

export default function FilmTrailerSection({
  filmName = "Siya",
  videoId = "fYhbW4I-Lwc",
  videoSrc,
  poster,
  backgroundTitle = filmName,
  description = "A voice rises against the silence. Enter the world of Siya, a powerful story of courage, truth and resistance.",
  sectionId = "siya-trailer",
}) {
  const [playerMode, setPlayerMode] = useState("preview");
  const watchButtonRef = useRef(null);
  const expanded = playerMode === "expanded";
  const titleId = `${filmName.toLowerCase()}-trailer-title`;

  const closeTrailer = () => setPlayerMode("preview");

  useEffect(() => {
    if (!expanded) return undefined;
    const watchButton = watchButtonRef.current;
    const page = watchButton?.closest("main");
    const previousInert = page?.inert;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setPlayerMode("preview");
    };
    if (page) page.inert = true;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      if (page) page.inert = previousInert;
      if (watchButton?.isConnected) watchButton.focus({ preventScroll: true });
    };
  }, [expanded]);

  return (
    <section
      id={sectionId}
      className="film-trailer-section"
      aria-labelledby={titleId}
      data-background-title={backgroundTitle.toUpperCase()}
    >
      <div className="film-trailer-heading">
        <div className="film-trailer-visual">
          <div className="film-trailer-player">
            {playerMode === "inline" ? (videoSrc ? (
              <video
                src={videoSrc}
                autoPlay
                controls
                playsInline
                preload="metadata"
                aria-label={`${filmName} official trailer`}
              />
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
                title={`${filmName} official trailer - Drishyam Films`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )) : (
              <button type="button" className="film-trailer-preview" aria-label={`Play ${filmName} official trailer`}
                onClick={() => setPlayerMode("inline")}>
                <img src={poster} alt="" loading="lazy" decoding="async" fetchPriority="low" />
                <span className="film-trailer-play" aria-hidden="true"><span>&#9654;</span></span>
              </button>
            )}
          </div>
        </div>
        <div className="film-trailer-heading-copy">
          <h2 id={titleId}>Watch the<br /><em>story unfold.</em></h2>
          <p className="film-trailer-description">{description}</p>
          <div className="film-trailer-actions">
            <TicketButton ref={watchButtonRef} type="button" className="film-trailer-watch-button" outlineColor="#242321"
              aria-haspopup="dialog" onClick={() => setPlayerMode("expanded")}>
              <span className="ticket-label">Watch Trailer</span><Arrow />
            </TicketButton>
          </div>
        </div>
      </div>
      {expanded && createPortal(
        <div className="video-modal film-trailer-modal" role="dialog" aria-modal="true"
          aria-label={`${filmName} official trailer`} onClick={closeTrailer}>
          <div className="video-modal-content film-trailer-modal-content" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="video-modal-close film-trailer-modal-close"
              aria-label="Close trailer" autoFocus onClick={closeTrailer}>&times;</button>
            {videoSrc ? (
              <video src={videoSrc} autoPlay controls playsInline preload="metadata"
                aria-label={`${filmName} official trailer`} />
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
                title={`${filmName} official trailer - Drishyam Films`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
