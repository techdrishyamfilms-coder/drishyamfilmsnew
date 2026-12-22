import { aboutPaths } from "./data/siteData";
import useNavigation from "./hooks/useNavigation";
import FilmCatalog from "./sections/FilmCatalog";
import JournalSection from "./sections/JournalSection";
import useTicketSound from "./hooks/useTicketSound";
import VideoDialogs from "./components/VideoDialogs";
import HeroSection from "./sections/HeroSection";
import ContactSection from "./sections/ContactSection";
import OurStoriesSection from "./sections/OurStoriesSection";
import { useEffect, useLayoutEffect, useState } from "react";
import { preload } from "react-dom";
import cinemaBanner from "./assets/film-banners/Drishyam-Films.webp";
import { internationalFilms } from "./data/archiveData";

import FilmDetailsPage from "./pages/film-details/FilmDetails";
import { featuredFilmDetails } from "./pages/film-details/featuredFilmDetails";
import AboutAwardsPage from "./pages/about-drishyam/AboutAwardsPage";
import TeamDetailPage from "./pages/team-detail/TeamDetail";
import FromFounderPage from "./pages/from-founder/FromFounder";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import BlogPages from "./pages/blog/BlogPages";
import ContactUs from "./pages/contact/ContactUs";
import FilmographyPage from "./pages/filmography/FilmographyPage";
import FilmDetailPage from "./pages/filmography/FilmDetailPage";
import InternationalFilmsPage from "./pages/filmography/FilmCollectionPage";
import DrishyamPlayPage from "./pages/filmography/DrishyamPlayPage";
import LoadingOverlay from "./components/LoadingOverlay";

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [modal, setModal] = useState(null);
  const [appLoading, setAppLoading] = useState(true);
  const { currentPath, routeVersion, navigate } = useNavigation();
  const isFilmDetailsEntry = currentPath.startsWith("/film-details/");
  const isFilmDetail = currentPath.startsWith("/drishyam-films/");
  const legacyFilmSlug = isFilmDetail ? currentPath.slice("/drishyam-films/".length) : "";
  const isInternationalFilmDetail = internationalFilms.some(({ slug }) => slug === legacyFilmSlug)
    && Object.hasOwn(featuredFilmDetails, legacyFilmSlug);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [routeVersion]);

  // A slow video or a third-party thumbnail must never block the entire page.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setAppLoading(false));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = "light";
  }, []);
  useTicketSound();
  const archivePath = currentPath.replace(/\/$/, "");
  const isAboutAwards = currentPath === "/about-awards" || currentPath === "/about-drishyam" || archivePath === "/awards-gallery" || ["/awards", "/award", "/gallery"].includes(archivePath);
  const isContact = ["/contact", "/contact-us"].includes(
    currentPath.replace(/\/$/, ""),
  );
  const isBlog =
    currentPath === "/blog" ||
    currentPath === "/blog-details" ||
    currentPath.startsWith("/blog/");
  const isFilmography = currentPath === "/film-details" || currentPath === "/drishyam-films";
  const filmDetailsSlug = isFilmDetailsEntry ? currentPath.slice("/film-details/".length) : isInternationalFilmDetail ? legacyFilmSlug : "";
  const hasOriginalFilmDetails = Object.hasOwn(featuredFilmDetails, filmDetailsSlug)
    || ["masaan", "dhanak", "siya", "newton", "love-hostel", "x-past-is-present", "rukh", "tryst-with-destiny", "waiting"].includes(filmDetailsSlug);
  const isInternationalFilms = currentPath === "/international-films";
  if (isFilmography || isInternationalFilms) {
    preload(cinemaBanner, { as: "image", fetchPriority: "high" });
  }
  const isDrishyamPlay = currentPath === "/drishyam-play";
  const isStandaloneAbout = aboutPaths.includes(currentPath);
  return (
    <main
      className={
        hasOriginalFilmDetails
          ? "about-page"
          : isFilmography || isFilmDetail || isFilmDetailsEntry || isInternationalFilms || isDrishyamPlay
          ? "filmography-shell"
          : isStandaloneAbout
            ? "standalone-about-page"
            : currentPath === "/"
              ? "home-page"
              : ""
      }
    >
      <LoadingOverlay visible={appLoading} />
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <linearGradient
            id="brand-ticket-gradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f68e76" />
            <stop offset="100%" stopColor="#9b657c" />
          </linearGradient>
        </defs>
      </svg>
      <SiteHeader onNavigate={navigate} currentPath={currentPath} />
      {hasOriginalFilmDetails ? (
        <FilmDetailsPage key={filmDetailsSlug} slug={filmDetailsSlug} />
      ) : isFilmDetailsEntry ? (
        <FilmDetailPage slug={filmDetailsSlug} onNavigate={navigate} />
      ) : isFilmDetail ? (
        <FilmDetailPage slug={legacyFilmSlug} onNavigate={navigate} />
      ) : isInternationalFilms ? (
        <InternationalFilmsPage onNavigate={navigate} />
      ) : isDrishyamPlay ? (
        <DrishyamPlayPage />
      ) : isFilmography ? (
        <FilmographyPage onNavigate={navigate} />
      ) : isAboutAwards ? (
        <AboutAwardsPage />
      ) : isContact ? (
        <ContactUs key={routeVersion} onNavigate={navigate} />
      ) : isBlog ? (
        <BlogPages
          key={routeVersion}
          currentPath={currentPath}
          onNavigate={navigate}
        />
      ) : (
        <>
          <HeroSection
            activeSlide={activeSlide}
            setActiveSlide={setActiveSlide}
            setModal={setModal}
            rotating={currentPath === "/"}
          />
          <OurStoriesSection />
          <FilmCatalog onNavigate={navigate} />
          {["/from-founder", "/meet-our-team"].includes(currentPath) && (
            <FromFounderPage key={routeVersion} onNavigate={navigate} />
          )}
          {currentPath === "/team-detail" && (
            <TeamDetailPage key={routeVersion} onNavigate={navigate} />
          )}

          <ContactSection
            onNavigate={navigate}
          />
          <JournalSection navigate={navigate} />
        </>
      )}
      <SiteFooter onNavigate={navigate} />
      <VideoDialogs
        modal={modal}
        setModal={setModal}
      />
    </main>
  );
}
