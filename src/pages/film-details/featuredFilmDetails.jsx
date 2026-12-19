import { filmography, internationalFilms } from "../../data/archiveData";
import isolaBannerVideo from "../../assets/Isola/Isola.mp4";
import isolaStill from "../../assets/film-banners/isola-still.jpg";
import isolaGalleryStill from "../../assets/film-banners/isola-gallery-still.jpg";
import kadviHawaPoster from "../../assets/images/movieposter/Kadvi-Hawa.jpg";
import umrikaPoster from "../../assets/images/movieposter/Umrika.jpg";
import ramprasadPoster from "../../assets/images/movieposter/Ramprasad-Ki-Tehrvi.jpg";
import kaamyaabPoster from "../../assets/images/movieposter/kaamyaab.jpg";
import aankhonDekhiPoster from "../../assets/images/movieposter/Ankhon-Dekhi.jpg";
import umrikaVideo from "../../assets/slider/umrika.mp4";
import kaamyaabVideo from "../../assets/KAMYAAB/KAAMYAAB.mp4";
import aankhonDekhiVideo from "../../assets/AANKHON-DEKHI/ankhon-dekhi.mp4";
import kadviHawaVideo from "../../assets/KADWI-HAWA/KADVI-HAWA.mp4";
import ramprasadVideo from "../../assets/RAMPRASAD-KI-TEHRVI/Ram-Prasad-Ki-Tehrvi.mp4";
import zee5Logo from "../../assets/logo/zee5-logo.svg";
import appleTVBlackLogo from "../../assets/logo/apple-tv-black.svg";

const netflix = { name: "Netflix", logo: "https://cdn.simpleicons.org/netflix/E50914" };
const appleTV = { name: "Apple TV", logo: appleTVBlackLogo };
const trailerImages = import.meta.glob("../../assets/film-gallery/*/trailer-*.jpg", {
  eager: true,
  import: "default",
});
const galleryImages = import.meta.glob(
  "../../assets/{KADWI-HAWA,UMRIKA,RAMPRASAD-KI-TEHRVI,KAMYAAB,AANKHON-DEKHI}/gallery-web/*.jpg",
  { eager: true, import: "default" },
);
const galleryFolders = {
  "kadvi-hawa": "KADWI-HAWA",
  umrika: "UMRIKA",
  "ram-prasad-ki-tehrvi": "RAMPRASAD-KI-TEHRVI",
  kaamyaab: "KAMYAAB",
  "ankhon-dekhi": "AANKHON-DEKHI",
};
const aankhonDekhiGalleryPoster = "/AD-Poster-For-Web.jpg";

const details = {
  "kadvi-hawa": {
    poster: kadviHawaPoster,
    video: kadviHawaVideo,
    genre: "Drama",
    producers: "Manish Mundra, Akshay Parija, Nila Madhab Panda",
    release: "24 November 2017",
    runtime: "95 min",
    tagline: "Two families at the mercy of a changing climate.",
    storyHeading: <>When the rains <em>stop coming.</em></>,
    story: "With drought pushing his village deeper into debt, Hedu fears for his son. He makes a deal with a loan recovery agent whose own family faces cyclones on the coast of Odisha.",
    watchHeading: <>Drought inland. <em>Cyclones on the coast.</em></>,
    synopsis: "Nila Madhab Panda follows two men trying to protect their families as extreme weather threatens their livelihoods in very different ways.",
    trailerId: "AjKsJfWxtsk",
    platform: { name: "ZEE5", logo: zee5Logo, href: "https://www.zee5.com/movies/details/kadvi-hawa/0-0-25979" },
  },
  umrika: {
    poster: umrikaPoster,
    video: umrikaVideo,
    genre: "Comedy · Drama",
    producers: "Manish Mundra, Swati Shetty",
    release: "2015 · Sundance Film Festival",
    runtime: "98 min",
    tagline: "Letters from America. A search much closer to home.",
    storyHeading: <>When the letters <em>stop arriving.</em></>,
    story: "Letters from a young man who has left for America stir the imagination of his village. When the letters stop, his younger brother Rama and his friend Lalu set out to find him.",
    watchHeading: <>A village imagines <em>America.</em></>,
    synopsis: "Set in the 1980s, Prashant Nair’s film follows two friends on a journey shaped by family and the promise of a life abroad. It won the World Cinema Dramatic Audience Award at Sundance in 2015.",
    trailerId: "EjDS6P_aqcI",
    platform: {
      name: "YouTube",
      logo: "https://cdn.simpleicons.org/youtube/FF0033",
      href: "https://www.youtube.com/watch?v=EjDS6P_aqcI",
      label: "Watch the Umrika trailer on YouTube",
    },
  },
  "ram-prasad-ki-tehrvi": {
    title: "Ramprasad Ki Tehrvi",
    poster: ramprasadPoster,
    video: ramprasadVideo,
    genre: "Family drama",
    producers: "Manish Mundra, Jio Studios",
    release: "1 January 2021",
    runtime: "106 min",
    tagline: "Thirteen days under one roof.",
    storyHeading: <>A family gathers <em>in Lucknow.</em></>,
    story: "After Ramprasad dies, his family returns to Lucknow for thirteen days of mourning. As relatives settle back into the family home, old grievances and unspoken worries resurface.",
    watchHeading: <>Grief brings them home. <em>Living together is harder.</em></>,
    synopsis: "In Seema Pahwa’s directorial debut, the rituals after a death make room for moments of affection, awkward humour and arguments over what the family owes one another.",
    trailerId: "FuogqMTSp5M",
    platform: {
      ...appleTV,
      href: "https://tv.apple.com/in/movie/ramprasad-ki-tehrvi/umc.cmc.372li5ivihn142fa9ap4p8vmk",
    },
  },
  kaamyaab: {
    poster: kaamyaabPoster,
    video: kaamyaabVideo,
    genre: "Comedy · Drama",
    producers: "Gauri Khan, Manish Mundra, Gaurav Verma",
    release: "6 March 2020",
    runtime: "107 min",
    tagline: "499 films. One last role to find.",
    storyHeading: <>Sudheer looks for <em>his 500th film.</em></>,
    story: "A retired character actor discovers he has appeared in 499 films. He returns to auditions hoping to land one more role, this time one worth remembering.",
    watchHeading: <>A familiar face <em>gets the spotlight.</em></>,
    synopsis: "Hardik Mehta follows a veteran of Hindi cinema’s supporting roles as he tries to find his place on a film set again. Sanjay Mishra plays Sudheer, with Deepak Dobriyal as a casting director who helps him look for work.",
    trailerId: "8KwQkxW1bVc",
    platform: { ...netflix, href: "https://www.netflix.com/in/title/81259883" },
  },
  "ankhon-dekhi": {
    poster: aankhonDekhiPoster,
    video: aankhonDekhiVideo,
    genre: "Comedy · Drama",
    producers: "Manish Mundra",
    release: "2014",
    runtime: "110 min",
    tagline: "Bauji decides to trust his own eyes.",
    storyHeading: <>Seeing the world <em>for himself.</em></>,
    story: "Bauji, who lives with his extended family in Old Delhi, decides to believe only what he experiences firsthand. What begins as a private conviction soon changes his relationships at home and in the neighbourhood.",
    watchHeading: <>How much do we <em>take on trust?</em></>,
    synopsis: "Rajat Kapoor finds humour in the daily life of an Old Delhi household as Bauji’s new rule tests the patience of the people closest to him.",
    trailerId: "H3yKUHI2mE4",
    platform: { ...appleTV, href: "https://tv.apple.com/in/movie/ankhon-dekhi/umc.cmc.728tic649vrnhlrcdf8r5k2z4" },
  },
};

const filmDetailsBySlug = Object.fromEntries(
  filmography.filter(({ slug }) => details[slug]).map((film) => {
    const detail = details[film.slug];
    const title = detail.title || film.title;
    const imagePrefix = `../../assets/film-gallery/${film.slug}/trailer-`;
    const trailerPoster = trailerImages[`${imagePrefix}maxresdefault.jpg`]
      || trailerImages[`${imagePrefix}hqdefault.jpg`]
      || detail.poster;
    const galleryPrefix = `../../assets/${galleryFolders[film.slug]}/gallery-web/`;
    const gallery = Object.entries(galleryImages)
      .filter(([path]) => path.startsWith(galleryPrefix))
      .sort(([first], [second]) =>
        Number(first.endsWith(aankhonDekhiGalleryPoster)) - Number(second.endsWith(aankhonDekhiGalleryPoster))
        || first.localeCompare(second, undefined, { numeric: true }),
      )
      .map(([path, poster], index) => {
        const isPoster = path.endsWith(aankhonDekhiGalleryPoster);
        return {
          poster,
          alt: isPoster ? `${title} film poster` : `${title} gallery photo ${index + 1}`,
          category: isPoster ? "FILM POSTER" : "GALLERY PHOTO",
        };
      });

    return [film.slug, {
      ...film,
      ...detail,
      title,
      language: "Hindi",
      featureStill: trailerPoster,
      trailerPoster,
      trailerDescription: `Watch the official trailer for ${title}, directed by ${film.director}.`,
      credits: [
        ["Directed by", film.director],
        ["Starring", film.starring.join(", ")],
        ["Produced by", detail.producers],
        ["Genre", detail.genre],
        ["Release", detail.release],
        ...(detail.runtime ? [["Runtime", detail.runtime]] : []),
      ],
      galleryDescription: `Photos from ${title}.`,
      gallery,
    }];
  }),
);

const isola = internationalFilms.find((film) => film.slug === "isola");
const isolaTrailerId = "HUBx7lTjSp0";

export const featuredFilmDetails = {
  ...filmDetailsBySlug,
  isola: {
    ...isola,
    storyHeading: <>An island. <em>Nowhere to hide.</em></>,
    story: isola.synopsis,
    credits: [
      ["Directed by", isola.director],
      ["Starring", isola.starring.join(", ")],
      ["Genre", isola.genre],
      ["Year", isola.year],
      ["Country", isola.country],
      ["Language", isola.language],
      ["Runtime", isola.runtime],
    ],
    featureStill: isolaStill,
    video: isolaBannerVideo,
    trailerPoster: isolaStill,
    trailerId: isolaTrailerId,
    trailerDescription: "Watch the trailer for Nora Jaenicke’s debut feature.",
    watchHeading: <>Life on <em>the island.</em></>,
    platform: {
      name: "YouTube",
      logo: "https://cdn.simpleicons.org/youtube/FF0033",
      href: `https://www.youtube.com/watch?v=${isolaTrailerId}`,
      label: "Watch the Isola trailer on YouTube",
    },
    galleryDescription: "Film stills and poster artwork from Isola.",
    gallery: [
      { poster: isolaStill, alt: "A film still from Isola" },
      { poster: isolaGalleryStill, alt: "A second film still from Isola" },
      { poster: isola.poster, alt: "Isola film poster", category: "FILM POSTER" },
    ],
  },
};
