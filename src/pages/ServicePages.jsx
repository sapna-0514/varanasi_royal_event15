
import useMeta from "../components/useMeta.js";
import Art from "../components/Art.jsx";
import {
  PageHero,
  Head,
  Process,
  FaqSection,
  InquirySection,
} from "../components/Sections.jsx";
import { PAGES, FAQS } from "../data.js";

// One reusable template drives all four service pages.
function ServicePage({ page, faqs = FAQS }) {
  useMeta(
    `${page.title} | Varanasi Royal Event`,
    page.meta
  );

  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        theme={page.theme}
        photo={page.photo}
      />

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Overview</h2>

            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="story-art">
            <Art
              theme={page.theme}
              seed={5}
              photo={page.photo}
              label={page.title}
            />
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="container">
          <Head title="What is included" />

          <div className="grid-3 offer">
            {page.offerings.map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <FaqSection items={faqs} />
      <InquirySection />
    </>
  );
}

export const Wedding = () => (
  <ServicePage page={PAGES.wedding} />
);

export const DestinationWedding = () => (
  <ServicePage page={PAGES["destination-wedding"]} />
);

export const Corporate = () => (
  <ServicePage page={PAGES.corporate} />
);

export const Parties = () => (
  <ServicePage page={PAGES.parties} />
);
