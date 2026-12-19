export default function FilmWatchSection({ filmName, heading, poster, landscapePoster, trailerId, synopsis, platform }) {
  return (
    <section className="film-watch film-watch-spotlight" aria-labelledby="film-watch-title">
      <div className="film-watch-spotlight-inner">
        <div className="film-watch-content film-watch-spotlight-copy">
          <h2 id="film-watch-title">{heading}</h2>

          <p className="film-watch-synopsis">{synopsis}</p>
          {platform && (
            <a className="film-watch-platform-button" href={platform.href || "#"}
              target="_blank" rel="noopener noreferrer" aria-label={platform.label || `Watch ${filmName} on ${platform.name}`}>
              <img src={platform.logo} alt={platform.name} loading="lazy" />
            </a>
          )}
        </div>

        <div className="film-watch-art film-watch-poster-frame">
          <img
            src={landscapePoster || `https://img.youtube.com/vi/${trailerId}/maxresdefault.jpg`}
            alt={`${filmName} horizontal film artwork`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = poster;
            }}
          />
        </div>
      </div>
    </section>
  );
}
