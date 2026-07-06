import SectionIntro from "./SectionIntro";

const stats = [
  {
    logo: "Forbes",
    quote: "“One of the best business podcasts in the world.”",
  },
  {
    logo: "Bloomberg",
    quote: "“Deep dives that redefine how we think about iconic companies.”",
  },
  {
    logo: "The Verge",
    quote: "“Impeccably researched storytelling on tech and culture.”",
  },
];

export default function Stats() {
  return (
    <section className="stats section-block" id="imprensa">
      <div className="section-container">
        <SectionIntro
          kicker="Imprensa"
          title="O que dizem "
          titleAccent="sobre nós"
          align="center"
          description="Referências de quem acompanha histórias de negócio com rigor."
        />
        <div className="stats-inner">
          {stats.map((item) => (
            <article key={item.logo} className="stat-item">
              <div className="stat-logo">{item.logo}</div>
              <p>{item.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
