import { Link } from "react-router-dom";
import SectionIntro from "./SectionIntro";
import PodcastInstrumentalBar from "./PodcastInstrumentalBar";

const tiles = [
  {
    type: "brand",
    label: "Visa",
    className: "tile-visa",
    logo: "https://cdn.simpleicons.org/visa/ffffff",
  },
  {
    type: "portrait",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    alt: "Convidado",
  },
  {
    type: "brand",
    label: "Ferrari",
    className: "tile-ferrari",
    logo: "https://cdn.simpleicons.org/ferrari/ffffff",
  },
  { type: "portrait", src: "/img/images.png", alt: "Convidado" },
  {
    type: "brand",
    label: "Rolex",
    className: "tile-rolex",
    logo: "https://cdn.brandfetch.io/rolex.com/w/400/h/400/theme/dark/icon.png",
  },
  {
    type: "portrait",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    alt: "Convidado",
  },
  {
    type: "brand",
    label: "Microsoft",
    className: "tile-ms",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    type: "portrait",
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    alt: "Convidada",
  },
  {
    type: "brand",
    label: "Nike",
    className: "tile-nike",
    logo: "https://cdn.simpleicons.org/nike/ffffff",
  },
  {
    type: "portrait",
    src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    alt: "Convidado",
  },
  {
    type: "brand",
    label: "Spotify",
    className: "tile-spotify",
    logo: "https://cdn.simpleicons.org/spotify/191414",
  },
  {
    type: "portrait",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    alt: "Convidado",
  },
  {
    type: "brand",
    label: "Amazon",
    className: "tile-amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    type: "portrait",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    alt: "Convidada",
  },
  {
    type: "brand",
    label: "Apple",
    className: "tile-apple",
    logo: "https://cdn.simpleicons.org/apple/ffffff",
  },
];

export default function BrandShowcase() {
  return (
    <section className="brand-showcase section-block" id="marcas" aria-label="Marcas">
      <div className="section-container">
        <SectionIntro
          kicker="01 · Marcas"
          title="Empresas "
          titleAccent="em destaque"
          description="Logótipos e convidados das histórias que já passaram pelo podcast."
        />
        <div className="brand-grid">
          {tiles.map((tile, i) =>
            tile.type === "brand" ? (
              <div key={i} className={`tile tile--brand ${tile.className}`}>
                <img
                  className="tile-brand-logo"
                  src={tile.logo}
                  alt={tile.label}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : (
              <div key={i} className="tile tile--portrait">
                <img src={tile.src} alt={tile.alt} loading="lazy" />
              </div>
            )
          )}
        </div>
        <div className="btn-wrap">
          <Link to="/episodios" className="btn-pill btn-pill--white">
            Ver episódios
          </Link>
        </div>
        <PodcastInstrumentalBar />
      </div>
    </section>
  );
}
