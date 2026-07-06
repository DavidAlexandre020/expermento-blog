import { INSTRUMENTAL_BED_URL } from "../constants/audio";

export default function PodcastInstrumentalBar() {
  return (
    <aside className="instrumental-bar page-reveal" aria-label="Pré-escuta ambiente">
      <div className="instrumental-bar__inner">
        <div className="instrumental-bar__icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <div className="instrumental-bar__wave" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className="instrumental-bar__bar"
              style={{ animationDelay: `${i * 0.07}s` }}
            />
          ))}
        </div>
        <div className="instrumental-bar__copy">
          <p className="instrumental-bar__title">Ouve o ambiente do podcast</p>
          <p className="instrumental-bar__text">
            Uma vinheta suave enquanto exploras as marcas e episódios — como no ar antes da
            história começar.
          </p>
          <audio
            className="instrumental-bar__audio"
            controls
            preload="none"
            loop
            src={INSTRUMENTAL_BED_URL}
          />
        </div>
      </div>
    </aside>
  );
}
