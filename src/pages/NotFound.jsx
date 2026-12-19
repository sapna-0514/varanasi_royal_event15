import { Link } from "react-router-dom";
import useMeta from "../components/useMeta.js";

export default function NotFound() {
  useMeta("Page not found | Varanasi Royal Event", "This page could not be found.");
  return (
    <section className="section nf">
      <div className="container narrow">
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for does not exist or has moved.</p>
        <Link className="btn btn-gold" to="/">Back to home</Link>
      </div>
    </section>
  );
}
