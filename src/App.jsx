import { Routes, Route } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";
import HomePage from "./pages/HomePage";
import LatestEpisodesPage from "./pages/LatestEpisodesPage";
import ArchivePage from "./pages/ArchivePage";
import AboutPodcastPage from "./pages/AboutPodcastPage";
import CommunityPage from "./pages/CommunityPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/episodios" element={<LatestEpisodesPage />} />
        <Route path="/arquivo" element={<ArchivePage />} />
        <Route path="/sobre" element={<AboutPodcastPage />} />
        <Route path="/comunidade" element={<CommunityPage />} />
        <Route path="/contacto" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}
