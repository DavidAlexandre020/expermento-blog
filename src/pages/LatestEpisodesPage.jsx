import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const episodes = [
  {
    id: "ferrari",
    title: "Ferrari",
    meta: "Maio 2024 · Episódio 200",
    desc: "Da obsessão de Enzo pelas corridas a uma marca de luxo avaliada em milhares de milhões.",
  },
  {
    id: "f1",
    title: "Formula 1",
    meta: "Março 2024 · Episódio 195",
    desc: "O negócio da velocidade — como a F1 se reconstruiu numa potência mediática global.",
  },
  {
    id: "nfl",
    title: "NFL",
    meta: "Janeiro 2024 · Episódio 188",
    desc: "A liga desportiva mais valiosa dos EUA e os negócios que moldaram o futebol moderno.",
  },
  {
    id: "behind",
    title: "Behind the mic",
    meta: "Novembro 2023 · Episódio 180",
    desc: "Como o Acquired investiga e produz episódios que os ouvintes esperam todas as semanas.",
  },
  {
    id: "apple",
    title: "Apple",
    meta: "Setembro 2023 · Episódio 175",
    desc: "Da garagem à maior capitalização bursátil do mundo — décadas de produto e disciplina.",
  },
];

export default function LatestEpisodesPage() {
  return (
    <main className="simple-page">
      <PageHero
        kicker="Episódios"
        title="Últimos episódios"
        lead="Os lançamentos mais recentes — histórias completas sobre empresas e indústrias que definem a economia."
      />
      <div className="page-inner page-section">
        <ul className="episode-list-page">
          {episodes.map((ep) => (
            <li key={ep.id} className="episode-list-page__item page-reveal">
              <div>
                <p className="episode-list-page__meta">{ep.meta}</p>
                <h2 className="episode-list-page__title">{ep.title}</h2>
                <p className="episode-list-page__desc">{ep.desc}</p>
              </div>
              <div className="episode-list-page__actions">
                <a className="btn-pill btn-pill--dark" href="#">
                  Ouvir
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="page-back page-reveal">
          <Link to="/arquivo">Ver arquivo completo →</Link>
        </p>
      </div>
    </main>
  );
}
