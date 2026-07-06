import { Link } from "react-router-dom";
import SectionIntro from "./SectionIntro";

const episodes = [
  {
    title: "Formula 1",
    desc: "The business of speed — how F1 rebuilt itself into a global media powerhouse.",
    visual: "ep-f1",
    label: "F1",
  },
  {
    title: "NFL",
    desc: "America’s most valuable sports league and the deals that shaped modern football.",
    visual: "ep-nfl",
    label: "NFL",
  },
  {
    title: "Behind the mic",
    desc: "How Acquired researches and produces episodes listeners wait for every week.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&h=600&fit=crop",
    imageAlt: "Estúdio de podcast",
  },
];

export default function EpisodeGrid() {
  return (
    <section className="episode-grid-section section-block" id="episodios" aria-label="Mais episódios">
      <div className="section-container">
        <SectionIntro
          kicker="03 · Mais temas"
          title="Outros "
          titleAccent="episódios"
          description="Explora mais histórias de empresas e indústrias icónicas."
        />
        <div className="episode-cards">
          {episodes.map((ep) => (
            <article key={ep.title} className="ep-card">
              <div
                className={`ep-card-visual ${ep.visual || ""}`}
                aria-hidden={ep.label ? "true" : undefined}
              >
                {ep.image ? (
                  <img src={ep.image} alt={ep.imageAlt} loading="lazy" />
                ) : (
                  ep.label
                )}
              </div>
              <div className="ep-card-body">
                <h4>{ep.title}</h4>
                <p>{ep.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="btn-wrap">
          <Link to="/episodios" className="btn-pill btn-pill--outline">
            Ver todos os episódios
          </Link>
        </div>
      </div>
    </section>
  );
}
