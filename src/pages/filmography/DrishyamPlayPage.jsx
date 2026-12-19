import { useMemo, useRef, useState } from "react";
import { drishyamVideos } from "../../data/drishyamVideos";
import "../../styles/filmography.css";

// Keep the final logo-only thumbnail out of the hero mosaic; it remains available in the video list below.
const bannerVideos = drishyamVideos.slice(0, -1);
const bannerRows = Array.from({ length: 4 }, (_, row) =>
  bannerVideos.slice(
    Math.ceil(row * bannerVideos.length / 4),
    Math.ceil((row + 1) * bannerVideos.length / 4),
  ),
);

const videoYears = [...new Set(drishyamVideos.flatMap(({ year }) => year ? [year] : []))].sort((a, b) => b - a);
const videoCategories = [...new Set(drishyamVideos.map(({ category }) => category))].sort();

export default function DrishyamPlayPage() {
  const [sort, setSort] = useState("newest");
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [activeVideo, setActiveVideo] = useState(null);
  const opener = useRef(null);
  const closeButton = useRef(null);
  const groups = useMemo(() => {
    const search = query.trim().toLowerCase();
    const entries = drishyamVideos.filter((video) =>
      (!year || String(video.year) === year) &&
      (!category || video.category === category) &&
      `${video.title} ${video.category}`.toLowerCase().includes(search)
    );
    if (entries.length === 0) return [];
    if (sort === "az") {
      return [[null, entries.sort((a, b) => a.title.localeCompare(b.title))]];
    }
    const orderedYears = sort === "oldest" ? [...videoYears].reverse() : videoYears;
    if (sort === "oldest") entries.reverse();
    return [...orderedYears, undefined]
      .map((groupYear) => [groupYear, entries.filter((video) => video.year === groupYear)])
      .filter(([, videos]) => videos.length > 0);
  }, [query, sort, year, category]);
  const open = (video, event) => { opener.current = event.currentTarget; setActiveVideo(video); requestAnimationFrame(() => closeButton.current?.focus()); };
  const close = () => { setActiveVideo(null); requestAnimationFrame(() => opener.current?.focus()); };
  return <div className="filmography-page">
    <section className="about-hero compact-page-hero drishyam-play-hero">
      <div className="drishyam-play-mosaic" aria-hidden="true">
        {bannerRows.map((row) => (
          <div className="drishyam-play-mosaic-row" key={row[0]?.videoId}>
            {row.map(({ videoId, thumbnail }) => (
              <img key={videoId} src={thumbnail} alt="" decoding="async" fetchPriority="low" />
            ))}
          </div>
        ))}
      </div>
      <div className="drishyam-play-mosaic-shade" aria-hidden="true" />
      <div className="about-hero-copy">
        <h1>Drishyam <em>Play</em></h1>
        <span>Music videos, performances and behind-the-scenes stories from Drishyam Play.</span>
      </div>
    </section>
    <section id="all-videos" className="filmography-collection drishyam-play-videos">
      <header className="filmography-toolbar">
        <h2>All <em>videos.</em></h2>
        <div className="filmography-controls drishyam-play-controls">
          <label>
            <span className="visually-hidden">Search videos</span>
            <input type="search" placeholder="Search videos" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label>
            <span className="visually-hidden">Filter videos by year</span>
            <select value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="">All years</option>
              {videoYears.map((videoYear) => <option key={videoYear} value={videoYear}>{videoYear}</option>)}
            </select>
          </label>
          <label className="drishyam-play-type-filter">
            <span className="visually-hidden">Filter by video type</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All video types</option>
              {videoCategories.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </label>
          <label>
            <span className="visually-hidden">Sort videos</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="az">Title A to Z</option>
            </select>
          </label>
        </div>
      </header>
      <div className="drishyam-video-groups" aria-live="polite">
        {groups.map(([groupYear, entries]) => {
          const CardHeading = groupYear === null ? "h3" : "h4";
          return (
            <div className="drishyam-video-group" key={groupYear ?? sort}>
              {groupYear !== null && <h3 className="drishyam-video-year">{groupYear ?? "Year unavailable"}</h3>}
              <div className="filmography-grid">
                {entries.map((video) => (
                  <article className="filmography-entry drishyam-video-card" key={video.videoId}>
                    <button className="filmography-poster-link video-poster-button" type="button" aria-label={`Play ${video.title}`} onClick={(event) => open(video, event)}>
                      <div className="filmography-art video-art">
                        <img src={video.thumbnail} alt="" loading="lazy" width="320" height="180" />
                        <span className="video-play-icon" aria-hidden="true" />
                      </div>
                    </button>
                    <div className="filmography-entry-copy">
                      <p className="drishyam-video-meta">
                        {video.category}{groupYear === null && video.year ? ` · ${video.year}` : ""}
                      </p>
                      <CardHeading className="drishyam-video-title" title={video.title}>{video.title}</CardHeading>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
        {groups.length === 0 && <p className="filmography-empty">No videos match your filters.</p>}
      </div>
    </section>
    {activeVideo && (
      <div className="playback-overlay" role="presentation" onKeyDown={(event) => { if (event.key === "Escape") close(); }} onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
        <section className="playback-panel" role="dialog" aria-modal="true" aria-label={activeVideo.title}>
          <button ref={closeButton} className="playback-close" type="button" onClick={close}>Close <span aria-hidden="true">&times;</span></button>
          <iframe src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`} title={activeVideo.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          <a className="playback-youtube-link" href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
        </section>
      </div>
    )}
  </div>;
}
