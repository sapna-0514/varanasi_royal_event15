
import { Link } from "react-router-dom";
import useMeta from "../components/useMeta.js";
import Art from "../components/Art.jsx";
import { BUSINESS } from "../data.js";

import {
  ServiceCards,
  Why,
  Featured,
  GalleryPreview,
  Process,
  Testimonials,
  FaqSection,
  InquirySection
} from "../components/Sections.jsx";

export default function Home() {
  useMeta(
    "Varanasi Royal Event | Luxury Wedding & Event Planners in Varanasi",
    "Varanasi Royal Event plans luxury weddings, destination weddings, corporate events and private parties in Varanasi, Uttar Pradesh. Call +91 9129895762."
  );

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">

          <div className="hero-copy">
            <p className="kicker">
              Event planners in Varanasi, Uttar Pradesh
            </p>

            <h1>
              Celebrations worthy of a royal court
            </h1>

            <p className="lead">
              We design and run weddings, destination celebrations,
              corporate events and private parties with the grace
              the city of Kashi is known for.
            </p>

            <div className="btn-row">
              <a className="btn btn-gold" href="#inquiry">
                Book a consultation
              </a>

              <Link className="btn btn-line" to="/portfolio">
                View our work
              </Link>
            </div>

            <p className="hero-note">
              Call or WhatsApp{" "}
              <a href={`tel:+${BUSINESS.phoneRaw}`}>
                {BUSINESS.phone}
              </a>
            </p>
          </div>

          {/* HERO IMAGES */}
          <div className="hero-arches" aria-hidden="false">

            {/* Main Wedding Image */}
            <div className="arch arch-lg">
              <div className="arch-in">
                <Art
                  theme="mandap"
                  seed={0}
                  photo="/images/hero-wedding.jpg"
                  label="Luxury Indian wedding mandap"
                />
              </div>
            </div>

            {/* Destination Event Image */}
            <div className="arch arch-xs">
              <div className="arch-in">
                <Art
                  theme="destination"
                  seed={1}
                  photo="/images/hero-event.jpg"
                  label="Luxury destination wedding"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="section intro">
        <div className="container two-col">

          <h2>
            Planned with care, staged with grandeur
          </h2>

          <div>
            <p>
              Varanasi Royal Event is a premium event management
              company based in Nadesar, Varanasi. We bring together
              design, hospitality and logistics so that your
              celebration feels effortless for you and unforgettable
              for your guests.
            </p>

            <p>
              From a floral mandap by the Ganga to a boardroom launch,
              every event is shaped by a dedicated planner who stays
              with you from first meeting to final farewell.
            </p>

            <Link className="btn btn-line" to="/about">
              About us
            </Link>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <ServiceCards />

      {/* WHY CHOOSE US */}
      <Why />

      {/* FEATURED EVENTS */}
      <Featured />

      {/* GALLERY PREVIEW */}
      <GalleryPreview />

      {/* OUR PROCESS */}
      <Process />

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* CONTACT / INQUIRY */}
      <InquirySection />

    </>
  );
}
