import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-kicker">Podcast de negócios</p>
        <h1>Every company has a story</h1>
        <p>Acquired tells the stories of the world’s greatest companies.</p>
        <Link to="/episodios" className="btn-pill btn-pill--white">
          Listen now
        </Link>
      </div>
    </section>
  );
}
