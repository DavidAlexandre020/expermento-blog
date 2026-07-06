import SectionIntro from "./SectionIntro";

export default function Discover() {
  return (
    <section className="section-discover section-block" id="destaque">
      <div className="section-container">
        <SectionIntro
          kicker="02 · Em destaque"
          title="Discover "
          titleAccent="episodes"
          description="O episódio da semana — pesquisa profunda e narrativa clara."
        />
        <article className="featured-episode">
          <div className="featured-left" aria-hidden="true">
            <span className="ferrari-mark">Ferrari</span>
          </div>
          <div className="featured-right">
            <p className="featured-meta">May 2024 · Episode 200</p>
            <h3>Ferrari</h3>
            <p className="desc">
              From Enzo’s racing obsession to a luxury brand worth billions — the story of how
              Ferrari became the world’s most aspirational car company.
            </p>
            <div className="featured-actions">
              <a className="btn-pill btn-pill--dark" href="#">
                Listen now
              </a>
              <button type="button" className="icon-circle" aria-label="Play">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <button type="button" className="icon-circle" aria-label="Share">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
