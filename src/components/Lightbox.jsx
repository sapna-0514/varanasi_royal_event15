import { useEffect } from "react";
import Art from "./Art.jsx";

// Full-screen viewer with keyboard support: Esc closes, arrow keys navigate
export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];
  const go = (d) => onChange((index + d + items.length) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <button className="lb-btn lb-close" aria-label="Close" onClick={onClose}>×</button>
      <button className="lb-btn lb-prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
      <figure onClick={(e) => e.stopPropagation()}>
        <div className="lb-art"><Art theme={item.theme} seed={index} photo={item.photo} label={item.title} /></div>
        <figcaption>{item.title} <span className="muted">({index + 1} of {items.length})</span></figcaption>
      </figure>
      <button className="lb-btn lb-next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
    </div>
  );
}
