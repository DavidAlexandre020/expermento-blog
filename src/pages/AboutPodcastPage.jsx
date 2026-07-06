import PageHero from "../components/PageHero";

export default function AboutPodcastPage() {
  return (
    <main className="simple-page">
      <PageHero
        kicker="Acerca"
        title="Sobre o podcast"
        lead="O Acquired conta histórias das maiores empresas do mundo — com contexto, números e cultura."
      />
      <div className="page-inner page-section page-prose">
        <h2>O que fazemos</h2>
        <p>
          Cada episódio é uma narrativa longa: desde as origens e pivots até aos momentos de crise e
          às decisões que moldaram marcas como Apple, Amazon, Ferrari ou a Formula 1.
        </p>
        <h2>Para quem é</h2>
        <p>
          Fundadores, investidores, equipas de produto e curiosos por negócio e tecnologia. O
          formato mistura rigor de pesquisa com conversa acessível.
        </p>
        <h2>Equipa</h2>
        <p>
          O programa é apresentado e investigado por uma equipa dedicada a ler relatórios,
          entrevistas e arquivos para te dar o quadro completo — sem ruído desnecessário.
        </p>
      </div>
    </main>
  );
}
