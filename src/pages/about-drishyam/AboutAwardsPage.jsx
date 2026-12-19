import { useRef } from "react";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import FestivalLaurel from "../../components/FestivalLaurel";
import { films } from "../../data/homeData";
import heroImage from "../../assets/images/about-film-crew-banner.png";
import studioImage from "../../assets/images/about-production-house-v2.png";
import team from "../../data/teamData";
import founderPortrait from "../../assets/images/founder-portrait.png";
import "../../styles/archive.css";
import "../../styles/about-awards.css";
import "../../styles/internal-editorial.css";

export default function AboutAwardsPage() {
  const awardsTrack = useRef(null);
  const awardNamesTrack = useRef(null);
  useDocumentTitle("About Us & Awards | Drishyam Films");

  const scrollAwards = (track, direction) => {
    const [first, second] = track.children;
    const stride = second.offsetLeft - first.offsetLeft;
    track.scrollBy({
      left: direction * stride,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  return (
    <div className="about-awards-page archive-page ar-combined-page">
      <section className="about-hero compact-page-hero about-awards-hero">
        <img
          className="about-hero-media"
          src={heroImage}
          alt=""
          fetchPriority="high"
        />
        <div className="about-hero-shade" />
        <div className="about-hero-copy">
          <p>ABOUT &amp; AWARDS</p>
          <h1>
            About <em>us.</em>
          </h1>
          <span>
            A film studio built around distinctive Indian voices, and the
            stories that travel far beyond their beginnings.
          </span>
        </div>
      </section>
      <section id="about-drishyam-films" className="about-awards-story">
        <div className="about-awards-story-image">
          <img
            src={studioImage}
            alt="A scene from a Drishyam Films production"
            loading="lazy"
          />
        </div>
        <div className="about-awards-story-copy">

          <h2>
            Rooted in India.
            <br />
            <em>Open to the world.</em>
          </h2>
          <p className="about-awards-lead">
            Founded in 2014 by Manish Mundra, Drishyam Films began with a belief
            that distinctive Indian stories deserve the space and support to
            reach the screen.
          </p>
          <p>
            We work with writers and directors from development through
            production and release, building each film around the voice that
            brought it to life. Our independent outlook makes room for personal
            perspectives, honest detail and the many ways a story can connect
            with an audience.
          </p>
          <dl>
            <div>
              <dt>FOUNDED</dt>
              <dd>2014</dd>
            </div>
            <div>
              <dt>FOUNDER</dt>
              <dd>Manish Mundra</dd>
            </div>
            <div>
              <dt>FOCUS</dt>
              <dd>Independent Indian cinema</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="about-awards-founder" id="about-the-founder">
        <div>
          <p className="filmography-kicker">A MESSAGE FROM THE FOUNDER</p>
          <h2>
            About the <em>founder.</em>
          </h2>
          <h3>Manish Mundra</h3>
          <p>
            I started Drishyam Films to support filmmakers and the stories they
            want to tell. I believe a film can begin in one particular place and
            still speak to people everywhere, when it is made with honesty and
            care.
          </p>
          <p>
            My hope is that we continue making films audiences want to watch,
            discuss and return to. Thank you to the filmmakers, crews and
            viewers who have made this journey possible.
          </p>
          <span>FOUNDER / PRODUCER / FILMMAKER</span>
        </div>
        <img
          src={founderPortrait}
          alt="Manish Mundra, founder of Drishyam Films"
          loading="lazy"
        />
      </section>
      <section className="about-awards-recognition" id="recognition" aria-labelledby="recognition-title">
        <header>
          <h2 id="recognition-title">
            Awards &amp; <em>Recognition</em>
          </h2>
          <div className="recognition-controls">
            <button type="button" onClick={() => scrollAwards(awardsTrack.current, -1)} aria-label="Previous award" aria-controls="recognition-awards">&larr;</button>
            <button type="button" onClick={() => scrollAwards(awardsTrack.current, 1)} aria-label="Next award" aria-controls="recognition-awards">&rarr;</button>
          </div>
        </header>
        <ul className="recognition-track" id="recognition-awards" ref={awardsTrack} tabIndex={0} aria-label="Film awards">
          {films.flatMap((film) => film.acclaim.map((award) => {
            const [title, detail] = award.split(" · ");
            return (
              <li className="recognition-award" key={`${film.title}-${award}`}>
                <img src={film.image} alt="" loading="lazy" />
                <div>
                  <FestivalLaurel />
                  <span>{film.title}</span>
                  <h3>{title}</h3>
                  {detail && <p>{detail}</p>}
                </div>
              </li>
            );
          }))}
        </ul>
      </section>
      <section className="about-awards-names" aria-labelledby="award-names-title">
        <h2 id="award-names-title">Festival &amp; Film <em>Honours</em></h2>
        <div className="award-names-slider">
          <button type="button" onClick={() => scrollAwards(awardNamesTrack.current, -1)} aria-label="Previous award name" aria-controls="award-names-track">&larr;</button>
          <ul className="recognition-track award-names-track" id="award-names-track" ref={awardNamesTrack} tabIndex={0} aria-label="Award names">
            {films.flatMap((film) => film.acclaim.map((award) => {
              const [name, detail] = award.split(" · ");
              return (
                <li key={`${film.title}-${award}`}>
                  <FestivalLaurel />
                  <strong>{name}</strong>
                  {detail && <span>{detail}</span>}
                </li>
              );
            }))}
          </ul>
          <button type="button" onClick={() => scrollAwards(awardNamesTrack.current, 1)} aria-label="Next award name" aria-controls="award-names-track">&rarr;</button>
        </div>
      </section>
      <section className="about-awards-team" id="the-team">
        <header>

          <h2>
            Meet the <em>team.</em>
          </h2>
          <p>
            Flip a card to see a moment behind the scenes and learn about each
            role.
          </p>
        </header>
        <div>
          {team.map((member) => (
            <article className="team-flip-card" key={member.slug}>
              <button
                className="team-flip-inner"
                type="button"
                aria-label={`${member.name}, ${member.role}. Flip card to see a candid`}
                onClick={(event) =>
                  event.currentTarget.classList.toggle("is-flipped")
                }
              >
                <span className="team-flip-face team-flip-front">
                  <span className="team-card-image">
                    <img
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      loading="lazy"
                    />
                  </span>
                  <span className="team-card-meta">
                    <span>
                      <span>{member.role}</span>
                      <strong>{member.name}</strong>
                    </span>
                    <i aria-hidden="true">FLIP</i>
                  </span>
                </span>
                <span className="team-flip-face team-flip-back">
                  <img
                    src={member.candid}
                    alt="Behind the scenes at Drishyam Films"
                    loading="lazy"
                  />
                  <span className="team-flip-back-copy">
                    <small>BEHIND THE SCENES</small>
                    <strong>{member.name}</strong>
                    <span>{member.bio}</span>
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
