import { Link } from "react-router-dom";

export default function Newsletter() {
  return (
    <section className="newsletter-hero section-block" id="comunidade">
      <div className="newsletter-inner">
        <p className="newsletter-kicker">05 · Fica por dentro</p>
        <h2>The conversation keeps going.</h2>
        <p className="newsletter-lead">
          Junta-te à comunidade para episódios, leituras e conversas com outros ouvintes.
        </p>
        <Link to="/comunidade" className="btn-pill btn-pill--white">
          Join the community
        </Link>
      </div>
    </section>
  );
}
