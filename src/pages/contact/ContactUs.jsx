import ContactEnquiryForm from "../../components/ContactEnquiryForm";
import { enquiryTopics } from "../../data/contactData";
import { contactEmail } from "../../data/siteData";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import { useState } from "react";
import contactBanner from "../../assets/images/contact-team.jpg";
import "../../styles/contact.css";

export default function ContactUs() {
  const [topic, setTopic] = useState(enquiryTopics[0]);
  useDocumentTitle("Contact Us | Drishyam Films");
  return (
    <div className="contact-page">
      <section className="about-hero compact-page-hero cu-hero">
        <img
          className="about-hero-media"
          src={contactBanner}
          alt=""
          fetchPriority="high"
        />
        <div className="about-hero-shade" />
        <div className="about-hero-copy">
          <p>CONTACT US</p>
          <h1>
            Get in <em>touch.</em>
          </h1>
          <span>
            For film enquiries, partnerships and press, contact our team below.
          </span>
        </div>
      </section>
      <section
        className="cu-map-section"
        id="enquiry"
        aria-label="Contact enquiry"
      >
        <div className="cu-map-content">
          <div className="cu-map-marker">
            <span className="cu-map-pin" aria-hidden="true" />
            <p className="cu-map-label">Drishyam Films</p>
          </div>
          <div className="cu-intro">
            <h2>How can <em>we help?</em></h2>
            <p>
              Have a film to talk about, a creative collaboration in mind or a
              question for our team? We’d love to hear from you.
            </p>
            <div className="cu-direct">
              <p className="cu-label">WRITE TO US</p>
              <a href={`mailto:${contactEmail}`}>
                {contactEmail}
                <span aria-hidden="true">↗</span>
              </a>
              <p>For film enquiries, partnerships, press and everything in between.</p>
            </div>
          </div>
          <ContactEnquiryForm topic={topic} setTopic={setTopic} />
        </div>
      </section>
    </div>
  );
}
