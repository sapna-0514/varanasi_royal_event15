
import { useMemo, useState } from "react";
import useMeta from "../components/useMeta.js";
import Art from "../components/Art.jsx";
import Lightbox from "../components/Lightbox.jsx";
import { PageHero, InquirySection } from "../components/Sections.jsx";
import { GALLERY } from "../data.js";

const CATS = [
  "All",
  "Weddings",
  "Destination",
  "Corporate",
  "Parties",
  "Catering"
];

export default function Gallery() {
  useMeta(
    "Gallery | Varanasi Royal Event",
    "Browse wedding mandaps, destination weddings, corporate stages, catering and party décor by Varanasi Royal Event."
  );

  const [cat, setCat] = useState("All");
  const [active, setActive] = useState(null);

  // Filter gallery images by category
  const items = useMemo(
    () =>
      GALLERY.filter(
        (g) => cat === "All" || g.cat === cat
      ),
    [cat]
  );

  // Change category and close previous lightbox
  const handleCategoryChange = (category) => {
    setCat(category);
    setActive(null);
  };

  return (
    <>
      {/* GALLERY HERO */}
      <PageHero
        title="Gallery"
        lead="Explore our collection of wedding celebrations, beautiful decorations and memorable events. Select any image to view it full screen."
        theme="floral"
        photo="/images/wedding-detail.jpg"
      />

      {/* GALLERY SECTION */}
      <section className="section">
        <div className="container">

          {/* CATEGORY FILTERS */}
          <div
            className="filters"
            role="group"
            aria-label="Filter gallery"
          >
            {CATS.map((c) => (
              <button
                key={c}
                className={cat === c ? "on" : ""}
                aria-pressed={cat === c}
                onClick={() => handleCategoryChange(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* GALLERY IMAGES */}
          <div className="gallery-grid">

            {items.map((g, i) => (
              <button
                key={`${g.title}-${i}`}
                className="g-item"
                onClick={() => setActive(i)}
                aria-label={`Open ${g.title}`}
                type="button"
              >
                <Art
                  theme={g.theme}
                  seed={i}
                  photo={g.photo}
                  label={g.title}
                />

                <span>{g.title}</span>
              </button>
            ))}

          </div>

          {/* EMPTY STATE */}
          {items.length === 0 && (
            <p className="center">
              No images available in this category yet.
            </p>
          )}

        </div>
      </section>

      {/* FULL SCREEN IMAGE LIGHTBOX */}
      {active !== null && (
        <Lightbox
          items={items}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
        />
      )}

      {/* INQUIRY SECTION */}
      <InquirySection />

    </>
  );
}
