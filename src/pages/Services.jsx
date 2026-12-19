
import { Link } from "react-router-dom";
import useMeta from "../components/useMeta.js";
import Art from "../components/Art.jsx";
import {
  PageHero,
  Head,
  FaqSection,
  InquirySection,
} from "../components/Sections.jsx";
import { SERVICES, PAGES } from "../data.js";

export default function Services() {
  useMeta(
    "Our Services | Varanasi Royal Event",
    "Wedding planning, destination weddings, corporate events and birthday parties in Varanasi by Varanasi Royal Event."
  );

  const keys = [
    "wedding",
    "destination-wedding",
    "corporate",
    "parties",
  ];

  return (
    <>
      <PageHero
        title="Our services"
        lead="Full-service planning for every kind of celebration."
        theme="destination"
        photo="/images/hero-event.jpg"
      />

      <section className="section">
        <div className="container">
          <Head title="Choose your occasion" />

          <div className="rows">
            {SERVICES.map((s, i) => (
              <article
                className={`row ${i % 2 ? "rev" : ""}`}
                key={s.to}
              >
                <div className="row-art">
                  <Art
                    theme={s.theme}
                    seed={i}
                    photo={s.photo}
                    label={s.title}
                  />
                </div>

                <div>
                  <h3>{s.title}</h3>

                  <p>{PAGES[keys[i]].lead}</p>

                  <ul className="ticks">
                    {PAGES[keys[i]].offerings
                      .slice(0, 4)
                      .map(([t]) => (
                        <li key={t}>{t}</li>
                      ))}
                  </ul>

                  <Link className="btn btn-line" to={s.to}>
                    See details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <InquirySection />
    </>
  );
}
