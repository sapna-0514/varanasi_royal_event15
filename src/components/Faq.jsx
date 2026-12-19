import { useState } from "react";

// Accessible accordion – one item open at a time
export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <div key={f.q} className={`faq-item ${open === i ? "open" : ""}`}>
          <h3>
            <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}<span className="plus" aria-hidden="true" />
            </button>
          </h3>
          <div id={`faq-${i}`} className="faq-panel" role="region"><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  );
}
