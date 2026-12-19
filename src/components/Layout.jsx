import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BUSINESS, NAV, SERVICES } from "../data.js";

const WA_TEXT = encodeURIComponent("Hello Varanasi Royal Event, I would like to enquire about planning an event.");

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu and return to top on every route change
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`header ${solid || open ? "solid" : ""}`}>
        <div className="container header-row">
          <Link to="/" className="brand" aria-label="Varanasi Royal Event home">
            <span className="brand-mark" aria-hidden="true">VR</span>
            <span className="brand-name">Varanasi Royal Event</span>
          </Link>
          <nav className={`nav ${open ? "open" : ""}`} aria-label="Main navigation">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"}>{n.label}</NavLink>
            ))}
            <a className="btn btn-gold nav-cta" href={`tel:+${BUSINESS.phoneRaw}`}>Call now</a>
          </nav>
          <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main id="main"><Outlet /></main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <p className="brand-name big">Varanasi Royal Event</p>
            <p className="muted">Luxury weddings, destination celebrations, corporate events and private parties, planned from the heart of Varanasi.</p>
            <div className="social">
              {Object.entries(BUSINESS.social).map(([k, v]) => (
                <a key={k} href={v} target="_blank" rel="noopener noreferrer">{k}</a>
              ))}
            </div>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{SERVICES.map((s) => <li key={s.to}><Link to={s.to}>{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>{NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Contact</h3>
            <address>
              <p><a href={`tel:+${BUSINESS.phoneRaw}`}>{BUSINESS.phone}</a></p>
              <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
              <p>{BUSINESS.address}</p>
            </address>
          </div>
        </div>
        <div className="container footer-base">
          <span>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
        </div>
      </footer>

      <a className="wa-float" href={`https://wa.me/${BUSINESS.phoneRaw}?text=${WA_TEXT}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.200 14.800l-.3-.2-2.400.6.700-2.300-.2-.3A8 8 0 0 1 12 4zm-3 3.500c-.2 0-.5 0-.7.400-.3.400-.9 1-.9 2.300s.9 2.600 1 2.800c.2.200 1.800 2.900 4.500 4 2.200.9 2.700.7 3.100.6.500 0 1.500-.6 1.700-1.200.2-.6.200-1.100.2-1.200l-.5-.3-1.700-.8c-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.6.100-.3-.1-1.200-.5-2.300-1.400-.8-.8-1.400-1.700-1.600-2-.2-.3 0-.5.100-.6l.4-.5.3-.5v-.5l-.8-1.900c-.2-.5-.4-.4-.6-.4z"/></svg>
      </a>
    </>
  );
}
