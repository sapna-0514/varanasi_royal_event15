
import { Link } from "react-router-dom";
import Art from "./Art.jsx";
import Faq from "./Faq.jsx";
import InquiryForm from "./InquiryForm.jsx";

import {
  BUSINESS,
  SERVICES,
  WHY,
  PROCESS,
  FEATURED,
  GALLERY,
  TESTIMONIALS,
  FAQS
} from "../data.js";


/* SECTION HEADING */
export const Head = ({ title, text, center }) => (
  <div className={`head ${center ? "center" : ""}`}>
    <h2>{title}</h2>
    {text && <p className="lead">{text}</p>}
  </div>
);


/* PAGE HERO */
export const PageHero = ({
  title,
  lead,
  theme = "mandap",
  crumb,
  photo
}) => (
  <section className="page-hero">
    <div className="container page-hero-grid">

      <div>
        <p className="crumb">
          <Link to="/">Home</Link> / {crumb || title}
        </p>

        <h1>{title}</h1>

        {lead && <p className="lead">{lead}</p>}

        <div className="btn-row">
          <Link className="btn btn-gold" to="/contact">
            Plan my event
          </Link>

          <a
            className="btn btn-line"
            href={`tel:+${BUSINESS.phoneRaw}`}
          >
            {BUSINESS.phone}
          </a>
        </div>
      </div>

      <div className="arch arch-sm">
        <div className="arch-in">
          <Art
            theme={theme}
            seed={3}
            photo={photo}
            label={title}
          />
        </div>
      </div>

    </div>
  </section>
);


/* SERVICE CARDS */
export const ServiceCards = () => (
  <section className="section light">
    <div className="container">

      <Head
        title="What we plan"
        text="Four ways to work with us, each led by a dedicated planner."
      />

      <div className="grid-4">
        {SERVICES.map((s, i) => (
          <Link
            to={s.to}
            className="svc"
            key={s.to}
          >
            <div className="svc-art">
              <Art
                theme={s.theme}
                seed={i}
                photo={s.photo}
                label={s.title}
              />
            </div>

            <h3>{s.title}</h3>
            <p>{s.text}</p>

            <span className="more">Explore</span>
          </Link>
        ))}
      </div>

    </div>
  </section>
);


/* WHY CHOOSE US */
export const Why = () => (
  <section className="section">
    <div className="container">

      <Head title="Why families and companies choose us" />

      <div className="grid-4 why">
        {WHY.map((w) => (
          <div key={w.title}>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </div>
        ))}
      </div>

    </div>
  </section>
);


/* FEATURED EVENTS */
export const Featured = () => (
  <section className="section light">
    <div className="container">

      <Head
        title="Featured events"
        text="A few celebrations from our planning desk."
      />

      <div className="feat">
        {FEATURED.map((f, i) => (
          <article
            key={f.title}
            className={`feat-item ${i === 0 ? "big" : ""}`}
          >
            <Art
              theme={f.theme}
              seed={i + 1}
              photo={f.photo}
              label={f.title}
            />

            <div className="feat-text">
              <span>{f.type}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="center-link">
        <Link className="btn btn-dark" to="/portfolio">
          View full portfolio
        </Link>
      </p>

    </div>
  </section>
);


/* GALLERY PREVIEW */
export const GalleryPreview = () => (
  <section className="section">
    <div className="container">

      <Head
        title="Wedding & event gallery"
        text="Setups, details and moments from our events."
      />

      <div className="mosaic">
        {GALLERY.slice(0, 6).map((g, i) => (
          <Link
            to="/gallery"
            key={i}
            className={`mosaic-item m${i}`}
            aria-label={`${g.title} – open gallery`}
          >
            <Art
              theme={g.theme}
              seed={i}
              photo={g.photo}
              label={g.title}
            />
          </Link>
        ))}
      </div>

      <p className="center-link">
        <Link className="btn btn-line" to="/gallery">
          Open the full gallery
        </Link>
      </p>

    </div>
  </section>
);


/* OUR PROCESS */
export const Process = () => (
  <section className="section light">
    <div className="container">

      <Head
        title="How we work"
        text="A clear path from first call to final farewell."
      />

      <ol className="steps">
        {PROCESS.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>

    </div>
  </section>
);


/* TESTIMONIALS */
export const Testimonials = () => (
  <section className="section">
    <div className="container">

      <Head title="Kind words from our clients" />

      <div className="grid-3">
        {TESTIMONIALS.map((t) => (
          <figure className="quote" key={t.name}>
            <blockquote>“{t.text}”</blockquote>

            <figcaption>
              <strong>{t.name}</strong>
              <br />
              <span className="muted">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>

    </div>
  </section>
);


/* FAQ SECTION */
export const FaqSection = ({ items = FAQS }) => (
  <section className="section light">
    <div className="container narrow">

      <Head
        title="Frequently asked questions"
        center
      />

      <Faq items={items} />

    </div>
  </section>
);


/* INQUIRY SECTION */
export const InquirySection = ({ id = "inquiry" }) => (
  <section className="section" id={id}>
    <div className="container inquiry">

      <div>
        <h2>Begin your celebration</h2>

        <p className="lead">
          Share a few details and we will reply within one working
          day with a consultation time.
        </p>

        <p>
          <a href={`tel:+${BUSINESS.phoneRaw}`}>
            {BUSINESS.phone}
          </a>
        </p>

        <p>
          <a href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>
        </p>
      </div>

      <InquiryForm id={id} />

    </div>
  </section>
);
