import { contactEmail } from "../data/siteData";
import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";

export default function ContactSection({ onNavigate }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry — ${data.get("fullName")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("fullName")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nPurpose: ${data.get("purpose")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    event.currentTarget.querySelector('[role="status"]').textContent = "Your email draft is ready to send.";
  };

  return (
    <section id="contact" className="contact-section contact-short-section">
      <div className="contact-short-inner">
        <p>CONTACT US</p>
        <div className="contact-short-copy">
          <h2>Let’s <em>connect.</em></h2>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </div>
        <form className="contact-short-form" onSubmit={handleSubmit}>
          <label>Your name<input name="fullName" autoComplete="name" placeholder="Name" required /></label>
          <label>Email address<input type="email" name="email" autoComplete="email" placeholder="Email" required /></label>
          <label>
            Purpose
            <select name="purpose" defaultValue="" required>
              <option value="" disabled>
                Please Select
              </option>
              <option value="film-series-proposal">Film or series proposal</option>
              <option value="partnership">Partnership</option>
              <option value="press-media">Press or media</option>
              <option value="general-enquiry">General enquiry</option>
            </select>
          </label>
          <label>Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="Phone number" required /></label>
          <label className="contact-message-field">Your message<textarea name="message" rows="2" placeholder="Tell us a little about your story" required /></label>
          <TicketButton type="submit" className="contact-short-link discover"><span className="ticket-label">Send Message</span><Arrow /></TicketButton>
          <p className="contact-form-status" role="status" aria-live="polite" />
        </form>
      </div>
    </section>
  );
}
