import { useMemo, useState } from "react";
import { filmography } from "../../data/archiveData";
import masaanPoster from "../../assets/images/masaan-poster.jpg";
import siyaPoster from "../../assets/images/siya-poster.jpg";
import dhanakPoster from "../../assets/images/dhanak-poster.jpg";
import newtonPoster from "../../assets/images/newton-poster.png";
import rukhPoster from "../../assets/images/movieposter/rukh.jfif";
import ramPrasadKiTehrviPoster from "../../assets/images/movieposter/Ramprasad-Ki-Tehrvi.jpg";
import kadviHawaPoster from "../../assets/images/movieposter/Kadvi-Hawa.jpg";
import trystWithDestinyPoster from "../../assets/images/movieposter/Tryst-with-Destiny.jpg";
import kaamyaabPoster from "../../assets/images/movieposter/kaamyaab.jpg";
import loveHostelPoster from "../../assets/images/movieposter/Love-Hostel.jpg";
import umrikaPoster from "../../assets/images/movieposter/Umrika.jpg";
import ankhonDekhiPoster from "../../assets/images/movieposter/Ankhon-Dekhi.jpg";
import xPastIsPresentPoster from "../../assets/images/movieposter/X-Past-Is-Present.jpg";
import waitingPoster from "../../assets/images/movieposter/Waiting.jpg";
import ankhonDekhiStill from "../../assets/AANKHON-DEKHI/gallery-web/Ankhon Dekhi Film still 1.jpg";
import masaanStill from "../../assets/images/masaan-our-stories.jpg";
import umrikaStill from "../../assets/UMRIKA/gallery-web/Rama (Suraj Sharma) arrives in the big city.jpg";
import waitingStill from "../../assets/film-banners/waiting-banner.png";
import xPastIsPresentStill from "../../assets/film-banners/x-past-is-present-banner.jpg";
import dhanakStill from "../../assets/film-gallery/dhanak/dhanak-01.jpg";
import newtonStill from "../../assets/NEWTON/l.jpg";
import rukhStill from "../../assets/film-banners/rukh-banner.jpg";
import kadviHawaStill from "../../assets/KADWI-HAWA/gallery-web/DARKWIND_siddharthahajra-362.jpg";
import kaamyaabStill from "../../assets/film-gallery/kaamyaab/trailer-1.jpg";
import ramPrasadKiTehrviStill from "../../assets/film-gallery/ram-prasad-ki-tehrvi/trailer-1.jpg";
import trystWithDestinyStill from "../../assets/film-banners/tryst-with-destiny-banner.jpg";
import loveHostelStill from "../../assets/film-banners/love-hostel-banner.jpg";
import siyaStill from "../../assets/images/siya/3.jpg";
import "../../styles/filmography.css";

const artwork = { Dhanak: dhanakPoster, Masaan: masaanPoster, Newton: newtonPoster, Rukh: rukhPoster, "Ram Prasad Ki Tehrvi": ramPrasadKiTehrviPoster, "Kadvi Hawa": kadviHawaPoster, "Tryst with Destiny": trystWithDestinyPoster, Kaamyaab: kaamyaabPoster, "Love Hostel": loveHostelPoster, Umrika: umrikaPoster, "Aankhon Dekhi": ankhonDekhiPoster, "X - Past Is Present": xPastIsPresentPoster, Waiting: waitingPoster, Siya: siyaPoster };
const featuredSlugs = new Set(["masaan", "dhanak", "siya", "newton", "love-hostel", "x-past-is-present", "rukh", "tryst-with-destiny", "waiting", "kadvi-hawa", "umrika", "ram-prasad-ki-tehrvi", "kaamyaab", "ankhon-dekhi"]);
const featuredFilms = filmography.filter((film) => featuredSlugs.has(film.slug));
const reelStills = {
  "ankhon-dekhi": ankhonDekhiStill,
  masaan: masaanStill,
  umrika: umrikaStill,
  waiting: waitingStill,
  "x-past-is-present": xPastIsPresentStill,
  dhanak: dhanakStill,
  newton: newtonStill,
  rukh: rukhStill,
  "kadvi-hawa": kadviHawaStill,
  kaamyaab: kaamyaabStill,
  "ram-prasad-ki-tehrvi": ramPrasadKiTehrviStill,
  "tryst-with-destiny": trystWithDestinyStill,
  "love-hostel": loveHostelStill,
  siya: siyaStill,
};
const releaseYears = [...new Set(featuredFilms.map((film) => film.year))].sort((a, b) => b - a);
const sortFilms = {
  newest: (a, b) => b.year - a.year,
  oldest: (a, b) => a.year - b.year,
  az: (a, b) => a.title.localeCompare(b.title),
  za: (a, b) => b.title.localeCompare(a.title),
};

export default function FilmographyPage({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState("oldest");
  const entries = useMemo(() => {
    const search = query.trim().toLowerCase();
    const matches = featuredFilms.filter((film) =>
      (!year || String(film.year) === year) &&
      `${film.title} ${film.director} ${film.year}`.toLowerCase().includes(search),
    );
    return matches.sort(sortFilms[sort]);
  }, [query, year, sort]);
  const go = (target) => (event) => { if (onNavigate) { event.preventDefault(); onNavigate(target); } };
  return <div className="filmography-page">
    <section className="filmography-intro filmography-intro--all-films">
      <div className="filmography-reel" aria-hidden="true">
        <div className="filmography-reel-track">
          {[0, 1].map((copy) => (
            <div className="filmography-reel-strip" key={copy}>
              {featuredFilms.map((film) => (
                <img key={film.slug} src={reelStills[film.slug]} alt="" decoding="async" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <h1>Stories from <em>India.</em></h1>
      <p className="filmography-lead">A collection of films shaped by distinct voices, places and points of view.</p>
    </section>
    <section id="all-films" className="filmography-collection" aria-labelledby="filmography-heading">
      <nav className="films-tabs" aria-label="Film collections"><a className="is-active" href="/film-details" aria-current="page">All Films</a><a className="international-showcase-tab" href="/international-films" onClick={go("/international-films")}>International Feature Showcase</a></nav>
      <header className="filmography-toolbar">
        <h2 id="filmography-heading">All <em>films.</em></h2>
        <div className="filmography-controls filmography-film-controls">
          <label>
            <span className="visually-hidden">Search films</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search films" type="search" />
          </label>
          <label>
            <span className="visually-hidden">Filter by release year</span>
            <select value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="">All years</option>
              {releaseYears.map((releaseYear) => <option key={releaseYear} value={releaseYear}>{releaseYear}</option>)}
            </select>
          </label>
          <label>
            <span className="visually-hidden">Sort films</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="oldest">Year (oldest first)</option>
              <option value="newest">Year (newest first)</option>
              <option value="az">Name (A–Z)</option>
              <option value="za">Name (Z–A)</option>
            </select>
          </label>
        </div>
      </header>
      <div className="filmography-grid" aria-live="polite">{entries.map((film) => <article className="filmography-entry" key={film.title}><a className="filmography-poster-link" href={`/film-details/${film.slug}`} aria-label={`View ${film.title} film details`} onClick={go(`/film-details/${film.slug}`)}><div className={`filmography-art${artwork[film.title] ? " has-artwork" : ""}`}>{artwork[film.title] ? <img src={artwork[film.title]} alt={`${film.title} film artwork`} loading="lazy" /> : <span aria-hidden="true">DF</span>}<b>{film.year}</b><div className="filmography-hover" aria-hidden="true"><span><small>RELEASE</small>{film.year}</span><span><small>DIRECTED BY</small>{film.director}</span><span><small>STARRING</small>{film.starring.slice(0, 3).join(", ")}</span></div></div></a><div className="filmography-entry-copy"><h3>{film.slug === "tryst-with-destiny" ? "TWD" : film.title}</h3><span>Directed by {film.director}</span></div></article>)}{entries.length === 0 && <p className="filmography-empty">No films match that search.</p>}</div>
    </section>
    <section className="filmography-brands" aria-label="Drishyam divisions"><article><p>BEYOND BORDERS</p><h2>Drishyam Films International</h2><a href="/international-films" onClick={go("/international-films")}>Explore International <span aria-hidden="true">&rarr;</span></a></article><article><p>WATCH WITH DRISHYAM</p><h2>Drishyam Play</h2><a href="/drishyam-play" onClick={go("/drishyam-play")}>Watch videos <span aria-hidden="true">&rarr;</span></a></article></section>
    <section className="upcoming-films" hidden aria-label="Upcoming films"><p>COMING SOON</p><h2>New stories are on the way.</h2><span>UPCOMING DRISHYAM FILMS</span></section>
  </div>;
}
