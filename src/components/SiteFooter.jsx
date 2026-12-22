import NewsletterSection from "../sections/NewsletterSection";
import { contactEmail, socialProfiles } from "../data/siteData";
import TicketButton from "./TicketButton";
import pinkLogo from "../assets/logo/pink.png";

const socialLinks = [
  ...socialProfiles,
  { platform: "Wikipedia", label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Drishyam_Films" },
];

const SocialIcon = ({ platform }) =>
  platform === "instagram" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="social-icon-dot" cx="17.5" cy="6.5" r="1" />
    </svg>
  ) : platform === "linkedin" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
    </svg>
  ) : platform === "Wikipedia" ? (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12.4 5.2v.7h1.2l-2.8 8.2L8 5.9h1.4v-.7H4v.7h1.3l4.4 12.5h.8l3.4-9.8 3.4 9.8h.8l4.3-12.5H23v-.7h-4.5v.7h1.3l-2.7 8.2-2.8-8.2h1.2v-.7z" />
      <path d="M2 2h20v20H2z" fill="none" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path className="social-icon-play" d="m10 9 5 3-5 3Z" />
    </svg>
  );

export default function SiteFooter({ onNavigate }) {
  const link = (event, target) => {
    event.preventDefault();
    onNavigate(target);
  };
  return (
    <footer className="cinema-footer compact-footer">
      <div className="footer-layout">
        <div className="footer-top">
          <div className="footer-brand footer-logo">
            <img src={pinkLogo} alt="Drishyam Films" />
          </div>
          <a className="footer-mail" href={`mailto:${contactEmail}`}>
            {contactEmail} <span>↗</span>
          </a>
        </div>
        <div className="footer-columns">
          <div>
            <span className="footer-label">EXPLORE</span>
            <a
              href="/film-details"
              onClick={(e) => link(e, "/film-details")}
            >
              Our Films
            </a>
            <a
              href="/international-films"
              onClick={(e) => link(e, "/international-films")}
            >
              Drishyam Films International
            </a>
            <a href="/drishyam-play" onClick={(e) => link(e, "/drishyam-play")}>
              Drishyam Play
            </a>
            <a href="/contact-us" onClick={(e) => link(e, "/contact-us")}>
              Let&apos;s connect
            </a>
          </div>
          <div>
            <span className="footer-label">CONNECT</span>
            {socialLinks.map(({ platform, label, href }) => (
              <a key={platform} className="footer-social-link" href={href}>
                <SocialIcon platform={platform} />
                {label}
              </a>
            ))}
          </div>
          <NewsletterSection />
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 DRISHYAM FILMS. ALL RIGHTS RESERVED.</p>
        <TicketButton
          type="button"
          className="footer-scroll-ticket"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="ticket-label">SCROLL TO BEGIN</span>
          <i aria-hidden="true">&uarr;</i>
        </TicketButton>
      </div>
    </footer>
  );
}
