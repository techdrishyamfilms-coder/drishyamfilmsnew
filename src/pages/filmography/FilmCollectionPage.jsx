import { useMemo, useState } from "react";
import { internationalFilms } from "../../data/archiveData";
import "../../styles/filmography.css";

export default function InternationalFilmsPage({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState("oldest");
  const releaseYears = [...new Set(internationalFilms.map((film) => film.year))].sort((a, b) => Number(b) - Number(a));
  const entries = useMemo(() => {
    const search = query.trim().toLowerCase();
    const matches = internationalFilms.filter((film) =>
      (!year || String(film.year) === year) &&
      `${film.title} ${film.director} ${film.year}`.toLowerCase().includes(search),
    );
    const sorters = {
      oldest: (a, b) => Number(a.year) - Number(b.year),
      newest: (a, b) => Number(b.year) - Number(a.year),
      az: (a, b) => a.title.localeCompare(b.title),
      za: (a, b) => b.title.localeCompare(a.title),
    };
    return matches.sort(sorters[sort]);
  }, [query, year, sort]);
  const go = (target) => (event) => {
    event.preventDefault();
    onNavigate(target);
  };
  return <div className="filmography-page"><section className="filmography-intro filmography-intro--international"><h1>Stories beyond <em>borders.</em></h1><p className="filmography-lead">Films made across cultures, carrying distinct voices to audiences around the world.</p></section><section id="all-films" className="filmography-collection"><nav className="films-tabs" aria-label="Film collections"><a href="/drishyam-films" onClick={go("/drishyam-films")}>All Films</a><a className="is-active international-showcase-tab" href="/international-films" aria-current="page">International Feature Showcase</a></nav><header className="filmography-toolbar"><h2>International <em>films.</em></h2><div className="filmography-controls filmography-film-controls"><label><span className="visually-hidden">Search films</span><input type="search" placeholder="Search films" value={query} onChange={(event) => setQuery(event.target.value)} /></label><label><span className="visually-hidden">Filter by release year</span><select value={year} onChange={(event) => setYear(event.target.value)}><option value="">All years</option>{releaseYears.map((releaseYear) => <option key={releaseYear} value={releaseYear}>{releaseYear}</option>)}</select></label><label><span className="visually-hidden">Sort films</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="oldest">Year (oldest first)</option><option value="newest">Year (newest first)</option><option value="az">Name (A–Z)</option><option value="za">Name (Z–A)</option></select></label></div></header><div className="filmography-grid" aria-live="polite">{entries.map((film) => <article className="filmography-entry" key={film.slug}><a className="filmography-poster-link" href={`/drishyam-films/${film.slug}`} onClick={go(`/drishyam-films/${film.slug}`)} aria-label={`View ${film.title} film details`}><div className={`filmography-art${film.poster ? " has-artwork" : ""}`}>{film.poster ? <img src={film.poster} alt={`${film.title} film poster`} loading="lazy" /> : <span aria-hidden="true">DF</span>}<b>{film.year}</b><div className="filmography-hover" aria-hidden="true"><span><small>RELEASE</small>{film.year}</span><span><small>DIRECTED BY</small>{film.director}</span><span><small>STARRING</small>{film.starring.slice(0, 3).join(", ")}</span></div></div></a><div className="filmography-entry-copy"><p>DRISHYAM FILMS INTERNATIONAL</p><h3>{film.title}</h3></div></article>)}{entries.length === 0 && <p className="filmography-empty">No films match that search.</p>}</div></section><section className="filmography-brands" aria-label="Drishyam divisions"><article><p>DRISHYAM FILMS</p><h2>Stories from India</h2><a href="/drishyam-films" onClick={go("/drishyam-films")}>Explore all films <span aria-hidden="true">&rarr;</span></a></article><article><p>WATCH WITH DRISHYAM</p><h2>Drishyam Play</h2><a href="/drishyam-play" onClick={go("/drishyam-play")}>Watch videos <span aria-hidden="true">&rarr;</span></a></article></section></div>;
}

