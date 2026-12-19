import { contactEmail, socialProfiles } from "../data/siteData";
import { useEffect, useState } from "react";
import whiteLogo from "../assets/logo/white-logo.svg";
import pinkLogo from "../assets/logo/pink.png";

export default function SiteHeader({ onNavigate, currentPath }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 48);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    const closeOnEscape = (event) =>
      event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-is-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const go = (target) => {
    onNavigate(target);
    setMenuOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <button
        className="brand"
        onClick={() => go("/")}
        onMouseEnter={() => setLogoHovered(true)}
        onMouseLeave={() => setLogoHovered(false)}
        onBlur={() => setLogoHovered(false)}
      >
        <img src={logoHovered ? pinkLogo : whiteLogo} alt="Drishyam Films" />
      </button>
      <nav aria-label="Primary navigation" />
      <button
        onClick={() => setMenuOpen(true)}
        className="menu-button"
        aria-label="Open menu"
        aria-expanded={menuOpen}
      >
        <span className="hamburger" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <button
        className={`menu-scrim ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}
      />
      <aside
        className={`side-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="side-top">
          <button type="button" className="side-menu-brand" onClick={() => go("/")} aria-label="Drishyam Films home">
            <img src={whiteLogo} alt="" />
          </button>
          <button type="button" className="side-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            &times;
          </button>
        </div>
        <div className="side-links">
          <button onClick={() => go("/film-details")}>
            Our Films
          </button>
          <button onClick={() => go("/international-films")}> 
            Drishyam Films International
          </button>
          <button onClick={() => go("/drishyam-play")}>
            Drishyam Play
          </button>

          <button onClick={() => go("/contact-us")}>
            Let&apos;s connect
          </button>
        </div>
        <div className="side-contact">
          <p>START A CONVERSATION</p>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <div>
            {socialProfiles.map(({ platform, label, href }) => (
              <a key={platform} href={href}>{label.toUpperCase()}</a>
            ))}
          </div>
        </div>
      </aside>
    </header>
  );
}
