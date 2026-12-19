
import useMeta from "../components/useMeta.js";
import {
  PageHero,
  Head,
  Process,
  InquirySection
} from "../components/Sections.jsx";
import { BUSINESS, WHY } from "../data.js";

export default function About() {
  useMeta(
    "About Us | Varanasi Royal Event",
    "Meet Varanasi Royal Event, a premium event management company in Nadesar, Varanasi, planning weddings, corporate events and private celebrations."
  );

  return (
    <>
      <PageHero
  title="About Varanasi Royal Event"
  crumb="About"
  theme="floral"
  photo="/images/wedding-detail.jpg"
  lead="A Varanasi-based planning studio for celebrations that deserve full attention."
/>
      {/* Our Story */}
      <section className="section">
        <div className="container two-col">

          <div className="story-art">
            <img
              src="/images/wedding-detail.jpg"
              alt="Beautiful wedding decoration by Varanasi Royal Event"
              loading="lazy"
            />
          </div>

          <div>
            <h2>Our story</h2>

            <p>
              Varanasi Royal Event began with a simple belief:
              a celebration should feel like the people hosting it.
              Based at {BUSINESS.address}, we plan events for families
              and companies who want refined design and dependable execution.
            </p>

            <p>
              We are comfortable with the rituals, timings and expectations
              of Indian weddings, and equally with the demands of a
              corporate schedule. That range lets us bring the right
              level of formality to each event.
            </p>

            <p>
              Our approach is personal. You work with one planner who
              understands your priorities, and our vendor partners are
              people we have worked with and trust.
            </p>
          </div>

        </div>
      </section>

      {/* What Guides Us */}
      <section className="section light">
        <div className="container">
          <Head title="What guides us" />

          <div className="grid-4 why dark-text">
            {WHY.map((w) => (
              <div key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <InquirySection />
    </>
  );
}
