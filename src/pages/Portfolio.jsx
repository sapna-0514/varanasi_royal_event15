
import useMeta from "../components/useMeta.js";
import Art from "../components/Art.jsx";

import {
  PageHero,
  Testimonials,
  InquirySection
} from "../components/Sections.jsx";

import { PORTFOLIO } from "../data.js";

export default function Portfolio() {
  useMeta(
    "Our Portfolio | Varanasi Royal Event",
    "Explore selected weddings, corporate events, catering and private parties planned by Varanasi Royal Event in Varanasi and across India."
  );

  return (
    <>
      {/* PORTFOLIO HERO */}
      <PageHero
        title="Our Portfolio"
        lead="Explore our celebrations, creative event designs and memorable experiences. Every detail is planned to make your special occasion extraordinary."
        theme="mandap"
        photo="/images/hero-wedding.jpg"
      />

      {/* PORTFOLIO PROJECTS */}
      <section className="section">
        <div className="container">

          <div className="grid-3 port">

            {PORTFOLIO.map((p, i) => (
              <article
                key={p.title}
                className="port-card"
              >

                {/* REAL PROJECT IMAGE */}
                <div className="port-art">
                  <Art
                    theme={p.theme}
                    seed={i}
                    photo={p.photo}
                    label={p.title}
                  />
                </div>

                {/* PROJECT DETAILS */}
                <p className="tag">
                  {p.type}
                </p>

                <h3>
                  {p.title}
                </h3>

                <p>
                  {p.scope}
                </p>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <Testimonials />

      {/* CONTACT SECTION */}
      <InquirySection />

    </>
  );
}
