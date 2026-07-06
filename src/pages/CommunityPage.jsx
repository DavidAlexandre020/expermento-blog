import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function CommunityPage() {
  return (
    <main className="simple-page">
      <PageHero
        kicker="Junta-te"
        title="Comunidade"
        lead="Episódios extras, discussões e novidades — o melhor do Acquired também acontece fora do feed."
      />
      <div className="page-inner page-section">
        <ul className="community-cards">c
          <li className="community-card page-reveal">
            <h2 className="community-card__title">Newsletter</h2>
            <p className="community-card__text">
              Resumos, leituras recomendadas e avisos de novos episódios — direto para o teu email.
            </p>
            <a className="btn-pill btn-pill--dark" href="#">
              Subscrever
            </a>
          </li>
          <li className="community-card page-reveal">
            <h2 className="community-card__title">Redes sociais</h2>
            <p className="community-card__text">
              Clips, bastidores e conversa com outros ouvintes no Twitter, Instagram e YouTube.
            </p>
            <a className="btn-pill btn-pill--outline" href="#">
              Seguir
            </a>
          </li>
          <li className="community-card page-reveal">
            <h2 className="community-card__title">Eventos</h2>
            <p className="community-card__text">
              Sessões ao vivo e encontros com a comunidade — anunciados primeiro na newsletter.
            </p>
            <a className="btn-pill btn-pill--outline" href="#">
              Saber mais
            </a>
          </li>
        </ul>
        <p className="page-back page-reveal">
          <Link to="/contacto">Falar connosco →</Link>
        </p>
      </div>
    </main>
  );
}
