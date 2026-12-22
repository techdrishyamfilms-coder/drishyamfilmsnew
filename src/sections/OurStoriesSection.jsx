import { useEffect, useRef, useState } from "react";
import storyVideo from "../assets/videos/DrishyamFilms.mp4";
import whiteLogo from "../assets/logo/white-logo.svg";
import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";

export default function OurStoriesSection() {
  const videoRef = useRef(null);
  const attemptedAutoplay = useRef(false);
  const hasPlayedOnce = useRef(false);
  const introTimer = useRef(null);
  const [started, setStarted] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return undefined;

    let resumeMutedVideo = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (video.muted && !video.paused) {
          video.pause();
          resumeMutedVideo = true;
        }
        return;
      }
      if (entry.intersectionRatio < 0.35 || (attemptedAutoplay.current && !resumeMutedVideo)) return;
      resumeMutedVideo = false;
      attemptedAutoplay.current = true;
      video.muted = true;
      video.play().catch(() => {
        // Keep the branded play overlay available if the browser blocks autoplay.
      });
    }, { threshold: [0, 0.35] });

    observer.observe(video);
    return () => {
      observer.disconnect();
      window.clearTimeout(introTimer.current);
    };
  }, []);

  const startStory = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.muted = false;
      setShowIntro(false);
      return;
    }
    video.muted = false;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  };

  const handlePlaying = () => {
    if (hasPlayedOnce.current) return;
    hasPlayedOnce.current = true;
    setStarted(true);
    window.clearTimeout(introTimer.current);
    introTimer.current = window.setTimeout(() => setShowIntro(false), 1400);
  };

  return (
    <section className="premiere">
      <div className="premiere-copy">
        <h2>Our <em>Story</em></h2>
        <p>
          Drishyam Films grew out of a deep love for Indian cinema and the belief that there was so much more of India to be seen on screen.
        </p>
        <p>
          We have followed our instincts, worked with filmmakers we believe in and backed stories that have stayed with us.
          screen.
        </p>
        <p>
          In doing so, we have had the privilege of being part of independent Indian cinema’s journey across the world.
        </p>
        <p>We take pride in where our stories come from and remain curious about where they can take us.</p>
        <TicketButton
          as="a"
          href="/film-details"
          className="discover ticket-button"
        >
          <span className="ticket-label">Explore Films</span> <Arrow />
        </TicketButton>
      </div>
      <div className="premiere-art premiere-story-art">
        <video
          ref={videoRef}
          className="premiere-story-video"
          src={storyVideo}
          muted
          playsInline
          controls
          preload="none"
          onPlaying={handlePlaying}
          aria-label="Drishyam Films — Our Story"
        />
        {(!started || showIntro) && (
          <button className="premiere-cover-play premiere-story-play" type="button" onClick={startStory}
            aria-label={started ? "Unmute Our Story video" : "Play Our Story video"}>
            <img className="premiere-story-logo" src={whiteLogo} alt="Drishyam Films" />
            {!started && <span className="premiere-story-play-icon" aria-hidden="true">&#9654;</span>}
          </button>
        )}
      </div>
    </section>
  );
}
