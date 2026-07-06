import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAnimations } from "../hooks/useAnimations";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function SiteLayout() {
  const location = useLocation();
  useAnimations();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
