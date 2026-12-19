import { filmography, internationalFilms } from "../../data/archiveData";
import masaanPoster from "../../assets/images/masaan-poster.jpg";
import siyaPoster from "../../assets/images/siya-poster.jpg";
import dhanakPoster from "../../assets/images/dhanak-poster.jpg";
import newtonPoster from "../../assets/images/newton-poster.png";
import "../../styles/filmography.css";

const artwork = { Dhanak: dhanakPoster, Masaan: masaanPoster, Newton: newtonPoster, Siya: siyaPoster };

export default function FilmDetailPage({ slug, onNavigate }) {
  const internationalFilm = internationalFilms.find((entry) => entry.slug === slug);
  const film = internationalFilm || filmography.find((entry) => entry.slug === slug);
  if (!film) return <section className="film-detail-page"><p>Film not found.</p><a href="/film-details" onClick={(event) => { if (onNavigate) { event.preventDefault(); onNavigate("/film-details"); } }}>Back to all films</a></section>;
  const backPath = internationalFilm ? "/international-films" : "/film-details";
  const back = (event) => { if (onNavigate) { event.preventDefault(); onNavigate(backPath); } };
  const poster = film.poster || artwork[film.title];
  return (
    <section className="film-detail-page">
      <a className="film-detail-back" href={backPath} onClick={back}>&larr; {internationalFilm ? "International films" : "All films"}</a>
      <div className="film-detail-layout">
        <div className={`film-detail-art${poster ? " has-artwork" : ""}`}>
          {poster ? <img src={poster} alt={`${film.title} film poster`} /> : <span aria-hidden="true">{film.title}</span>}
        </div>
        <div className="film-detail-copy">
          <p className="filmography-kicker">{internationalFilm ? "DRISHYAM FILMS INTERNATIONAL" : "DRISHYAM FILMS / FEATURE FILM"}</p>
          <h1>{film.title}</h1>
          {film.synopsis && <p className="film-detail-synopsis">{film.synopsis}</p>}
          {!internationalFilm && <div className="film-detail-watch"><a href={`/drishyam-play?video=${film.slug}-trailer`} onClick={(event) => { if (onNavigate) { event.preventDefault(); onNavigate("/drishyam-play"); } }}>Watch trailer <span aria-hidden="true">&rarr;</span></a></div>}
          <dl>
            <div><dt>Directed by</dt><dd>{film.director}</dd></div>
            <div><dt>Starring</dt><dd>{film.starring.join(", ")}</dd></div>
            <div><dt>Genre</dt><dd>{film.genre || "Drama"}</dd></div>
            <div><dt>Release</dt><dd>{film.release || film.year}</dd></div>
            {film.country && <div><dt>Country</dt><dd>{film.country}</dd></div>}
            {film.language && <div><dt>Language</dt><dd>{film.language}</dd></div>}
            {film.runtime && <div><dt>Runtime</dt><dd>{film.runtime}</dd></div>}
          </dl>
        </div>
      </div>
    </section>
  );
}
