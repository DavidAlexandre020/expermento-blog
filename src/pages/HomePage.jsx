import BrandShowcase from "../components/BrandShowcase";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Discover from "../components/Discover";
import EpisodeGrid from "../components/EpisodeGrid";
import Listeners from "../components/Listeners";
import Newsletter from "../components/Newsletter";

export default function HomePage() {
  return (
    <main className="home-main">
      <BrandShowcase />
      <Hero />
      <Stats />
      <Discover />
      <EpisodeGrid />
      <Listeners />
      <Newsletter />
    </main>
  );
}
