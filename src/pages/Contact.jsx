import useMeta from "../components/useMeta.js";
import { PageHero, InquirySection, FaqSection } from "../components/Sections.jsx";
import { BUSINESS } from "../data.js";

export default function Contact() {
  useMeta("Contact Us | Varanasi Royal Event", "Contact Varanasi Royal Event at Mint House, Nadesar, Varanasi. Call or WhatsApp +91 9129895762 or email varana.royalevent@gmail.com.");
  const map = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&output=embed`;
  return (
    <>
      <PageHero title="Contact us" lead="Call, message or visit. We are happy to talk through your plans." theme="corporate" />
      <section className="section">
        <div className="container grid-3 contact-cards">
          <div><h3>Call or WhatsApp</h3><p><a href={`tel:+${BUSINESS.phoneRaw}`}>{BUSINESS.phone}</a></p></div>
          <div><h3>Email</h3><p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p></div>
          <div><h3>Visit</h3><p>{BUSINESS.address}</p></div>
        </div>
        <div className="container map">
          <iframe title="Varanasi Royal Event location map" src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>
      <InquirySection id="contact-form" />
      <FaqSection />
    </>
  );
}
