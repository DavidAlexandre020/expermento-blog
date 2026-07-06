import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const years = [
  {
    year: "2024",
    items: ["Ferrari · Ep. 200", "Formula 1 · Ep. 195", "NFL · Ep. 188", "OpenAI · Ep. 182"],
  },
  {
    year: "2023",
    items: ["Behind the mic · Ep. 180", "Apple · Ep. 175", "LVMH · Ep. 168", "NVIDIA · Ep. 160"],
  },
  {
    year: "2022",
    items: ["Netflix · Ep. 140", "Tesla · Ep. 132", "Disney · Ep. 125"],
  },
];

export default function ArchivePage() {
  return (
    <main className="simple-page">
      <PageHero
        kicker="Biblioteca"
        title="Arquivo"
        lead="Centenas de episódios organizados por ano — pesquisa profunda e narrativa clara em cada história."
      />
      <div className="page-inner page-section">
        {years.map((block) => (
          <section key={block.year} className="archive-year page-reveal">
            <h2 className="archive-year__title">{block.year}</h2>
            <ul className="archive-year__list">
              {block.items.map((label) => (
                <li key={label}>
                  <a href="#" className="archive-year__link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="page-back page-reveal">
          <Link to="/episodios">← Voltar aos últimos episódios</Link>
        </p>
      </div>
    </main>
  );
}
